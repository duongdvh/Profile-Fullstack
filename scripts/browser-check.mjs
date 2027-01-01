import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser=await chromium.launch({headless:true});
const base="http://127.0.0.1:3000";
try {
  for(const width of [375,768,1440]){
    const page=await browser.newPage({viewport:{width,height:900},reducedMotion:"reduce"});
    const errors=[];page.on("pageerror",err=>errors.push(err.message));
    await page.route("https://script.google.com/**",route=>route.abort());
    await page.goto(base);await page.locator("#project-rows tr").first().waitFor();
    assert.equal(await page.locator("#profile-status").isVisible(),false);
    assert.equal(await page.locator("#anonymous-contact").count(),1);
    assert.equal(await page.locator(".contact-form-frame").getAttribute("loading"),"lazy");
    assert.ok((await page.locator(".contact-form-frame").getAttribute("src")).startsWith("https://script.google.com/macros/s/"));
    assert.equal(await page.locator('#contact-links a[href^="mailto:"]').count(),1);
    assert.equal(await page.locator('#contact-links a[href*="zalo.me"]').count(),0);
    assert.equal(await page.locator("#theme-toggle").count(),1);
    await page.locator("#theme-toggle").click();
    assert.equal(await page.locator("html").getAttribute("data-theme"),"dark");
    await page.locator("#theme-toggle").click();
    assert.equal(await page.locator("html").getAttribute("data-theme"),"light");
    await page.locator('[data-project-filter="windows"]').click();
    assert.equal(await page.locator("#project-rows tr:visible").count(),3);
    await page.locator('[data-project-filter="all"]').click();
    assert.equal(await page.locator("#project-rows tr:visible").count(),9);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,"Profile overflow at "+width);
    if(width===375){await page.getByRole("button",{name:"Menu"}).click();assert.equal(await page.locator("#site-nav").isVisible(),true);await page.keyboard.press("Escape");assert.equal(await page.locator("#site-nav").isVisible(),false);}
    await page.goto(base+"/admin.html");await page.locator('[name="username"]').fill("ci-admin");await page.locator('[name="password"]').fill(process.env.ADMIN_PASSWORD);
    await page.getByRole("button",{name:"Đăng nhập"}).click();await page.locator("#editor").waitFor();
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,"Admin overflow at "+width);
    const name=page.locator('[name="displayName"]');const before=await name.inputValue();await name.fill(before+" QA");
    await page.getByRole("button",{name:"Lưu thay đổi"}).click();await page.getByText("Đã lưu. Tải lại trang profile công khai để xem.").waitFor();
    await page.reload();await page.locator("#editor").waitFor();assert.equal(await name.inputValue(),before+" QA");
    await name.fill(before);await page.getByRole("button",{name:"Lưu thay đổi"}).click();await page.getByText("Đã lưu. Tải lại trang profile công khai để xem.").waitFor();
    await page.getByRole("button",{name:"Đăng xuất"}).click();await page.locator("#login-panel").waitFor();
    assert.deepEqual(errors,[]);await page.close();
    console.log("Browser smoke passed at "+width+"px");
  }
const slow = await browser.newPage({viewport:{width:390,height:840},reducedMotion:"reduce"});
try {
  await slow.route("**/api/profile",async route=>{await new Promise(resolve=>setTimeout(resolve,5000));await route.abort();});
  await slow.route("https://script.google.com/**",route=>route.abort());
  await slow.goto(base);
  await slow.locator("#project-rows tr").first().waitFor({timeout:1500});
  assert.equal(await slow.locator("#contact-links a[href^='mailto:']").count(),1);
  assert.equal(await slow.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  console.log("Slow-API first render passed");
} finally {await slow.close();}


  // Ten independent simulated devices: isolated sessions, mixed viewports and user agents.
  // This is browser emulation on CI, not a claim of ten physical phones/computers.
  const deviceSizes=[320,360,375,390,412,430,600,768,1024,1440];
  const {networkInterfaces}=await import("node:os");
  const lanAddress=Object.values(networkInterfaces()).flat().find(item=>
    item?.family==="IPv4" && !item.internal && /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(item.address)
  )?.address;
  const lanBase=lanAddress?"http://"+lanAddress+":3000":base;
  const contexts=[];
  try {
    const views=await Promise.all(deviceSizes.map(async (width,index)=>{
      const context=await browser.newContext({
        viewport:{width,height:index<6?780:900},
        userAgent:index<6?"Mozilla/5.0 (Linux; Android 15; Mobile) AppleWebKit/537.36 Chrome/131.0 Mobile Safari/537.36":"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0 Safari/537.36",
        isMobile:index<6,hasTouch:index<6,reducedMotion:index%2?"reduce":"no-preference"
      });
      contexts.push(context);
      const page=await context.newPage();
      const issues=[];
      page.on("pageerror",error=>issues.push(error.message));
      await page.route("https://script.google.com/**",route=>route.abort());
      await page.route("https://script.googleusercontent.com/**",route=>route.abort());
      await page.goto(lanBase,{waitUntil:"domcontentloaded",timeout:20000});
      await page.locator("#project-rows tr").first().waitFor({timeout:6000});
      assert.equal(await page.locator("#project-rows tr").count(),9,"All featured projects at "+width);
      await page.waitForFunction(() => /^\d/.test(document.querySelector("#visits-today")?.textContent ?? ""));
      assert.equal(await page.locator("footer #visits-today").isVisible(), true);
      assert.equal(await page.locator("#theme-toggle").count(),1);
      assert.equal(await page.locator("[data-project-filter]").count(),5);
      assert.equal(await page.locator("#back-to-top").count(),1);
      assert.equal(await page.locator('#project-rows a[href="https://github.com/duongdvh/gon-kit"]').count(),1);
      assert.equal(await page.locator('#contact-links a[href*="zalo.me"]').count(),0);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,"Horizontal overflow at "+width);
      assert.equal((await (await page.request.get(lanBase+"/api/health")).json()).status,"ok");
      const session=await (await page.request.get(lanBase+"/api/admin/session")).json();
      assert.equal(session.authenticated,false,"Session must be isolated at "+width);
      assert.deepEqual(issues,[],"JS errors at "+width);
      await page.close();
      return width;
    }));
    console.log("10 isolated device browser contexts passed over "+lanBase+": "+views.join(", ")+"px");
  } finally {await Promise.all(contexts.map(context=>context.close()));}
} finally {await browser.close();}
