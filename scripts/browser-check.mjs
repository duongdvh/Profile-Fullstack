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
} finally {await browser.close();}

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
