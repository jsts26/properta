(function(){
"use strict";
  var T = window.T;
var X={
ar:{site:"الموقع",dash:"لوحة التحكم",add:"إضافة عقار",pl:"الموقع",priceIn:"السعر €",areaIn:"م²",roomsIn:"غرف",del:"حذف",exp:"تنزيل listings.json",rst:"إعادة النسخة المنشورة",hint:"التعديلات هنا تظهر على جهازك فقط. نزّل listings.json وارفعه إلى GitHub لنشرها للجميع.",saved:"تم الحفظ ✓",need:"أدخل السعر والمساحة",tot:"إجمالي العقارات",wa:"واتساب",nocfg:"أضف بيانات التواصل في listings.json"},
en:{site:"Website",dash:"Dashboard",add:"Add listing",pl:"Location",priceIn:"Price €",areaIn:"m²",roomsIn:"Rooms",del:"Delete",exp:"Download listings.json",rst:"Reset to published",hint:"Changes here show only on your device. Download listings.json and upload it to GitHub to publish for everyone.",saved:"Saved ✓",need:"Enter price and area",tot:"Total listings",wa:"WhatsApp",nocfg:"Add contact details in listings.json"},
mk:{site:"Страница",dash:"Контролна табла",add:"Додади оглас",pl:"Локација",priceIn:"Цена €",areaIn:"м²",roomsIn:"Соби",del:"Избриши",exp:"Преземи listings.json",rst:"Врати објавено",hint:"Промените се гледаат само на вашиот уред. Преземете listings.json и качете го на GitHub за да се објави.",saved:"Зачувано ✓",need:"Внесете цена и површина",tot:"Вкупно огласи",wa:"WhatsApp",nocfg:"Додајте контакт во listings.json"},
sq:{site:"Faqja",dash:"Paneli",add:"Shto njoftim",pl:"Vendndodhja",priceIn:"Çmimi €",areaIn:"m²",roomsIn:"Dhoma",del:"Fshi",exp:"Shkarko listings.json",rst:"Rivendos të publikuarat",hint:"Ndryshimet shihen vetëm në pajisjen tuaj. Shkarkoni listings.json dhe ngarkojeni në GitHub për ta publikuar.",saved:"U ruajt ✓",need:"Vendosni çmimin dhe sipërfaqen",tot:"Njoftime gjithsej",wa:"WhatsApp",nocfg:"Shtoni kontaktin në listings.json"}};
for(var k in X)Object.assign(T[k],X[k]);
var LOC={ar:"ar-u-nu-latn",sq:"sq",en:"en",mk:"mk"};
/* Simple building drawings, one per property type (viewBox 0 0 120 80). */
  function rects(x0, y0, cols, rows, dx, dy, w, h) {
    var s = '';
    for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) {
      s += '<rect class="g-win" x="' + (x0 + c * dx) + '" y="' + (y0 + r * dy) + '" width="' + w + '" height="' + h + '" rx="1"/>';
    }
    return s;
  }
  var GROUND = '<line class="g-line" x1="6" y1="72" x2="114" y2="72"/>';
  var G = {
    apartment: function () {
      return '<rect class="g-fill" x="16" y="40" width="24" height="32"/>' + rects(21, 46, 2, 3, 10, 9, 5, 5) +
        '<rect class="g-fill" x="82" y="30" width="26" height="42"/>' + rects(87, 36, 2, 4, 10, 9, 5, 5) +
        '<rect class="g-fill" x="40" y="10" width="42" height="62"/>' + rects(47, 18, 3, 4, 11, 10, 6, 6) +
        '<rect class="g-fill" x="56" y="62" width="10" height="10"/>';
    },
    house: function () {
      return '<rect class="g-fill" x="72" y="14" width="8" height="16"/>' +
        '<rect class="g-fill" x="34" y="36" width="52" height="36"/>' +
        '<polygon class="g-fill" points="28,38 60,12 92,38"/>' +
        '<rect class="g-win" x="55" y="52" width="10" height="20"/>' +
        '<rect class="g-win" x="41" y="46" width="9" height="9" rx="1"/>' +
        '<rect class="g-win" x="70" y="46" width="9" height="9" rx="1"/>' +
        '<line class="g-line" x1="104" y1="72" x2="104" y2="58"/><circle class="g-fill" cx="104" cy="50" r="10"/>';
    },
    office: function () {
      return '<line class="g-line" x1="60" y1="22" x2="60" y2="10"/>' +
        '<rect class="g-fill" x="22" y="22" width="76" height="50"/>' + rects(30, 30, 6, 3, 11, 11, 7, 6) +
        '<rect class="g-fill" x="54" y="62" width="12" height="10"/>';
    },
    shop: function () {
      return '<rect class="g-fill" x="24" y="32" width="72" height="40"/>' +
        '<polygon class="g-win" points="20,32 100,32 94,18 26,18"/>' +
        '<rect class="g-fill" x="32" y="44" width="32" height="28"/>' +
        '<rect class="g-fill" x="72" y="44" width="16" height="28"/>' +
        '<line class="g-line" x1="48" y1="44" x2="48" y2="72"/>';
    },
    land: function () {
      return '<polygon class="g-fill" points="20,68 100,68 110,46 30,46"/>' +
        '<polygon class="g-dash" points="26,64 96,64 104,50 34,50"/>' +
        '<line class="g-line" x1="62" y1="56" x2="62" y2="44"/><circle class="g-fill" cx="62" cy="36" r="9"/>' +
        '<circle class="g-win" cx="26" cy="64" r="2.2"/><circle class="g-win" cx="96" cy="64" r="2.2"/>' +
        '<circle class="g-win" cx="104" cy="50" r="2.2"/><circle class="g-win" cx="34" cy="50" r="2.2"/>';
    }
  };

var $=function(s){return document.querySelector(s)},$$=function(s){return document.querySelectorAll(s)};
var app=$("#app"),grid=$("#grid"),data={contact:{},listings:[]};
var lang=(function(){try{var s=localStorage.getItem("dom-lang");if(s&&T[s])return s}catch(e){}var n=((navigator.language||"en")+"").slice(0,2).toLowerCase();return T[n]?n:"en"})();
var mode="rent",city="all",type="all",sort="def";
function hm(){var h=location.hash.slice(1);return h==="rent"||h==="sale"?h:null}
if(hm())mode=hm();
var isAdmin=function(){return false};
var esc=function(x){return String(x).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})};
var cityOf=function(pl){return pl.indexOf("sk")===0?"skopje":pl};
function fill(sel,en,v){sel.innerHTML=en.map(function(e){return'<option value="'+e[0]+'"'+(e[0]===v?" selected":"")+">"+esc(e[1])+"</option>"}).join("")}
function pool(){return data.listings.filter(function(p){return p.mode===mode})}
function uniq(a){return a.filter(function(v,i){return a.indexOf(v)===i})}
function buildFilters(){
 var t=T[lang],it=pool(),cs=uniq(it.map(function(p){return p.city})),ty=uniq(it.map(function(p){return p.type}));
 if(city!=="all"&&cs.indexOf(city)<0)city="all";if(type!=="all"&&ty.indexOf(type)<0)type="all";
 fill($("#f-city"),[["all",t.allCities]].concat(cs.map(function(c){return[c,t.cities[c]]})),city);
 fill($("#f-type"),[["all",t.allTypes]].concat(ty.map(function(c){return[c,t.types[c]]})),type);
 fill($("#f-sort"),[["def",t.sortDef],["low",t.sortLow],["high",t.sortHigh],["area",t.sortArea]],sort);
}
function card(p,fmt){
 var im=p.images&&p.images.length?p.images:null;
 var on=!!(window.SB&&SB.url&&window.Auth),au=on?Auth.str():null,fv=on&&Auth.favs[p.id];
 var favB=on?'<button type="button" class="fav" data-fav="'+esc(p.id)+'" aria-pressed="'+(!!fv)+'">'+(fv?"♥":"♡")+"</button>":"",inqB=on?'<button type="button" class="copy" data-inq="'+esc(p.id)+'">'+au.contact+"</button>":"";
 var t=T[lang],sp=['<div><dt class="up">'+t.area+"</dt><dd>"+p.area+" "+t.m2+"</dd></div>"];
 if(p.rooms)sp.push('<div><dt class="up">'+t.rooms+"</dt><dd>"+p.rooms+"</dd></div>");
 if(p.floor)sp.push('<div><dt class="up">'+t.floor+"</dt><dd>"+(p.floor==="ground"?t.ground:'<span dir="ltr">'+p.floor[0]+"/"+p.floor[1]+"</span>")+"</dd></div>");
 var pr="<strong><bdi>"+fmt.format(p.price)+"</bdi></strong>"+(p.mode==="rent"?'<span class="sfx">'+t.perMonth+"</span>":'<span class="sfx"><bdi>'+fmt.format(Math.round(p.price/p.area))+"</bdi> "+t.perM2+"</span>");
 return'<article class="card"><div class="glyph"'+(im?' data-gal="'+esc(p.id)+'"':'')+'>'+(im?'<img src="'+esc(im[0])+'" alt="" loading="lazy">'+(im.length>1?'<span class="pc">📷 '+im.length+'</span>':''):'<svg viewBox="0 0 120 80" preserveAspectRatio="xMidYMid meet" aria-hidden="true">'+G[p.type]()+GROUND+'</svg>')+'<span class="badge up">'+(p.mode==="rent"?t.rent:t.sale)+'</span><span class="ref" dir="ltr">DOM-'+esc(p.ref||p.id)+'</span>'+favB+'</div><div class="cbody"><p class="loc">'+t.places[p.place]+'</p><h2 class="ctitle">'+t.types[p.type]+'</h2><dl class="specs">'+sp.join("")+'</dl><ul class="tags">'+(p.tags||[]).map(function(k){return"<li>"+t.tags[k]+"</li>"}).join("")+'</ul></div><div class="price">'+pr+inqB+"</div></article>";
}
function render(){
 var t=T[lang],fmt;
 try{fmt=new Intl.NumberFormat(LOC[lang],{style:"currency",currency:"EUR",maximumFractionDigits:0})}catch(e){fmt={format:function(n){return"€"+n}}}
 var l=pool().filter(function(p){return(city==="all"||p.city===city)&&(type==="all"||p.type===type)});
 if(sort==="low")l.sort(function(a,b){return a.price-b.price});
 if(sort==="high")l.sort(function(a,b){return b.price-a.price});
 if(sort==="area")l.sort(function(a,b){return b.area-a.area});
 $("#count-line").textContent=t.results+": "+l.length;
 $("#cnt-rent").textContent=data.listings.filter(function(p){return p.mode==="rent"}).length;
 $("#cnt-sale").textContent=data.listings.filter(function(p){return p.mode==="sale"}).length;
 grid.innerHTML=l.length?l.map(function(p){return card(p,fmt)}).join(""):'<div class="empty"><p>'+t.empty+'</p><button type="button" class="btn" data-reset>'+t.reset+"</button></div>";
}
function contact(){
 var t=T[lang],c=data.contact||{},h="";
 if(c.phone)h+='<div><dt>'+t.phone+'</dt><dd><span id="c-phone" dir="ltr">'+esc(c.phone)+'</span><button type="button" class="copy" data-copy="c-phone">'+t.copy+"</button></dd></div>";
 if(c.email)h+='<div><dt>'+t.email+'</dt><dd><span id="c-mail" dir="ltr">'+esc(c.email)+'</span><button type="button" class="copy" data-copy="c-mail">'+t.copy+"</button></dd></div>";
 if(c.whatsapp)h+='<div><dt>'+t.wa+'</dt><dd><a class="wa" target="_blank" rel="noopener" href="https://wa.me/'+String(c.whatsapp).replace(/\D/g,"")+'">'+t.wa+"</a></dd></div>";
 h+="<div><dt>"+t.hours+"</dt><dd>"+t.hoursV+"</dd></div>";
 $("#contact").innerHTML=h;
}
function applyLang(){
 var t=T[lang],de=document.documentElement;de.lang=lang;de.dir=lang==="ar"?"rtl":"ltr";
 $$("[data-i18n]").forEach(function(el){el.textContent=t[el.getAttribute("data-i18n")]});
 $("#lang").setAttribute("aria-label",t.langLabel);
 $$("[data-lang]").forEach(function(b){b.setAttribute("aria-pressed",String(b.getAttribute("data-lang")===lang))});
 try{localStorage.setItem("dom-lang",lang)}catch(e){}
 buildFilters();render();contact();accLink();
}
function syncMode(){app.setAttribute("data-mode",mode);$$("[data-set-mode]").forEach(function(b){b.setAttribute("aria-pressed",String(b.getAttribute("data-set-mode")===mode))})}
function flash(m){var e=$("#a_t");if(e)e.textContent=m}
document.addEventListener("click",function(e){
 var b=e.target.closest("button");if(!b)return;var t=T[lang];
 if(b.dataset.lang){lang=b.dataset.lang;applyLang()}
 else if(b.dataset.setMode){mode=b.dataset.setMode;syncMode();buildFilters();render();history.replaceState(null,"","#"+mode)}
 else if(b.hasAttribute("data-reset")){city="all";type="all";sort="def";buildFilters();render()}
 else if(b.dataset.copy){var v=document.getElementById(b.dataset.copy).textContent;try{navigator.clipboard.writeText(v)}catch(x){}b.textContent=t.copied;setTimeout(function(){b.textContent=t.copy},1500)}
 
});
var lb={list:[],i:0};
function lbShow(){var el=document.getElementById("lb");if(!el){el=document.createElement("div");el.id="lb";el.className="lb";el.innerHTML='<button class="lbx" data-lb="x" aria-label="Close">✕</button><button class="lbn lbp" data-lb="p">‹</button><img alt=""><button class="lbn lbq" data-lb="n">›</button>';document.body.appendChild(el)}el.hidden=false;el.querySelector("img").src=lb.list[lb.i];var m=lb.list.length<2;el.querySelectorAll(".lbn").forEach(function(b){b.hidden=m})}
function lbHide(){var el=document.getElementById("lb");if(el)el.hidden=true}
function lbStep(d){lb.i=(lb.i+d+lb.list.length)%lb.list.length;lbShow()}
document.addEventListener("click",function(e){
 if(e.target.closest("[data-fav]"))return;
 var g=e.target.closest("[data-gal]");
 if(g){var p=data.listings.filter(function(x){return x.id===g.dataset.gal})[0];if(p&&p.images&&p.images.length){lb.list=p.images;lb.i=0;lbShow()}return}
 var x=e.target.closest("[data-lb]");
 if(x){var k=x.dataset.lb;if(k==="x")lbHide();else lbStep(k==="n"?1:-1)}else if(e.target.id==="lb")lbHide();
});
document.addEventListener("keydown",function(e){var el=document.getElementById("lb");if(!el||el.hidden)return;if(e.key==="Escape")lbHide();else if(e.key==="ArrowRight")lbStep(document.documentElement.dir==="rtl"?-1:1);else if(e.key==="ArrowLeft")lbStep(document.documentElement.dir==="rtl"?1:-1)});
$("#f-city").onchange=function(){city=this.value;render()};
$("#f-type").onchange=function(){type=this.value;render()};
$("#f-sort").onchange=function(){sort=this.value;render()};
window.addEventListener("hashchange",function(){var h=hm();if(h&&h!==mode){mode=h;syncMode();buildFilters();render()}});
function accLink(){
 var a=$("#acclink");if(!a||!(window.SB&&SB.url&&window.Auth))return;
 a.hidden=false;a.textContent=Auth.user?"👤 "+Auth.str().account:Auth.str().login;
}
function inqOpen(id){
 var u=Auth.str(),m=document.createElement("div");m.className="mdl";
 m.innerHTML='<div class="mbox"><h3>'+u.contact+'</h3><textarea rows="4" maxlength="1000" placeholder="'+u.msg+'"></textarea><p><button type="button" class="btn fill" data-x="s">'+u.send+'</button> <button type="button" class="btn" data-x="c">✕</button> <b></b></p></div>';
 document.body.appendChild(m);
 m.onclick=function(e){
  var b=e.target.closest("button");
  if(e.target===m||(b&&b.dataset.x==="c")){m.remove();return}
  if(b&&b.dataset.x==="s"){
   var t=m.querySelector("textarea").value.trim();if(!t)return;
   Auth.client.from("inquiries").insert({listing_id:id,message:t,buyer_name:Auth.name||"",contact:Auth.user.email}).then(function(r){
    m.querySelector("b").textContent=r.error?u.err+": "+r.error.message:u.sent;
    if(!r.error)setTimeout(function(){m.remove()},1500);
   });
  }
 };
}
document.addEventListener("click",function(e){
 var f=e.target.closest("[data-fav]"),q=e.target.closest("[data-inq]");if(!f&&!q)return;
 if(!(window.Auth&&Auth.user)){location.href="account.html";return}
 if(f){
  var id=f.dataset.fav,had=!!Auth.favs[id];
  (had?Auth.client.from("favorites").delete().eq("listing_id",id):Auth.client.from("favorites").insert({listing_id:id})).then(function(r){
   if(!r.error){if(had)delete Auth.favs[id];else Auth.favs[id]=1;render()}
  });
 }else inqOpen(q.dataset.inq);
});
function initAuth(){
 if(!(window.Auth&&window.SB&&SB.url))return;
 Auth.init().then(function(ok){
  if(!ok)return;
  accLink();render();
  document.addEventListener("authchange",function(){accLink();render()});
  Auth.client.from("seller_listings").select("*").eq("status","approved").order("created_at",{ascending:false}).then(function(r){
   (r.data||[]).forEach(function(x){data.listings.push({id:x.id,ref:String(x.id).slice(0,6).toUpperCase(),mode:x.mode,type:x.type,place:x.place,city:x.city,area:x.area,rooms:x.rooms,floor:x.floor,price:+x.price,tags:x.tags||[],images:x.images||[],owner:x.owner})});
   buildFilters();render();
  });
 });
}
(function(){
 var go=function(){
  if(!Array.isArray(data.listings))data.listings=[];
  syncMode();applyLang();initAuth();
 };
 fetch("listings.json",{cache:"no-cache"}).then(function(r){return r.json()}).then(function(d){data=d;go()}).catch(go);
})();
})();
