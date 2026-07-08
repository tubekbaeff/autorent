const WA_PHONE = "77070170088";

const image = {
  hero: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=2200&q=85",
  sedanBlack: "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1200&q=82",
  coupeRoad: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=82",
  interior: "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1200&q=82",
  suvRoad: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=82",
  mercedesFront: "https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?auto=format&fit=crop&w=1200&q=82",
  toyota75: "https://commons.wikimedia.org/wiki/Special:FilePath/Land_Cruiser_75-series_2.jpg?width=1200",
  lc200: "https://content.presspage.com/uploads/1523/800_landcruiser-lc-200--08.jpg?10000=",
  lc200Detail: "https://content.presspage.com/uploads/1523/800_landcruiser-lc-200--09.jpg?10000=",
  lc200Interior: "https://content.presspage.com/uploads/1523/800_landcruiser-lc-200--12.jpg?10000=",
  l9: "https://commons.wikimedia.org/wiki/Special:FilePath/Li_Auto_L9_001.jpg?width=1200",
};

const translations = {
  ru: {
    skip: "Перейти к каталогу",
    brandCity: "Шымкент",
    navFleet: "Каталог",
    navTerms: "Условия",
    navReviews: "Отзывы",
    navContacts: "Контакты",
    heroEyebrow: "Премиальный автопрокат в Шымкенте",
    heroTitle: "Премиальная аренда авто в Шымкенте",
    heroLead: "Комфортные автомобили для бизнеса, поездок, встреч, мероприятий и трансфера.",
    chooseCar: "Выбрать авто",
    statFleet: "авто в автопарке",
    statBooking: "заявка в WhatsApp",
    statCityStrong: "Шымкент",
    statCity: "подача по городу",
    statDatesStrong: "Даты",
    statDates: "бронирование по датам",
    statCleanStrong: "Чистота",
    statClean: "ухоженные автомобили",
    bookingEyebrow: "Быстрая заявка",
    bookingTitle: "Проверьте даты и получите расчет",
    bookingText:
      "Заполните короткую форму - сайт подготовит сообщение владельцу с выбранным авто, датами, адресом подачи и предварительной стоимостью.",
    formCar: "Автомобиль",
    formStart: "Дата начала",
    formEnd: "Дата окончания",
    formTime: "Время подачи",
    formPlace: "Место подачи",
    formDriver: "Нужен водитель?",
    driverNo: "Без водителя",
    driverYes: "С водителем",
    formName: "Имя",
    formPhone: "Телефон",
    formComment: "Комментарий",
    commentPlaceholder: "Например: встреча у терминала, детское кресло",
    bookWhatsapp: "Забронировать в WhatsApp",
    fleetEyebrow: "Каталог автомобилей",
    fleetTitle: "Авто под деловой ритм и особые события",
    fleetText:
      "Карточки построены как расширяемый каталог: можно добавить все 28 автомобилей с отдельными фото, ценами и характеристиками.",
    filterAll: "Все",
    filterBusiness: "Бизнес",
    filterSuv: "Внедорожники",
    filterFamily: "Семейные",
    filterPremium: "Премиум",
    priceTo: "Цена до",
    driverFilter: "Доступно с водителем",
    serviceEyebrow: "Дополнительные услуги",
    serviceTitle: "Сервис для гостей, мероприятий и деловых поездок",
    serviceText:
      "Подача автомобиля по городу, встреча в аэропорту, аренда с водителем, свадебные выезды и сопровождение делегаций.",
    termsEyebrow: "Условия аренды",
    termsTitle: "Прозрачные правила до поездки",
    termsText:
      "Финальные условия зависят от автомобиля и сроков аренды. Заявка в WhatsApp помогает быстро подтвердить доступность и стоимость.",
    aboutEyebrow: "О компании",
    aboutTitle: "Автомобили, которые выглядят достойно при подаче",
    aboutText:
      "Мы держим фокус на чистоте салона, техническом состоянии и спокойной коммуникации. Машина должна приехать вовремя и соответствовать задаче клиента.",
    proofCars: "автомобилей в базе",
    proofHours: "прием заявок ежедневно",
    proofLead: "до готового сообщения",
    reviewsEyebrow: "Отзывы",
    reviewsTitle: "Спокойный сервис без лишних звонков",
    contactsEyebrow: "Контакты",
    contactsTitle: "Подача по Шымкенту и встреча в аэропорту",
    contactsText:
      "Напишите в WhatsApp, чтобы уточнить свободные даты, залог и итоговую стоимость под вашу поездку.",
    checkDates: "Проверить даты",
    mapCaption: "Основная зона: город, аэропорт, отели и деловые локации Шымкента.",
    faqTitle: "Частые вопросы",
    footerText: "Премиальная аренда авто в Шымкенте.",
    toTop: "Наверх",
    placeCity: "Шымкент, город",
    placeAirport: "Шымкент, аэропорт",
    placeHotel: "Шымкент, отель",
    placeOther: "Другое место",
    dayOne: "сутки",
    dayFew: "суток",
    from: "от",
    perDay: "сутки",
    details: "Подробнее",
    book: "Забронировать",
    noCars: "Под выбранные фильтры автомобили не найдены.",
    multiDay: "от 3 дней",
    deposit: "залог",
    rentalTerms: "Условия",
    specs: "Характеристики",
    equipment: "Комплектация",
    genericWhatsapp:
      "Здравствуйте! Хочу подобрать премиальный автомобиль в Шымкенте. Подскажите, пожалуйста, свободные варианты и стоимость.",
  },
  kz: {
    skip: "Каталогқа өту",
    brandCity: "Шымкент",
    navFleet: "Каталог",
    navTerms: "Шарттар",
    navReviews: "Пікірлер",
    navContacts: "Байланыс",
    heroEyebrow: "Шымкенттегі премиум автожалдау",
    heroTitle: "Шымкентте премиум автокөлік жалдау",
    heroLead: "Бизнес, сапар, кездесу, іс-шара және трансферге арналған жайлы көліктер.",
    chooseCar: "Авто таңдау",
    statFleet: "автокөлік паркінде",
    statBooking: "WhatsApp өтінімі",
    statCityStrong: "Шымкент",
    statCity: "қала бойынша жеткізу",
    statDatesStrong: "Күндер",
    statDates: "күн бойынша брондау",
    statCleanStrong: "Тазалық",
    statClean: "ұқыпты автокөліктер",
    bookingEyebrow: "Жылдам өтінім",
    bookingTitle: "Күндерді тексеріп, есеп алыңыз",
    bookingText:
      "Қысқа форманы толтырыңыз - сайт таңдалған авто, күндер, жеткізу мекенжайы және алдын ала құны бар хабарламаны дайындайды.",
    formCar: "Автокөлік",
    formStart: "Басталу күні",
    formEnd: "Аяқталу күні",
    formTime: "Жеткізу уақыты",
    formPlace: "Жеткізу орны",
    formDriver: "Жүргізуші керек пе?",
    driverNo: "Жүргізушісіз",
    driverYes: "Жүргізушімен",
    formName: "Атыңыз",
    formPhone: "Телефон",
    formComment: "Пікір",
    commentPlaceholder: "Мысалы: терминалда күтіп алу, балалар креслосы",
    bookWhatsapp: "WhatsApp арқылы брондау",
    fleetEyebrow: "Автокөліктер каталогы",
    fleetTitle: "Іскерлік ырғақ пен ерекше оқиғаларға арналған авто",
    fleetText:
      "Каталог кеңейтуге дайын: 28 автокөліктің әрқайсысына жеке фото, баға және сипаттамалар қосуға болады.",
    filterAll: "Барлығы",
    filterBusiness: "Бизнес",
    filterSuv: "Жол талғамайтын",
    filterFamily: "Отбасылық",
    filterPremium: "Премиум",
    priceTo: "Баға дейін",
    driverFilter: "Жүргізушімен бар",
    serviceEyebrow: "Қосымша қызметтер",
    serviceTitle: "Қонақтар, іс-шаралар және іскерлік сапарларға арналған сервис",
    serviceText:
      "Қала бойынша жеткізу, әуежайда қарсы алу, жүргізушімен жалдау, үйлену тойы және делегацияларға қызмет.",
    termsEyebrow: "Жалдау шарттары",
    termsTitle: "Сапарға дейін түсінікті ережелер",
    termsText:
      "Соңғы шарттар автокөлік пен жалдау мерзіміне байланысты. WhatsApp өтінімі қолжетімділік пен құнды тез нақтылауға көмектеседі.",
    aboutEyebrow: "Компания туралы",
    aboutTitle: "Жеткізілгенде лайықты көрінетін автокөліктер",
    aboutText:
      "Біз салон тазалығы, техникалық жағдай және жайлы байланысқа мән береміз. Көлік уақытында келіп, клиент мақсатына сай болуы керек.",
    proofCars: "базадағы автокөлік",
    proofHours: "өтінім қабылдау күн сайын",
    proofLead: "дайын хабарламаға дейін",
    reviewsEyebrow: "Пікірлер",
    reviewsTitle: "Артық қоңыраусыз тыныш сервис",
    contactsEyebrow: "Байланыс",
    contactsTitle: "Шымкент бойынша жеткізу және әуежайда қарсы алу",
    contactsText:
      "Бос күндерді, кепіл сомасын және сапарыңыздың соңғы құнын нақтылау үшін WhatsApp-қа жазыңыз.",
    checkDates: "Күндерді тексеру",
    mapCaption: "Негізгі аймақ: қала, әуежай, қонақүйлер және Шымкенттің іскерлік локациялары.",
    faqTitle: "Жиі сұрақтар",
    footerText: "Шымкентте премиум автокөлік жалдау.",
    toTop: "Жоғары",
    placeCity: "Шымкент, қала",
    placeAirport: "Шымкент, әуежай",
    placeHotel: "Шымкент, қонақүй",
    placeOther: "Басқа орын",
    dayOne: "тәулік",
    dayFew: "тәулік",
    from: "бастап",
    perDay: "тәулік",
    details: "Толығырақ",
    book: "Брондау",
    noCars: "Таңдалған сүзгілер бойынша автокөлік табылмады.",
    multiDay: "3 күннен бастап",
    deposit: "кепіл",
    rentalTerms: "Шарттар",
    specs: "Сипаттамалар",
    equipment: "Жабдық",
    genericWhatsapp:
      "Сәлеметсіз бе! Шымкентте премиум автокөлік таңдағым келеді. Бос нұсқалар мен құнын айтып жіберіңізші.",
  },
};

const specLabels = {
  ru: {
    year: "Год",
    engine: "Двигатель",
    gearbox: "Коробка",
    drive: "Привод",
    seats: "Мест",
    fuel: "Топливо",
    consumption: "Расход",
    color: "Цвет",
    interior: "Салон",
    luggage: "Багаж",
  },
  kz: {
    year: "Жылы",
    engine: "Қозғалтқыш",
    gearbox: "Қорап",
    drive: "Жетек",
    seats: "Орын",
    fuel: "Отын",
    consumption: "Шығын",
    color: "Түсі",
    interior: "Салон",
    luggage: "Жүксалғыш",
  },
};

const cars = [
  {
    id: "toyota-50",
    name: "Toyota 50",
    fullName: "Toyota Camry 50",
    classKey: "business",
    classLabel: { ru: "бизнес", kz: "бизнес" },
    price: 32000,
    multiDayPrice: 29000,
    deposit: 150000,
    driver: true,
    badges: { ru: ["Популярный", "Для трансфера"], kz: ["Танымал", "Трансферге"] },
    images: [image.sedanBlack, image.coupeRoad, image.interior],
    description: {
      ru: "Спокойный бизнес-седан для города, аэропорта и деловых встреч. Комфортный салон, мягкая посадка и аккуратная подача.",
      kz: "Қала, әуежай және іскерлік кездесулерге арналған жайлы бизнес-седан. Ыңғайлы салон және ұқыпты жеткізу.",
    },
    quick: {
      ru: ["2016", "автомат", "передний привод", "7.8 л", "5 мест"],
      kz: ["2016", "автомат", "алдыңғы жетек", "7.8 л", "5 орын"],
    },
    specs: {
      year: "2016",
      engine: "2.5 л",
      gearbox: { ru: "Автомат", kz: "Автомат" },
      drive: { ru: "Передний", kz: "Алдыңғы" },
      seats: "5",
      fuel: { ru: "Бензин", kz: "Бензин" },
      consumption: "7.8 л / 100 км",
      color: { ru: "Черный", kz: "Қара" },
      interior: { ru: "Темная кожа", kz: "Қара былғары" },
      luggage: "506 л",
    },
    features: {
      ru: ["Климат-контроль", "Bluetooth", "Камера", "Парктроники", "Подогрев сидений"],
      kz: ["Климат-бақылау", "Bluetooth", "Камера", "Парктроник", "Орындық жылыту"],
    },
    terms: {
      ru: "Возраст от 23 лет, стаж от 3 лет, возврат с тем же уровнем топлива.",
      kz: "Жасы 23-тен бастап, тәжірибе 3 жылдан бастап, отын деңгейі сол күйде қайтарылады.",
    },
  },
  {
    id: "toyota-75",
    name: "Toyota 75",
    fullName: "Toyota Land Cruiser 75",
    classKey: "suv",
    classLabel: { ru: "внедорожник", kz: "жол талғамайтын" },
    price: 45000,
    multiDayPrice: 41000,
    deposit: 200000,
    driver: true,
    badges: { ru: ["Для выезда", "Надежный"], kz: ["Сапарға", "Сенімді"] },
    images: [image.toyota75, image.suvRoad, image.interior],
    description: {
      ru: "Практичный внедорожник для маршрутов за пределами центра, семейных поездок и задач, где важна выносливость.",
      kz: "Қала сыртындағы бағыттарға, отбасылық сапарларға және төзімділік қажет болған жағдайларға арналған көлік.",
    },
    quick: {
      ru: ["2014", "механика", "полный привод", "11 л", "7 мест"],
      kz: ["2014", "механика", "толық жетек", "11 л", "7 орын"],
    },
    specs: {
      year: "2014",
      engine: "4.2 л",
      gearbox: { ru: "Механика", kz: "Механика" },
      drive: { ru: "Полный", kz: "Толық" },
      seats: "7",
      fuel: { ru: "Дизель", kz: "Дизель" },
      consumption: "11 л / 100 км",
      color: { ru: "Белый", kz: "Ақ" },
      interior: { ru: "Ткань", kz: "Мата" },
      luggage: { ru: "Большой", kz: "Үлкен" },
    },
    features: {
      ru: ["Кондиционер", "Bluetooth", "Усиленная подвеска", "Полный привод", "Большой багажник"],
      kz: ["Кондиционер", "Bluetooth", "Күшейтілген аспа", "Толық жетек", "Үлкен жүксалғыш"],
    },
    terms: {
      ru: "Подходит для поездок по городу и согласованных маршрутов рядом с Шымкентом.",
      kz: "Қала ішіне және Шымкент маңындағы келісілген бағыттарға жарайды.",
    },
  },
  {
    id: "land-cruiser-200",
    name: "Крузак 200",
    fullName: "Toyota Land Cruiser 200",
    classKey: "premium",
    classLabel: { ru: "премиум SUV", kz: "премиум SUV" },
    price: 65000,
    multiDayPrice: 59000,
    deposit: 300000,
    driver: true,
    badges: { ru: ["Премиум", "Для свадьбы"], kz: ["Премиум", "Тойға"] },
    images: [image.lc200, image.lc200Detail, image.lc200Interior],
    description: {
      ru: "Статусный внедорожник для делегаций, свадеб, трансфера и встреч гостей. Просторный салон и уверенная посадка.",
      kz: "Делегация, үйлену тойы, трансфер және қонақ күтуге арналған мәртебелі жол талғамайтын көлік.",
    },
    quick: {
      ru: ["2020", "автомат", "полный привод", "12.5 л", "7 мест"],
      kz: ["2020", "автомат", "толық жетек", "12.5 л", "7 орын"],
    },
    specs: {
      year: "2020",
      engine: "4.6 л V8",
      gearbox: { ru: "Автомат", kz: "Автомат" },
      drive: { ru: "Полный", kz: "Толық" },
      seats: "7",
      fuel: { ru: "Бензин", kz: "Бензин" },
      consumption: "12.5 л / 100 км",
      color: { ru: "Черный", kz: "Қара" },
      interior: { ru: "Кожа", kz: "Былғары" },
      luggage: { ru: "Большой", kz: "Үлкен" },
    },
    features: {
      ru: ["Климат-контроль", "Камеры", "Парктроники", "Кожаный салон", "Подогрев сидений", "Bluetooth"],
      kz: ["Климат-бақылау", "Камералар", "Парктроник", "Былғары салон", "Орындық жылыту", "Bluetooth"],
    },
    terms: {
      ru: "Доступен с водителем и без водителя. Условия залога подтверждаются перед бронью.",
      kz: "Жүргізушімен де, жүргізушісіз де қолжетімді. Кепіл шарттары брондау алдында нақтыланады.",
    },
  },
  {
    id: "li-auto-l9",
    name: "Li Auto L9",
    fullName: "Li Auto L9 / LiXiang L9",
    classKey: "premium",
    classLabel: { ru: "премиум", kz: "премиум" },
    price: 70000,
    multiDayPrice: 64000,
    deposit: 350000,
    driver: true,
    badges: { ru: ["Премиум", "Семейный"], kz: ["Премиум", "Отбасылық"] },
    images: [image.l9, image.mercedesFront, image.interior],
    description: {
      ru: "Современный электрический SUV с просторным салоном, тихим ходом и высоким уровнем комфорта для семьи или гостей.",
      kz: "Кең салоны, тыныш жүрісі және жоғары жайлылығы бар заманауи электр SUV. Отбасыға және қонақтарға қолайлы.",
    },
    quick: {
      ru: ["2023", "автомат", "полный привод", "электро", "6 мест"],
      kz: ["2023", "автомат", "толық жетек", "электр", "6 орын"],
    },
    specs: {
      year: "2023",
      engine: { ru: "Электро + генератор", kz: "Электр + генератор" },
      gearbox: { ru: "Автомат", kz: "Автомат" },
      drive: { ru: "Полный", kz: "Толық" },
      seats: "6",
      fuel: { ru: "Гибрид", kz: "Гибрид" },
      consumption: { ru: "низкий", kz: "төмен" },
      color: { ru: "Серый", kz: "Сұр" },
      interior: { ru: "Премиальная кожа", kz: "Премиум былғары" },
      luggage: { ru: "Средний", kz: "Орташа" },
    },
    features: {
      ru: ["Климат-контроль", "CarPlay", "Камеры", "Панорама", "Подогрев сидений", "Премиум-аудио"],
      kz: ["Климат-бақылау", "CarPlay", "Камералар", "Панорама", "Орындық жылыту", "Премиум-аудио"],
    },
    terms: {
      ru: "Рекомендуется для спокойных городских поездок, трансфера и поездок с детьми.",
      kz: "Қала ішіндегі жайлы сапар, трансфер және балалармен жол жүруге ұсынылады.",
    },
  },
  {
    id: "kia-sportage",
    name: "Kia Sportage",
    fullName: "Kia Sportage",
    classKey: "family",
    classLabel: { ru: "семейный SUV", kz: "отбасылық SUV" },
    price: 38000,
    multiDayPrice: 35000,
    deposit: 180000,
    driver: false,
    badges: { ru: ["Семейный", "Для города"], kz: ["Отбасылық", "Қалаға"] },
    images: [image.suvRoad, image.sedanBlack, image.interior],
    description: {
      ru: "Удобный городской кроссовер для семьи, гостей и ежедневных поездок. Легко парковать, приятно ехать.",
      kz: "Отбасы, қонақтар және күнделікті сапарларға арналған ыңғайлы қалалық кроссовер.",
    },
    quick: {
      ru: ["2021", "автомат", "передний привод", "8.5 л", "5 мест"],
      kz: ["2021", "автомат", "алдыңғы жетек", "8.5 л", "5 орын"],
    },
    specs: {
      year: "2021",
      engine: "2.0 л",
      gearbox: { ru: "Автомат", kz: "Автомат" },
      drive: { ru: "Передний", kz: "Алдыңғы" },
      seats: "5",
      fuel: { ru: "Бензин", kz: "Бензин" },
      consumption: "8.5 л / 100 км",
      color: { ru: "Темно-серый", kz: "Қою сұр" },
      interior: { ru: "Комбинированный", kz: "Аралас" },
      luggage: "491 л",
    },
    features: {
      ru: ["Климат-контроль", "Bluetooth", "Камера", "Парктроники", "Android Auto"],
      kz: ["Климат-бақылау", "Bluetooth", "Камера", "Парктроник", "Android Auto"],
    },
    terms: {
      ru: "Хороший вариант для нескольких дней аренды по городу и близким направлениям.",
      kz: "Қала ішінде және жақын бағыттарға бірнеше күнге жалдауға қолайлы.",
    },
  },
];

const services = {
  ru: [
    ["Подача по городу", "Доставим автомобиль в удобную точку Шымкента."],
    ["Встреча в аэропорту", "Авто будет ждать к прилету или трансферу гостей."],
    ["Аренда с водителем", "Для деловых встреч, делегаций и спокойных поездок."],
    ["Свадебные выезды", "Статусные автомобили для церемонии и фотосессии."],
    ["Гости и делегации", "Планирование транспорта на несколько машин."],
    ["Детское кресло", "Добавим по запросу при подтверждении заявки."],
  ],
  kz: [
    ["Қала бойынша жеткізу", "Автокөлікті Шымкенттегі ыңғайлы жерге әкелеміз."],
    ["Әуежайда қарсы алу", "Көлік ұшып келу уақытына немесе трансферге дайын болады."],
    ["Жүргізушімен жалдау", "Іскерлік кездесу, делегация және жайлы сапар үшін."],
    ["Үйлену тойы", "Салтанат пен фотосессияға арналған мәртебелі көліктер."],
    ["Қонақтар мен делегациялар", "Бірнеше көлікке арналған тасымалды жоспарлау."],
    ["Балалар креслосы", "Өтінім расталғанда сұраныс бойынша қосамыз."],
  ],
};

const terms = {
  ru: [
    ["Документы", "Удостоверение личности и водительское удостоверение."],
    ["Возраст", "Обычно от 23 лет, по премиум-классу условия уточняются."],
    ["Стаж", "Рекомендуемый стаж от 3 лет для аренды без водителя."],
    ["Залог", "Зависит от автомобиля и срока аренды, подтверждается заранее."],
    ["Лимит пробега", "Городской лимит согласуется до выдачи автомобиля."],
    ["Возврат авто", "Возврат в согласованной точке и в чистом состоянии."],
  ],
  kz: [
    ["Құжаттар", "Жеке куәлік және жүргізуші куәлігі."],
    ["Жас", "Әдетте 23 жастан бастап, премиум-класс бойынша нақтылаймыз."],
    ["Тәжірибе", "Жүргізушісіз жалдау үшін ұсынылатын тәжірибе 3 жылдан бастап."],
    ["Кепіл", "Автокөлік пен мерзімге байланысты, алдын ала расталады."],
    ["Жүріс лимиті", "Қала ішіндегі лимит көлік берілгенге дейін келісіледі."],
    ["Қайтару", "Келісілген жерде және таза күйде қайтарылады."],
  ],
};

const reviews = {
  ru: [
    ["Забронировали Land Cruiser для гостей из Алматы. Машина приехала чистой, водитель был на связи.", "Айдос, трансфер"],
    ["Понравилось, что сразу отправили расчет и условия. Без лишних звонков выбрали даты в WhatsApp.", "Марина, деловая поездка"],
    ["Брали Sportage на выходные. Удобный сайт, быстро оформили заявку и подтвердили подачу.", "Руслан, семейная поездка"],
  ],
  kz: [
    ["Алматыдан келген қонақтарға Land Cruiser брондадық. Көлік таза келді, жүргізуші байланыста болды.", "Айдос, трансфер"],
    ["Есеп пен шартты бірден жібергені ұнады. Артық қоңыраусыз WhatsApp-та күндерді таңдадық.", "Марина, іскерлік сапар"],
    ["Sportage-ді демалысқа алдық. Сайт ыңғайлы, өтінімді тез рәсімдеп, жеткізуді растадық.", "Руслан, отбасылық сапар"],
  ],
};

const faqs = {
  ru: [
    ["Можно ли забронировать заранее?", "Да. Выберите автомобиль и даты, затем отправьте заявку в WhatsApp для подтверждения."],
    ["Есть ли аренда с водителем?", "Да, часть автомобилей доступна с водителем. В фильтре можно оставить только такие варианты."],
    ["Можно ли подать авто в аэропорт?", "Да. Укажите аэропорт в месте подачи и время прилета или встречи."],
    ["Какие документы нужны?", "Обычно нужны удостоверение личности и водительское удостоверение. Для премиум-авто условия уточняются."],
    ["Есть ли залог?", "Да, залог зависит от автомобиля и срока аренды. Он отображается в деталях автомобиля."],
    ["Можно ли арендовать на несколько дней?", "Да. Форма автоматически считает количество суток и предварительную стоимость."],
  ],
  kz: [
    ["Алдын ала брондауға бола ма?", "Иә. Автокөлік пен күндерді таңдаңыз, кейін растау үшін WhatsApp арқылы өтінім жіберіңіз."],
    ["Жүргізушімен жалдау бар ма?", "Иә, кейбір автокөліктер жүргізушімен қолжетімді. Сүзгі арқылы тек соларды қалдыруға болады."],
    ["Көлікті әуежайға жеткізуге бола ма?", "Иә. Жеткізу орны ретінде әуежайды және кездесу уақытын көрсетіңіз."],
    ["Қандай құжаттар керек?", "Әдетте жеке куәлік пен жүргізуші куәлігі керек. Премиум авто шарттары нақтыланады."],
    ["Кепіл бар ма?", "Иә, кепіл автокөлік пен жалдау мерзіміне байланысты. Ол авто деталінде көрсетілген."],
    ["Бірнеше күнге жалдауға бола ма?", "Иә. Форма тәулік санын және алдын ала құнын автоматты есептейді."],
  ],
};

const state = {
  lang: "ru",
  classFilter: "all",
  maxPrice: 90000,
  driverOnly: false,
  activeModalCar: null,
};

const els = {
  fleetGrid: document.querySelector("#fleetGrid"),
  bookingCar: document.querySelector("#bookingCar"),
  startDate: document.querySelector("#startDate"),
  endDate: document.querySelector("#endDate"),
  deliveryTime: document.querySelector("#deliveryTime"),
  deliveryPlace: document.querySelector("#deliveryPlace"),
  bookingForm: document.querySelector("#bookingForm"),
  daysCount: document.querySelector("#daysCount"),
  estimatedPrice: document.querySelector("#estimatedPrice"),
  priceFilter: document.querySelector("#priceFilter"),
  priceValue: document.querySelector("#priceValue"),
  driverFilter: document.querySelector("#driverFilter"),
  classFilters: document.querySelector("#classFilters"),
  serviceList: document.querySelector("#serviceList"),
  termsGrid: document.querySelector("#termsGrid"),
  reviewsGrid: document.querySelector("#reviewsGrid"),
  faqList: document.querySelector("#faqList"),
  modal: document.querySelector("#carModal"),
  modalContent: document.querySelector("#modalContent"),
};

function t(key) {
  return translations[state.lang][key] || translations.ru[key] || key;
}

function localized(value) {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return value[state.lang] || value.ru || "";
  }
  return value ?? "";
}

function formatPrice(value) {
  return `${new Intl.NumberFormat("ru-KZ").format(value)} ₸`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function todayInputValue(offsetDays = 0) {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function readableDate(value) {
  if (!value) return "_____";
  const locale = state.lang === "kz" ? "kk-KZ" : "ru-RU";
  return new Date(`${value}T00:00:00`).toLocaleDateString(locale);
}

function getSelectedCar() {
  return cars.find((car) => car.id === els.bookingCar.value) || cars[0];
}

function getRentalDays() {
  const start = els.startDate.value ? new Date(`${els.startDate.value}T00:00:00`) : null;
  const end = els.endDate.value ? new Date(`${els.endDate.value}T00:00:00`) : null;
  if (!start || !end) return 1;
  if (end < start) {
    els.endDate.value = els.startDate.value;
    return 1;
  }
  const day = 24 * 60 * 60 * 1000;
  return Math.max(1, Math.ceil((end - start) / day));
}

function updateBookingSummary() {
  const car = getSelectedCar();
  const days = getRentalDays();
  const price = days * car.price;
  const dayWord = days === 1 ? t("dayOne") : t("dayFew");
  els.daysCount.textContent = `${days} ${dayWord}`;
  els.estimatedPrice.textContent = formatPrice(price);
}

function makeWhatsAppLink(text) {
  return `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(text)}`;
}

function syncWhatsAppLinks() {
  const generic = makeWhatsAppLink(t("genericWhatsapp"));
  document.querySelectorAll("#navWhatsApp, #heroWhatsApp, #contactsWhatsApp, #floatingWhatsApp").forEach((link) => {
    link.href = generic;
  });
}

function buildBookingText() {
  const car = getSelectedCar();
  const days = getRentalDays();
  const selectedDriver = new FormData(els.bookingForm).get("driver") || "нет";
  const name = document.querySelector("#clientName").value.trim() || "______";
  const phone = document.querySelector("#clientPhone").value.trim() || "______";
  const comment = document.querySelector("#clientComment").value.trim() || "______";
  const price = formatPrice(days * car.price);
  const place = els.deliveryPlace.options[els.deliveryPlace.selectedIndex]?.textContent || "______";

  if (state.lang === "kz") {
    const driverText = selectedDriver === "да" ? "иә" : "жоқ";
    return `Сәлеметсіз бе! Автокөлікті брондағым келеді.

Автокөлік: ${car.fullName}
Күндер: ${readableDate(els.startDate.value)} - ${readableDate(els.endDate.value)}
Тәулік саны: ${days}
Алдын ала құн: ${price}
Жеткізу уақыты: ${els.deliveryTime.value || "______"}
Жеткізу орны: ${place}
Жүргізушімен: ${driverText}
Аты: ${name}
Телефон: ${phone}
Пікір: ${comment}

Қолжетімділікті және соңғы құнын растап жіберіңізші.`;
  }

  return `Здравствуйте! Хочу забронировать авто.

Автомобиль: ${car.fullName}
Даты: ${readableDate(els.startDate.value)} - ${readableDate(els.endDate.value)}
Количество суток: ${days}
Предварительная стоимость: ${price}
Время подачи: ${els.deliveryTime.value || "______"}
Место подачи: ${place}
С водителем: ${selectedDriver}
Имя: ${name}
Телефон: ${phone}
Комментарий: ${comment}

Подтвердите, пожалуйста, доступность и итоговую стоимость.`;
}

function populateBookingCars() {
  const currentValue = els.bookingCar.value || cars[0].id;
  els.bookingCar.innerHTML = cars
    .map((car) => `<option value="${escapeHtml(car.id)}">${escapeHtml(car.fullName)} - ${formatPrice(car.price)}</option>`)
    .join("");
  els.bookingCar.value = cars.some((car) => car.id === currentValue) ? currentValue : cars[0].id;
}

function carCard(car) {
  const badges = car.badges[state.lang]
    .map((badge) => `<span class="badge">${escapeHtml(badge)}</span>`)
    .join("");
  const quick = car.quick[state.lang].slice(0, 4).map((item) => `<li>${escapeHtml(item)}</li>`).join("");

  return `
    <article class="car-card">
      <div class="car-image">
        <img src="${escapeHtml(car.images[0])}" alt="${escapeHtml(car.fullName)}" loading="lazy">
        <div class="badge-row">${badges}</div>
      </div>
      <div class="car-body">
        <div class="car-topline">
          <div>
            <h3>${escapeHtml(car.name)}</h3>
            <span class="car-class">${escapeHtml(localized(car.classLabel))}</span>
          </div>
          <strong class="price">${t("from")} ${formatPrice(car.price)} / ${t("perDay")}</strong>
        </div>
        <ul class="spec-list">${quick}</ul>
        <div class="car-actions">
          <button class="btn btn-secondary" type="button" data-detail="${escapeHtml(car.id)}">${t("details")}</button>
          <button class="btn btn-primary" type="button" data-book="${escapeHtml(car.id)}">${t("book")}</button>
        </div>
      </div>
    </article>
  `;
}

function renderFleet() {
  const filtered = cars.filter((car) => {
    const classMatch = state.classFilter === "all" || car.classKey === state.classFilter;
    const priceMatch = car.price <= state.maxPrice;
    const driverMatch = !state.driverOnly || car.driver;
    return classMatch && priceMatch && driverMatch;
  });

  els.fleetGrid.innerHTML = filtered.length
    ? filtered.map(carCard).join("")
    : `<p class="empty-state">${t("noCars")}</p>`;
}

function detailItems(car) {
  return Object.entries(car.specs)
    .map(([key, value]) => {
      return `
        <div class="detail-item">
          <span>${escapeHtml(specLabels[state.lang][key] || key)}</span>
          <strong>${escapeHtml(localized(value))}</strong>
        </div>
      `;
    })
    .join("");
}

function openCarModal(carId) {
  const car = cars.find((item) => item.id === carId);
  if (!car) return;
  state.activeModalCar = carId;

  const badges = car.badges[state.lang].map((badge) => `<span class="badge">${escapeHtml(badge)}</span>`).join("");
  const thumbs = car.images
    .map(
      (src) => `
        <button type="button" data-thumb="${escapeHtml(src)}" aria-label="${escapeHtml(car.fullName)}">
          <img src="${escapeHtml(src)}" alt="" loading="lazy">
        </button>
      `,
    )
    .join("");
  const features = car.features[state.lang].map((feature) => `<li>${escapeHtml(feature)}</li>`).join("");

  els.modalContent.innerHTML = `
    <div class="modal-grid">
      <div class="modal-gallery">
        <div class="modal-main-image">
          <img id="modalMainImage" src="${escapeHtml(car.images[0])}" alt="${escapeHtml(car.fullName)}">
        </div>
        <div class="modal-thumbs">${thumbs}</div>
      </div>
      <div class="modal-info">
        <div class="badge-row" style="position: static;">${badges}</div>
        <div>
          <p class="eyebrow">${escapeHtml(localized(car.classLabel))}</p>
          <h2 id="modalTitle">${escapeHtml(car.fullName)}</h2>
        </div>
        <p>${escapeHtml(localized(car.description))}</p>
        <div class="modal-price">
          <span>${t("from")}</span>
          <strong>${formatPrice(car.price)} / ${t("perDay")}</strong>
          <span>${t("multiDay")}: ${formatPrice(car.multiDayPrice)} / ${t("perDay")}</span>
          <span>${t("deposit")}: ${formatPrice(car.deposit)}</span>
        </div>
        <div>
          <h3>${t("specs")}</h3>
          <div class="detail-grid">${detailItems(car)}</div>
        </div>
        <div>
          <h3>${t("equipment")}</h3>
          <ul class="feature-pills">${features}</ul>
        </div>
        <div>
          <h3>${t("rentalTerms")}</h3>
          <p>${escapeHtml(localized(car.terms))}</p>
        </div>
        <button class="btn btn-primary btn-full" type="button" data-modal-book="${escapeHtml(car.id)}">${t("bookWhatsapp")}</button>
      </div>
    </div>
  `;

  els.modal.classList.add("is-open");
  els.modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeCarModal() {
  els.modal.classList.remove("is-open");
  els.modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

function selectCarAndScroll(carId) {
  els.bookingCar.value = carId;
  updateBookingSummary();
  document.querySelector("#booking").scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderServices() {
  els.serviceList.innerHTML = services[state.lang]
    .map(([title, text]) => `<div class="service-item"><strong>${escapeHtml(title)}</strong><span>${escapeHtml(text)}</span></div>`)
    .join("");
}

function renderTerms() {
  els.termsGrid.innerHTML = terms[state.lang]
    .map(([title, text]) => `<div class="term-card"><strong>${escapeHtml(title)}</strong><span>${escapeHtml(text)}</span></div>`)
    .join("");
}

function renderReviews() {
  els.reviewsGrid.innerHTML = reviews[state.lang]
    .map(
      ([text, author]) => `
        <article class="review-card">
          <p>${escapeHtml(text)}</p>
          <strong>${escapeHtml(author)}</strong>
          <span>5.0</span>
        </article>
      `,
    )
    .join("");
}

function renderFaq() {
  els.faqList.innerHTML = faqs[state.lang]
    .map(
      ([question, answer]) => `
        <details class="faq-item">
          <summary>${escapeHtml(question)}</summary>
          <p>${escapeHtml(answer)}</p>
        </details>
      `,
    )
    .join("");
}

function translateStaticContent() {
  document.documentElement.lang = state.lang === "kz" ? "kk" : "ru";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    node.placeholder = t(node.dataset.i18nPlaceholder);
  });
  document.querySelectorAll("[data-i18n-option]").forEach((node) => {
    const key = node.dataset.i18nOption;
    node.textContent = t(key);
    node.value = t(key);
  });
  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.lang === state.lang);
  });
}

function renderAll() {
  translateStaticContent();
  populateBookingCars();
  renderFleet();
  renderServices();
  renderTerms();
  renderReviews();
  renderFaq();
  syncWhatsAppLinks();
  updateBookingSummary();
  if (state.activeModalCar && els.modal.classList.contains("is-open")) {
    openCarModal(state.activeModalCar);
  }
}

function setDefaultDates() {
  const today = todayInputValue(0);
  const tomorrow = todayInputValue(1);
  els.startDate.min = today;
  els.endDate.min = today;
  if (!els.startDate.value) els.startDate.value = today;
  if (!els.endDate.value) els.endDate.value = tomorrow;
}

function bindEvents() {
  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.addEventListener("click", () => {
      state.lang = button.dataset.lang;
      renderAll();
    });
  });

  els.classFilters.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    state.classFilter = button.dataset.filter;
    els.classFilters.querySelectorAll("[data-filter]").forEach((item) => {
      item.classList.toggle("is-active", item === button);
    });
    renderFleet();
  });

  els.priceFilter.addEventListener("input", () => {
    state.maxPrice = Number(els.priceFilter.value);
    els.priceValue.textContent = formatPrice(state.maxPrice);
    renderFleet();
  });

  els.driverFilter.addEventListener("change", () => {
    state.driverOnly = els.driverFilter.checked;
    renderFleet();
  });

  els.fleetGrid.addEventListener("click", (event) => {
    const detailButton = event.target.closest("[data-detail]");
    const bookButton = event.target.closest("[data-book]");
    if (detailButton) openCarModal(detailButton.dataset.detail);
    if (bookButton) selectCarAndScroll(bookButton.dataset.book);
  });

  els.modal.addEventListener("click", (event) => {
    if (event.target.closest("[data-close-modal]")) closeCarModal();
  });

  els.modalContent.addEventListener("click", (event) => {
    const thumb = event.target.closest("[data-thumb]");
    const book = event.target.closest("[data-modal-book]");
    if (thumb) {
      const mainImage = document.querySelector("#modalMainImage");
      if (mainImage) mainImage.src = thumb.dataset.thumb;
    }
    if (book) {
      closeCarModal();
      selectCarAndScroll(book.dataset.modalBook);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && els.modal.classList.contains("is-open")) closeCarModal();
  });

  [els.bookingCar, els.startDate, els.endDate, els.deliveryTime, els.deliveryPlace].forEach((input) => {
    input.addEventListener("change", updateBookingSummary);
  });

  els.startDate.addEventListener("change", () => {
    els.endDate.min = els.startDate.value;
    if (els.endDate.value < els.startDate.value) els.endDate.value = els.startDate.value;
    updateBookingSummary();
  });

  els.bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    window.open(makeWhatsAppLink(buildBookingText()), "_blank", "noopener,noreferrer");
  });
}

function init() {
  setDefaultDates();
  els.priceValue.textContent = formatPrice(state.maxPrice);
  bindEvents();
  renderAll();
}

init();
