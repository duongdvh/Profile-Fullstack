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
  const credentials={username:"test-admin",password:"test-password-not-real"};
  assert.equal((await call("/api/admin/login",{method:"POST",body:credentials,origin:"https://foreign.example"})).response.status,403);
  assert.equal((await call("/api/admin/login",{method:"POST",body:{...credentials,password:"wrong"}})).response.status,401);
  const login=await call("/api/admin/login",{method:"POST",body:credentials,origin:base});
  assert.equal(login.response.status,200);
  cookie=login.response.headers.get("set-cookie").split(";")[0];token=login.body.csrfToken;
  assert.ok(token);assert.equal((await call("/api/admin/session",{auth:true})).body.authenticated,true);
  const updated=structuredClone(initial.body);updated.person.displayName="Kiểm thử tiếng Việt";updated.person.aliases=[];updated.photos.files=[updated.photos.files[0]];
  const save=(body,csrf=true)=>call("/api/admin/profile",{method:"PUT",body,auth:true,csrf,origin:base});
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
  const parallel=await Promise.all([save(updated),save(added)]);
  assert.ok(parallel.every(result=>result.response.status===200));
  await writeFile(path.join(dir,"profile.json"),"{");
  assert.equal((await call("/api/profile")).response.status,500);
  assert.equal((await save(updated)).response.status,200);
  assert.equal((await call("/api/admin/logout",{method:"POST",body:{},auth:true,csrf:true})).response.status,200);
  assert.equal((await call("/api/admin/profile",{auth:true})).response.status,401);
});
