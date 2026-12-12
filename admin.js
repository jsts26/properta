(function(){
"use strict";
var A={
ar:{vs:"عرض الموقع",tDash:"الإحصائيات",tList:"العقارات",tForm:"إضافة / تعديل",tSet:"الإعدادات",total:"إجمالي العقارات",rent:"إيجار",sale:"بيع",avgR:"متوسط الإيجار €",avgS:"متوسط € للمتر (بيع)",byC:"حسب المدينة",byT:"حسب النوع",search:"بحث...",all:"الكل",edit:"تعديل",dup:"نسخ",del:"حذف",ok:"هل تريد حذف هذا العقار؟",none:"لا توجد عقارات.",mode:"النوع",type:"نوع العقار",place:"الموقع",area:"المساحة م²",rooms:"الغرف",floor:"الطابق",fNone:"بدون",fGround:"أرضي",fLv:"طابق",fOf:"من",price:"السعر €",tags:"المزايا",save:"حفظ",cancel:"إلغاء",newL:"عقار جديد",need:"أدخل السعر والمساحة",contact:"بيانات التواصل",phone:"الهاتف",email:"البريد",wa:"واتساب (بصيغة دولية)",gh:"النشر على GitHub",owner:"اسم حسابك",repo:"اسم المستودع",branch:"الفرع",token:"رمز GitHub (Token)",tokH:"يُحفظ في متصفحك فقط ولا يُرفع إلى الموقع. أنشئه من GitHub: Settings ← Developer settings ← Fine-grained tokens، لهذا المستودع فقط، وصلاحية Contents: Read and write.",saveS:"حفظ الإعدادات",test:"اختبار الاتصال",exp:"تصدير JSON",imp:"استيراد JSON",dirty:"تغييرات غير منشورة",clean:"كل شيء منشور",pub:"نشر للجميع",disc:"تجاهل التغييرات",publishing:"جارٍ النشر...",done:"تم النشر ✓ سيتحدث الموقع خلال 1-2 دقيقة",fail:"فشل",needCfg:"أكمل إعدادات GitHub أولًا",saved:"تم الحفظ ✓",conn:"الاتصال ناجح ✓",noPush:"الرمز لا يملك صلاحية الكتابة",lang:"English",imgs:"الصور",addImg:"إضافة صور",imgH:"الصورة الأولى (★) هي الغلاف. تُضغط الصور تلقائيًا وتُرفع إلى المستودع فور اختيارها، وتحتاج إعدادات GitHub أولًا.",uploading:"جارٍ رفع الصورة",imgDone:"تم رفع الصور ✓ اضغط حفظ ثم نشر للجميع"},
en:{vs:"View site",tDash:"Overview",tList:"Listings",tForm:"Add / Edit",tSet:"Settings",total:"Total listings",rent:"Rent",sale:"Sale",avgR:"Avg rent €",avgS:"Avg € per m² (sale)",byC:"By city",byT:"By type",search:"Search...",all:"All",edit:"Edit",dup:"Copy",del:"Delete",ok:"Delete this listing?",none:"No listings.",mode:"Mode",type:"Type",place:"Location",area:"Area m²",rooms:"Rooms",floor:"Floor",fNone:"None",fGround:"Ground",fLv:"Floor",fOf:"of",price:"Price €",tags:"Features",save:"Save",cancel:"Cancel",newL:"New listing",need:"Enter price and area",contact:"Contact details",phone:"Phone",email:"Email",wa:"WhatsApp (international format)",gh:"Publish to GitHub",owner:"Your username",repo:"Repository name",branch:"Branch",token:"GitHub token",tokH:"Stored only in this browser, never uploaded. Create it in GitHub: Settings → Developer settings → Fine-grained tokens, for this repository only, with Contents: Read and write.",saveS:"Save settings",test:"Test connection",exp:"Export JSON",imp:"Import JSON",dirty:"Unpublished changes",clean:"Everything is published",pub:"Publish for everyone",disc:"Discard changes",publishing:"Publishing...",done:"Published ✓ site updates in 1-2 minutes",fail:"Failed",needCfg:"Complete GitHub settings first",saved:"Saved ✓",conn:"Connected ✓",noPush:"Token has no write access",lang:"العربية",imgs:"Photos",addImg:"Add photos",imgH:"The first photo (★) is the cover. Photos are compressed automatically and uploaded to the repository as soon as you pick them; GitHub settings are required first.",uploading:"Uploading photo",imgDone:"Photos uploaded ✓ now Save, then Publish"}};
var $=function(s){return document.querySelector(s)};
var esc=function(x){return String(x==null?"":x).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})};
var prev={},lang="ar",tab="dash",data={contact:{},listings:[]},pub="",edit=null,cfg={},msg="",q="",fm="all",ft="all";
try{lang=localStorage.getItem("dom-admin-lang")||"ar"}catch(e){}
try{cfg=JSON.parse(localStorage.getItem("dom_gh"))||{}}catch(e){}
if(!cfg.owner&&/github\.io$/.test(location.hostname)){cfg.owner=location.hostname.split(".")[0];cfg.repo=location.pathname.split("/")[1]||""}
cfg.branch=cfg.branch||"main";
var t=function(k){return A[lang][k]},D=function(){return window.T[lang]};
var ser=function(){return JSON.stringify(data,null,1)},dirty=function(){return ser()!==pub};
var cityOf=function(p){return p.indexOf("sk")===0?"skopje":p};
function draft(){try{localStorage.setItem("dom_draft",ser())}catch(e){}}
function mut(){draft();render()}
function opt(list,v){return list.map(function(e){return'<option value="'+esc(e[0])+'"'+(e[0]===v?" selected":"")+">"+esc(e[1])+"</option>"}).join("")}
function money(n){return"€"+(+n).toLocaleString("en-US")}
function rDash(){
 var ls=data.listings,r=ls.filter(function(p){return p.mode==="rent"}),s=ls.filter(function(p){return p.mode==="sale"});
 var avg=function(a){return a.length?Math.round(a.reduce(function(x,y){return x+y},0)/a.length):0};
 var d=D(),bc={},bt={};ls.forEach(function(p){bc[p.city]=(bc[p.city]||0)+1;bt[p.type]=(bt[p.type]||0)+1});
 var bars=function(o,names){var m=Math.max.apply(null,Object.keys(o).map(function(k){return o[k]}).concat(1));return Object.keys(o).map(function(k){return'<div class="bar2"><span>'+esc(names[k]||k)+'</span><i style="width:'+Math.round(o[k]/m*60)+'%"></i><b>'+o[k]+"</b></div>"}).join("")};
 return'<div class="pn"><div class="sg"><div><b>'+ls.length+"</b>"+t("total")+"</div><div><b>"+r.length+"</b>"+t("rent")+"</div><div><b>"+s.length+"</b>"+t("sale")+"</div><div><b>"+money(avg(r.map(function(p){return p.price})))+"</b>"+t("avgR")+"</div><div><b>"+money(avg(s.map(function(p){return p.price/p.area})))+"</b>"+t("avgS")+'</div></div></div><div class="pn"><h2>'+t("byC")+"</h2>"+bars(bc,d.cities)+'</div><div class="pn"><h2>'+t("byT")+"</h2>"+bars(bt,d.types)+"</div>";
}
function rList(){
 var d=D(),ls=data.listings.filter(function(p){
  var s=(p.id+" "+d.types[p.type]+" "+d.places[p.place]).toLowerCase();
  return(!q||s.indexOf(q.toLowerCase())>=0)&&(fm==="all"||p.mode===fm)&&(ft==="all"||p.type===ft)});
 var f='<div class="pn"><div class="fg"><label>&nbsp;<input id="q" placeholder="'+t("search")+'" value="'+esc(q)+'"></label><label>'+t("mode")+'<select id="fm">'+opt([["all",t("all")],["rent",t("rent")],["sale",t("sale")]],fm)+"</select></label><label>"+t("type")+'<select id="ft">'+opt([["all",t("all")]].concat(Object.keys(d.types).map(function(k){return[k,d.types[k]]})),ft)+'</select></label></div><p><button class="b p" data-act="new">+ '+t("newL")+"</button></p>";
 return f+(ls.length?ls.map(function(p){return'<div class="ar"><div><b>'+esc(d.types[p.type])+"</b> · "+esc(d.places[p.place])+"<br><small>DOM-"+esc(p.id)+" · "+p.area+" m²"+(p.rooms?" · "+p.rooms:"")+'</small></div><span class="bd '+p.mode+'">'+t(p.mode)+"</span><b>"+money(p.price)+'</b><div class="acts"><button class="b s" data-act="up" data-id="'+esc(p.id)+'">▲</button><button class="b s" data-act="dn" data-id="'+esc(p.id)+'">▼</button><button class="b s" data-act="edit" data-id="'+esc(p.id)+'">'+t("edit")+'</button><button class="b s" data-act="dup" data-id="'+esc(p.id)+'">'+t("dup")+'</button><button class="b s d" data-act="del" data-id="'+esc(p.id)+'">'+t("del")+"</button></div></div>"}).join(""):"<p>"+t("none")+"</p>")+"</div>";
}
function rForm(){
 var d=D(),o=(edit&&edit.o)||{mode:"rent",type:"apartment",place:"skCentar",tags:[]},fl=o.floor,fk=fl==="ground"?"g":Array.isArray(fl)?"l":"n";
 return'<div class="pn"><h2>'+(edit&&!edit.isNew?t("edit"):t("newL"))+'</h2><div class="fg"><label>'+t("mode")+'<select id="f_m">'+opt([["rent",t("rent")],["sale",t("sale")]],o.mode)+"</select></label><label>"+t("type")+'<select id="f_t">'+opt(Object.keys(d.types).map(function(k){return[k,d.types[k]]}),o.type)+"</select></label><label>"+t("place")+'<select id="f_p">'+opt(Object.keys(d.places).map(function(k){return[k,d.places[k]]}),o.place)+'</select></label><label>'+t("price")+'<input id="f_pr" type="number" min="0" value="'+esc(o.price||"")+'"></label><label>'+t("area")+'<input id="f_a" type="number" min="0" value="'+esc(o.area||"")+'"></label><label>'+t("rooms")+'<input id="f_r" type="number" min="0" value="'+esc(o.rooms||"")+'"></label><label>'+t("floor")+'<select id="f_fk">'+opt([["n",t("fNone")],["g",t("fGround")],["l",t("fLv")]],fk)+'</select></label><label>&nbsp;<span class="fl"><input id="f_f1" type="number" min="0" placeholder="#" value="'+esc(fk==="l"?fl[0]:"")+'"><input id="f_f2" type="number" min="0" placeholder="'+t("fOf")+'" value="'+esc(fk==="l"?fl[1]:"")+'"></span></label></div><div class="tg">'+Object.keys(d.tags).map(function(k){return'<label><input type="checkbox" class="tgc" value="'+k+'"'+((o.tags||[]).indexOf(k)>=0?" checked":"")+">"+esc(d.tags[k])+"</label>"}).join("")+'</div><h2 style="margin-top:18px">'+t("imgs")+'</h2><div class="th">'+(o.images||[]).map(function(s,i){return'<div class="tm"><img src="'+esc(prev[s]||s)+'" alt=""><div><button class="b s" data-act="cov" data-i="'+i+'">★</button> <button class="b s d" data-act="rmi" data-i="'+i+'">✕</button></div></div>'}).join("")+'</div><p><label class="b" style="display:inline-block">+ '+t("addImg")+'<input type="file" id="imgin" accept="image/*" multiple hidden></label></p><p class="hint">'+t("imgH")+'</p><p><button class="b p" data-act="save">'+t("save")+'</button> <button class="b" data-act="cancel">'+t("cancel")+'</button> <b id="fm2"></b></p></div>';
}
function rSet(){
 var c=data.contact||{};
 return'<div class="pn"><h2>'+t("contact")+'</h2><div class="fg"><label>'+t("phone")+'<input id="c_p" dir="ltr" value="'+esc(c.phone)+'"></label><label>'+t("email")+'<input id="c_e" dir="ltr" value="'+esc(c.email)+'"></label><label>'+t("wa")+'<input id="c_w" dir="ltr" value="'+esc(c.whatsapp)+'"></label></div><p><button class="b p" data-act="savec">'+t("save")+'</button></p></div><div class="pn"><h2>'+t("gh")+'</h2><div class="fg"><label>'+t("owner")+'<input id="g_o" dir="ltr" value="'+esc(cfg.owner)+'"></label><label>'+t("repo")+'<input id="g_r" dir="ltr" value="'+esc(cfg.repo)+'"></label><label>'+t("branch")+'<input id="g_b" dir="ltr" value="'+esc(cfg.branch)+'"></label><label>'+t("token")+'<input id="g_t" type="password" dir="ltr" autocomplete="off" value="'+esc(cfg.token)+'"></label></div><p class="hint">'+t("tokH")+'</p><p><button class="b p" data-act="saveg">'+t("saveS")+'</button> <button class="b" data-act="test">'+t("test")+'</button> <b id="gm"></b></p></div><div class="pn"><p><button class="b" data-act="exp">'+t("exp")+'</button> <label class="b" style="display:inline-block">'+t("imp")+'<input type="file" id="imp" accept=".json,application/json" hidden></label></p></div>';
}
function render(){
 var de=document.documentElement;de.lang=lang;de.dir=lang==="ar"?"rtl":"ltr";
 document.querySelector("[data-act=lang]").textContent=t("lang");$("#vs").textContent=t("vs");
 $("#tb").innerHTML=[["dash","tDash"],["list","tList"],["form","tForm"],["set","tSet"]].map(function(x){return'<button data-tab="'+x[0]+'" aria-pressed="'+(tab===x[0])+'">'+t(x[1])+"</button>"}).join("");
 $("#main").innerHTML=tab==="dash"?rDash():tab==="list"?rList():tab==="form"?rForm():rSet();
 var dr=dirty();$("#st").innerHTML='<span class="dot'+(dr?"":" ok")+'"></span>'+(msg||(dr?t("dirty"):t("clean")));
 document.querySelector("[data-act=disc]").textContent=t("disc");document.querySelector("[data-act=pub]").textContent=t("pub");
 document.querySelector("[data-act=disc]").hidden=!dr;
}
function readForm(){
 var o={id:edit.o.id,mode:$("#f_m").value,type:$("#f_t").value,place:$("#f_p").value,area:+$("#f_a").value||0,price:+$("#f_pr").value||0,tags:Array.prototype.map.call(document.querySelectorAll(".tgc:checked"),function(x){return x.value}),images:(edit.o.images||[]).slice()};
 o.city=cityOf(o.place);var r=+$("#f_r").value;if(r)o.rooms=r;
 var fk=$("#f_fk").value;if(fk==="g")o.floor="ground";else if(fk==="l"&&+$("#f_f1").value)o.floor=[+$("#f_f1").value,+$("#f_f2").value||+$("#f_f1").value];
 return o;
}
function shrink(file){return new Promise(function(res,rej){var im=new Image(),u=URL.createObjectURL(file);im.onload=function(){var s=Math.min(1,1400/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext("2d").drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);res(c.toDataURL("image/jpeg",0.82))};im.onerror=rej;im.src=u})}
async function addImages(files){
 if(!cfg.token||!cfg.owner||!cfg.repo){msg=t("needCfg");render();return}
 edit.o=readForm();var n=0,bad=false;
 for(var i=0;i<files.length;i++){
  try{
   $("#st").textContent=t("uploading")+" "+(++n)+"/"+files.length;
   var du=await shrink(files[i]),path="images/"+edit.o.id+"-"+Date.now()+"-"+n+".jpg";
   var r=await gh("/contents/"+path,{method:"PUT",headers:{Authorization:"Bearer "+cfg.token,Accept:"application/vnd.github+json","Content-Type":"application/json"},body:JSON.stringify({message:"Add image",content:du.split(",")[1],branch:cfg.branch})});
   if(!r.ok)throw new Error("PUT "+r.status+" "+((await r.json()).message||""));
   prev[path]=du;edit.o.images.push(path);
  }catch(e){msg=t("fail")+": "+e.message;bad=true;break}
 }
 if(!bad)msg=t("imgDone");
 render();
}
function gh(path,opts){return fetch("https://api.github.com/repos/"+cfg.owner+"/"+cfg.repo+path,Object.assign({headers:{Authorization:"Bearer "+cfg.token,Accept:"application/vnd.github+json"}},opts||{}))}
async function publish(){
 if(!cfg.token||!cfg.owner||!cfg.repo){tab="set";msg=t("needCfg");render();return}
 msg=t("publishing");render();
 try{
  var g=await gh("/contents/listings.json?ref="+encodeURIComponent(cfg.branch)),sha;
  if(g.ok)sha=(await g.json()).sha;else if(g.status!==404)throw new Error("GET "+g.status);
  var txt=ser(),body={message:"Update listings from admin",content:btoa(unescape(encodeURIComponent(txt))),branch:cfg.branch};if(sha)body.sha=sha;
  var p=await gh("/contents/listings.json",{method:"PUT",headers:{Authorization:"Bearer "+cfg.token,Accept:"application/vnd.github+json","Content-Type":"application/json"},body:JSON.stringify(body)});
  if(!p.ok)throw new Error("PUT "+p.status+" "+((await p.json()).message||""));
  pub=txt;try{localStorage.removeItem("dom_draft")}catch(e){}msg=t("done");
 }catch(e){msg=t("fail")+": "+e.message}
 render();
}
function find(id){return data.listings.filter(function(p){return p.id===id})[0]}
function swap(id,dx){var i=data.listings.indexOf(find(id)),j=i+dx,a=data.listings;if(j<0||j>=a.length)return;var x=a[i];a[i]=a[j];a[j]=x;mut()}
document.addEventListener("input",function(e){if(e.target.id==="q"){q=e.target.value;var p=e.target.selectionStart;render();var n=$("#q");n.focus();n.setSelectionRange(p,p)}});
document.addEventListener("change",function(e){
 var i=e.target.id;
 if(i==="fm"){fm=e.target.value;render()}else if(i==="ft"){ft=e.target.value;render()}
 else if(i==="imgin"&&e.target.files.length){addImages(Array.prototype.slice.call(e.target.files))}
 else if(i==="imp"&&e.target.files[0]){var r=new FileReader();r.onload=function(){try{var j=JSON.parse(r.result);if(!Array.isArray(j.listings))throw 0;data={contact:j.contact||{},listings:j.listings};msg="";mut()}catch(x){msg=t("fail");render()}};r.readAsText(e.target.files[0])}
});
document.addEventListener("click",function(e){
 var b=e.target.closest("button");if(!b)return;var a=b.dataset.act,id=b.dataset.id;msg=a==="pub"?msg:"";
 if(b.dataset.tab){tab=b.dataset.tab;if(tab!=="form")edit=null;render()}
 else if(a==="lang"){lang=lang==="ar"?"en":"ar";try{localStorage.setItem("dom-admin-lang",lang)}catch(x){}render()}
 else if(a==="new"){edit={isNew:true,o:{id:"L"+Date.now(),mode:"rent",type:"apartment",place:"skCentar",tags:[],images:[]}};tab="form";render()}
 else if(a==="edit"){edit={o:JSON.parse(JSON.stringify(find(id)))};tab="form";render()}
 else if(a==="dup"){var c=JSON.parse(JSON.stringify(find(id)));c.id="L"+Date.now();data.listings.splice(data.listings.indexOf(find(id))+1,0,c);mut()}
 else if(a==="del"){if(confirm(t("ok"))){data.listings=data.listings.filter(function(p){return p.id!==id});mut()}}
 else if(a==="up")swap(id,-1);else if(a==="dn")swap(id,1);
 else if(a==="cancel"){edit=null;tab="list";render()}
 else if(a==="save"){
  var o=readForm();if(!o.images.length)delete o.images;
  if(!o.price||!o.area){$("#fm2").textContent=t("need");return}
  if(edit&&!edit.isNew)data.listings[data.listings.indexOf(find(edit.o.id))]=o;else data.listings.push(o);
  edit=null;tab="list";mut();
 }
 else if(a==="cov"){edit.o=readForm();var i=+b.dataset.i,im=edit.o.images;im.unshift(im.splice(i,1)[0]);render()}
 else if(a==="rmi"){edit.o=readForm();edit.o.images.splice(+b.dataset.i,1);render()} else if(a==="savec"){data.contact={phone:$("#c_p").value.trim(),email:$("#c_e").value.trim(),whatsapp:$("#c_w").value.trim()};mut();$("#main").insertAdjacentHTML("beforeend","")}
 else if(a==="saveg"||a==="test"){
  cfg={owner:$("#g_o").value.trim(),repo:$("#g_r").value.trim(),branch:$("#g_b").value.trim()||"main",token:$("#g_t").value.trim()};
  try{localStorage.setItem("dom_gh",JSON.stringify(cfg))}catch(x){}
  if(a==="saveg"){$("#gm").textContent=t("saved");return}
  $("#gm").textContent="...";
  gh("").then(function(r){return r.json().then(function(j){$("#gm").textContent=r.ok?(j.permissions&&j.permissions.push===false?t("noPush"):t("conn")):t("fail")+": "+(j.message||r.status)})}).catch(function(x){$("#gm").textContent=t("fail")+": "+x.message});
 }
 else if(a==="exp"){var bl=new Blob([ser()],{type:"application/json"}),l=document.createElement("a");l.href=URL.createObjectURL(bl);l.download="listings.json";document.body.appendChild(l);l.click();l.remove()}
 else if(a==="disc"){try{localStorage.removeItem("dom_draft")}catch(x){}data=JSON.parse(pub);edit=null;render()}
 else if(a==="pub")publish();
});
fetch("listings.json",{cache:"no-cache"}).then(function(r){return r.json()}).then(function(d){data=d}).catch(function(){}).then(function(){
 if(!Array.isArray(data.listings))data.listings=[];if(!data.contact)data.contact={};
 pub=ser();
 try{var dr=localStorage.getItem("dom_draft");if(dr){var j=JSON.parse(dr);if(Array.isArray(j.listings))data=j}}catch(e){}
 render();
});
})();
