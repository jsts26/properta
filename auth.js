(function(){
"use strict";
var U={
ar:{login:"تسجيل الدخول",logout:"خروج",account:"حسابي",email:"البريد الإلكتروني",pass:"كلمة السر (6 أحرف على الأقل)",name:"الاسم",phone:"الهاتف",signin:"دخول",signup:"إنشاء حساب",iam:"أريد أن أكون",buyer:"مشترٍ / مستأجر",seller:"بائع / مؤجّر",admin:"الإدارة",favs:"المفضلة",myinq:"استفساراتي",mylist:"عقاراتي",add:"إضافة عقار",recv:"الاستفسارات الواردة",review:"المراجعة",allinq:"كل الاستفسارات",pending:"بانتظار الموافقة",approved:"منشور",rejected:"مرفوض",submit:"إرسال للمراجعة",submitted:"تم الإرسال، سيُنشر بعد موافقة الإدارة ✓",msg:"رسالتك",send:"إرسال",sent:"تم إرسال استفسارك ✓",nocfg:"لم يُربط الموقع بـ Supabase بعد (راجع config.js).",err:"حدث خطأ",approve:"موافقة",reject:"رفض",del:"حذف",none:"لا يوجد شيء هنا.",check:"تم إنشاء الحساب. تحقق من بريدك لتأكيده ثم سجّل الدخول.",contact:"استفسار",photos:"الصور (حتى 4)",addPh:"إضافة صور",home:"الموقع",price:"السعر €",area:"المساحة م²",rooms:"الغرف",mode:"النوع",type:"نوع العقار",place:"الموقع",tags:"المزايا",no_acc:"ليس لديك حساب؟",has_acc:"لديك حساب؟"},
en:{login:"Sign in",logout:"Sign out",account:"My account",email:"Email",pass:"Password (min. 6 characters)",name:"Name",phone:"Phone",signin:"Sign in",signup:"Create account",iam:"I want to be a",buyer:"Buyer / tenant",seller:"Seller / landlord",admin:"Admin",favs:"Favorites",myinq:"My inquiries",mylist:"My listings",add:"Add listing",recv:"Received inquiries",review:"Review",allinq:"All inquiries",pending:"Pending approval",approved:"Published",rejected:"Rejected",submit:"Submit for review",submitted:"Sent. It will be published after admin approval ✓",msg:"Your message",send:"Send",sent:"Inquiry sent ✓",nocfg:"The site is not connected to Supabase yet (see config.js).",err:"Error",approve:"Approve",reject:"Reject",del:"Delete",none:"Nothing here yet.",check:"Account created. Check your email to confirm it, then sign in.",contact:"Inquire",photos:"Photos (up to 4)",addPh:"Add photos",home:"Website",price:"Price €",area:"Area m²",rooms:"Rooms",mode:"Mode",type:"Type",place:"Location",tags:"Features",no_acc:"No account?",has_acc:"Have an account?"},
mk:{login:"Најава",logout:"Одјава",account:"Мој профил",email:"Е-пошта",pass:"Лозинка (мин. 6 знаци)",name:"Име",phone:"Телефон",signin:"Најави се",signup:"Создади профил",iam:"Сакам да бидам",buyer:"Купувач / закупец",seller:"Продавач / закуподавец",admin:"Администратор",favs:"Омилени",myinq:"Мои барања",mylist:"Мои огласи",add:"Додади оглас",recv:"Добиени барања",review:"Преглед",allinq:"Сите барања",pending:"Чека одобрување",approved:"Објавен",rejected:"Одбиен",submit:"Испрати на преглед",submitted:"Испратено. Ќе биде објавено по одобрување ✓",msg:"Вашата порака",send:"Испрати",sent:"Барањето е испратено ✓",nocfg:"Страницата сè уште не е поврзана со Supabase (config.js).",err:"Грешка",approve:"Одобри",reject:"Одбиј",del:"Избриши",none:"Засега нема ништо.",check:"Профилот е создаден. Потврдете ја е-поштата, па најавете се.",contact:"Барање",photos:"Слики (до 4)",addPh:"Додади слики",home:"Страница",price:"Цена €",area:"Површина м²",rooms:"Соби",mode:"Вид",type:"Тип",place:"Локација",tags:"Карактеристики",no_acc:"Немате профил?",has_acc:"Имате профил?"},
sq:{login:"Hyr",logout:"Dil",account:"Llogaria ime",email:"Email",pass:"Fjalëkalimi (min. 6 karaktere)",name:"Emri",phone:"Telefoni",signin:"Hyr",signup:"Krijo llogari",iam:"Dua të jem",buyer:"Blerës / qiramarrës",seller:"Shitës / qiradhënës",admin:"Administrator",favs:"Të preferuarat",myinq:"Pyetjet e mia",mylist:"Njoftimet e mia",add:"Shto njoftim",recv:"Pyetjet e marra",review:"Shqyrtim",allinq:"Të gjitha pyetjet",pending:"Në pritje të miratimit",approved:"Publikuar",rejected:"Refuzuar",submit:"Dërgo për shqyrtim",submitted:"U dërgua. Do të publikohet pas miratimit ✓",msg:"Mesazhi juaj",send:"Dërgo",sent:"Pyetja u dërgua ✓",nocfg:"Faqja ende nuk është lidhur me Supabase (config.js).",err:"Gabim",approve:"Mirato",reject:"Refuzo",del:"Fshi",none:"Ende asgjë këtu.",check:"Llogaria u krijua. Konfirmoni emailin, pastaj hyni.",contact:"Pyet",photos:"Foto (deri në 4)",addPh:"Shto foto",home:"Faqja",price:"Çmimi €",area:"Sipërfaqja m²",rooms:"Dhoma",mode:"Lloji",type:"Tipi",place:"Vendndodhja",tags:"Veçoritë",no_acc:"Nuk keni llogari?",has_acc:"Keni llogari?"}};
var A=window.Auth={U:U,client:null,user:null,role:null,name:"",favs:{}};
A.str=function(){return U[document.documentElement.lang]||U.en};
A.set=async function(u){
 A.user=u||null;A.role=null;A.name="";A.favs={};
 if(!u)return;
 var p=await A.client.from("profiles").select("role,name").eq("id",u.id).maybeSingle();
 A.role=(p.data&&p.data.role)||"buyer";A.name=(p.data&&p.data.name)||"";
 var f=await A.client.from("favorites").select("listing_id");
 (f.data||[]).forEach(function(r){A.favs[r.listing_id]=1});
};
A.init=async function(){
 if(!window.SB||!SB.url||!SB.key||!window.supabase)return false;
 A.client=window.supabase.createClient(SB.url,SB.key);
 var s=await A.client.auth.getSession();
 await A.set(s.data&&s.data.session&&s.data.session.user);
 A.client.auth.onAuthStateChange(function(ev,sess){
  setTimeout(function(){A.set(sess&&sess.user).then(function(){document.dispatchEvent(new Event("authchange"))})},0);
 });
 return true;
};
})();
