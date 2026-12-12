const L={
ar:{dash:"لوحة التحكم",site:"الموقع",add:"إضافة عقار",price:"السعر €",rooms:"غرف",area:"م²",del:"حذف",inq:"الاستفسارات",tot:"إجمالي العقارات",ni:"لا توجد استفسارات.",seed:"تحميل العقارات التجريبية",saved:"تم الحفظ ✓",err:"تعذر الحفظ",dir:"rtl",name:"العربية",h:"عقارات للبيع والإيجار في مقدونيا",s:"شقق، منازل، مكاتب وأراضٍ في سكوبيه وأوهريد وجميع المدن",all:"الكل",rent:"إيجار",sale:"بيع",city:"كل المدن",kind:"كل الأنواع",beds:"غرف",mo:"/ شهر",ask:"استفسار",c:"تواصل معنا",n:"الاسم",ph:"الهاتف أو البريد",ms:"رسالتك",send:"إرسال",ok:"شكرًا! سنتواصل معك قريبًا.",none:"لا توجد نتائج مطابقة.",f:"العقارات المعروضة أمثلة توضيحية فقط.",cities:["سكوبيه","أوهريد","بيتولا","تيتوفو","ستروغا","كومانوفو"],kinds:["شقة","منزل","مكتب","أرض"]},
en:{dash:"Dashboard",site:"Website",add:"Add listing",price:"Price €",rooms:"Rooms",area:"m²",del:"Delete",inq:"Inquiries",tot:"Total listings",ni:"No inquiries yet.",seed:"Load sample listings",saved:"Saved ✓",err:"Could not save",dir:"ltr",name:"English",h:"Property for Rent & Sale in North Macedonia",s:"Apartments, houses, offices and land in Skopje, Ohrid and beyond",all:"All",rent:"Rent",sale:"Sale",city:"All cities",kind:"All types",beds:"rooms",mo:"/ month",ask:"Inquire",c:"Contact us",n:"Name",ph:"Phone or email",ms:"Your message",send:"Send",ok:"Thank you! We will be in touch soon.",none:"No matching listings.",f:"Listings shown are illustrative samples only.",cities:["Skopje","Ohrid","Bitola","Tetovo","Struga","Kumanovo"],kinds:["Apartment","House","Office","Land"]},
mk:{dash:"Контролна табла",site:"Страница",add:"Додади оглас",price:"Цена €",rooms:"Соби",area:"м²",del:"Избриши",inq:"Барања",tot:"Вкупно огласи",ni:"Нема барања.",seed:"Вчитај примери",saved:"Зачувано ✓",err:"Не може да се зачува",dir:"ltr",name:"Македонски",h:"Недвижности за изнајмување и продажба во Македонија",s:"Станови, куќи, канцеларии и земјиште во Скопје, Охрид и пошироко",all:"Сите",rent:"Изнајмување",sale:"Продажба",city:"Сите градови",kind:"Сите типови",beds:"соби",mo:"/ месечно",ask:"Информации",c:"Контакт",n:"Име",ph:"Телефон или е-пошта",ms:"Вашата порака",send:"Испрати",ok:"Благодариме! Наскоро ќе ве контактираме.",none:"Нема резултати.",f:"Прикажаните огласи се само илустративни примери.",cities:["Скопје","Охрид","Битола","Тетово","Струга","Куманово"],kinds:["Стан","Куќа","Канцеларија","Земјиште"]},
sq:{dash:"Paneli",site:"Faqja",add:"Shto njoftim",price:"Çmimi €",rooms:"Dhoma",area:"m²",del:"Fshi",inq:"Pyetjet",tot:"Njoftime gjithsej",ni:"Asnjë pyetje.",seed:"Ngarko shembuj",saved:"U ruajt ✓",err:"Nuk u ruajt",dir:"ltr",name:"Shqip",h:"Prona me qira dhe në shitje në Maqedoninë e Veriut",s:"Banesa, shtëpi, zyra dhe toka në Shkup, Ohër e më gjerë",all:"Të gjitha",rent:"Me qira",sale:"Në shitje",city:"Të gjitha qytetet",kind:"Të gjitha llojet",beds:"dhoma",mo:"/ muaj",ask:"Pyet",c:"Na kontaktoni",n:"Emri",ph:"Telefoni ose emaili",ms:"Mesazhi juaj",send:"Dërgo",ok:"Faleminderit! Do t’ju kontaktojmë së shpejti.",none:"Nuk ka rezultate.",f:"Njoftimet e shfaqura janë vetëm shembuj ilustrues.",cities:["Shkup","Ohër","Manastir","Tetovë","Strugë","Kumanovë"],kinds:["Banesë","Shtëpi","Zyrë","Tokë"]}
};
const I=["🏢","🏡","🏬","🌳"];
const X={
ar:{exp:"تنزيل listings.json",rst:"إعادة النسخة المنشورة",hint:"التعديلات هنا تظهر على جهازك فقط. نزّل listings.json وارفعه إلى GitHub لنشرها للجميع.",nocfg:"لم يتم ضبط واتساب أو البريد بعد في ملف listings.json"},
en:{exp:"Download listings.json",rst:"Reset to published",hint:"Changes here only show on your device. Download listings.json and upload it to GitHub to publish for everyone.",nocfg:"WhatsApp or email is not set yet in listings.json"},
mk:{exp:"Преземи listings.json",rst:"Врати објавено",hint:"Промените се гледаат само на вашиот уред. Преземете listings.json и качете го на GitHub за да се објави.",nocfg:"WhatsApp или е-пошта не е поставена во listings.json"},
sq:{exp:"Shkarko listings.json",rst:"Rivendos të publikuarat",hint:"Ndryshimet shihen vetëm në pajisjen tuaj. Shkarkoni listings.json dhe ngarkojeni në GitHub për ta publikuar.",nocfg:"WhatsApp ose emaili nuk është caktuar në listings.json"}};
for(const k in X)Object.assign(L[k],X[k]);
const $=i=>document.getElementById(i);
const fmt=n=>(+n).toLocaleString("en-US");
const esc=x=>String(x).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let lang="ar",mode="all",data={contact:{},listings:[]};
try{lang=localStorage.getItem("mk_lang")||"ar";if(!L[lang])lang="ar"}catch(e){}
const isAdmin=()=>location.hash==="#admin";
const saveLocal=()=>{try{localStorage.setItem("mk_local",JSON.stringify(data.listings))}catch(e){}};
function opts(a,all){return(all?`<option value="">${all}</option>`:"")+a.map((x,i)=>`<option value="${i}">${esc(x)}</option>`).join("")}
function ui(){
 const t=L[lang];
 document.documentElement.lang=lang;document.documentElement.dir=t.dir;
 try{localStorage.setItem("mk_lang",lang)}catch(e){}
 $("t_h").textContent=t.h;$("t_s").textContent=t.s;$("t_c").textContent=t.c;$("t_f").textContent=t.f;
 $("n").placeholder=t.n;$("ph").placeholder=t.ph;$("ms").placeholder=t.ms;$("send").textContent=t.send;$("ok").textContent="";
 $("langs").innerHTML=Object.keys(L).map(k=>`<button class="${k===lang?"on":""}" data-l="${k}">${L[k].name}</button>`).join("");
 $("tabs").innerHTML=[["all",t.all],["rent",t.rent],["sale",t.sale]].map(a=>`<button class="${a[0]===mode?"on":""}" data-m="${a[0]}">${a[1]}</button>`).join("");
 const cv=$("city").value,kv=$("kind").value;
 $("city").innerHTML=opts(t.cities,t.city);$("kind").innerHTML=opts(t.kinds,t.kind);
 $("city").value=cv;$("kind").value=kv;
 draw();
}
function draw(){
 const t=L[lang],c=$("city").value,k=$("kind").value;
 const r=data.listings.filter(d=>(mode==="all"||d.mode===mode)&&(c===""||d.city==c)&&(k===""||d.kind==k));
 $("grid").innerHTML=r.map(d=>`<div class="c"><div class="im">${I[d.kind]||"🏠"}</div><div class="b"><span class="tag">${d.mode==="rent"?t.rent:t.sale}</span><h3>${esc(t.kinds[d.kind])} — ${esc(t.cities[d.city])}</h3><div class="m">${d.rooms?d.rooms+" "+t.beds:""}${d.rooms&&d.area?" · ":""}${d.area?d.area+" m²":""}</div><div class="p">€${fmt(d.price)} ${d.mode==="rent"?t.mo:""}</div><button data-q="1">${t.ask}</button></div></div>`).join("");
 $("none").hidden=r.length>0;$("none").textContent=t.none;
 dashUI();
}
function dashUI(){
 const t=L[lang],a=isAdmin();
 $("pub").style.display=a?"none":"block";$("dash").style.display=a?"block":"none";
 $("dbtn").style.display=a?"inline-block":"none";$("dbtn").textContent="🌐 "+t.site;
 if(!a)return;
 $("d_h").textContent=t.dash;
 const rc=data.listings.filter(x=>x.mode==="rent").length;
 $("stats").innerHTML=`<div><b>${data.listings.length}</b>${t.tot}</div><div><b>${rc}</b>${t.rent}</div><div><b>${data.listings.length-rc}</b>${t.sale}</div>`;
 const m=$("a_m"),pv=[m.value,$("a_c").value,$("a_k").value];
 m.innerHTML=`<option value="rent">${t.rent}</option><option value="sale">${t.sale}</option>`;
 $("a_c").innerHTML=opts(t.cities);$("a_k").innerHTML=opts(t.kinds);
 if(pv[0])m.value=pv[0];if(pv[1])$("a_c").value=pv[1];if(pv[2])$("a_k").value=pv[2];
 $("a_p").placeholder=t.price;$("a_r").placeholder=t.rooms;$("a_a").placeholder=t.area;$("a_s").textContent=t.add;
 $("a_e").textContent=t.exp;$("a_x").textContent=t.rst;$("a_h").textContent=t.hint;
 $("a_l").innerHTML=data.listings.map(d=>`<div class="row"><span>${esc(t.kinds[d.kind])} — ${esc(t.cities[d.city])} · ${d.mode==="rent"?t.rent:t.sale} · €${fmt(d.price)}</span><button data-del="${esc(d.id)}">${t.del}</button></div>`).join("");
}
function flash(m){$("a_t").textContent=m}
function download(){
 const b=new Blob([JSON.stringify(data,null,1)],{type:"application/json"}),a=document.createElement("a");
 a.href=URL.createObjectURL(b);a.download="listings.json";document.body.appendChild(a);a.click();a.remove();
}
document.addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b)return;const t=L[lang];
 if(b.dataset.l){lang=b.dataset.l;ui()}
 else if(b.dataset.m){mode=b.dataset.m;ui()}
 else if(b.dataset.q){$("ms").focus();$("ms").scrollIntoView({behavior:"smooth",block:"center"})}
 else if(b.id==="dbtn"){location.hash=""}
 else if(b.id==="a_s"){
  const o={id:"l"+Date.now(),mode:$("a_m").value,city:+$("a_c").value,kind:+$("a_k").value,price:+$("a_p").value||0,rooms:+$("a_r").value||0,area:+$("a_a").value||0};
  if(!o.price){flash(t.price+" ?");$("a_p").focus();return}
  data.listings.push(o);saveLocal();$("a_p").value=$("a_r").value=$("a_a").value="";flash(t.saved);draw();
 }
 else if(b.dataset.del){data.listings=data.listings.filter(x=>x.id!==b.dataset.del);saveLocal();draw()}
 else if(b.id==="a_e")download();
 else if(b.id==="a_x"){try{localStorage.removeItem("mk_local")}catch(x){}location.reload()}
 else if(b.id==="send"){
  const m=$("ms").value.trim();if(!m)return;
  const txt=$("n").value+" | "+$("ph").value+"\n"+m,c=data.contact||{};
  if(c.whatsapp)window.open("https://wa.me/"+String(c.whatsapp).replace(/\D/g,"")+"?text="+encodeURIComponent(txt),"_blank","noopener");
  else if(c.email)location.href="mailto:"+c.email+"?subject="+encodeURIComponent("Makedonia Estate")+"&body="+encodeURIComponent(txt);
  else{$("ok").textContent=t.nocfg;return}
  $("ok").textContent=t.ok;
 }
});
$("city").onchange=$("kind").onchange=draw;
window.addEventListener("hashchange",dashUI);
(async()=>{
 try{const r=await fetch("listings.json",{cache:"no-cache"});data=await r.json()}catch(e){}
 try{const l=JSON.parse(localStorage.getItem("mk_local"));if(Array.isArray(l))data.listings=l}catch(e){}
 if(!Array.isArray(data.listings))data.listings=[];
 ui();
})();
