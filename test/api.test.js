import { test } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { once } from "node:events";

test("API health, authentication, validation, persistence and logout", {timeout: 30000}, async t => {
  const dir = await mkdtemp(path.join(tmpdir(), "profile-test-"));
  const child = spawn(process.execPath, ["server.js"], {
    env: {...process.env, NODE_ENV:"test", PORT:"0", DATA_DIR:dir, PUBLIC_ORIGIN:"",
      ADMIN_USERNAME:"test-admin", ADMIN_PASSWORD:"test-password-not-real", SESSION_SECRET:"test-only-secret-with-at-least-32-characters"},
    stdio:["ignore", "pipe", "pipe"]
  });
  t.after(async () => {
    if (child.exitCode === null) { const exit = once(child,"exit"); child.kill(); await exit; }
    await rm(dir,{recursive:true,force:true});
  });
  const base = await new Promise((resolve,reject) => {
    let output = "";
    child.stdout.on("data",chunk=>{output+=chunk;const match=output.match(/listening on port (\d+)/);if(match)resolve("http://127.0.0.1:"+match[1]);});
    child.stderr.on("data",chunk=>process.stderr.write(chunk));
    child.once("error",reject);child.once("exit",code=>reject(new Error("Server exited: "+code)));
  });
  let cookie="", token="";
  async function call(route,{method="GET",body,auth=false,csrf=false,origin}={}) {
    const headers = {};
    if(body!==undefined)headers["content-type"]="application/json";
    if(auth)headers.cookie=cookie;
    if(csrf)headers["x-csrf-token"]=token;
    if(origin)headers.origin=origin;
    const response=await fetch(base+route,{method,headers,body:body===undefined?undefined:JSON.stringify(body)});
    return {response, body:await response.json()};
  }
  assert.deepEqual((await call("/api/health")).body,{status:"ok"});
  const initial = await call("/api/profile");
  assert.equal(initial.response.status,200);
  assert.equal(initial.response.headers.get("cache-control"),"no-store");
  assert.ok(initial.body.person.firstName);
  assert.equal((await call("/api/admin/profile")).response.status,401);
  assert.equal((await call("/api/nope")).response.status,404);
  assert.deepEqual((await call("/api/ready")).body,{status:"ready"});
  const countVisit = (visitor, origin = base) =>
    call("/api/visits/today", {method: "POST", body: {visitor}, origin});
  const visitor = "a".repeat(32);
  assert.equal((await countVisit("invalid")).response.status, 400);
  assert.equal((await countVisit(visitor, "https://foreign.example")).response.status, 403);
  const first = await countVisit(visitor);
  assert.equal(first.response.status, 200);
  assert.equal(first.response.headers.get("cache-control"), "no-store");
  assert.equal(first.body.day, new Intl.DateTimeFormat("en-CA", {timeZone: "Asia/Ho_Chi_Minh"}).format(new Date()));
  assert.ok(first.body.total >= 21 && first.body.total <= 101);
  assert.deepEqual((await countVisit(visitor)).body, first.body);
  const visits = await Promise.all(["b", "c", "d", "d"].map(letter => countVisit(letter.repeat(32))));
  assert.ok(visits.every(result => result.response.status === 200));
  assert.equal((await countVisit(visitor)).body.total, first.body.total + 3);
  const visitsFile = path.join(dir, "daily-visits.json");
  const state = JSON.parse(await readFile(visitsFile, "utf8"));
  assert.equal(state.baseline, first.body.total - 1);
  assert.equal(state.visitors.length, 4);
  await writeFile(visitsFile, JSON.stringify({...state, day: "2000-01-01"}));
  const next = await countVisit(visitor);
  assert.equal(next.body.day, first.body.day);
  assert.deepEqual(JSON.parse(await readFile(visitsFile, "utf8")).visitors, [visitor]);

  const credentials={username:"test-admin",password:"test-password-not-real"};
  assert.equal((await call("/api/admin/login",{method:"POST",body:credentials,origin:"https://foreign.example"})).response.status,403);
  assert.equal((await call("/api/admin/login",{method:"POST",body:{...credentials,password:"wrong"}})).response.status,401);
  const login=await call("/api/admin/login",{method:"POST",body:credentials,origin:base});
  assert.equal(login.response.status,200);
  cookie=login.response.headers.get("set-cookie").split(";")[0];token=login.body.csrfToken;
  assert.ok(token);assert.equal((await call("/api/admin/session",{auth:true})).body.authenticated,true);
  const updated=structuredClone(initial.body);updated.person.displayName="Kiểm thử tiếng Việt";updated.person.aliases=[];updated.photos.files=[updated.photos.files[0]];
  const save=(body,csrf=true)=>call("/api/admin/profile",{method:"PUT",body,auth:true,csrf,origin:base});
  const revision=(await call("/api/admin/profile",{auth:true})).response.headers.get("etag");
  assert.ok(revision);
  const guardedSave=async(body,tag)=>{
    const response=await fetch(base+"/api/admin/profile",{
      method:"PUT",headers:{"content-type":"application/json",cookie,"x-csrf-token":token,"if-match":tag,origin:base},
      body:JSON.stringify(body)
    });
    return {response,body:await response.json()};
  };
  assert.equal((await save(updated,false)).response.status,403);
  for(const bad of [
    {...updated,projects:[null]},
    {...updated,contacts:[{type:"link",label:"Bad",href:"javascript:alert(1)"}]},
    {...updated,photos:{...updated.photos,directory:"http://insecure.example/"}},
    {...updated,person:{...updated.person,displayName:""}}
  ]) assert.equal((await save(bad)).response.status,400);
  const added=structuredClone(updated);added.projects.push({name:"New project",goal:"Test",id:""});
  const saved=await save(added);assert.equal(saved.response.status,200);
  assert.ok(saved.body.profile.projects.at(-1).id);
  assert.equal((await call("/api/profile")).body.person.displayName,"Kiểm thử tiếng Việt");
  assert.equal(JSON.parse(await readFile(path.join(dir,"profile.json"),"utf8")).person.displayName,"Kiểm thử tiếng Việt");
  const successful=await guardedSave(updated,(await call("/api/admin/profile",{auth:true})).response.headers.get("etag"));
  assert.equal(successful.response.status,200);
  assert.ok(successful.response.headers.get("etag"));
  const rejected=await guardedSave(added,revision);
  assert.equal(rejected.response.status,409,"Stale edits must not overwrite a newer save");
  assert.equal((await call("/api/profile")).body.person.displayName,updated.person.displayName);
  const sameRevision=(await call("/api/admin/profile",{auth:true})).response.headers.get("etag");
  const different={...updated,person:{...updated.person,displayName:"Concurrent edit"}};
  const concurrent=await Promise.all([guardedSave(added,sameRevision),guardedSave(different,sameRevision)]);
  assert.deepEqual(concurrent.map(x=>x.response.status).sort(),[200,409]);
  const parallel=await Promise.all([save(updated),save(added)]);
  assert.ok(parallel.every(result=>result.response.status===200));
  await writeFile(path.join(dir,"profile.json"),"{");
  assert.equal((await call("/api/profile")).response.status,500);
  assert.equal((await call("/api/ready")).response.status,503);
  assert.equal((await save(updated)).response.status,200);
  assert.equal((await call("/api/admin/logout",{method:"POST",body:{},auth:true,csrf:true})).response.status,200);
  assert.equal((await call("/api/admin/profile",{auth:true})).response.status,401);
});


test("LAN listens on all interfaces and accepts same-origin admin requests from the LAN URL", { timeout: 30000 }, async t => {
  const dir = await mkdtemp(path.join(tmpdir(), "profile-lan-test-"));
  const child = spawn(process.execPath, ["server.js"], {
    env: { ...process.env, NODE_ENV: "test", HOST: "0.0.0.0", PORT: "0", DATA_DIR: dir,
      // A legacy localhost PUBLIC_ORIGIN must not block a different LAN origin in development.
      PUBLIC_ORIGIN: "http://localhost:3000",
      ADMIN_USERNAME: "lan-admin", ADMIN_PASSWORD: "lan-test-password-not-real",
      SESSION_SECRET: "test-only-lan-session-secret-at-least-32-chars" },
    stdio: ["ignore", "pipe", "pipe"]
  });
  t.after(async () => {
    if (child.exitCode === null) { const exit = once(child, "exit"); child.kill(); await exit; }
    await rm(dir, { recursive: true, force: true });
  });
  const port = await new Promise((resolve, reject) => {
    let output = "";
    child.stdout.on("data", chunk => {
      output += chunk;
      const match = output.match(/listening on port (\d+)/);
      if (match) resolve(Number(match[1]));
    });
    child.stderr.on("data", chunk => process.stderr.write(chunk));
    child.once("error", reject);
    child.once("exit", code => reject(new Error("LAN server exited: " + code)));
  });
  const interfaces = (await import("node:os")).networkInterfaces();
  const address = Object.values(interfaces).flat().find(item =>
    item && item.family === "IPv4" && !item.internal && /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(item.address)
  )?.address || "127.0.0.1";
  const origin = "http://" + address + ":" + port;
  const health = await fetch(origin + "/api/health");
  assert.equal(health.status, 200, "The server must be reachable over a private interface");
  assert.deepEqual(await health.json(), { status: "ok" });
  const login = await fetch(origin + "/api/admin/login", {
    method: "POST", headers: { "content-type": "application/json", origin },
    body: JSON.stringify({ username: "lan-admin", password: "lan-test-password-not-real" })
  });
  assert.equal(login.status, 200, "Admin login must work from a LAN URL");
  const token = (await login.json()).csrfToken;
  const cookie = login.headers.get("set-cookie").split(";")[0];
  assert.ok(token);
  const payload = await (await fetch(origin + "/api/profile")).json();
  payload.person.displayName = "LAN test";
  const headers = { "content-type": "application/json", cookie, "x-csrf-token": token };
  const blocked = await fetch(origin + "/api/admin/profile", {
    method: "PUT", headers: { ...headers, origin: "http://foreign.example" }, body: JSON.stringify(payload)
  });
  assert.equal(blocked.status, 403, "Cross-origin writes must remain blocked");
  const saved = await fetch(origin + "/api/admin/profile", {
    method: "PUT", headers: { ...headers, origin }, body: JSON.stringify(payload)
  });
  assert.equal(saved.status, 200, "Valid LAN writes must succeed");
  assert.equal((await (await fetch(origin + "/api/profile")).json()).person.displayName, "LAN test");
});


test("Omitted HOST still accepts private-network connections", { timeout: 30000 }, async t => {
  const dir = await mkdtemp(path.join(tmpdir(), "profile-lan-default-test-"));
  const { HOST: ignored, ...environment } = process.env;
  const child = spawn(process.execPath, ["server.js"], {
    env: { ...environment, NODE_ENV: "test", PORT: "0", DATA_DIR: dir,
      PUBLIC_ORIGIN: "http://localhost:3000", SESSION_SECRET: "test-only-default-lan-secret-at-least-32-chars" },
    stdio: ["ignore", "pipe", "pipe"]
  });
  t.after(async () => {
    if (child.exitCode === null) { const exited = once(child, "exit"); child.kill(); await exited; }
    await rm(dir, { recursive: true, force: true });
  });
  const port = await new Promise((resolve, reject) => {
    let buffer = "";
    child.stdout.on("data", chunk => {
      buffer += chunk;
      const match = buffer.match(/listening on port (\d+)/);
      if (match) resolve(Number(match[1]));
    });
    child.stderr.on("data", chunk => process.stderr.write(chunk));
    child.once("error", reject);
    child.once("exit", code => reject(new Error("Server stopped: " + code)));
  });
  const candidate = Object.values((await import("node:os")).networkInterfaces()).flat().find(item =>
    item?.family === "IPv4" && !item.internal && /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(item.address)
  )?.address;
  const address = candidate || "127.0.0.1";
  const origin = "http://" + address + ":" + port;
  assert.equal((await fetch(origin + "/api/health")).status, 200);
  const response = await fetch(origin + "/api/ready");
  assert.equal(response.status, 200);
  assert.equal((await response.json()).status, "ready");
});

test("Featured projects contain nine verified GitHub repositories without private contacts", async () => {
  const profile=JSON.parse(await readFile(path.join(process.cwd(),"data/profile.json"),"utf8"));
  assert.equal(profile.projects.length,9);
  const names=new Set();
  for(const project of profile.projects){
    assert.ok(project.id && project.name && project.goal && project.repoUrl);
    assert.match(project.repoUrl,/^https:\/\/github\.com\/duongdvh\/[a-zA-Z0-9-]+$/);
    assert.ok(!names.has(project.id));
    names.add(project.id);
  }
  assert.equal(JSON.stringify(profile).includes("zalo.me"),false);
});
