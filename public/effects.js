(() => {
"use strict";
const root=document.documentElement;
const reduce=window.matchMedia("(prefers-reduced-motion: reduce)");
const toggle=document.getElementById("theme-toggle");
const fill=document.getElementById("reading-progress-fill");
const back=document.getElementById("back-to-top");
const status=document.getElementById("project-filter-status");
const tbody=document.getElementById("project-rows");
const filters=[...document.querySelectorAll("[data-project-filter]")];
let theme="light";
try {theme=localStorage.getItem("profile-theme")==="dark"?"dark":"light";} catch {}
function setTheme(next) {
  theme=next;
  root.dataset.theme=theme;
  toggle?.setAttribute("aria-pressed",String(theme==="dark"));
  toggle?.setAttribute("aria-label",theme==="dark"?"Bật giao diện sáng":"Bật giao diện tối");
  toggle?.setAttribute("title",theme==="dark"?"Chuyển sang giao diện sáng":"Chuyển sang giao diện tối");
  const meta=document.querySelector('meta[name="theme-color"]');
  if(meta)meta.content=theme==="dark"?"#0a1214":"#f5f4ef";
  try{localStorage.setItem("profile-theme",theme);}catch{}
}
setTheme(theme);
toggle?.addEventListener("click",()=>setTheme(theme==="dark"?"light":"dark"));
const sections=[...document.querySelectorAll(".section.reveal")];
if("IntersectionObserver" in window && !reduce.matches) {
  // Content never depends on an animation: reveal only sections below the initial viewport.
  sections.forEach(node=>{if(node.getBoundingClientRect().top>window.innerHeight*.9)node.classList.add("motion-pending");});
  root.classList.add("motion-enabled");
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target);}
    });
  },{threshold:0,rootMargin:"0px 0px 100px 0px"});
  sections.forEach(node=>{if(!node.classList.contains("motion-pending"))node.classList.add("is-visible");observer.observe(node);});
}
function updateScroll(){
  const range=Math.max(1,root.scrollHeight-innerHeight);
  const percent=Math.max(0,Math.min(1,scrollY/range));
  if(fill)fill.style.transform="scaleX("+percent+")";
  back?.classList.toggle("is-visible",scrollY>450);
}
let frame=0;
function scheduleScroll(){if(frame)return;frame=requestAnimationFrame(()=>{frame=0;updateScroll();});}
addEventListener("scroll",scheduleScroll,{passive:true});
addEventListener("resize",scheduleScroll,{passive:true});
updateScroll();
if("IntersectionObserver" in window) {
  const nav=[...document.querySelectorAll('#site-nav a[href^="#"]')];
  const spy=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(!entry.isIntersecting)continue;
      nav.forEach(a=>{if(a.getAttribute("href")==="#"+entry.target.id)a.setAttribute("aria-current","location");else a.removeAttribute("aria-current");});
    }
  },{rootMargin:"-18% 0px -66% 0px",threshold:0});
  nav.forEach(a=>{const id=a.getAttribute("href").slice(1);const section=document.getElementById(id);if(section)spy.observe(section);});
}
const categories={
  web:["skillloop","gon","profile-fullstack","loto-tet","neon-drift"],
  ai:["skillloop","creator-auto-studio"],
  windows:["creator-auto-studio","pc-master","hd-smooth-prm"],
  tools:["gon","gon-kit","pc-master","hd-smooth-prm"]
};
let filter="all";
function filterProjects(){
  if(!tbody)return;
  const rows=[...tbody.querySelectorAll("tr")];
  let visible=0;
  for(const row of rows){
    const repo=row.querySelector('a[href*="github.com/duongdvh/"]');
    let slug="";
    if(repo){try{slug=new URL(repo.href).pathname.split("/")[2]?.toLowerCase()||"";}catch{}}
    const show=filter==="all" || (categories[filter]||[]).includes(slug);
    row.hidden=!show;
    if(show)visible++;
  }
  if(status)status.textContent=visible+" / "+rows.length+" dự án đang hiển thị";
}
filters.forEach(button=>button.addEventListener("click",()=>{
  filter=button.dataset.projectFilter;
  filters.forEach(other=>{const active=other===button;other.classList.toggle("is-selected",active);other.setAttribute("aria-pressed",String(active));});
  filterProjects();
}));
if(tbody){
  new MutationObserver(filterProjects).observe(tbody,{childList:true});
  filterProjects();
}
if(!reduce.matches && window.matchMedia("(hover: hover) and (pointer: fine)").matches){
  document.addEventListener("pointermove",event=>{
    const item=event.target.closest?.(".card,.skill-card,.step,.partner-card");
    if(!item)return;
    const rect=item.getBoundingClientRect();
    item.style.setProperty("--pointer-x",((event.clientX-rect.left)/rect.width*100)+"%");
    item.style.setProperty("--pointer-y",((event.clientY-rect.top)/rect.height*100)+"%");
  },{passive:true});
}
})();