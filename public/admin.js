(() => {
"use strict";
const $=(s,r=document)=>r.querySelector(s);
const editor=$("#editor"),loginPanel=$("#login-panel"),status=$("#save-status"),loginNotice=$("#login-notice");
let csrfToken="",data=null,busy=false,profileRevision="";
const discard=()=>!status.dataset.dirty||confirm("Bạn có thay đổi chưa lưu. Bỏ những thay đổi này?");
function setBusy(value){busy=value;document.querySelectorAll("form button, form input, form textarea, form select").forEach(control=>control.disabled=value);}
window.addEventListener("beforeunload",event=>{if(status.dataset.dirty){event.preventDefault();event.returnValue="";}});
function field(label,key,value="",wide=false,textarea=false){
 const wrap=document.createElement("label");if(wide)wrap.className="wide";wrap.append(document.createTextNode(label));
 const input=document.createElement(textarea?"textarea":"input");input.dataset.key=key;input.value=value||"";wrap.append(input);return wrap;
}
function makeCard(item,kind,index){
 const box=document.createElement("article");box.className="repeat-card";box.dataset.kind=kind;box.dataset.id=item.id||"";
 const head=document.createElement("div");head.className="repeat-head";head.append(document.createTextNode((kind==="projects"?"Dự án ":kind==="contacts"?"Liên hệ ":"Mục tiêu ")+(index+1)));
 const remove=document.createElement("button");remove.type="button";remove.className="button remove";remove.textContent="Xóa";remove.addEventListener("click",()=>{if(confirm("Xóa mục này khỏi hồ sơ khi lưu?")){box.remove();dirty()}});head.append(remove);box.append(head);
 const grid=document.createElement("div");grid.className="repeat-grid";
 if(kind==="contacts"){
  const type=document.createElement("label");type.append("Loại liên hệ");const select=document.createElement("select");select.dataset.key="type";
  for(const [v,label] of [["link","Liên kết"],["alias","Biệt danh"]]){const option=document.createElement("option");option.value=v;option.textContent=label;select.append(option)}select.value=item.type||"link";type.append(select);grid.append(type,field("Nhãn","label",item.label));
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
 $('[name="photoDirectory"]').value=data.photos.directory||"";
 $('[name="photoFiles"]').value=(data.photos.files||[]).join("\n");
 renderLists();
}
function dirty(){status.textContent="Có thay đổi chưa lưu.";status.dataset.dirty="true"}
async function api(url,options={}){
 const headers={"Content-Type":"application/json",...(csrfToken?{"x-csrf-token":csrfToken}:{}),...(options.headers||{})};
 const res=await fetch(url,{credentials:"same-origin",...options,headers});
 const body=await res.json().catch(()=>({error:"Máy chủ trả về nội dung không hợp lệ."}));
 if(!res.ok)throw new Error(body.error||"Yêu cầu thất bại ("+res.status+").");
 if(url==="/api/admin/profile" && res.headers.get("etag"))profileRevision=res.headers.get("etag");
 return body;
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
  return {id:box.dataset.id||"",name:obj.name,status:obj.status,goal:obj.goal,websiteUrl:obj.websiteUrl,repoUrl:obj.repoUrl};
 });
 const photos={...data.photos,directory:$('[name="photoDirectory"]').value.trim(),files:$('[name="photoFiles"]').value.split("\n").map(s=>s.trim()).filter(Boolean)};
 return {...data,person,photos,projects:read("projects-list","projects"),upcomingPlans:read("plans-list","upcomingPlans"),contacts:read("contacts-list","contacts")};
}
$("#login-form").addEventListener("submit",async e=>{
 e.preventDefault();if(busy)return;loginNotice.textContent="Đang đăng nhập…";const form=new FormData(e.currentTarget);setBusy(true);
 try{const result=await api("/api/admin/login",{method:"POST",body:JSON.stringify({username:form.get("username"),password:form.get("password")})});csrfToken=result.csrfToken;await load();$('[name="password"]').value="";loginNotice.textContent=""}
 catch(error){loginNotice.textContent=error.message}finally{setBusy(false)}
});
editor.addEventListener("input",dirty);editor.addEventListener("change",dirty);
document.querySelectorAll("[data-add]").forEach(button=>button.addEventListener("click",()=>{
 const key=button.dataset.add,id=key==="projects"?"projects-list":key==="upcomingPlans"?"plans-list":"contacts-list",kind=key;
 const root=$("#"+id),empty=key==="contacts"?{type:"link",label:"",href:""}:{id:"",name:"",status:"",goal:""};
 root.append(makeCard(empty,kind,root.children.length));dirty();
}));
$("#reload").addEventListener("click",async()=>{if(busy||!discard())return;setBusy(true);try{await load()}catch(error){status.textContent=error.message}finally{setBusy(false)}});
$("#logout").addEventListener("click",async()=>{
 if(busy||!discard())return;setBusy(true);
 try{await api("/api/admin/logout",{method:"POST",body:"{}"});csrfToken="";data=null;profileRevision="";delete status.dataset.dirty;editor.hidden=true;loginPanel.hidden=false}
 catch(error){status.textContent=error.message}finally{setBusy(false)}
});
editor.addEventListener("submit",async e=>{
 e.preventDefault();if(busy)return;const payload=collect();setBusy(true);status.textContent="Đang lưu…";
 try{const result=await api("/api/admin/profile",{method:"PUT",headers:profileRevision?{"If-Match":profileRevision}:{},body:JSON.stringify(payload)});data=result.profile;fill();status.textContent="Đã lưu. Tải lại trang profile công khai để xem.";delete status.dataset.dirty}
 catch(error){status.textContent=error.message;status.focus()}finally{setBusy(false)}
});
setBusy(true);load().catch(error=>{loginPanel.hidden=false;loginNotice.textContent=error.message}).finally(()=>setBusy(false));
})();