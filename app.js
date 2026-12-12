(function(){
"use strict";
  var T = {
    en: {
      brandSub: 'Real estate', h1: 'Properties for rent and sale',
      lede: 'Apartments, houses, offices and land across North Macedonia.',
      rent: 'Rent', sale: 'Sale', city: 'City', allCities: 'All cities', type: 'Property type', allTypes: 'All types',
      sort: 'Sort by', sortDef: 'Featured', sortLow: 'Price: low to high', sortHigh: 'Price: high to low', sortArea: 'Largest area',
      results: 'Results', area: 'Area', rooms: 'Rooms', floor: 'Floor', ground: 'Ground floor', m2: 'm²',
      perMonth: 'per month', perM2: 'per m²', empty: 'No properties match these filters.', reset: 'Clear filters',
      ctaH: 'Have a property to rent or sell?', ctaP: 'Contact us with the address, area and your asking price.',
      phone: 'Phone', email: 'Email', hours: 'Hours', hoursV: 'Mon–Fri 09:00–17:00, Sat 09:00–13:00',
      copy: 'Copy', copied: 'Copied', note: 'Listings shown are examples for demonstration only.', langLabel: 'Language',
      cities: { skopje: 'Skopje', tetovo: 'Tetovo', gostivar: 'Gostivar', ohrid: 'Ohrid' },
      places: { skCentar: 'Centar, Skopje', skKarposh: 'Karposh, Skopje', skAerodrom: 'Aerodrom, Skopje', skGjorce: 'Gjorče Petrov, Skopje', skCair: 'Čair, Skopje', tetovo: 'Tetovo', gostivar: 'Gostivar', ohrid: 'Ohrid' },
      types: { apartment: 'Apartment', house: 'House', office: 'Office', shop: 'Commercial space', land: 'Land plot' },
      tags: { furnished: 'Furnished', elevator: 'Elevator', heating: 'Central heating', parking: 'Parking', ac: 'Air conditioning', balcony: 'Balcony', garage: 'Garage', garden: 'Garden', lake: 'Lake view', plan: 'Urban plan' }
    },
    ar: {
      brandSub: 'عقارات', h1: 'عقارات للإيجار والبيع',
      lede: 'شقق ومنازل ومكاتب وأراضٍ في جميع أنحاء مقدونيا الشمالية.',
      rent: 'للإيجار', sale: 'للبيع', city: 'المدينة', allCities: 'كل المدن', type: 'نوع العقار', allTypes: 'كل الأنواع',
      sort: 'الترتيب', sortDef: 'المميزة', sortLow: 'السعر: من الأقل إلى الأعلى', sortHigh: 'السعر: من الأعلى إلى الأقل', sortArea: 'الأكبر مساحة',
      results: 'النتائج', area: 'المساحة', rooms: 'الغرف', floor: 'الطابق', ground: 'الطابق الأرضي', m2: 'م²',
      perMonth: 'شهرياً', perM2: 'للمتر المربع', empty: 'لا توجد عقارات تطابق هذه الخيارات.', reset: 'مسح التصفية',
      ctaH: 'هل لديك عقار للإيجار أو للبيع؟', ctaP: 'تواصل معنا وزوّدنا بالعنوان والمساحة والسعر المطلوب.',
      phone: 'الهاتف', email: 'البريد الإلكتروني', hours: 'ساعات العمل', hoursV: 'الإثنين–الجمعة 09:00–17:00، السبت 09:00–13:00',
      copy: 'نسخ', copied: 'تم النسخ', note: 'العقارات المعروضة أمثلة للتوضيح فقط.', langLabel: 'اللغة',
      cities: { skopje: 'سكوبيي', tetovo: 'تيتوفو', gostivar: 'غوستيفار', ohrid: 'أوهريد' },
      places: { skCentar: 'سنتار، سكوبيي', skKarposh: 'كاربوش، سكوبيي', skAerodrom: 'إيروبدروم، سكوبيي', skGjorce: 'غيورتشه بيتروف، سكوبيي', skCair: 'تشاير، سكوبيي', tetovo: 'تيتوفو', gostivar: 'غوستيفار', ohrid: 'أوهريد' },
      types: { apartment: 'شقة', house: 'منزل', office: 'مكتب', shop: 'محل تجاري', land: 'قطعة أرض' },
      tags: { furnished: 'مفروش', elevator: 'مصعد', heating: 'تدفئة مركزية', parking: 'موقف سيارات', ac: 'تكييف', balcony: 'شرفة', garage: 'كراج', garden: 'حديقة', lake: 'إطلالة على البحيرة', plan: 'مخطط عمراني' }
    },
    sq: {
      brandSub: 'Pasuri të patundshme', h1: 'Prona me qira dhe në shitje',
      lede: 'Apartamente, shtëpi, zyra dhe tokë në të gjithë Maqedoninë e Veriut.',
      rent: 'Me qira', sale: 'Në shitje', city: 'Qyteti', allCities: 'Të gjitha qytetet', type: 'Lloji i pronës', allTypes: 'Të gjitha llojet',
      sort: 'Rendit sipas', sortDef: 'Të zgjedhura', sortLow: 'Çmimi: nga më i ulëti', sortHigh: 'Çmimi: nga më i larti', sortArea: 'Sipërfaqja më e madhe',
      results: 'Rezultate', area: 'Sipërfaqja', rooms: 'Dhoma', floor: 'Kati', ground: 'Përdhesa', m2: 'm²',
      perMonth: 'në muaj', perM2: 'për m²', empty: 'Asnjë pronë nuk përputhet me këto filtra.', reset: 'Pastro filtrat',
      ctaH: 'Keni një pronë për qira ose shitje?', ctaP: 'Na kontaktoni me adresën, sipërfaqen dhe çmimin që kërkoni.',
      phone: 'Telefoni', email: 'Email', hours: 'Orari', hoursV: 'E hënë–e premte 09:00–17:00, e shtunë 09:00–13:00',
      copy: 'Kopjo', copied: 'U kopjua', note: 'Njoftimet e shfaqura janë vetëm shembuj për demonstrim.', langLabel: 'Gjuha',
      cities: { skopje: 'Shkup', tetovo: 'Tetovë', gostivar: 'Gostivar', ohrid: 'Ohër' },
      places: { skCentar: 'Qendër, Shkup', skKarposh: 'Karposh, Shkup', skAerodrom: 'Aerodrom, Shkup', skGjorce: 'Gjorçe Petrov, Shkup', skCair: 'Çair, Shkup', tetovo: 'Tetovë', gostivar: 'Gostivar', ohrid: 'Ohër' },
      types: { apartment: 'Apartament', house: 'Shtëpi', office: 'Zyrë', shop: 'Lokal tregtar', land: 'Parcelë' },
      tags: { furnished: 'E mobiluar', elevator: 'Ashensor', heating: 'Ngrohje qendrore', parking: 'Parkim', ac: 'Klimë', balcony: 'Ballkon', garage: 'Garazh', garden: 'Kopsht', lake: 'Pamje nga liqeni', plan: 'Plan urbanistik' }
    },
    mk: {
      brandSub: 'Недвижности', h1: 'Недвижности за изнајмување и продажба',
      lede: 'Станови, куќи, канцеларии и земјиште низ Северна Македонија.',
      rent: 'Изнајмување', sale: 'Продажба', city: 'Град', allCities: 'Сите градови', type: 'Вид на недвижност', allTypes: 'Сите видови',
      sort: 'Подреди по', sortDef: 'Издвоени', sortLow: 'Цена: од најниска', sortHigh: 'Цена: од највисока', sortArea: 'Најголема површина',
      results: 'Резултати', area: 'Површина', rooms: 'Соби', floor: 'Кат', ground: 'Приземје', m2: 'м²',
      perMonth: 'месечно', perM2: 'по м²', empty: 'Нема недвижности што одговараат на филтрите.', reset: 'Исчисти филтри',
      ctaH: 'Имате недвижност за изнајмување или продажба?', ctaP: 'Контактирајте нè со адреса, површина и бараната цена.',
      phone: 'Телефон', email: 'Е-пошта', hours: 'Работно време', hoursV: 'Пон–пет 09:00–17:00, сабота 09:00–13:00',
      copy: 'Копирај', copied: 'Копирано', note: 'Огласите се само примери за демонстрација.', langLabel: 'Јазик',
      cities: { skopje: 'Скопје', tetovo: 'Тетово', gostivar: 'Гостивар', ohrid: 'Охрид' },
      places: { skCentar: 'Центар, Скопје', skKarposh: 'Карпош, Скопје', skAerodrom: 'Аеродром, Скопје', skGjorce: 'Ѓорче Петров, Скопје', skCair: 'Чаир, Скопје', tetovo: 'Тетово', gostivar: 'Гостивар', ohrid: 'Охрид' },
      types: { apartment: 'Стан', house: 'Куќа', office: 'Канцеларија', shop: 'Деловен простор', land: 'Парцела' },
      tags: { furnished: 'Мебелиран', elevator: 'Лифт', heating: 'Централно греење', parking: 'Паркинг', ac: 'Клима', balcony: 'Балкон', garage: 'Гаража', garden: 'Градина', lake: 'Поглед кон езерото', plan: 'Урбанистички план' }
    }
  };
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
var isAdmin=function(){return location.hash==="#admin"};
var esc=function(x){return String(x).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})};
var cityOf=function(pl){return pl.indexOf("sk")===0?"skopje":pl};
function saveLocal(){try{localStorage.setItem("dom_local",JSON.stringify(data.listings))}catch(e){}}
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
 var t=T[lang],sp=['<div><dt class="up">'+t.area+"</dt><dd>"+p.area+" "+t.m2+"</dd></div>"];
 if(p.rooms)sp.push('<div><dt class="up">'+t.rooms+"</dt><dd>"+p.rooms+"</dd></div>");
 if(p.floor)sp.push('<div><dt class="up">'+t.floor+"</dt><dd>"+(p.floor==="ground"?t.ground:'<span dir="ltr">'+p.floor[0]+"/"+p.floor[1]+"</span>")+"</dd></div>");
 var pr="<strong><bdi>"+fmt.format(p.price)+"</bdi></strong>"+(p.mode==="rent"?'<span class="sfx">'+t.perMonth+"</span>":'<span class="sfx"><bdi>'+fmt.format(Math.round(p.price/p.area))+"</bdi> "+t.perM2+"</span>");
 return'<article class="card"><div class="glyph"><svg viewBox="0 0 120 80" preserveAspectRatio="xMidYMid meet" aria-hidden="true">'+G[p.type]()+GROUND+'</svg><span class="badge up">'+(p.mode==="rent"?t.rent:t.sale)+'</span><span class="ref" dir="ltr">DOM-'+esc(p.id)+'</span></div><div class="cbody"><p class="loc">'+t.places[p.place]+'</p><h2 class="ctitle">'+t.types[p.type]+'</h2><dl class="specs">'+sp.join("")+'</dl><ul class="tags">'+(p.tags||[]).map(function(k){return"<li>"+t.tags[k]+"</li>"}).join("")+'</ul></div><div class="price">'+pr+"</div></article>";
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
function admin(){
 var t=T[lang],a=isAdmin(),box=$("#admin");box.hidden=!a;
 if(!a)return;
 var rc=data.listings.filter(function(p){return p.mode==="rent"}).length,pv=[$("#a_m")&&$("#a_m").value,$("#a_p")&&$("#a_p").value,$("#a_k")&&$("#a_k").value];
 box.innerHTML='<h2>'+t.dash+'</h2><div class="st"><div><b>'+data.listings.length+"</b>"+t.tot+"</div><div><b>"+rc+"</b>"+t.rent+"</div><div><b>"+(data.listings.length-rc)+"</b>"+t.sale+'</div></div><div class="af"><select id="a_m"></select><select id="a_k"></select><select id="a_p"></select><input id="a_pr" type="number" min="0" placeholder="'+t.priceIn+'"><input id="a_a" type="number" min="0" placeholder="'+t.areaIn+'"><input id="a_r" type="number" min="0" placeholder="'+t.roomsIn+'"><button class="btn fill" id="a_s">'+t.add+'</button></div><div id="a_t"></div><p class="hint">'+t.hint+'</p><div class="af"><button class="btn" id="a_e">'+t.exp+'</button><button class="btn" id="a_x">'+t.rst+'</button><button class="btn" id="a_b">'+t.site+"</button></div><div>"+data.listings.map(function(p){return'<div class="arow"><span>'+esc(t.types[p.type])+" — "+esc(t.places[p.place])+" · "+(p.mode==="rent"?t.rent:t.sale)+" · €"+p.price+'</span><button data-del="'+esc(p.id)+'">'+t.del+"</button></div>"}).join("")+"</div>";
 fill($("#a_m"),[["rent",t.rent],["sale",t.sale]],pv[0]||"rent");
 fill($("#a_k"),Object.keys(t.types).map(function(k){return[k,t.types[k]]}),pv[2]||"apartment");
 fill($("#a_p"),Object.keys(t.places).map(function(k){return[k,t.places[k]]}),pv[1]||"skCentar");
}
function applyLang(){
 var t=T[lang],de=document.documentElement;de.lang=lang;de.dir=lang==="ar"?"rtl":"ltr";
 $$("[data-i18n]").forEach(function(el){el.textContent=t[el.getAttribute("data-i18n")]});
 $("#lang").setAttribute("aria-label",t.langLabel);
 $$("[data-lang]").forEach(function(b){b.setAttribute("aria-pressed",String(b.getAttribute("data-lang")===lang))});
 try{localStorage.setItem("dom-lang",lang)}catch(e){}
 buildFilters();render();contact();admin();
}
function syncMode(){app.setAttribute("data-mode",mode);$$("[data-set-mode]").forEach(function(b){b.setAttribute("aria-pressed",String(b.getAttribute("data-set-mode")===mode))})}
function flash(m){var e=$("#a_t");if(e)e.textContent=m}
document.addEventListener("click",function(e){
 var b=e.target.closest("button");if(!b)return;var t=T[lang];
 if(b.dataset.lang){lang=b.dataset.lang;applyLang()}
 else if(b.dataset.setMode){mode=b.dataset.setMode;syncMode();buildFilters();render();history.replaceState(null,"","#"+mode)}
 else if(b.hasAttribute("data-reset")){city="all";type="all";sort="def";buildFilters();render()}
 else if(b.dataset.copy){var v=document.getElementById(b.dataset.copy).textContent;try{navigator.clipboard.writeText(v)}catch(x){}b.textContent=t.copied;setTimeout(function(){b.textContent=t.copy},1500)}
 else if(b.id==="a_s"){
  var pl=$("#a_p").value,o={id:"L"+Date.now(),mode:$("#a_m").value,type:$("#a_k").value,place:pl,city:cityOf(pl),area:+$("#a_a").value||0,price:+$("#a_pr").value||0,tags:[]};
  var r=+$("#a_r").value;if(r)o.rooms=r;
  if(!o.price||!o.area){flash(t.need);return}
  data.listings.push(o);saveLocal();buildFilters();render();admin();flash(t.saved);
 }
 else if(b.dataset.del){data.listings=data.listings.filter(function(p){return p.id!==b.dataset.del});saveLocal();buildFilters();render();admin()}
 else if(b.id==="a_e"){var bl=new Blob([JSON.stringify(data,null,1)],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(bl);a.download="listings.json";document.body.appendChild(a);a.click();a.remove()}
 else if(b.id==="a_x"){try{localStorage.removeItem("dom_local")}catch(x){}location.reload()}
 else if(b.id==="a_b"){location.hash=mode}
});
$("#f-city").onchange=function(){city=this.value;render()};
$("#f-type").onchange=function(){type=this.value;render()};
$("#f-sort").onchange=function(){sort=this.value;render()};
window.addEventListener("hashchange",function(){var h=hm();if(h&&h!==mode){mode=h;syncMode();buildFilters();render()}admin()});
(function(){
 var go=function(){
  if(!Array.isArray(data.listings))data.listings=[];
  try{var l=JSON.parse(localStorage.getItem("dom_local"));if(Array.isArray(l))data.listings=l}catch(e){}
  syncMode();applyLang();
 };
 fetch("listings.json",{cache:"no-cache"}).then(function(r){return r.json()}).then(function(d){data=d;go()}).catch(go);
})();
})();
