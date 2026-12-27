(() => {
"use strict";
const $=(s,r=document)=>r.querySelector(s);
const editor=$("#editor"),loginPanel=$("#login-panel"),status=$("#save-status"),loginNotice=$("#login-notice");
let csrfToken="",data=null;
function field(label,key,value="",wide=false,textarea=false){
 const wrap=document.createElement("label");if(wide)wrap.className="wide";wrap.append(document.createTextNode(label));
 const input=document.createElement(textarea?"textarea":"input");input.dataset.key=key;input.value=value||"";wrap.append(input);return wrap;
}
function makeCard(item,kind,index){
 const box=document.createElement("article");box.className="repeat-card";box.dataset.kind=kind;
 const head=document.createElement("div");head.className="repeat-head";head.append(document.createTextNode((kind==="projects"?"Dự án ":"Mục tiêu ")+(index+1)));
 const remove=document.createElement("button");remove.type="button";remove.className="button remove";remove.textContent="Xóa";remove.addEventListener("click",()=>{box.remove();dirty()});head.append(remove);box.append(head);
 const grid=document.createElement("div");grid.className="repeat-grid";
 if(kind==="contacts"){
  grid.append(field("Loại (link hoặc alias)","type",item.type||"link"),field("Nhãn","label",item.label));
  grid.append(field("Giá trị hoặc URL","valueOrHref",item.value||item.href,true));
 }else{
  grid.append(field("Tên","name",item.name),field("Trạng thái","status",item.status));
  grid.append(field("Mục tiêu","goal",item.goal,true,true));
  grid.append(field("Website URL","websiteUrl",item.websiteUrl),field("GitHub repository URL","repoUrl",item.repoUrl));
 }
 box.append(grid);return box;
}
function renderLists(){
 for(const [id,key] of [["projects-list","projects"],["plans-list","upcomingPlans"],["contacts-list","contacts"]]){
  const root=$("#"+id);root.replaceChildren();(data[key]||[]).forEach((item,i)=>root.append(makeCard(item,key,i)));
 }
}
function fill(){
 for(const key of ["firstName","displayName","aliasHandle","role","eyebrow","heroSummary","about","aboutSubtitle","imageAlt","footerLine"]) $('[name="'+key+'"]').value=data.person[key]||"";
 $('[name="aliases"]').value=(data.person.aliases||[]).join(", ");
 $('[name="heroChips"]').value=(data.person.heroChips||[]).join("\n");
 renderLists();
}
function dirty(){status.textContent="Có thay đổi chưa lưu.";status.dataset.dirty="true"}
async function api(url,options={}){
 const headers={"Content-Type":"application/json",...(csrfToken?{"x-csrf-token":csrfToken}:{}),...(options.headers||{})};
 const res=await fetch(url,{credentials:"same-origin",...options,headers});
 const body=await res.json().catch(()=>({error:"Máy chủ trả về nội dung không hợp lệ."}));
 if(!res.ok)throw new Error(body.error||"Yêu cầu thất bại ("+res.status+").");return body;
}
async function load(){
 const session=await api("/api/admin/session");
 if(!session.authenticated){loginPanel.hidden=false;editor.hidden=true;return}
 csrfToken=session.csrfToken;data=await api("/api/admin/profile");loginPanel.hidden=true;editor.hidden=false;fill();status.textContent="Đã tải dữ liệu.";delete status.dataset.dirty;
}
function collect(){
 const person={...data.person};
 for(const key of ["firstName","displayName","aliasHandle","role","eyebrow","heroSummary","about","aboutSubtitle","imageAlt","footerLine"])person[key]=$('[name="'+key+'"]').value.trim();
 person.aliases=$('[name="aliases"]').value.split(",").map(s=>s.trim()).filter(Boolean);
 person.heroChips=$('[name="heroChips"]').value.split("\n").map(s=>s.trim()).filter(Boolean);
 const read=(id,key)=>[...$("#"+id).querySelectorAll(".repeat-card")].map((box,i)=>{
  const obj={};box.querySelectorAll("[data-key]").forEach(input=>obj[input.dataset.key]=input.value.trim());
  if(key==="contacts")return obj.type==="alias"?{type:"alias",label:obj.label,value:obj.valueOrHref}:{type:"link",label:obj.label,href:obj.valueOrHref};
  return {id:data[key]?.[i]?.id||key+"-"+crypto.randomUUID().slice(0,8),name:obj.name,status:obj.status,goal:obj.goal,websiteUrl:obj.websiteUrl,repoUrl:obj.repoUrl};
 });
 return {...data,person,projects:read("projects-list","projects"),upcomingPlans:read("plans-list","upcomingPlans"),contacts:read("contacts-list","contacts")};
}
$("#login-form").addEventListener("submit",async e=>{
 e.preventDefault();loginNotice.textContent="Đang đăng nhập…";const form=new FormData(e.currentTarget);
 try{const result=await api("/api/admin/login",{method:"POST",body:JSON.stringify({username:form.get("username"),password:form.get("password")})});csrfToken=result.csrfToken;await load();loginNotice.textContent=""}
 catch(error){loginNotice.textContent=error.message}
});
editor.addEventListener("input",dirty);editor.addEventListener("change",dirty);
document.querySelectorAll("[data-add]").forEach(button=>button.addEventListener("click",()=>{
 const key=button.dataset.add,id=key==="projects"?"projects-list":key==="upcomingPlans"?"plans-list":"contacts-list",kind=key;
 const root=$("#"+id),empty=key==="contacts"?{type:"link",label:"",href:""}:{id:"",name:"",status:"",goal:""};
 root.append(makeCard(empty,kind,root.children.length));dirty();
}));
$("#reload").addEventListener("click",()=>load().catch(error=>status.textContent=error.message));
$("#logout").addEventListener("click",async()=>{
 try{await api("/api/admin/logout",{method:"POST",body:"{}"});csrfToken="";data=null;editor.hidden=true;loginPanel.hidden=false}
 catch(error){status.textContent=error.message}
});
editor.addEventListener("submit",async e=>{
 e.preventDefault();status.textContent="Đang lưu…";
 try{const result=await api("/api/admin/profile",{method:"PUT",body:JSON.stringify(collect())});data=result.profile;fill();status.textContent="Đã lưu. Tải lại trang profile công khai để xem.";delete status.dataset.dirty}
 catch(error){status.textContent=error.message}
});
load().catch(error=>{loginPanel.hidden=false;loginNotice.textContent=error.message});
})();