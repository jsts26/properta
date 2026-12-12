(function(){
"use strict";
var A=window.Auth,T=window.T;
var $=function(s){return document.querySelector(s)};
var esc=function(x){return String(x==null?"":x).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})};
var lang="en";try{lang=localStorage.getItem("dom-lang")||(navigator.language||"en").slice(0,2)}catch(e){}if(!T[lang])lang="en";
var tab=null,am="in",msg="",imgs=[],rf="pending",cache=null;
var U=function(){return A.U[lang]||A.U.en},D=function(){return T[lang]};
var TABS={buyer:["favs","myinq"],seller:["mylist","add","recv"],admin:["review","allinq"]};
var cityOf=function(p){return p.indexOf("sk")===0?"skopje":p};
function opt(o,v){return Object.keys(o).map(function(k){return'<option value="'+k+'"'+(k===v?" selected":"")+">"+esc(o[k])+"</option>"}).join("")}
function setLang(){
 var de=document.documentElement;de.lang=lang;de.dir=lang==="ar"?"rtl":"ltr";
 try{localStorage.setItem("dom-lang",lang)}catch(e){}
 Array.prototype.forEach.call(document.querySelectorAll("[data-lang]"),function(b){b.setAttribute("aria-pressed",String(b.dataset.lang===lang))});
 $("#home").textContent=U().home;
}
function authForm(){
 var u=U(),up=am==="up";
 return'<div class="pn" style="max-width:460px;margin-inline:auto"><h2>'+(up?u.signup:u.login)+'</h2><div class="fg" style="grid-template-columns:1fr">'+
 (up?'<label>'+u.name+'<input id="n"></label><label>'+u.iam+'<select id="r"><option value="buyer">'+u.buyer+'</option><option value="seller">'+u.seller+'</option></select></label><label>'+u.phone+'<input id="ph" dir="ltr"></label>':"")+
 '<label>'+u.email+'<input id="e" type="email" dir="ltr" autocomplete="email"></label><label>'+u.pass+'<input id="p" type="password" dir="ltr" autocomplete="'+(up?"new-password":"current-password")+'"></label></div>'+
 '<p><button class="b p" data-act="'+(up?"up":"in")+'">'+(up?u.signup:u.signin)+'</button></p><p class="hint">'+(up?u.has_acc:u.no_acc)+' <a href="#" data-act="swap">'+(up?u.signin:u.signup)+'</a></p><p><b id="am">'+esc(msg)+'</b></p></div>';
}
function render(){
 setLang();var u=U(),h;
 if(!A.client)h='<div class="pn">'+u.nocfg+"</div>";
 else if(!A.user)h=authForm();
 else{
  var tb=TABS[A.role]||TABS.buyer;if(tab===null||tb.indexOf(tab)<0)tab=tb[0];
  h='<div class="pn"><b>'+esc(A.name||A.user.email)+'</b> · <span class="bd">'+u[A.role]+'</span> <button class="b s" data-act="out">'+u.logout+'</button></div><div class="tb">'+tb.map(function(k){return'<button data-tab="'+k+'" aria-pressed="'+(tab===k)+'">'+u[k]+"</button>"}).join("")+'</div><div id="tbody"></div>';
 }
 $("#acc").innerHTML=h;
 if(A.client&&A.user)loadTab();
}
async function everyListing(){
 if(cache)return cache;
 var out=[];
 try{var r=await fetch("listings.json",{cache:"no-cache"});out=(await r.json()).listings||[]}catch(e){}
 var s=await A.client.from("seller_listings").select("*").eq("status","approved");
 (s.data||[]).forEach(function(x){out.push(x)});
 return cache=out;
}
function lrow(p,extra){var d=D();return'<div class="ar"><div><b>'+esc(d.types[p.type])+"</b> · "+esc(d.places[p.place])+"<br><small>"+esc(d[p.mode])+" · €"+esc(p.price)+" · "+esc(p.area)+' m²</small></div><div class="acts">'+(extra||"")+"</div></div>"}
function irow(q){return'<div class="ar"><div><b>'+esc(q.buyer_name||"")+"</b> · <span dir=\"ltr\">"+esc(q.contact||"")+"</span><br>"+esc(q.message)+"<br><small>"+esc(q.listing_id)+" · "+esc((q.created_at||"").slice(0,10))+"</small></div></div>"}
function thumbs(){return imgs.map(function(s,i){return'<div class="tm"><img src="'+esc(s)+'" alt=""><button class="b s d" data-act="rmimg" data-i="'+i+'">✕</button></div>'}).join("")}
async function loadTab(){
 var u=U(),d=D(),el=$("#tbody"),h="",r;
 try{
  if(tab==="favs"){
   var ids=Object.keys(A.favs),all=await everyListing();
   var f=all.filter(function(p){return ids.indexOf(p.id)>=0});
   h=f.length?f.map(function(p){return lrow(p,'<button class="b s d" data-act="unfav" data-id="'+esc(p.id)+'">'+u.del+"</button>")}).join(""):u.none;
  }else if(tab==="myinq"){r=await A.client.from("inquiries").select("*").eq("buyer",A.user.id).order("created_at",{ascending:false});if(r.error)throw r.error;h=(r.data||[]).length?r.data.map(irow).join(""):u.none}
  else if(tab==="recv"){r=await A.client.from("inquiries").select("*").eq("seller",A.user.id).order("created_at",{ascending:false});if(r.error)throw r.error;h=(r.data||[]).length?r.data.map(irow).join(""):u.none}
  else if(tab==="allinq"){r=await A.client.from("inquiries").select("*").order("created_at",{ascending:false});if(r.error)throw r.error;h=(r.data||[]).length?r.data.map(irow).join(""):u.none}
  else if(tab==="mylist"){r=await A.client.from("seller_listings").select("*").eq("owner",A.user.id).order("created_at",{ascending:false});if(r.error)throw r.error;h=(r.data||[]).length?r.data.map(function(p){return lrow(p,'<span class="bd '+(p.status==="approved"?"":"sale")+'">'+u[p.status]+'</span><button class="b s d" data-act="dl" data-id="'+p.id+'">'+u.del+"</button>")}).join(""):u.none}
  else if(tab==="review"){
   r=await A.client.from("seller_listings").select("*").eq("status",rf).order("created_at",{ascending:false});if(r.error)throw r.error;
   h='<p>'+["pending","approved","rejected"].map(function(k){return'<button class="b s'+(rf===k?" p":"")+'" data-act="rf" data-k="'+k+'">'+u[k]+"</button>"}).join(" ")+"</p>"+((r.data||[]).length?r.data.map(function(p){return lrow(p,(p.status!=="approved"?'<button class="b s p" data-act="st" data-s="approved" data-id="'+p.id+'">'+u.approve+"</button>":"")+(p.status!=="rejected"?'<button class="b s" data-act="st" data-s="rejected" data-id="'+p.id+'">'+u.reject+"</button>":"")+'<button class="b s d" data-act="dl" data-id="'+p.id+'">'+u.del+"</button>")+((p.images||[]).length?'<div class="th">'+p.images.map(function(s){return'<div class="tm"><img src="'+esc(s)+'" alt=""></div>'}).join("")+"</div>":"")}).join(""):u.none);
  }else if(tab==="add"){
   h='<div class="pn"><div class="fg"><label>'+u.mode+'<select id="s_m"><option value="rent">'+d.rent+'</option><option value="sale">'+d.sale+'</option></select></label><label>'+u.type+'<select id="s_t">'+opt(d.types,"apartment")+'</select></label><label>'+u.place+'<select id="s_p">'+opt(d.places,"skCentar")+'</select></label><label>'+u.price+'<input id="s_pr" type="number" min="0"></label><label>'+u.area+'<input id="s_a" type="number" min="0"></label><label>'+u.rooms+'<input id="s_r" type="number" min="0"></label></div><p class="hint">'+u.tags+'</p><div class="tg">'+Object.keys(d.tags).map(function(k){return'<label><input type="checkbox" class="stg" value="'+k+'">'+esc(d.tags[k])+"</label>"}).join("")+'</div><h2 style="margin-top:16px">'+u.photos+'</h2><div class="th" id="sth">'+thumbs()+'</div><p><label class="b" style="display:inline-block">+ '+u.addPh+'<input type="file" id="simg" accept="image/*" multiple hidden></label></p><p><button class="b p" data-act="sub">'+u.submit+'</button> <b id="sm"></b></p></div>';
  }
 }catch(e){h='<div class="pn">'+u.err+": "+esc(e.message||e)+"</div>"}
 el.innerHTML=(msg&&tab!=="add"?'<p><b>'+esc(msg)+"</b></p>":"")+h;msg="";
}
function shrink(file){return new Promise(function(res,rej){var im=new Image(),url=URL.createObjectURL(file);im.onload=function(){var s=Math.min(1,1400/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext("2d").drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(url);c.toBlob(function(b){b?res(b):rej(new Error("blob"))},"image/jpeg",0.82)};im.onerror=rej;im.src=url})}
async function upload(files){
 var u=U(),m=$("#sm");files=files.slice(0,4-imgs.length);
 for(var i=0;i<files.length;i++){
  try{
   var b=await shrink(files[i]),path=A.user.id+"/"+Date.now()+"-"+i+".jpg";
   var r=await A.client.storage.from("listing-images").upload(path,b,{contentType:"image/jpeg"});
   if(r.error)throw r.error;
   imgs.push(A.client.storage.from("listing-images").getPublicUrl(path).data.publicUrl);
  }catch(e){if(m)m.textContent=u.err+": "+(e.message||e);break}
 }
 if($("#sth"))$("#sth").innerHTML=thumbs();
}
async function act(b){
 var a=b.dataset.act,u=U(),r;
 if(a==="swap"){am=am==="in"?"up":"in";msg="";render()}
 else if(a==="in"){r=await A.client.auth.signInWithPassword({email:$("#e").value.trim(),password:$("#p").value});if(r.error){msg=r.error.message;render()}}
 else if(a==="up"){
  r=await A.client.auth.signUp({email:$("#e").value.trim(),password:$("#p").value,options:{data:{role:$("#r").value,name:$("#n").value.trim(),phone:$("#ph").value.trim()},emailRedirectTo:location.origin+location.pathname}});
  if(r.error)msg=r.error.message;else if(!r.data.session){msg=u.check;am="in"}
  render();
 }
 else if(a==="out"){await A.client.auth.signOut();tab=null;render()}
 else if(a==="unfav"){await A.client.from("favorites").delete().eq("listing_id",b.dataset.id);delete A.favs[b.dataset.id];loadTab()}
 else if(a==="dl"){if(confirm(u.del+"?")){await A.client.from("seller_listings").delete().eq("id",b.dataset.id);cache=null;loadTab()}}
 else if(a==="st"){r=await A.client.from("seller_listings").update({status:b.dataset.s}).eq("id",b.dataset.id);cache=null;if(r.error)msg=u.err+": "+r.error.message;loadTab()}
 else if(a==="rf"){rf=b.dataset.k;loadTab()}
 else if(a==="rmimg"){imgs.splice(+b.dataset.i,1);$("#sth").innerHTML=thumbs()}
 else if(a==="sub"){
  var o={mode:$("#s_m").value,type:$("#s_t").value,place:$("#s_p").value,price:+$("#s_pr").value||0,area:+$("#s_a").value||0,images:imgs.slice(),tags:Array.prototype.map.call(document.querySelectorAll(".stg:checked"),function(x){return x.value})};
  o.city=cityOf(o.place);var rr=+$("#s_r").value;if(rr)o.rooms=rr;
  if(!o.price||!o.area){$("#sm").textContent=u.price+" / "+u.area+" ?";return}
  r=await A.client.from("seller_listings").insert(o);
  if(r.error){$("#sm").textContent=u.err+": "+r.error.message;return}
  imgs=[];tab="mylist";msg=u.submitted;render();
 }
}
document.addEventListener("click",function(e){
 var l=e.target.closest("[data-lang]");if(l){lang=l.dataset.lang;render();return}
 var t=e.target.closest("[data-tab]");if(t){tab=t.dataset.tab;render();return}
 var b=e.target.closest("[data-act]");if(b){e.preventDefault();act(b).catch(function(x){var m=$("#am")||$("#sm");if(m)m.textContent=U().err+": "+(x.message||x)})}
});
document.addEventListener("change",function(e){if(e.target.id==="simg"&&e.target.files.length)upload(Array.prototype.slice.call(e.target.files))});
document.addEventListener("authchange",function(){cache=null;render()});
A.init().then(render,render);
})();
