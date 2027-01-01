import "dotenv/config";
import express from "express";
import helmet from "helmet";
import session from "express-session";
import FileStoreFactory from "session-file-store";
import { rateLimit } from "express-rate-limit";
import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const port = Number(process.env.PORT ?? 3000);
// Accept LAN connections by default; HOST=127.0.0.1 explicitly opts into local-only mode.
// A missing HOST in an existing .env must not silently block other LAN devices.
const host = process.env.HOST?.trim() || "0.0.0.0";
if (!Number.isInteger(port) || port < 0 || port > 65535) throw new Error("PORT must be an integer from 0 to 65535.");
if (host !== "localhost" && !/^(?:[0-9a-f:.]+)$/i.test(host)) throw new Error("HOST must be an IP address or localhost.");
const dataDir = path.resolve(process.env.DATA_DIR || path.join(root, "data"));
const profilePath = path.join(dataDir, "profile.json");
const visitsPath = path.join(dataDir, "daily-visits.json");
const visitDay = new Intl.DateTimeFormat("en-CA", {timeZone: "Asia/Ho_Chi_Minh"});
let visitQueue = Promise.resolve();
const FileStore = FileStoreFactory(session);
// Serialize mutations so a revision check and the atomic file replacement are one operation.
let mutationQueue = Promise.resolve();
const revisionOf = data => '"' + crypto.createHash("sha256").update(JSON.stringify(data)).digest("hex") + '"';
const production = process.env.NODE_ENV === "production";
const secret = process.env.SESSION_SECRET || crypto.randomBytes(48).toString("hex");
if (production) {
  if (!process.env.SESSION_SECRET || secret.length < 32 || secret.startsWith("replace-with-")) throw new Error("Set SESSION_SECRET to a random value with at least 32 characters.");
  if (!process.env.ADMIN_PASSWORD || process.env.ADMIN_PASSWORD.length < 12 || process.env.ADMIN_PASSWORD.startsWith("change-this-")) throw new Error("Set a unique ADMIN_PASSWORD with at least 12 characters.");
  const origin = new URL(process.env.PUBLIC_ORIGIN || "invalid");
  if (origin.protocol !== "https:" || origin.origin !== process.env.PUBLIC_ORIGIN) throw new Error("PUBLIC_ORIGIN must be the exact HTTPS origin.");
}
if (!process.env.SESSION_SECRET) console.warn("Using a temporary development session secret.");
app.disable("x-powered-by");
if (production) app.set("trust proxy", 1);
app.use(helmet({ contentSecurityPolicy: { directives: {
  defaultSrc: ["'self'"], scriptSrc: ["'self'"], styleSrc: ["'self'"],
  imgSrc: ["'self'", "https:", "data:"], frameSrc: ["'self'", "https://script.google.com", "https://script.googleusercontent.com"], connectSrc: ["'self'"],
  objectSrc: ["'none'"], baseUri: ["'self'"], formAction: ["'self'"], frameAncestors: ["'none'"], upgradeInsecureRequests: production ? [] : null
}}}));
app.use("/api", (_req, res, next) => { res.set("Cache-Control", "no-store"); next(); });
app.use(express.json({ limit: "256kb", strict: true }));
app.use(session({
  name: "profile.sid", secret,
  store: new FileStore({ path: path.join(dataDir, "sessions"), ttl: 86400, retries: 0 }),
  resave: false, saveUninitialized: false,
  cookie: { httpOnly: true, sameSite: "strict", secure: production, maxAge: 8 * 60 * 60 * 1000 }
}));

function originGuard(req, res, next) {
  const origin = req.get("origin");
  // In LAN development, each device uses the machine's IP/hostname as its origin.
  // Keep production pinned to its explicitly configured HTTPS origin.
  const expected = production ? process.env.PUBLIC_ORIGIN : req.protocol + "://" + req.get("host");
  if ((origin && origin !== expected) || req.get("sec-fetch-site") === "cross-site")
    return res.status(403).json({ error: "Origin không hợp lệ." });
  next();
}
function jsonOnly(req, res, next) {
  if (!req.is("application/json")) return res.status(415).json({ error: "Yêu cầu phải gửi JSON." });
  next();
}
function authenticated(req, res, next) {
  if (!req.session?.authenticated) return res.status(401).json({ error: "Vui lòng đăng nhập." });
  next();
}
function csrf(req, res, next) {
  const sent = Buffer.from(req.get("x-csrf-token") || "");
  const expected = Buffer.from(req.session?.csrfToken || "");
  if (!expected.length || sent.length !== expected.length || !crypto.timingSafeEqual(sent, expected))
    return res.status(403).json({ error: "Phiên chỉnh sửa hết hạn. Hãy tải lại trang." });
  next();
}
function text(value, label, max = 500) {
  if (typeof value !== "string") throw new Error(label + " phải là văn bản.");
  const result = value.trim();
  if (result.length > max) throw new Error(label + " vượt quá " + max + " ký tự.");
  return result;
}
function url(value, label, optional = true) {
  if (value === undefined || value === null || value === "") { if (optional) return ""; throw new Error(label + " không được để trống."); }
  const input = text(value, label, 500);
  if (/^mailto:[^\s@]+@[^\s@]+\.[^\s@]+$/i.test(input)) return input;
  let parsed;
  try { parsed = new URL(input); } catch { throw new Error(label + " phải là URL hợp lệ."); }
  if (parsed.username || parsed.password || !["http:", "https:"].includes(parsed.protocol)) throw new Error(label + " chỉ hỗ trợ HTTP/HTTPS.");
  return parsed.toString();
}
function list(value, label, mapper, max = 30) {
  if (!Array.isArray(value) || value.length > max) throw new Error(label + " phải có tối đa " + max + " mục.");
  return value.map((item, i) => mapper(item, label + " " + (i + 1)));
}
function validate(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error("Dữ liệu không hợp lệ.");
  const p = body.person || {}, photos = body.photos || {};
  const person = {
    firstName: text(p.firstName, "Tên", 80), displayName: text(p.displayName, "Tên hiển thị", 80),
    aliases: list(p.aliases || [], "Biệt danh", (x, f) => text(x, f, 50), 8),
    aliasHandle: text(p.aliasHandle, "Handle", 50), role: text(p.role, "Vai trò", 100),
    eyebrow: text(p.eyebrow, "Dòng ngắn", 180), heroSummary: text(p.heroSummary, "Mô tả chính", 700),
    heroChips: list(p.heroChips || [], "Thẻ giới thiệu", (x, f) => text(x, f, 90), 12),
    about: text(p.about, "Giới thiệu", 1200), aboutSubtitle: text(p.aboutSubtitle, "Dòng phụ", 240),
    imageAlt: text(p.imageAlt, "Mô tả ảnh", 180), footerLine: text(p.footerLine, "Chân trang", 160)
  };
  const item = (x, f) => {
    if (!x || typeof x !== "object" || Array.isArray(x)) throw new Error(f + " không hợp lệ.");
    return ({
    id: text(x.id || crypto.randomUUID(), f + " ID", 80), name: text(x.name, f + " tên", 120),
    status: text(x.status || "", f + " trạng thái", 120), goal: text(x.goal, f + " mục tiêu", 1200),
    websiteUrl: url(x.websiteUrl, f + " website"), repoUrl: url(x.repoUrl, f + " repository")
  }); };
  const projects = list(body.projects || [], "Dự án", item, 40);
  const upcomingPlans = list(body.upcomingPlans || [], "Kế hoạch", item, 40);
  const contacts = list(body.contacts || [], "Liên hệ", (x, f) => {
    if (!x || !["alias", "link"].includes(x.type)) throw new Error(f + " có loại không hợp lệ.");
    return x.type === "alias"
    ? { type: "alias", label: text(x.label, f + " nhãn", 80), value: text(x.value, f + " giá trị", 120) }
    : { type: "link", label: text(x.label, f + " nhãn", 100), href: url(x.href, f + " URL", false) }; }, 16);
  const directory = url(photos.directory, "Thư mục ảnh", false);
  if (new URL(directory).protocol !== "https:" || !directory.endsWith("/") || new URL(directory).search || new URL(directory).hash) throw new Error("Thư mục ảnh phải dùng HTTPS và kết thúc bằng /, không kèm query/hash.");
  const files = list(photos.files || [], "Ảnh", (x, f) => {
    const name = text(x, f, 100);
    if (!/^[a-zA-Z0-9_.-]+\.(jpg|jpeg|png|webp|avif)$/i.test(name)) throw new Error(f + " có tên tệp không hợp lệ.");
    return name;
  }, 50);
  if (files.length === 0) throw new Error("Cần ít nhất một tên ảnh.");
  if (!person.firstName || !person.displayName) throw new Error("Tên và tên hiển thị không được bỏ trống.");
  return { person, photos: { directory, prefix: text(photos.prefix || "picture", "Tiền tố ảnh", 40), extension: text(photos.extension || "jpg", "Định dạng ảnh", 10), files, maxNumber: 50, batchSize: 6, missingLimit: 6, intervalMs: 5200 }, projects, upcomingPlans, contacts };
}
async function readProfile() {
  try { return JSON.parse(await fs.readFile(profilePath, "utf8")); }
  catch (error) { if (error.code === "ENOENT" && dataDir !== path.join(root, "data")) return JSON.parse(await fs.readFile(path.join(root, "data", "profile.json"), "utf8")); throw error; }
}
async function writeJson(filePath, data) {
  await fs.mkdir(dataDir, { recursive: true });
  const temp = filePath + "." + crypto.randomUUID() + ".tmp";
  try {
    await fs.writeFile(temp, JSON.stringify(data, null, 2) + "\n", { mode: 0o600, flag: "wx" });
    await fs.rename(temp, filePath);
  } finally { await fs.rm(temp, { force: true }); }
}
app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
app.get("/api/ready", async (_req, res) => {
  try {
    const profile = await readProfile();
    if (!profile || !profile.person || !Array.isArray(profile.projects)) throw new Error("Invalid profile data");
    res.json({ status: "ready" });
  } catch (error) {
    console.error("Readiness failed:", error.message);
    res.status(503).json({ status: "unavailable" });
  }
});
app.get("/api/profile", async (_req, res, next) => {
  try { res.set("Cache-Control", "no-store"); res.json(await readProfile()); } catch (e) { next(e); }
});
app.post("/api/visits/today", originGuard, jsonOnly, async (req, res) => {
  const visitor = req.body?.visitor;
  if (typeof visitor !== "string" || !/^[0-9a-f]{32}$/.test(visitor)) {
    return res.status(400).json({error: "Mã lượt truy cập không hợp lệ."});
  }

  // Serialize the read and atomic write so simultaneous visits cannot lose updates.
  const task = visitQueue.then(async () => {
    const day = visitDay.format(new Date());
    let state;
    try {
      state = JSON.parse(await fs.readFile(visitsPath, "utf8"));
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
    }
    if (state?.day !== day) {
      state = {day, baseline: crypto.randomInt(20, 101), visitors: []};
    }
    if (!state.visitors.includes(visitor)) {
      state.visitors.push(visitor);
      await writeJson(visitsPath, state);
    }
    return {day, total: state.baseline + state.visitors.length};
  });
  visitQueue = task.catch(() => {});
  res.json(await task);
});

app.get("/api/admin/session", (req, res) => res.json({ authenticated: Boolean(req.session?.authenticated), csrfToken: req.session?.authenticated ? req.session.csrfToken : null }));
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 8, standardHeaders: "draft-8", legacyHeaders: false, message: { error: "Thử đăng nhập quá nhiều lần. Hãy chờ 15 phút." } });
app.post("/api/admin/login", limiter, originGuard, jsonOnly, (req, res, next) => {
  const expectedUser = process.env.ADMIN_USERNAME || "admin", expectedPass = process.env.ADMIN_PASSWORD;
  if (!expectedPass) return res.status(503).json({ error: "Máy chủ chưa cấu hình ADMIN_PASSWORD." });
  const equal = (a, b) => { const aa = Buffer.from(a), bb = Buffer.from(b); return aa.length === bb.length && crypto.timingSafeEqual(aa, bb); };
  if (!equal(typeof req.body?.username === "string" ? req.body.username : "", expectedUser) ||
      !equal(typeof req.body?.password === "string" ? req.body.password : "", expectedPass))
    return res.status(401).json({ error: "Tên đăng nhập hoặc mật khẩu chưa đúng." });
  req.session.regenerate(error => {
    if (error) return next(error);
    req.session.authenticated = true;
    req.session.csrfToken = crypto.randomBytes(32).toString("hex");
    req.session.save(err => err ? next(err) : res.json({ authenticated: true, csrfToken: req.session.csrfToken }));
  });
});
app.post("/api/admin/logout", originGuard, jsonOnly, authenticated, csrf, (req, res, next) => req.session.destroy(error => {
  if (error) return next(error);
  res.clearCookie("profile.sid", { httpOnly: true, sameSite: "strict", secure: production });
  res.json({ authenticated: false });
}));
app.get("/api/admin/profile", authenticated, async (_req, res, next) => {
  try {
    const profile = await readProfile();
    res.set("Cache-Control", "no-store");
    res.set("ETag", revisionOf(profile));
    res.json(profile);
  } catch (e) { next(e); }
});
app.put("/api/admin/profile", originGuard, jsonOnly, authenticated, csrf, async (req, res, next) => {
  let result;
  try { result = validate(req.body); } catch (error) { return res.status(400).json({ error: error.message }); }
  const task = mutationQueue.then(async () => {
    const ifMatch = req.get("if-match");
    let current;
    try { current = await readProfile(); }
    catch (error) {
      // Recovery: an authenticated editor may replace malformed JSON only when no
      // revision precondition is supplied. Never bypass a stale If-Match token.
      if (!(error instanceof SyntaxError) || ifMatch) throw error;
    }
    if (ifMatch && ifMatch !== revisionOf(current)) {
      return res.status(409).json({ error: "Hồ sơ đã được thay đổi ở phiên khác. Hãy tải lại dữ liệu trước khi lưu để tránh ghi đè." });
    }
    await writeJson(profilePath, result);
    res.set("ETag", revisionOf(result));
    return res.json({ saved: true, profile: result });
  });
  mutationQueue = task.catch(() => {});
  try { await task; } catch (error) { next(error); }
});
app.use("/api", (_req, res) => res.status(404).json({ error: "Không tìm thấy API." }));
// Never allow browser caching of the admin shell, including after logout.
app.use("/admin.html", (_req, res, next) => { res.set("Cache-Control", "no-store"); next(); });
app.use(express.static(path.join(root, "public"), { extensions: ["html"], maxAge: production ? "1h" : 0 }));
app.use((error, _req, res, _next) => {
  console.error("Request failed:", error.message);
  res.status(error.status || 500).json({ error: error.status && error.status < 500 ? error.message : "Máy chủ gặp lỗi. Vui lòng thử lại." });
});
await fs.mkdir(dataDir, { recursive: true });
const server = app.listen(port, host, () => {
  const actualPort = server.address().port;
  console.log("Profile Fullstack listening on port " + actualPort + " (host: " + host + ")");
  console.log("Local: http://localhost:" + actualPort);
  if (host === "0.0.0.0" || host === "::") {
    const addresses = new Set();
    for (const interfaces of Object.values(os.networkInterfaces())) {
      for (const address of interfaces || []) {
        if (address.family === "IPv4" && !address.internal &&
          /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(address.address))
          addresses.add(address.address);
      }
    }
    if (addresses.size) for (const address of addresses) console.log("LAN: http://" + address + ":" + actualPort);
    else console.log("LAN: Find your computer's private IPv4 using ipconfig (Windows) or ip addr (Linux).");
    console.log("If another device cannot connect, allow TCP " + actualPort + " on your trusted Private network firewall and check Wi-Fi client isolation.");
  }
});
server.on("error", error => {
  console.error("Cannot start HTTP server:", error.message);
  process.exitCode = 1;
});
