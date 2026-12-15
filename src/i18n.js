export const LANGUAGES = [
  { code: 'mk', label: 'Македонски', dir: 'ltr', intl: 'mk-MK' },
  { code: 'sq', label: 'Shqip', dir: 'ltr', intl: 'sq-AL' },
  { code: 'en', label: 'English', dir: 'ltr', intl: 'en-GB' },
  { code: 'ar', label: 'العربية', dir: 'rtl', intl: 'ar-EG' },
];

export const translations = {
  mk: {
    nav: { home: 'Дома', rent: 'Изнајмување', sale: 'Продажба', agencies: 'Агенции', contact: 'Контакт', signIn: 'Најава', post: 'Објави оглас' },
    hero: {
      badge: 'Платформа за недвижности со вештачка интелигенција',
      title: 'Го наоѓаш домот во Северна Македонија',
      subtitle: 'Станови, куќи, канцеларии и плацеви — проверени огласи од агенции и приватни сопственици.',
    },
    search: {
      rent: 'Изнајмување', buy: 'Купување',
      city: 'Град', allCities: 'Сите градови',
      type: 'Тип на недвижност', allTypes: 'Сите типови',
      minPrice: 'Мин. цена (€)', maxPrice: 'Макс. цена (€)',
      button: 'Пребарај',
    },
    types: { apartment: 'Стан', house: 'Куќа', office: 'Канцеларија', shop: 'Деловен простор', land: 'Плац' },
    cities: { skopje: 'Скопје', ohrid: 'Охрид', tetovo: 'Тетово', gostivar: 'Гостивар' },
    places: {
      karposh: 'Карпош, Скопје', centar: 'Центар, Скопје', gjorce: 'Ѓорче Петров, Скопје',
      ohridLake: 'Охрид, езеро', ohridTown: 'Охрид',
    },
    featured: { title: 'Избрани недвижности', subtitle: 'Рачно одбрани огласи од нашата платформа', viewAll: 'Види ги сите', results: 'пронјдени недвижности', empty: 'Нема недвижности според овие критериуми.', reset: 'Ресетирај филтри' },
    card: { perMonth: 'месечно', rooms: 'соби', area: 'м²', verified: 'Проверено' },
    citiesSection: { title: 'Популарни градови', subtitle: 'Истражи го пазарот на недвижности низ Северна Македонија', properties: 'недвижности' },
    agenciesSection: {
      title: 'Агенции и сопственици', subtitle: 'Проверени партнери и приватни сопственици со докажана репутација',
      listings: 'огласи', agency: 'Агенција', owner: 'Сопственик',
    },
    stats: [
      { value: '1.200+', label: 'Проверени огласи' },
      { value: '45', label: 'Агенции' },
      { value: '4', label: 'Јазици' },
      { value: '24/7', label: 'Пребарување со АИ' },
    ],
    footer: {
      about: 'Properta Finder AI — модерен пазар за недвижности во Северна Македонија, со поддршка од вештачка интелигенција.',
      quickLinks: 'Брзи линкови', contact: 'Контакт', languages: 'Јазици',
      rights: 'Сите права задржани.', address: 'ул. Македонија 1, Скопје',
    },
    auth: {
      signin: 'Најава', signup: 'Регистрација', name: 'Име', email: 'Е-пошта', password: 'Пасворд (мин. 6)',
      create: 'Креирај сметка', noAccount: 'Немате сметка?', hasAccount: 'Имате сметка?',
      comingSoon: 'Најавата ќе биде овозможена во следната фаза од развојот. Вашите детали се зачувани само локално за оваа демо верзија.',
    },
    submit: {
      title: 'Објави оглас', titleField: 'Наслов на огласот', mode: 'Тип на трансакција', price: 'Цена (€)',
      area: 'Површина (м²)', bedrooms: 'Спални соби', description: 'Опис', phone: 'Телефон за контакт',
      photos: 'Фотографии (до 4)', addPhotos: 'Додади фотографии', submitBtn: 'Зачувај оглас', close: 'Затвори',
      doneTitle: 'Огласот е зачуван локално', doneBody: 'Огласот е зачуван само во вашиот прелистувач. Објавувањето ќе биде овозможено во следната фаза од развојот, кога ќе се поврзи базата со податоци.',
      errTitle: 'Насловот мора да има најмалку 5 букви.', errPrice: 'Внесете важечка цена.',
      errArea: 'Внесете важечка површина.', errDesc: 'Описот мора да има најмалку 20 букви.',
      errPhone: 'Внесете важечки телефонски број.',
    },
  },

  sq: {
    nav: { home: 'Kryefaqja', rent: 'Me qira', sale: 'Në shitje', agencies: 'Agencitë', contact: 'Kontakt', signIn: 'Hyr', post: 'Boto njoftim' },
    hero: {
      badge: 'Platforma e pasurive të patundshme me inteligjencë artificiale',
      title: 'Gjej shtëpinë tënde në Maqedoninë e Veriut',
      subtitle: 'Apartamente, shtëpi, zyra dhe toka — njoftime të verifikuara nga agencitë dhe pronarët privatë.',
    },
    search: {
      rent: 'Me qira', buy: 'Blerje',
      city: 'Qyteti', allCities: 'Të gjitha qytetet',
      type: 'Lloji i pronës', allTypes: 'Të gjitha llojet',
      minPrice: 'Çmimi min. (€)', maxPrice: 'Çmimi maks. (€)',
      button: 'Kërko',
    },
    types: { apartment: 'Apartament', house: 'Shtëpi', office: 'Zyrë', shop: 'Lokal tregtar', land: 'Tokë' },
    cities: { skopje: 'Shkup', ohrid: 'Ohër', tetovo: 'Tetovë', gostivar: 'Gostivar' },
    places: {
      karposh: 'Karposh, Shkup', centar: 'Qendër, Shkup', gjorce: 'Gjorçe Petrov, Shkup',
      ohridLake: 'Ohër, liqen', ohridTown: 'Ohër',
    },
    featured: { title: 'Prona të zgjedhura', subtitle: 'Njoftime të përziera me kujdes nga platforma jonë', viewAll: 'Shiko të gjitha', results: 'prona të gjetura', empty: 'Nuk ka prona sipas këtyre kritereve.', reset: 'Pastro filtrat' },
    card: { perMonth: 'në muaj', rooms: 'dhoma', area: 'm²', verified: 'Verifikuar' },
    citiesSection: { title: 'Qytetet popullore', subtitle: 'Eksploro tregun e pasurive të patundshme në Maqedoninë e Veriut', properties: 'prona' },
    agenciesSection: {
      title: 'Agencitë dhe pronarët', subtitle: 'Partnerë të verifikuar dhe pronarë privatë me reputacion të provuar',
      listings: 'njoftime', agency: 'Agenci', owner: 'Pronar',
    },
    stats: [
      { value: '1.200+', label: 'Njoftime të verifikuara' },
      { value: '45', label: 'Agencitë' },
      { value: '4', label: 'Gjuhët' },
      { value: '24/7', label: 'Kërkim me AI' },
    ],
    footer: {
      about: 'Properta Finder AI — treg modern i pasurive të patundshme në Maqedoninë e Veriut, i mbështetur nga inteligjenca artificiale.',
      quickLinks: 'Lidhje të shpejta', contact: 'Kontakt', languages: 'Gjuhët',
      rights: 'Të gjitha të drejtat e rezervuara.', address: 'Rr. Maqedonia 1, Shkup',
    },
    auth: {
      signin: 'Hyr', signup: 'Regjistrohu', name: 'Emri', email: 'Email', password: 'Fjalëkalimi (min. 6)',
      create: 'Krijo llogari', noAccount: 'Nuk kni llogari?', hasAccount: 'Keni llogari?',
      comingSoon: 'Hyrja do të aktivizohet në fazën tjetër të zhvillimit. Detajet tuaja ruhen vetëm lokalisht për këtë version demo.',
    },
    submit: {
      title: 'Boto njoftim', titleField: 'Titulli i njoftimit', mode: 'Lloji i transaksionit', price: 'Çmimi (€)',
      area: 'Sipërfaqja (m²)', bedrooms: 'Dhoma gjumi', description: 'Përshkrimi', phone: 'Telefoni i kontaktit',
      photos: 'Fotografi (deri në 4)', addPhotos: 'Shto foto', submitBtn: 'Ruaj njoftimin', close: 'Mbyll',
      doneTitle: 'Njoftimi u ruajt lokalisht', doneBody: 'Njoftimi u ruajt vetëm në shfletuesin tuaj. Publikimi do të aktivizohet në fazën tjetër të zhvillimit, kur të lidhet baza e të dhënave.',
      errTitle: 'Titulli duhet të ketë së paku 5 shkronja.', errPrice: 'Vendosni çmim të vlefshëm.',
      errArea: 'Vendosni sipërfaqe të vlefshme.', errDesc: 'Përshkrimi duhet të ketë së paku 20 shkronja.',
      errPhone: 'Vendosni numër telefoni të vlefshëm.',
    },
  },

  en: {
    nav: { home: 'Home', rent: 'Rent', sale: 'Buy', agencies: 'Agencies', contact: 'Contact', signIn: 'Sign in', post: 'List property' },
    hero: {
      badge: 'AI-powered real estate platform',
      title: 'Find your home in North Macedonia',
      subtitle: 'Apartments, houses, offices and land — verified listings from agencies and private owners.',
    },
    search: {
      rent: 'Rent', buy: 'Buy',
      city: 'City', allCities: 'All cities',
      type: 'Property type', allTypes: 'All types',
      minPrice: 'Min. price (€)', maxPrice: 'Max. price (€)',
      button: 'Search',
    },
    types: { apartment: 'Apartment', house: 'House', office: 'Office', shop: 'Commercial', land: 'Land' },
    cities: { skopje: 'Skopje', ohrid: 'Ohrid', tetovo: 'Tetovo', gostivar: 'Gostivar' },
    places: {
      karposh: 'Karposh, Skopje', centar: 'Centar, Skopje', gjorce: 'Gjorče Petrov, Skopje',
      ohridLake: 'Ohrid, lakefront', ohridTown: 'Ohrid',
    },
    featured: { title: 'Featured properties', subtitle: 'Hand-picked listings from across our platform', viewAll: 'View all', results: 'properties found', empty: 'No properties match these criteria.', reset: 'Clear filters' },
    card: { perMonth: 'per month', rooms: 'bedrooms', area: 'm²', verified: 'Verified' },
    citiesSection: { title: 'Popular cities', subtitle: 'Explore the real estate market across North Macedonia', properties: 'properties' },
    agenciesSection: {
      title: 'Agencies & owners', subtitle: 'Verified partners and private owners with a proven track record',
      listings: 'listings', agency: 'Agency', owner: 'Owner',
    },
    stats: [
      { value: '1,200+', label: 'Verified listings' },
      { value: '45', label: 'Agencies' },
      { value: '4', label: 'Languages' },
      { value: '24/7', label: 'AI-powered search' },
    ],
    footer: {
      about: 'Properta Finder AI — a modern real estate marketplace for North Macedonia, powered by artificial intelligence.',
      quickLinks: 'Quick links', contact: 'Contact', languages: 'Languages',
      rights: 'All rights reserved.', address: 'Makedonija St. 1, Skopje',
    },
    auth: {
      signin: 'Sign in', signup: 'Create account', name: 'Name', email: 'Email', password: 'Password (min. 6)',
      create: 'Create account', noAccount: "Don't have an account?", hasAccount: 'Already have an account?',
      comingSoon: 'Sign-in will be enabled in the next development stage. Your details are stored locally only in this preview build.',
    },
    submit: {
      title: 'List your property', titleField: 'Listing title', mode: 'Transaction type', price: 'Price (€)',
      area: 'Area (m²)', bedrooms: 'Bedrooms', description: 'Description', phone: 'Contact phone',
      photos: 'Photos (up to 4)', addPhotos: 'Add photos', submitBtn: 'Save listing', close: 'Close',
      doneTitle: 'Listing saved locally', doneBody: 'Your listing was saved in this browser only. Publishing will be enabled in the next development stage, once the database is connected.',
      errTitle: 'Title must be at least 5 characters.', errPrice: 'Enter a valid price.',
      errArea: 'Enter a valid area.', errDesc: 'Description must be at least 20 characters.',
      errPhone: 'Enter a valid phone number.',
    },
  },

  ar: {
    nav: { home: 'الرئيسية', rent: 'للإيجار', sale: 'للبيع', agencies: 'الوكالات', contact: 'اتصل بنا', signIn: 'تسجيل الدخول', post: 'أضف عقارك' },
    hero: {
      badge: 'منصة عقارية مدعومة بالذكاء الاصطناعي',
      title: 'اعثر على منزلك في مقدونيا الشمالية',
      subtitle: 'شقق ومنازل ومكاتب وأراضٍ — عقارات موثقة من وكالات ومالكين مستقلين.',
    },
    search: {
      rent: 'إيجار', buy: 'شراء',
      city: 'المدينة', allCities: 'كل المدن',
      type: 'نوع العقار', allTypes: 'كل الأنواع',
      minPrice: 'أقل سعر (€)', maxPrice: 'أعلى سعر (€)',
      button: 'ابحث',
    },
    types: { apartment: 'شقة', house: 'منزل', office: 'مكتب', shop: 'محل تجاري', land: 'أرض' },
    cities: { skopje: 'سكوبيي', ohrid: 'أوهريد', tetovo: 'تيتوفو', gostivar: 'غوستيفار' },
    places: {
      karposh: 'كاربوش، سكوبيي', centar: 'المركز، سكوبيي', gjorce: 'غيورتشه بيتروف، سكوبيي',
      ohridLake: 'أوهريد، الواجهة البحيرة', ohridTown: 'أوهريد',
    },
    featured: { title: 'عقارات مميزة', subtitle: 'قائمة مختارة بعناية من كامل المنصة', viewAll: 'عرض الكل', results: 'عقار مطابق', empty: 'لا توجد عقارات تطابق هذه المعايير.', reset: 'مسح الفلاتر' },
    card: { perMonth: 'شهرياً', rooms: 'غرف', area: 'م²', verified: 'موثّق' },
    citiesSection: { title: 'مدن رائجة', subtitle: 'استكشف سوق العقارات في جميع أنحاء مقدونيا الشمالية', properties: 'عقار' },
    agenciesSection: {
      title: 'الوكالات والمالكون', subtitle: 'شركاء موثوقون ومالكون مستقلون بسجل موثوق',
      listings: 'عقار', agency: 'وكالة', owner: 'مالك',
    },
    stats: [
      { value: '+١٢٠٠', label: 'عقار موثق' },
      { value: '٤٥', label: 'وكالة' },
      { value: '٤', label: 'لغات' },
      { value: '٢٤/٧', label: 'بحث بالذكاء الاصطناعي' },
    ],
    footer: {
      about: 'Properta Finder AI — سوق عقارات حديث في مقدونيا الشمالية مدعوم بالذكاء الاصطناعي.',
      quickLinks: 'روابط سريعة', contact: 'اتصل بنا', languages: 'اللغات',
      rights: 'جميع الحقوق محفوظة.', address: 'شارع مقدونيا ١، سكوبيي',
    },
    auth: {
      signin: 'تسجيل الدخول', signup: 'إنشاء حساب', name: 'الاسم', email: 'البريد الإلكتروني', password: 'كلمة المرور (٦ أحرف على الأقل)',
      create: 'إنشاء حساب', noAccount: 'ليس لديك حساب؟', hasAccount: 'لديك حساب بالفعل؟',
      comingSoon: 'سيتم تمكين تسجيل الدخول في مرحلة التطوير التالية. يتم حفظ بياناتك محلياً فقط في هذه النسخة التجريبية.',
    },
    submit: {
      title: 'أضف عقارك', titleField: 'عنوان الإعلان', mode: 'نوع المعاملة', price: 'السعر (€)',
      area: 'المساحة (م²)', bedrooms: 'غرف النوم', description: 'الوصف', phone: 'هاتف التواصل',
      photos: 'الصور (حتى ٤)', addPhotos: 'أضف صوراً', submitBtn: 'حفظ الإعلان', close: 'إغلاق',
      doneTitle: 'تم حفظ الإعلان محلياً', doneBody: 'تم حفظ إعلانك في هذا المتصفح فقط. سيتم تمكين النشر في مرحلة التطوير التالية عند ربط قاعدة البيانات.',
      errTitle: 'يجب أن يكون العنوان ٥ أحرف على الأقل.', errPrice: 'أدخل سعراً صحيحاً.',
      errArea: 'أدخل مساحة صحيحة.', errDesc: 'يجب أن يكون الوصف ٢٠ حرفاً على الأقل.',
      errPhone: 'أدخل رقم هاتف صحيحاً.',
    },
  },
};
