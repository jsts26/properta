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
  },
};
