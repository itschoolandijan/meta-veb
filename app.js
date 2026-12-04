(() => {
  "use strict";

  // ==========================================================================
  // 1. INLINE SVG ARTWORK GENERATOR (GUARANTEED 100% LOADED IMAGES)
  // ==========================================================================
  function makeSvgDataUrl(label, accentA, accentB, symbol) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#090e1a"/>
          <stop offset="55%" stop-color="${accentA}"/>
          <stop offset="100%" stop-color="${accentB}"/>
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill="url(#bg)"/>
      <circle cx="520" cy="80" r="110" fill="rgba(255,255,255,0.06)"/>
      <circle cx="110" cy="290" r="90" fill="rgba(255,255,255,0.05)"/>
      <path d="M0 250 L180 150 L360 220 L640 90" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="2"/>
      <text x="44" y="135" font-size="56" fill="#ffffff" font-family="sans-serif">${symbol}</text>
      <text x="44" y="215" font-size="38" font-weight="800" fill="#ffffff" font-family="sans-serif">${label}</text>
      <text x="44" y="255" font-size="18" fill="rgba(255,255,255,0.8)" font-family="sans-serif">META IT SCHOOL • FUTURISTIC TECH</text>
    </svg>`;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  }

  // ==========================================================================
  // 2. TRANSLATIONS (UZ / RU / EN)
  // ==========================================================================
  const UI_TEXT = {
    uz: {
      navHome: "Bosh sahifa",
      navAbout: "Biz haqimizda",
      navTracks: "Yo‘nalishlar",
      navCourses: "Kurslar",
      navTeachers: "O‘qituvchilar",
      navProjects: "Loyihalar",
      navContact: "Aloqa",
      enrollBtn: "Ro‘yxatdan o‘tish",
      heroBadge: "✦ NEXT-GEN TECH ACADEMY",
      heroSlogan: "Kelajak kasblarini bugundan o‘rganing!",
      heroDesc: "Zamonaviy texnologiyalar, sun'iy intellekt va dasturlash olamini biz bilan kashf eting.",
      heroCtaCourses: "Kurslarni ko‘rish",
      heroCtaContact: "Biz bilan bog‘lanish",
      statTech: "IT Yo‘nalishlar",
      statPractice: "Amaliy Loyihalar",
      statMentors: "Mentor Yordami",
      aboutTag: "AKADEMIYA HAQIDA",
      aboutTitle: "Biz haqimizda",
      aboutMission: "Bizning maqsadimiz — yoshlarni zamonaviy IT texnologiyalariga o‘rgatish, ularning bilim va ko‘nikmalarini rivojlantirish hamda kelajak kasblariga tayyorlash.",
      aboutItem1Title: "Zamonaviy ta'lim",
      aboutItem1Desc: "Xalqaro IT standartlariga mos o‘quv dasturlari va dolzarb texnologiyalar asosida chuqur bilim beriladi.",
      aboutItem2Title: "Amaliy mashg‘ulotlar",
      aboutItem2Desc: "Nazariya bilan cheklanmasdan, har bir darsda real kod yozish, sxema yig‘ish va model o‘qitish amalga oshiriladi.",
      aboutItem3Title: "Professional mentorlar",
      aboutItem3Desc: "Amaliy tajribaga ega dasturchilar, muhandislar va AI mutaxassislari har bir o‘quvchini bosqichma-bosqich yo‘naltiradi.",
      aboutItem4Title: "Real loyihalar",
      aboutItem4Desc: "O‘quvchilar kurs davomida portfolio uchun tayyor web platformalar, ilovalar, robotlar va AI yechimlar yaratadilar.",
      aboutItem5Title: "Zamonaviy texnologiyalar",
      aboutItem5Desc: "Kuchli ish stansiyalari, elektronika laboratoriyalari, sensorlar va bulutli muhit bilan jihozlangan sinflar.",
      tracksTag: "EKOTIZIM VA TEXNOLOGIYALAR",
      tracksTitle: "IT Yo‘nalishlari",
      tracksDesc: "Istalgan kartochkani bosing — texnologiya vazifasi, qo‘llanilish sohasi va o‘rganish tafsilotlari oynada ochiladi.",
      filterAll: "Barchasi",
      detailBtn: "Batafsil ko‘rish →",
      coursesTag: "O‘QUV DASTURLARI",
      coursesTitle: "Kurslar",
      coursesDesc: "Maqsadingiz va tayyorgarlik darajangizga mos kursni tanlang va ro‘yxatdan o‘ting.",
      courseEnrollBtn: "Kursga yozilish",
      teachersTag: "JAMOA",
      teachersTitle: "O‘qituvchilar",
      teachersDesc: "Tajribali mutaxassislarimiz sizga zamonaviy kasb sirlarini amaliy misollar bilan o‘rgatadilar.",
      projectsTag: "PORTFOLIO",
      projectsTitle: "O‘quvchilar Loyihalari",
      projectsDesc: "Web saytlar, mobil ilovalar, AI loyihalar, robotlar va o‘yinlar.",
      projAll: "Barchasi",
      projWeb: "Web saytlar",
      projMobile: "Mobil ilovalar",
      projAi: "AI loyihalar",
      projRobots: "Robotlar",
      projGames: "O‘yinlar",
      enrollTag: "BOSHLASH VAQTI KELDI",
      enrollTitle: "Kursga Ro‘yxatdan O‘tish",
      enrollDesc: "Ma'lumotlaringizni qoldiring — mentorlarimiz siz bilan bog‘lanib, bepul konsultatsiya va sinov darsiga yozib qo‘yadilar.",
      perk1: "✓ Bepul birinchi sinov darsi",
      perk2: "✓ Bosqichma-bosqich mentorlik qo‘llab-quvvatlovi",
      perk3: "✓ Kurs yakunida sertifikat va loyihalar portfeli",
      labelName: "Ism va familiya",
      labelPhone: "Telefon raqami",
      labelEmail: "Elektron pochta",
      labelTrack: "Qiziqayotgan yo‘nalish",
      labelMessage: "Qo‘shimcha xabar",
      selectPlaceholder: "Yo‘nalishni tanlang...",
      submitFormBtn: "Yuborish",
      errRequired: "Ushbu maydonni to‘ldirish majburiy.",
      errPhone: "To‘g‘ri telefon raqamini kiriting.",
      errEmail: "To‘g‘ri elektron pochta manzilini kiriting.",
      formSuccessMsg: "Arizangiz muvaffaqiyatli yuborildi! META IT SCHOOL mutaxassislari tez orada siz bilan bog‘lanadi.",
      footerAbout: "META IT SCHOOL — dasturlash, sun'iy intellekt, robototexnika va zamonaviy raqamli kasblar bo‘yicha zamonaviy ta'lim markazi.",
      addressLabel: "Manzil:",
      addressValue: "Andijon shahri, Lenskiy ko‘chasi, 144-uy.",
      phoneLabel: "Telefon raqami:",
      footerNavTitle: "Bo‘limlar",
      mapTitle: "Xaritada Manzilimiz",
      copyrightText: "© 2026 META IT SCHOOL. Barcha huquqlar himoyalangan.",
      modalRoleTitle: "Vazifasi va qayerda ishlatiladi",
      modalFeaturesTitle: "Asosiy imkoniyatlar",
      modalStackTitle: "O‘rganiladigan texnologiyalar",
      modalEnrollCta: "Ushbu yo‘nalishga yozilish"
    },
    ru: {
      navHome: "Главная",
      navAbout: "О нас",
      navTracks: "Направления",
      navCourses: "Курсы",
      navTeachers: "Преподаватели",
      navProjects: "Проекты",
      navContact: "Контакты",
      enrollBtn: "Записаться",
      heroBadge: "✦ АКАДЕМИЯ ТЕХНОЛОГИЙ БУДУЩЕГО",
      heroSlogan: "Изучайте профессии будущего уже сегодня!",
      heroDesc: "Откройте мир современных технологий, искусственного интеллекта и программирования вместе с нами.",
      heroCtaCourses: "Смотреть курсы",
      heroCtaContact: "Связаться с нами",
      statTech: "IT Направления",
      statPractice: "Практика и Проекты",
      statMentors: "Поддержка Менторов",
      aboutTag: "ОБ АКАДЕМИИ",
      aboutTitle: "О нас",
      aboutMission: "Наша цель — обучать молодежь современным IT-технологиям, развивать их знания и навыки и готовить к профессиям будущего.",
      aboutItem1Title: "Современное образование",
      aboutItem1Desc: "Актуальные программы, соответствующие международным стандартам IT-индустрии.",
      aboutItem2Title: "Практические занятия",
      aboutItem2Desc: "На каждом уроке ученики пишут реальный код, собирают схемы и обучают модели.",
      aboutItem3Title: "Опытные менторы",
      aboutItem3Desc: "Практикующие разработчики, инженеры и AI-специалисты сопровождают каждого студента.",
      aboutItem4Title: "Реальные проекты",
      aboutItem4Desc: "В процессе обучения студенты создают сайты, приложения, роботов и AI-решения для портфолио.",
      aboutItem5Title: "Современные технологии",
      aboutItem5Desc: "Мощные компьютеры, лаборатории электроники, датчики и облачные инструменты.",
      tracksTag: "ЭКОСИСТЕМА И ТЕХНОЛОГИИ",
      tracksTitle: "IT Направления",
      tracksDesc: "Нажмите на любую карточку, чтобы открыть назначение, сферу применения и возможности технологии.",
      filterAll: "Все",
      detailBtn: "Подробнее →",
      coursesTag: "УЧЕБНЫЕ ПРОГРАММЫ",
      coursesTitle: "Курсы",
      coursesDesc: "Выберите курс под ваш уровень и цель и оставьте заявку на обучение.",
      courseEnrollBtn: "Записаться на курс",
      teachersTag: "КОМАНДА",
      teachersTitle: "Преподаватели",
      teachersDesc: "Наши наставники делятся практическим опытом на реальных кейсах.",
      projectsTag: "ПОРТФОЛИО",
      projectsTitle: "Проекты учеников",
      projectsDesc: "Веб-сайты, мобильные приложения, AI-проекты, роботы и игры.",
      projAll: "Все",
      projWeb: "Веб-сайты",
      projMobile: "Мобильные приложения",
      projAi: "AI проекты",
      projRobots: "Роботы",
      projGames: "Игры",
      enrollTag: "НАЧНИТЕ СЕЙЧАС",
      enrollTitle: "Регистрация на курс",
      enrollDesc: "Оставьте заявку — наши специалисты свяжутся с вами для консультации и пробного урока.",
      perk1: "✓ Бесплатный первый пробный урок",
      perk2: "✓ Пошаговая поддержка менторов",
      perk3: "✓ Сертификат и портфолио проектов",
      labelName: "Имя и фамилия",
      labelPhone: "Номер телефона",
      labelEmail: "Электронная почта",
      labelTrack: "Интересующее направление",
      labelMessage: "Дополнительное сообщение",
      selectPlaceholder: "Выберите направление...",
      submitFormBtn: "Отправить",
      errRequired: "Это поле обязательно для заполнения.",
      errPhone: "Введите корректный номер телефона.",
      errEmail: "Введите корректный email адрес.",
      formSuccessMsg: "Заявка успешно отправлена! Специалисты META IT SCHOOL скоро свяжутся с вами.",
      footerAbout: "META IT SCHOOL — современный образовательный центр программирования, ИИ, робототехники и цифровых профессий.",
      addressLabel: "Адрес:",
      addressValue: "Город Андижан, улица Ленская, дом 144.",
      phoneLabel: "Телефон:",
      footerNavTitle: "Разделы",
      mapTitle: "Мы на карте",
      copyrightText: "© 2026 META IT SCHOOL. Все права защищены.",
      modalRoleTitle: "Назначение и где применяется",
      modalFeaturesTitle: "Ключевые возможности",
      modalStackTitle: "Изучаемые технологии",
      modalEnrollCta: "Записаться на это направление"
    },
    en: {
      navHome: "Home",
      navAbout: "About Us",
      navTracks: "Directions",
      navCourses: "Courses",
      navTeachers: "Teachers",
      navProjects: "Projects",
      navContact: "Contact",
      enrollBtn: "Enroll Now",
      heroBadge: "✦ NEXT-GEN TECH ACADEMY",
      heroSlogan: "Learn the careers of the future today!",
      heroDesc: "Discover modern technologies, artificial intelligence, and the world of programming with us.",
      heroCtaCourses: "Explore Courses",
      heroCtaContact: "Contact Us",
      statTech: "IT Directions",
      statPractice: "Hands-on Projects",
      statMentors: "Mentor Support",
      aboutTag: "ABOUT THE ACADEMY",
      aboutTitle: "About Us",
      aboutMission: "Our mission is to teach youth modern IT technologies, develop their knowledge and skills, and prepare them for future careers.",
      aboutItem1Title: "Modern Education",
      aboutItem1Desc: "Up-to-date curricula aligned with modern industry standards and real workflows.",
      aboutItem2Title: "Hands-on Practice",
      aboutItem2Desc: "Every session emphasizes practical coding, circuit building, and real-world problem solving.",
      aboutItem3Title: "Expert Mentors",
      aboutItem3Desc: "Practicing engineers, developers, and AI specialists guide students step by step.",
      aboutItem4Title: "Real Projects",
      aboutItem4Desc: "Students build portfolio-ready websites, apps, robots, and AI solutions.",
      aboutItem5Title: "Modern Infrastructure",
      aboutItem5Desc: "Equipped labs with high-performance workstations, robotics kits, sensors, and cloud tools.",
      tracksTag: "ECOSYSTEM & STACK",
      tracksTitle: "IT Directions",
      tracksDesc: "Click any card to open full details on its role, real-world usage, and key capabilities.",
      filterAll: "All",
      detailBtn: "View Details →",
      coursesTag: "LEARNING PROGRAMS",
      coursesTitle: "Courses",
      coursesDesc: "Choose a structured program matching your goal and skill level.",
      courseEnrollBtn: "Enroll in Course",
      teachersTag: "FACULTY",
      teachersTitle: "Teachers",
      teachersDesc: "Experienced mentors guide you through practical engineering and software development.",
      projectsTag: "PORTFOLIO",
      projectsTitle: "Student Projects",
      projectsDesc: "Websites, mobile apps, AI projects, robots, and games.",
      projAll: "All",
      projWeb: "Websites",
      projMobile: "Mobile Apps",
      projAi: "AI Projects",
      projRobots: "Robots",
      projGames: "Games",
      enrollTag: "START YOUR JOURNEY",
      enrollTitle: "Course Registration",
      enrollDesc: "Submit your details and our team will contact you for a consultation and trial session.",
      perk1: "✓ Free introductory trial lesson",
      perk2: "✓ Step-by-step mentor guidance",
      perk3: "✓ Certificate and real project portfolio",
      labelName: "Full Name",
      labelPhone: "Phone Number",
      labelEmail: "Email Address",
      labelTrack: "Preferred Direction",
      labelMessage: "Additional Message",
      selectPlaceholder: "Select a direction...",
      submitFormBtn: "Submit",
      errRequired: "This field is required.",
      errPhone: "Please enter a valid phone number.",
      errEmail: "Please enter a valid email address.",
      formSuccessMsg: "Your application has been submitted! META IT SCHOOL will contact you shortly.",
      footerAbout: "META IT SCHOOL — modern IT academy for software engineering, AI, robotics, and digital skills.",
      addressLabel: "Address:",
      addressValue: "Andijan city, Lenskiy street, house 144.",
      phoneLabel: "Phone:",
      footerNavTitle: "Sections",
      mapTitle: "Location Map",
      copyrightText: "© 2026 META IT SCHOOL. All rights reserved.",
      modalRoleTitle: "Purpose & Where It Is Used",
      modalFeaturesTitle: "Key Capabilities",
      modalStackTitle: "Related Technologies",
      modalEnrollCta: "Enroll in This Direction"
    }
  };

  // ==========================================================================
  // 3. COMPLETE IT DIRECTIONS & PROGRAMMING DATA (5 CATEGORIES + ALL ITEMS)
  // ==========================================================================
  const TRACK_CATEGORIES = [
    {
      id: "frontend",
      title: { uz: "A. Frontend Development", ru: "A. Frontend Development", en: "A. Frontend Development" },
      subtitle: {
        uz: "Foydalanuvchi interfeysi, vizual tajriba va zamonaviy web ilovalar",
        ru: "Пользовательские интерфейсы, интерактивность и современные веб-приложения",
        en: "User interfaces, interactive web apps, and modern visual experiences"
      },
      accent: ["#0284c7", "#4f46e5"],
      symbol: "🎨",
      items: [
        { name: "HTML", short: "Web sahifalarning semantik tuzilmasi va asosiy skeleti.", usage: "Har bir web sayt va ilova sahifasining mazmuniy va semantik arxitekturasini shakllantirishda ishlatiladi.", features: ["Semantik teglar (header, main, article, section)", "Formlar va foydalanuvchi kiritish maydonlari", "SEO va ekran o‘quvchilar uchun qulay tuzilma"], stack: ["HTML5", "Semantic Markup", "Accessibility", "Canvas"] },
        { name: "CSS", short: "Sayt dizayni, ranglar, tipografiya, grid va animatsiyalar.", usage: "Interfeyslarni bezash, layout qurish, hover va scroll animatsiyalarini yaratishda qo‘llaniladi.", features: ["Flexbox va CSS Grid layout tizimlari", "Custom properties va gradientlar", "Keyframes va transition animatsiyalar"], stack: ["CSS3", "Flexbox", "Grid", "Animations"] },
        { name: "JavaScript", short: "Web sahifalarni jonlantiruvchi asosiy dasturlash tili.", usage: "Interaktiv tugmalar, modal oynalar, API so‘rovlar, o‘yinlar va dinamik interfeyslar yaratishda ishlatiladi.", features: ["DOM manipulyatsiyasi va hodisalar", "Asinxron dasturlash (Fetch, Async/Await)", "Modulli arxitektura va state boshqaruvi"], stack: ["ES6+", "DOM API", "Fetch API", "Modules"] },
        { name: "TypeScript", short: "Statik tiplashtirilgan JavaScript — yirik loyihalar uchun.", usage: "Katta jamoaviy loyihalarda xatolarni kod yozish jarayonidayoq aniqlash va xavfsiz kod yozishda ishlatiladi.", features: ["Interface va Type ta'riflari", "Generics va qat'iy tiplashtirish", "IDE avtoto‘ldirish va refactoring"], stack: ["TypeScript", "Types & Interfaces", "Generics", "Compiler"] },
        { name: "React.js", short: "Komponentlarga asoslangan mashhur frontend kutubxonasi.", usage: "SPA (Single Page Application) va murakkab foydalanuvchi interfeyslarini qayta ishlatiluvchi komponentlarda qurishda ishlatiladi.", features: ["Komponentli arxitektura va Props", "Hooks (useState, useEffect, useMemo)", "Katta ekotizim va tezkor render"], stack: ["React", "JSX", "Hooks", "Router"] },
        { name: "Vue.js", short: "Moslashuvchan, o‘rganishga qulay va reaktiv frontend freymvork.", usage: "Tezkor va silliq web ilovalar, boshqaruv panellari hamda interaktiv sahifalar yaratishda qo‘llaniladi.", features: ["Reaktiv ma'lumotlar bog‘lanishi", "Single File Components (.vue)", "Oddiy va tushunarli sintaksis"], stack: ["Vue 3", "Composition API", "Pinia", "Router"] },
        { name: "Angular", short: "Korporativ darajadagi to‘liq funksional web freymvork.", usage: "Yirik bank, ERP, CRM va korporativ web tizimlarni standartlashtirilgan arxitekturada yaratishda ishlatiladi.", features: ["TypeScript asosidagi kuchli struktura", "Dependency Injection va RxJS", "Katta jamoalar uchun qat'iy qoidalar"], stack: ["Angular", "TypeScript", "RxJS", "CLI"] },
        { name: "Next.js", short: "SSR va SSG qo‘llab-quvvatlovchi zamonaviy React freymvorki.", usage: "Yuqori SEO ko‘rsatkichli saytlar, e-commerce platformalar va full-stack web ilovalar yaratishda qo‘llaniladi.", features: ["Server-Side Rendering va Static Generation", "Avtomatik marshrutlash va optimallashtirish", "API routes va tezkor yuklanish"], stack: ["Next.js", "React", "SSR / SSG", "Routing"] },
        { name: "Bootstrap", short: "Tayyor komponentlar va grid tizimiga ega CSS freymvork.", usage: "Tezkor prototiplar, admin panellar va moslashuvchan web sahifalarni qisqa muddatda yig‘ishda ishlatiladi.", features: ["12 ustunli responsive grid", "Tayyor navbar, modal va formalar", "Keng tarqalgan klasslar to‘plami"], stack: ["Bootstrap 5", "Grid", "Components", "Utilities"] },
        { name: "Tailwind CSS", short: "Utility-first yondashuvdagi zamonaviy CSS freymvork.", usage: "Maxsus futuristik va individual dizaynlarni CSS fayllarni shishirmasdan tezkor yozishda ishlatiladi.", features: ["Utility klasslar orqali tezkor dizayn", "Responsive va dark mode oson sozlanadi", "Ishlatilmagan stillarni avtomatik tozalash"], stack: ["Tailwind CSS", "Utility Classes", "Responsive", "Dark Mode"] },
        { name: "Responsive Web Design", short: "Barcha ekran o‘lchamlariga (telefon, planshet, desktop) moslashuv.", usage: "Smartfon, planshet, noutbuk va katta monitorlarda interfeysning buzilmasdan chiroyli ko‘rinishini ta'minlaydi.", features: ["Media queries va fluid o‘lchamlar", "Touch va desktop boshqaruv mosligi", "Mobil ustuvor (Mobile-First) dizayn"], stack: ["Media Queries", "Fluid Layout", "Viewport", "Mobile-First"] },
        { name: "UI/UX Design", short: "Foydalanuvchi interfeysi (UI) va foydalanuvchi tajribasi (UX) dizayni.", usage: "Ilova va saytlarning qulayligi, mantiqiy oqimi, ranglar uyg‘unligi va vizual jozibadorligini loyihalashda ishlatiladi.", features: ["Wireframe, mockup va prototiplash", "Dizayn tizimlari va komponent kutubxonasi", "Foydalanuvchi ssenariylari tahlili"], stack: ["UI Design", "UX Research", "Wireframing", "Prototyping"] }
      ]
    },
    {
      id: "backend",
      title: { uz: "B. Backend Development", ru: "B. Backend Development", en: "B. Backend Development" },
      subtitle: {
        uz: "Server mantiqi, ma'lumotlar bazasi, xavfsizlik va API arxitekturasi",
        ru: "Серверная логика, базы данных, безопасность и API-архитектура",
        en: "Server logic, databases, security, and API architecture"
      },
      accent: ["#059669", "#0284c7"],
      symbol: "⚙️",
      items: [
        { name: "Node.js", short: "Server tomonida JavaScript ishga tushirish muhiti.", usage: "Real-time chatlar, API serverlar, streaming va yuqori tezlikdagi web xizmatlar yaratishda ishlatiladi.", features: ["Event-driven va non-blocking I/O", "Katta NPM kutubxonalar ekotizimi", "Frontend bilan yagona JS tili"], stack: ["Node.js", "Event Loop", "NPM", "Async I/O"] },
        { name: "Express.js", short: "Node.js uchun tezkor va minimalistik web freymvork.", usage: "REST API yaratish, middleware zanjirlari qurish va backend marshrutlarni boshqarishda qo‘llaniladi.", features: ["Yengil va moslashuvchan routing", "Middleware orqali autentifikatsiya va loglar", "REST xizmatlarni tezkor ishga tushirish"], stack: ["Express.js", "Middleware", "Routing", "REST"] },
        { name: "Python", short: "O‘qishga qulay, kuchli va ko‘p qirrali dasturlash tili.", usage: "Web backend, ma'lumotlar tahlili, avtomatlashtirish va sun'iy intellekt tizimlarida keng qo‘llaniladi.", features: ["Toza va tushunarli sintaksis", "Boy standart va tashqi kutubxonalar", "Tezkor prototiplash va ishlab chiqarish"], stack: ["Python 3", "OOP", "Asyncio", "Packages"] },
        { name: "Django", short: "Python uchun mukammal va xavfsiz web freymvork.", usage: "Murakkab web portallar, admin panelli tizimlar va ma'lumotlar bazasiga boy loyihalarda ishlatiladi.", features: ["O‘rnatilgan ORM va Admin panel", "Xavfsizlik himoyalari (CSRF, XSS, SQLi)", "Tezkor backend ishlab chiqish"], stack: ["Django", "ORM", "Admin", "MVT"] },
        { name: "Flask", short: "Python uchun ixcham va moslashuvchan mikro-freymvork.", usage: "Mikroservislar, AI modellarni API ko‘rinishida chiqarish va ixcham web ilovalarda qo‘llaniladi.", features: ["Minimalistik va erkin arxitektura", "Plaginlar orqali kengaytiriladigan", "API va prototiplar uchun qulay"], stack: ["Flask", "REST API", "Jinja2", "Microservices"] },
        { name: "PHP", short: "Web loyihalar va saytlar uchun keng qo‘llaniladigan server tili.", usage: "Dinamik web saytlar, CRM tizimlar va kontent boshqaruv platformalarida ishlatiladi.", features: ["Web hostinglarda keng qo‘llab-quvvatlanadi", "Ma'lumotlar bazalari bilan oson integratsiya", "Katta tayyor yechimlar bazasi"], stack: ["PHP 8+", "Composer", "PDO", "Web Server"] },
        { name: "Laravel", short: "Zamonaviy arxitekturaga ega mashhur PHP freymvork.", usage: "Zamonaviy web ilovalar, API platformalar, navbat tizimlari va autentifikatsiyani tez qurishda ishlatiladi.", features: ["Eloquent ORM va Blade shablonlari", "Queues, Jobs va Events mexanizmi", "Xavfsizlik va migratsiyalar tizimi"], stack: ["Laravel", "Eloquent", "Artisan", "REST"] },
        { name: "Java", short: "Barqaror, kross-platformali va korporativ dasturlash tili.", usage: "Bank tizimlari, yirik enterprise backend va yuqori yuklamali tizimlarda qo‘llaniladi.", features: ["Kuchli tiplashtirish va JVM ekotizimi", "Ko‘p oqimli (multithreading) ishlash", "Yuqori ishonchlilik va miqyoslanish"], stack: ["Java", "JVM", "OOP", "Multithreading"] },
        { name: "Spring Boot", short: "Java asosida mikroservis va enterprise backend yaratish freymvorki.", usage: "Zamonaviy mikroservis arxitekturasi, REST/gRPC xizmatlar va xavfsiz korporativ tizimlarda ishlatiladi.", features: ["Tezkor sozlash va auto-configuration", "Spring Security va Spring Data", "Mikroservislarga tayyor ekotizim"], stack: ["Spring Boot", "Spring Security", "JPA", "REST"] },
        { name: "C#", short: "Zamonaviy obyektga yo‘naltirilgan dasturlash tili.", usage: "Backend xizmatlar, desktop dasturlar va o‘yin ishlab chiqishda keng qo‘llaniladi.", features: ["Kuchli tiplashtirish va LINQ", "Asinxron dasturlash (async/await)", "Keng imkoniyatli kutubxonalar"], stack: ["C#", ".NET", "LINQ", "Async/Await"] },
        { name: "ASP.NET", short: "Yuqori unumdorlikka ega .NET web va API freymvorki.", usage: "Xavfsiz web API, korporativ portal va yuqori tezlikdagi backend xizmatlar yaratishda ishlatiladi.", features: ["Yuqori ishlash tezligi", "Dependency Injection va Middleware", "Kross-platformali (.NET Core)"], stack: ["ASP.NET Core", "Web API", "Entity Framework", "JWT"] },
        { name: "REST API", short: "HTTP protokoli asosida ma'lumot almashish arxitekturasi.", usage: "Frontend, mobil ilovalar va tashqi servislar o‘rtasida JSON ma'lumot almashishda qo‘llaniladi.", features: ["GET, POST, PUT, DELETE metodlari", "Stateless va standart status kodlar", "Mobil va web ilovalar bilan oson ulanish"], stack: ["HTTP/HTTPS", "JSON", "Endpoints", "Auth"] },
        { name: "GraphQL", short: "Mijozga faqat kerakli ma'lumotni olish imkonini beruvchi so‘rov tili.", usage: "Murakkab ma'lumot bog‘lanishlariga ega web va mobil ilovalarda samarali so‘rovlar uchun ishlatiladi.", features: ["Aniq va moslashuvchan so‘rovlar", "Ortiqcha ma'lumot yuklanishini kamaytiradi", "Yagona endpoint orqali boshqaruv"], stack: ["GraphQL", "Schema", "Queries", "Mutations"] }
      ]
    },
    {
      id: "ai",
      title: { uz: "C. Sun'iy Intellekt (AI)", ru: "C. Искусственный Интеллект (AI)", en: "C. Artificial Intelligence (AI)" },
      subtitle: {
        uz: "Aqlli algoritmlar, neyron tarmoqlar, generativ AI va ma'lumotlar ilmi",
        ru: "Умные алгоритмы, нейросети, генеративный ИИ и наука о данных",
        en: "Intelligent algorithms, neural networks, generative AI, and data science"
      },
      accent: ["#7c3aed", "#db2777"],
      symbol: "AI",
      items: [
        { name: "Machine Learning", short: "Ma'lumotlardan o‘rganib bashorat qiluvchi algoritmlar.", usage: "Tavsiya tizimlari, firibgarlikni aniqlash, narx bashorati va tasniflash vazifalarida ishlatiladi.", features: ["Supervised va Unsupervised o‘qitish", "Regressiya va klassifikatsiya modellari", "Modelni baholash va optimallashtirish"], stack: ["Scikit-learn", "NumPy", "Pandas", "ML Models"] },
        { name: "Deep Learning", short: "Ko‘p qatlamli neyron tarmoqlar asosidagi chuqur o‘rganish.", usage: "Rasm, ovoz, matn va murakkab signallarni yuqori aniqlikda tahlil qilishda qo‘llaniladi.", features: ["Katta hajmdagi ma'lumotlarda yuqori aniqlik", "Avtomatik belgi (feature) ajratish", "GPU hisoblashlar bilan tezkor o‘qitish"], stack: ["Deep Learning", "GPU", "Backpropagation", "Embeddings"] },
        { name: "Neural Networks", short: "Biologik miyadan ilhomlangan hisoblash tarmoqlari.", usage: "Naqsh tanish, bashorat qilish, tasvir qayta ishlash va generativ modellarning asosi hisoblanadi.", features: ["Qatlamlar (Input, Hidden, Output)", "Aktivatsiya funksiyalari va vaznlar", "CNN, RNN va Transformer arxitekturalari"], stack: ["CNN", "RNN", "Transformers", "Weights"] },
        { name: "Generative AI", short: "Yangi matn, rasm, kod va audio yaratuvchi sun'iy intellekt.", usage: "Kontent yaratish, kod yozishga yordam berish, dizayn g‘oyalari va sun'iy yordamchilarda ishlatiladi.", features: ["Matn, kod va vizual generatsiya", "Kontekst asosida javob shakllantirish", "Ish unumdorligini keskin oshiradi"], stack: ["LLM", "Diffusion", "Prompting", "Fine-tuning"] },
        { name: "ChatGPT", short: "Muloqot, tahlil, kodlash va g‘oyalar generatsiyasi uchun AI tizimi.", usage: "Ta'lim, dasturlash, tarjima, hujjat tahlili va mijozlarga yordam botlarida qo‘llaniladi.", features: ["Tabiiy tilda muloqot olib borish", "Kod tahlili, yozish va tushuntirish", "Murakkab vazifalarni bosqichma-bosqich yechish"], stack: ["LLM", "Prompt Engineering", "API", "Assistants"] },
        { name: "Computer Vision", short: "Kamera va tasvirlar orqali dunyoni ko‘rish va tahlil qilish.", usage: "Yuzni tanish, transport oqimini nazorat qilish, tibbiy tahlil va robot ko‘rish tizimlarida ishlatiladi.", features: ["Obyektlarni aniqlash va kuzatish", "Tasvir segmentatsiyasi", "Real vaqtda video oqimini tahlil qilish"], stack: ["OpenCV", "Object Detection", "CNN", "Vision Models"] },
        { name: "Natural Language Processing", short: "Inson tilini tushunish, tahlil qilish va yaratish texnologiyasi.", usage: "Tarjimonlar, ovozli yordamchilar, chat-botlar va matn tahlili tizimlarida ishlatiladi.", features: ["Matnni tasniflash va sentiment tahlili", "Tarjima va savol-javob tizimlari", "Tokenizatsiya va til modellari"], stack: ["NLP", "Tokenization", "Transformers", "Embeddings"] },
        { name: "Robotics AI", short: "Robotlarga avtonom qaror qabul qilish imkonini beruvchi AI.", usage: "Avtonom robotlar, dronlar va aqlli manipulyatorlarni murakkab muhitda boshqarishda ishlatiladi.", features: ["Muhitni xaritalash va navigatsiya", "Sensor va kamera ma'lumotlarini birlashtirish", "Mustaqil harakat rejalashtirish"], stack: ["SLAM", "Computer Vision", "Path Planning", "Control"] },
        { name: "Data Science", short: "Ma'lumotlardan foydali bilim va qarorlar chiqarish fani.", usage: "Biznes tahlili, prognozlash, ilmiy tadqiqotlar va mahsulot metrikalarini o‘rganishda ishlatiladi.", features: ["Ma'lumotlarni tozalash va tahlil qilish", "Statistik modellashtirish va vizualizatsiya", "A/B testlar va qaror qabul qilish"], stack: ["Python", "Pandas", "SQL", "Visualization"] },
        { name: "TensorFlow", short: "Google tomonidan yaratilgan mashhur ML va DL kutubxonasi.", usage: "Neyron tarmoqlarni qurish, o‘qitish va server, mobil hamda web muhitda ishga tushirishda ishlatiladi.", features: ["Kuchli Keras yuqori darajali API", "Production muhitga mos deploy vositalari", "Katta hamjamiyat va tayyor modellar"], stack: ["TensorFlow", "Keras", "TF Lite", "Neural Nets"] },
        { name: "PyTorch", short: "Moslashuvchan va ilmiy-amaliy tadqiqotlarda mashhur DL freymvork.", usage: "Chuqur o‘rganish, zamonaviy LLM va computer vision modellarini yaratishda keng ishlatiladi.", features: ["Dinamik hisoblash grafiklari", "Python bilan tabiiy integratsiya", "Tezkor eksperiment va model o‘qitish"], stack: ["PyTorch", "Tensors", "Autograd", "Deep Learning"] },
        { name: "AI Automation", short: "Jarayonlarni AI agentlar va workflow vositalari bilan avtomatlashtirish.", usage: "Takrorlanuvchi ofis, aloqa, ma'lumot yig‘ish va boshqaruv jarayonlarini avtomatlashtirishda ishlatiladi.", features: ["AI agentlar va webhook integratsiyalar", "Hujjat va so‘rovlarni avtomatik qayta ishlash", "Vaqt va resurslarni tejash"], stack: ["AI Agents", "APIs", "Workflows", "Automation"] }
      ]
    },
    {
      id: "robotics",
      title: { uz: "D. Robototexnika", ru: "D. Робототехника", en: "D. Robotics" },
      subtitle: {
        uz: "Elektronika, sensorlar, mikrokontrollerlar va aqlli robot qurilmalar",
        ru: "Электроника, датчики, микроконтроллеры и умные робототехнические системы",
        en: "Electronics, sensors, microcontrollers, and smart robotic systems"
      },
      accent: ["#ea580c", "#eab308"],
      symbol: "💮",
      items: [
        { name: "Arduino", short: "Elektronika va prototiplash uchun mashhur mikrokontroller platformasi.", usage: "Sensorlar, motorlar, LED tizimlar va interaktiv qurilmalarni tez yig‘ish hamda dasturlashda ishlatiladi.", features: ["Qulay C/C++ muhiti va keng shieldlar", "Analog va raqamli pinlar bilan ishlash", "Ta'lim va prototiplash uchun ideal"], stack: ["Arduino", "C/C++", "Sensors", "Servos"] },
        { name: "Raspberry Pi", short: "Kredit karta o‘lchamidagi kuchli mini-kompyuter.", usage: "Robot miyasi, smart-uy markazi, kamera tahlili va Linux asosidagi qurilmalarda ishlatiladi.", features: ["To‘liq Linux operatsion tizimi", "GPIO pinlar, Wi-Fi, Bluetooth va kamera", "Python va AI modellarini ishga tushirish"], stack: ["Raspberry Pi", "Linux", "Python", "GPIO"] },
        { name: "LEGO Robotics", short: "Modulli konstruktor va dasturlash orqali robototexnika.", usage: "Algoritmik fikrlash, mexanika, sensorlar va robot harakatlarini o‘rganishda qo‘llaniladi.", features: ["Tez yig‘iluvchi mustahkam mexanizmlar", "Motor va datchiklar bilan aniq boshqaruv", "Musobaqa va loyihalar uchun qulay"], stack: ["LEGO Mindstorms / SPIKE", "Motors", "Sensors", "Blocks / Python"] },
        { name: "Industrial Robotics", short: "Zavod va ishlab chiqarish liniyalaridagi sanoat robotlari.", usage: "Avtomobilsozlik, payvandlash, qadoqlash va aniq yig‘uv jarayonlarida ishlatiladi.", features: ["Yuqori aniqlik va takrorlanuvchanlik", "Og‘ir yuk ko‘tarish va xavfsizlik zonalari", "24/7 uzluksiz ishlash qobiliyati"], stack: ["Manipulators", "Kinematics", "PLC", "Safety Sensors"] },
        { name: "Mobile Robots", short: "G‘ildirakli yoki gusenitsali harakatlanuvchi robot platformalar.", usage: "Ombor logistikasi, yetkazib berish, qutqaruv va ko‘rik vazifalarida ishlatiladi.", features: ["Turli sirtlarda harakatlanish", "To‘siqlarni aylanib o‘tish va navigatsiya", "Batareya energiyasini samarali boshqarish"], stack: ["Wheel Odometry", "Motor Drivers", "LiDAR", "Navigation"] },
        { name: "Autonomous Robots", short: "Inson aralashuvisiz muhitni anglab harakatlanuvchi robotlar.", usage: "Avtonom yetkazib berish, aqlli omborlar va murakkab maydonlarda ishlatiladi.", features: ["Sensor fusion va xaritalash", "Mustaqil yo‘nalish tanlash", "Xavfni aniqlab to‘xtash yoki burilish"], stack: ["Autonomous Nav", "SLAM", "Sensors", "Control Loop"] },
        { name: "Drone Programming", short: "Uchuvchisiz uchish apparatlari (UAV) parvozi va missiyalarini kodlash.", usage: "Aerofotosuratga olish, qishloq xo‘jaligi monitoringi, tekshiruv va avtonom parvozlarda ishlatiladi.", features: ["Barqarorlashtirish va GPS/optik navigatsiya", "Avtomatik marshrut va missiya ssenariylari", "Kamera va telemetriya ma'lumotlari"], stack: ["Flight Controllers", "Telemetry", "Autonomous Flight", "Vision"] },
        { name: "Robot Sensors", short: "Robotga atrof-muhitni sezish imkonini beruvchi datchiklar.", usage: "Masofa, harorat, yorug‘lik, burchak, bosim va gazni o‘lchashda qo‘llaniladi.", features: ["Ultrasonik, IR, LiDAR va IMU sensorlar", "Aniq o‘lchov va signal filtrlash", "Qaror qabul qilish uchun kirish ma'lumoti"], stack: ["Ultrasonic", "IMU / Gyro", "LiDAR", "IR & Temp"] },
        { name: "Smart Systems", short: "Sensorlar, tarmoq va avtomatik boshqaruv birlashgan tizimlar.", usage: "Aqlli uy, aqlli issiqxona, energiya tejash va avtomatlashtirilgan binolarda ishlatiladi.", features: ["Sharoitga qarab avtomatik javob", "Masofadan monitoring va boshqaruv", "Energiya sarfini optimallashtirish"], stack: ["Automation", "Relays", "Controllers", "Dashboards"] },
        { name: "IoT", short: "Internet of Things — qurilmalarning internet orqali bog‘lanishi.", usage: "Masofaviy monitoring, aqlli qurilmalar va bulutli telemetriya tizimlarida ishlatiladi.", features: ["Qurilmalardan bulutga ma'lumot uzatish", "Mobil va web orqali real vaqt boshqaruvi", "Wi-Fi, MQTT va simsiz protokollar"], stack: ["MQTT", "Wi-Fi / BLE", "Cloud Telemetry", "Smart Devices"] },
        { name: "Embedded Systems", short: "Muayyan qurilma ichiga o‘rnatilgan maxsus kompyuter tizimlari.", usage: "Maishiy texnika, tibbiy asboblar, avtomobil bloklari va sanoat kontrollerlarida ishlatiladi.", features: ["Real vaqtda ishlash (RTOS) imkoniyati", "Kam quvvat sarfi va yuqori barqarorlik", "Uskuna darajasida to‘g‘ridan-to‘g‘ri boshqaruv"], stack: ["Microcontrollers", "C / C++", "RTOS", "Hardware Interfacing"] }
      ]
    },
    {
      id: "programming",
      title: { uz: "E. Dasturlash Olami", ru: "E. Мир Программирования", en: "E. World of Programming" },
      subtitle: {
        uz: "Dasturlashning barcha asosiy turlari, tillar va zamonaviy IT sohalari",
        ru: "Основные направления разработки, языки программирования и IT-инфраструктура",
        en: "Core software engineering domains, programming languages, and IT infrastructure"
      },
      accent: ["#2563eb", "#0891b2"],
      symbol: "💻",
      items: [
        { name: "Web Development", short: "Veb-saytlar, web ilovalar va onlayn platformalar yaratish.", usage: "Startaplar, biznes saytlari, e-commerce va web servislar qurishda ishlatiladi.", features: ["Frontend va Backend integratsiyasi", "Brauzer standartlari va xavfsizlik", "Yuqori tezlik va moslashuvchanlik"], stack: ["HTML/CSS/JS", "APIs", "Databases", "Web Apps"] },
        { name: "Mobile Development", short: "iOS va Android smartfonlar uchun mobil ilovalar yaratish.", usage: "Foydalanuvchilar qo‘lidagi mobil ilovalar, fintech va xizmat dasturlarida ishlatiladi.", features: ["Native va cross-platform yondashuvlar", "Push-bildirishnomalar va sensorlar", "Silliq mobil interfeys va offline rejim"], stack: ["Android", "iOS", "Mobile UI", "APIs"] },
        { name: "Desktop Development", short: "Kompyuter operatsion tizimlari uchun dasturlar yaratish.", usage: "Hisob-kitob, muhandislik, media va lokal unumdorlik dasturlarida ishlatiladi.", features: ["Mahalliy tizim resurslariga to‘g‘ri kirish", "Barqaror ishlash va fayl tizimi bilan ish", "Windows, macOS va Linux qo‘llovi"], stack: ["Desktop Apps", "File System", "Native UI", "Cross-platform"] },
        { name: "Game Development", short: "2D va 3D kompyuter hamda mobil o‘yinlar yaratish.", usage: "Interaktiv o‘yinlar, simulyatorlar va virtual muhitlar ishlab chiqishda ishlatiladi.", features: ["Game loop, fizika va animatsiyalar", "AI raqiblar, darajalar va ovoz effekti", "Grafika va FPS optimallashtirish"], stack: ["Game Loop", "Physics", "3D/2D", "Shaders & AI"] },
        { name: "Python Programming", short: "Universal, tezkor o‘rganiladigan va kuchli dasturlash tili.", usage: "Backend, avtomatlashtirish, skriptlar, Data Science va AI loyihalarida ishlatiladi.", features: ["Kuchli kutubxonalar ekotizimi", "Qisqa va o‘qilishi oson kod", "Katta jamoa va keng qo‘llanilish"], stack: ["Python", "Scripting", "APIs", "Data & AI"] },
        { name: "Java Programming", short: "Kross-platformali va yirik tizimlar uchun mustahkam til.", usage: "Korporativ backend, moliyaviy tizimlar va Android ekotizimida qo‘llaniladi.", features: ["Write Once, Run Anywhere (JVM)", "Kuchli OOP va xavfsizlik modeli", "Uzoq muddatli barqarorlik"], stack: ["Java", "OOP", "JVM", "Enterprise"] },
        { name: "C Programming", short: "Tizimli dasturlash va past darajali boshqaruv asosi.", usage: "Operatsion tizimlar, drayverlar, mikrokontrollerlar va yuqori tezlikdagi modullarda ishlatiladi.", features: ["Xotira ustidan bevosita nazorat", "Minimal overhead va yuqori tezlik", "Ko‘plab zamonaviy tillarga poydevor"], stack: ["C", "Pointers", "Memory", "Systems"] },
        { name: "C++ Programming", short: "Yuqori unumdorlikli dasturlar, o‘yin dvigatellari va tizimlar tili.", usage: "O‘yinlar, 3D grafika, real-time tizimlar, robototexnika va moliyaviy dvigatellarda ishlatiladi.", features: ["Protsedural, OOP va generic dasturlash", "Maksimal hisoblash tezligi", "Kuchli resurs boshqaruvi"], stack: ["C++", "STL", "Performance", "Systems"] },
        { name: "C# Programming", short: "Zamonaviy, tiplashtirilgan va kuchli obyektga yo‘naltirilgan til.", usage: ".NET web ilovalar, biznes tizimlar va o‘yin ishlab chiqishda qo‘llaniladi.", features: ["Zamonaviy til konstruksiyalari", "Asinxronlik va LINQ imkoniyatlari", "Kuchli tooling va xavfsizlik"], stack: ["C#", ".NET", "OOP", "Async"] },
        { name: "JavaScript Programming", short: "Web va full-stack muhitning asosiy dasturlash tili.", usage: "Interaktiv saytlar, web ilovalar, Node.js serverlar va avtomatlashtirishda ishlatiladi.", features: ["Brauzer va serverda ishlaydi", "Asinxron hodisalarga boy model", "Keng kutubxona va freymvorklar"], stack: ["JavaScript", "Async", "Web", "Node"] },
        { name: "Kotlin", short: "Android va kross-platformali dasturlash uchun zamonaviy til.", usage: "Zamonaviy Android ilovalar va server backend yechimlarida ishlatiladi.", features: ["Null-safety va ixcham sintaksis", "Java bilan 100% moslik", "Coroutines orqali qulay asinxronlik"], stack: ["Kotlin", "Android", "Coroutines", "Multiplatform"] },
        { name: "Swift", short: "Apple qurilmalari (iOS, macOS, watchOS) uchun zamonaviy til.", usage: "iPhone va iPad ilovalarini yuqori tezlik va xavfsizlik bilan yaratishda ishlatiladi.", features: ["Xavfsiz va tezkor sintaksis", "Apple UI va tizim APIlari bilan uyg‘unlik", "Zamonaviy xotira boshqaruvi"], stack: ["Swift", "iOS", "Apple Ecosystem", "UI"] },
        { name: "Go", short: "Google yaratgan sodda, tezkor va parallel tizimlar tili.", usage: "Mikroservislar, bulutli infratuzilma, tarmoq xizmatlari va yuqori yuklamali APIlarda ishlatiladi.", features: ["Goroutines bilan oson parallelizm", "Tezkor kompilyatsiya va yagona binary", "Oddiy va o‘qilishi oson kod"], stack: ["Golang", "Goroutines", "Microservices", "Cloud"] },
        { name: "Rust", short: "Xotira xavfsizligi va yuqori tezlikka ega tizimli til.", usage: "Xavfsiz tizim modullari, blokcheyn, webassembly va yuqori unumdor servislarda ishlatiladi.", features: ["Garbage collector-siz xotira xavfsizligi", "Zero-cost abstraksiyalar", "Yuqori ishonchlilik va tezlik"], stack: ["Rust", "Ownership", "Performance", "Safety"] },
        { name: "SQL", short: "Relyatsion ma'lumotlar bazalarini boshqarish va so‘rov tili.", usage: "Foydalanuvchilar, buyurtmalar, tranzaksiyalar va analitik hisobotlar bilan ishlashda ishlatiladi.", features: ["JOIN, indeksatsiya va tranzaksiyalar", "Ma'lumotlar yaxlitligi va aniqligi", "Barcha biznes tizimlarning asosi"], stack: ["SQL", "Relational DB", "Queries", "Indexes"] },
        { name: "Cybersecurity", short: "Tizimlar, tarmoqlar va ma'lumotlarni kiberhujumlardan himoyalash.", usage: "Web xavfsizlik, zaifliklarni aniqlash, shifrlash va infrastrukturani muhofaza qilishda ishlatiladi.", features: ["Zaiflik auditi va himoya choralari", "Autentifikatsiya va shifrlash tamoyillari", "Hodisalarni monitoring qilish"], stack: ["Security", "Encryption", "Auth", "Network Defense"] },
        { name: "DevOps", short: "Dastur ishlab chiqish va server infratuzilmasini avtomatlashtirish.", usage: "CI/CD jarayonlari, konteynerizatsiya va serverlarda xatoliksiz reliz qilishda ishlatiladi.", features: ["Avtomatik test va deploy (CI/CD)", "Konteynerlar va muhit bir xilligi", "Monitoring va barqarorlik"], stack: ["CI/CD", "Containers", "Linux", "Automation"] },
        { name: "Cloud Computing", short: "Hisoblash resurslari va xizmatlarini bulut orqali boshqarish.", usage: "Miqyoslanuvchi serverlar, saqlash omborlari va global web ilovalarda ishlatiladi.", features: ["Talabga qarab resurs kengaytirish", "Yuqori mavjudlik (High Availability)", "Infratuzilmani tez boshqarish"], stack: ["Cloud", "Scalability", "Storage", "Services"] },
        { name: "Blockchain", short: "Taqsimlangan va kriptografik himoyalangan ma'lumotlar zanjiri.", usage: "Smart-kontraktlar, raqamli aktivlar va shaffof tekshiruv tizimlarida ishlatiladi.", features: ["Markazlashmagan yozuvlar", "Kriptografik yaxlitlik", "Smart-kontrakt mantiqi"], stack: ["Blockchain", "Cryptography", "Smart Contracts", "Nodes"] },
        { name: "Data Analytics", short: "Ma'lumotlarni tahlil qilib biznes qarorlarini qo‘llab-quvvatlash.", usage: "Savdo tahlili, dashboardlar, foydalanuvchi xulqi va KPI ko‘rsatkichlarini o‘rganishda ishlatiladi.", features: ["Metrikalar va trendlarni aniqlash", "Vizual hisobotlar va dashboardlar", "Aniq raqamlarga asoslangan qarorlar"], stack: ["SQL", "Analytics", "Dashboards", "Insights"] }
      ]
    }
  ];

  // ==========================================================================
  // 4. COURSES, TEACHERS & STUDENT PROJECTS DATA
  // ==========================================================================
  const COURSES_DATA = [
    {
      title: { uz: "Frontend & UI/UX Engineer", ru: "Frontend & UI/UX Engineer", en: "Frontend & UI/UX Engineer" },
      duration: { uz: "6 oy", ru: "6 месяцев", en: "6 months" },
      level: { uz: "Beginner → Intermediate", ru: "Beginner → Intermediate", en: "Beginner → Intermediate" },
      trackValue: "Frontend Development",
      desc: {
        uz: "HTML, CSS, JavaScript, TypeScript, React, Tailwind va UI/UX asoslari bilan zamonaviy web ilovalar yaratish.",
        ru: "Создание современных веб-приложений на HTML, CSS, JavaScript, TypeScript, React, Tailwind и основам UI/UX.",
        en: "Build modern web apps using HTML, CSS, JavaScript, TypeScript, React, Tailwind, and UI/UX fundamentals."
      }
    },
    {
      title: { uz: "Backend & API Architecture", ru: "Backend & API Architecture", en: "Backend & API Architecture" },
      duration: { uz: "6 oy", ru: "6 месяцев", en: "6 months" },
      level: { uz: "Intermediate", ru: "Intermediate", en: "Intermediate" },
      trackValue: "Backend Development",
      desc: {
        uz: "Node.js, Python, SQL, REST API va xavfsiz server arxitekturasini amaliy loyihalar orqali o‘rganish.",
        ru: "Проектирование серверов, баз данных SQL и REST API на Node.js и Python на реальных задачах.",
        en: "Design servers, SQL databases, and REST APIs with Node.js and Python through practical projects."
      }
    },
    {
      title: { uz: "Sun'iy Intellekt & Data Science", ru: "Искусственный Интеллект и Data Science", en: "Artificial Intelligence & Data Science" },
      duration: { uz: "7 oy", ru: "7 месяцев", en: "7 months" },
      level: { uz: "Intermediate → Advanced", ru: "Intermediate → Advanced", en: "Intermediate → Advanced" },
      trackValue: "Sun'iy Intellekt (AI)",
      desc: {
        uz: "Machine Learning, Deep Learning, Computer Vision, NLP, TensorFlow, PyTorch va AI avtomatlashtirish.",
        ru: "Машинное обучение, нейросети, Computer Vision, NLP, TensorFlow, PyTorch и AI-автоматизация.",
        en: "Machine Learning, Deep Learning, Computer Vision, NLP, TensorFlow, PyTorch, and AI automation."
      }
    },
    {
      title: { uz: "Robototexnika & IoT Muhandisligi", ru: "Робототехника и IoT Инженерия", en: "Robotics & IoT Engineering" },
      duration: { uz: "5 oy", ru: "5 месяцев", en: "5 months" },
      level: { uz: "Beginner → Intermediate", ru: "Beginner → Intermediate", en: "Beginner → Intermediate" },
      trackValue: "Robototexnika",
      desc: {
        uz: "Arduino, Raspberry Pi, sensorlar, motorlar, avtonom robotlar va IoT qurilmalarini yig‘ish hamda dasturlash.",
        ru: "Сборка и программирование роботов и IoT-устройств на Arduino, Raspberry Pi и датчиках.",
        en: "Build and program robots and IoT devices using Arduino, Raspberry Pi, sensors, and actuators."
      }
    }
  ];

  const MENTORS_DATA = [
    {
      name: "Sanjarbek Karimov",
      role: { uz: "Lead Frontend & UI Mentor", ru: "Lead Frontend & UI Ментор", en: "Lead Frontend & UI Mentor" },
      exp: { uz: "6+ yil tajriba", ru: "6+ лет опыта", en: "6+ yrs experience" },
      avatar: makeSvgDataUrl("S. KARIMOV", "#1d4ed8", "#06b6d4", "👨‍💻"),
      bio: {
        uz: "Interaktiv web interfeyslar, React arxitekturasi va dizayn tizimlari bo‘yicha amaliy mentor.",
        ru: "Практический наставник по веб-интерфейсам, архитектуре React и дизайн-системам.",
        en: "Hands-on mentor specializing in interactive web interfaces, React architecture, and design systems."
      }
    },
    {
      name: "Madina Rustamova",
      role: { uz: "AI & Data Science Engineer", ru: "AI & Data Science Инженер", en: "AI & Data Science Engineer" },
      exp: { uz: "5+ yil tajriba", ru: "5+ лет опыта", en: "5+ yrs experience" },
      avatar: makeSvgDataUrl("M. RUSTAMOVA", "#7c3aed", "#ec4899", "👩‍🔬"),
      bio: {
        uz: "Neyron tarmoqlar, kompyuter ko‘rishi va ma'lumotlar tahlili bo‘yicha loyihalar yetakchisi.",
        ru: "Руководитель проектов по нейронным сетям, компьютерному зрению и анализу данных.",
        en: "Project lead focused on neural networks, computer vision, and applied data analytics."
      }
    },
    {
      name: "Jasurbek Tursunov",
      role: { uz: "Robotics & Embedded Mentor", ru: "Ментор по Робототехнике и IoT", en: "Robotics & Embedded Mentor" },
      exp: { uz: "7+ yil tajriba", ru: "7+ лет опыта", en: "7+ yrs experience" },
      avatar: makeSvgDataUrl("J. TURSUNOV", "#ea580c", "#eab308", "🤖"),
      bio: {
        uz: "Mikrokontrollerlar, sensorli robotlar va aqlli IoT qurilmalarini amaliy yig‘ish mutaxassisi.",
        ru: "Специалист по микроконтроллерам, сенсорным роботам и умным IoT-системам.",
        en: "Specialist in microcontrollers, sensor-driven robots, and connected IoT systems."
      }
    },
    {
      name: "Dilshod Aliyev",
      role: { uz: "Backend & Systems Architect", ru: "Backend & Systems Архитектор", en: "Backend & Systems Architect" },
      exp: { uz: "6+ yil tajriba", ru: "6+ лет опыта", en: "6+ yrs experience" },
      avatar: makeSvgDataUrl("D. ALIYEV", "#059669", "#0284c7", "⚡"),
      bio: {
        uz: "API xavfsizligi, ma'lumotlar bazalari va barqaror server tizimlarini loyihalash o‘qituvchisi.",
        ru: "Преподаватель по проектированию API, баз данных и надежных серверных систем.",
        en: "Instructor in API design, relational databases, and resilient backend systems."
      }
    }
  ];

  const PROJECTS_DATA = [
    {
      type: "web",
      typeLabel: { uz: "Web sayt", ru: "Веб-сайт", en: "Website" },
      title: { uz: "SmartCampus Portal", ru: "SmartCampus Portal", en: "SmartCampus Portal" },
      img: makeSvgDataUrl("WEB PORTAL", "#0284c7", "#3b82f6", "🌐"),
      desc: {
        uz: "O‘quvchilar uchun dars jadvali, vazifalar va portfolio boshqaruv web platformasi.",
        ru: "Веб-платформа расписания, заданий и управления портфолио студентов.",
        en: "Web platform for schedules, assignments, and student project portfolios."
      }
    },
    {
      type: "mobile",
      typeLabel: { uz: "Mobil ilova", ru: "Мобильное приложение", en: "Mobile App" },
      title: { uz: "CityPulse Navigator", ru: "CityPulse Navigator", en: "CityPulse Navigator" },
      img: makeSvgDataUrl("MOBILE APP", "#4f46e5", "#06b6d4", "📱"),
      desc: {
        uz: "Shahar marshrutlari va foydali nuqtalarni tez topishga mo‘ljallangan mobil ilova.",
        ru: "Мобильное приложение для поиска городских маршрутов и полезных локаций.",
        en: "Mobile application for discovering city routes and nearby points of interest."
      }
    },
    {
      type: "ai",
      typeLabel: { uz: "AI loyiha", ru: "AI проект", en: "AI Project" },
      title: { uz: "VisionGuard AI", ru: "VisionGuard AI", en: "VisionGuard AI" },
      img: makeSvgDataUrl("VISION AI", "#7c3aed", "#8b5cf6", "🧠"),
      desc: {
        uz: "Kamera oqimida obyektlarni aniqlovchi va ogohlantiruvchi aqlli ko‘rish moduli.",
        ru: "Модуль компьютерного зрения для распознавания объектов в видеопотоке.",
        en: "Computer vision module for real-time object detection and scene analysis."
      }
    },
    {
      type: "robots",
      typeLabel: { uz: "Robot", ru: "Робот", en: "Robot" },
      title: { uz: "AgroBot Rover", ru: "AgroBot Rover", en: "AgroBot Rover" },
      img: makeSvgDataUrl("AGROBOT ROVER", "#ea580c", "#f59e0b", "🤖"),
      desc: {
        uz: "Tuproq namligi va haroratini o‘lchovchi avtonom g‘ildirakli robot prototipi.",
        ru: "Автономный колесный робот для измерения влажности и температуры почвы.",
        en: "Autonomous rover prototype measuring soil moisture and environmental sensors."
      }
    },
    {
      type: "games",
      typeLabel: { uz: "O‘yin", ru: "Игра", en: "Game" },
      title: { uz: "Neon Drift 3D", ru: "Neon Drift 3D", en: "Neon Drift 3D" },
      img: makeSvgDataUrl("NEON DRIFT", "#9333ea", "#06b6d4", "🎮"),
      desc: {
        uz: "Futuristik trassa, fizika va bosqichma-bosqich murakkablashuvchi interaktiv o‘yin.",
        ru: "Интерактивная игра с физикой, неоновой трассой и уровнями сложности.",
        en: "Interactive arcade game featuring physics, neon tracks, and progressive levels."
      }
    }
  ];

  // ==========================================================================
  // 5. APPLICATION STATE & HELPERS
  // ==========================================================================
  const state = {
    lang: localStorage.getItem("meta_it_lang") || "uz",
    theme: localStorage.getItem("meta_it_theme") || "dark",
    trackFilter: "all",
    projFilter: "all"
  };

  function getLocalized(objOrStr) {
    if (typeof objOrStr === "string") return objOrStr;
    return objOrStr[state.lang] || objOrStr.uz;
  }

  // ==========================================================================
  // 6. THEME & LANGUAGE MANAGEMENT
  // ==========================================================================
  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("meta_it_theme", theme);
    const iconEl = document.getElementById("theme-icon");
    if (iconEl) {
      iconEl.textContent = theme === "dark" ? "☀️" : "🌙";
    }
  }

  function applyLanguage(lang) {
    state.lang = lang;
    localStorage.setItem("meta_it_lang", lang);
    document.documentElement.lang = lang;

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });

    const dict = UI_TEXT[lang] || UI_TEXT.uz;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    renderTracks();
    renderCourses();
    renderMentors();
    renderProjects();
    observeScrollReveal();
  }

  // ==========================================================================
  // 7. RENDERING SECTIONS (DIRECTIONS, COURSES, MENTORS, PROJECTS)
  // ==========================================================================
  function renderTracks() {
    const container = document.getElementById("tracks-container");
    if (!container) return;
    container.innerHTML = "";

    const dict = UI_TEXT[state.lang] || UI_TEXT.uz;
    const filteredCategories = state.trackFilter === "all"
      ? TRACK_CATEGORIES
      : TRACK_CATEGORIES.filter((cat) => cat.id === state.trackFilter);

    filteredCategories.forEach((cat) => {
      const groupEl = document.createElement("div");
      groupEl.className = "track-group reveal";

      const headerEl = document.createElement("div");
      headerEl.className = "track-group-header";
      headerEl.innerHTML = `
        <h3 class="track-group-title">${cat.symbol} <span>${getLocalized(cat.title)}</span></h3>
        <span class="track-group-subtitle">${getLocalized(cat.subtitle)}</span>
      `;
      groupEl.appendChild(headerEl);

      const gridEl = document.createElement("div");
      gridEl.className = "cards-grid";

      cat.items.forEach((item, idx) => {
        const imgSrc = makeSvgDataUrl(item.name, cat.accent[0], cat.accent[1], cat.symbol);
        const card = document.createElement("article");
        card.className = "tech-card";
        card.tabIndex = 0;
        card.setAttribute("role", "button");
        card.setAttribute("aria-label", `${item.name} - ${dict.detailBtn}`);

        card.innerHTML = `
          <div class="tech-card-media">
            <img src="${imgSrc}" alt="${item.name}" loading="lazy" />
            <span class="tech-icon-badge">${cat.symbol} #${idx + 1}</span>
          </div>
          <div class="tech-card-body">
            <h4 class="tech-card-title">${item.name}</h4>
            <p class="tech-card-summary">${item.short}</p>
            <button type="button" class="detail-link-btn">${dict.detailBtn}</button>
          </div>
        `;

        const openHandler = () => openDetailModal(item, cat, imgSrc);
        card.addEventListener("click", openHandler);
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openHandler();
          }
        });

        gridEl.appendChild(card);
      });

      groupEl.appendChild(gridEl);
      container.appendChild(groupEl);
    });
  }

  function renderCourses() {
    const grid = document.getElementById("courses-grid");
    if (!grid) return;
    grid.innerHTML = "";

    const dict = UI_TEXT[state.lang] || UI_TEXT.uz;

    COURSES_DATA.forEach((course) => {
      const card = document.createElement("article");
      card.className = "glass-card course-card reveal";
      card.innerHTML = `
        <div>
          <div class="course-meta">
            <span class="badge-level">${getLocalized(course.level)}</span>
            <span class="badge-duration">${getLocalized(course.duration)}</span>
          </div>
          <h3>${getLocalized(course.title)}</h3>
          <p>${getLocalized(course.desc)}</p>
        </div>
        <button type="button" class="btn btn-primary btn-sm course-enroll-trigger">${dict.courseEnrollBtn}</button>
      `;

      card.querySelector(".course-enroll-trigger").addEventListener("click", () => {
        const select = document.getElementById("interest-select");
        if (select) {
          const matchedOption = Array.from(select.options).find((opt) => opt.value === course.trackValue);
          if (matchedOption) select.value = course.trackValue;
        }
        document.getElementById("enroll").scrollIntoView({ behavior: "smooth" });
        document.getElementById("full-name").focus();
      });

      grid.appendChild(card);
    });
  }

  function renderMentors() {
    const grid = document.getElementById("mentors-grid");
    if (!grid) return;
    grid.innerHTML = "";

    MENTORS_DATA.forEach((mentor) => {
      const card = document.createElement("article");
      card.className = "glass-card mentor-card reveal";
      card.innerHTML = `
        <img src="${mentor.avatar}" alt="${mentor.name}" class="mentor-avatar" loading="lazy" />
        <h3>${mentor.name}</h3>
        <span class="mentor-role">${getLocalized(mentor.role)}</span>
        <div class="mentor-exp">${getLocalized(mentor.exp)}</div>
        <p class="mentor-bio">${getLocalized(mentor.bio)}</p>
      `;
      grid.appendChild(card);
    });
  }

  function renderProjects() {
    const grid = document.getElementById("projects-grid");
    if (!grid) return;
    grid.innerHTML = "";

    const filtered = state.projFilter === "all"
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.type === state.projFilter);

    filtered.forEach((proj) => {
      const card = document.createElement("article");
      card.className = "glass-card project-card reveal";
      card.innerHTML = `
        <img src="${proj.img}" alt="${getLocalized(proj.title)}" class="project-thumb" loading="lazy" />
        <div class="project-body">
          <span class="project-type-tag">${getLocalized(proj.typeLabel)}</span>
          <h3>${getLocalized(proj.title)}</h3>
          <p>${getLocalized(proj.desc)}</p>
        </div>
      `;
      grid.appendChild(card);
    });
  }

  // ==========================================================================
  // 8. MODAL DETAIL WINDOW (OPEN / CLOSE / ESC)
  // ==========================================================================
  function openDetailModal(item, category, imgSrc) {
    const modal = document.getElementById("detail-modal");
    if (!modal) return;

    document.getElementById("modal-image").src = imgSrc;
    document.getElementById("modal-image").alt = item.name;
    document.getElementById("modal-category-badge").textContent = getLocalized(category.title);
    document.getElementById("modal-title").textContent = item.name;
    document.getElementById("modal-desc").textContent = item.short;
    document.getElementById("modal-usage").textContent = item.usage;

    const featuresList = document.getElementById("modal-features");
    featuresList.innerHTML = "";
    item.features.forEach((f) => {
      const li = document.createElement("li");
      li.textContent = f;
      featuresList.appendChild(li);
    });

    const stackWrap = document.getElementById("modal-stack");
    stackWrap.innerHTML = "";
    item.stack.forEach((tech) => {
      const tag = document.createElement("span");
      tag.className = "modal-tag";
      tag.textContent = tech;
      stackWrap.appendChild(tag);
    });

    const enrollBtn = document.getElementById("modal-enroll-btn");
    enrollBtn.onclick = () => {
      closeDetailModal();
      const select = document.getElementById("interest-select");
      if (select) {
        const catMap = {
          frontend: "Frontend Development",
          backend: "Backend Development",
          ai: "Sun'iy Intellekt (AI)",
          robotics: "Robototexnika",
          programming: "Dasturlash Olami"
        };
        if (catMap[category.id]) select.value = catMap[category.id];
      }
      document.getElementById("enroll").scrollIntoView({ behavior: "smooth" });
      document.getElementById("full-name").focus();
    };

    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeDetailModal() {
    const modal = document.getElementById("detail-modal");
    if (!modal) return;
    modal.classList.add("hidden");
    document.body.style.overflow = "";
  }

  // ==========================================================================
  // 9. HERO 3D / GEOMETRIC CANVAS ANIMATION
  // ==========================================================================
  function initHeroCanvas() {
    const canvas = document.getElementById("hero-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const shapes = Array.from({ length: 24 }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 14 + Math.random() * 28,
      vx: (Math.random() - 0.5) * 0.55,
      vy: (Math.random() - 0.5) * 0.55,
      angle: Math.random() * Math.PI * 2,
      vAngle: (Math.random() - 0.5) * 0.015,
      sides: idx % 2 === 0 ? 6 : 4,
      hue: idx % 3 === 0 ? "6, 182, 212" : idx % 3 === 1 ? "139, 92, 246" : "59, 130, 246"
    }));

    window.addEventListener("resize", () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    function drawPolygon(cx, cy, r, sides, rot) {
      ctx.beginPath();
      for (let i = 0; i < sides; i++) {
        const theta = rot + (i * Math.PI * 2) / sides;
        const px = cx + Math.cos(theta) * r;
        const py = cy + Math.sin(theta) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
    }

    function loop() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < shapes.length; i++) {
        const s = shapes[i];
        s.x += s.vx;
        s.y += s.vy;
        s.angle += s.vAngle;

        if (s.x < -60) s.x = width + 60;
        if (s.x > width + 60) s.x = -60;
        if (s.y < -60) s.y = height + 60;
        if (s.y > height + 60) s.y = -60;

        ctx.save();
        drawPolygon(s.x, s.y, s.size, s.sides, s.angle);
        ctx.strokeStyle = `rgba(${s.hue}, 0.34)`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.restore();
      }

      requestAnimationFrame(loop);
    }

    requestAnimationFrame(loop);
  }

  // ==========================================================================
  // 10. SCROLL REVEAL & ACTIVE NAVBAR TRACKING
  // ==========================================================================
  let revealObserver = null;

  function observeScrollReveal() {
    if (revealObserver) revealObserver.disconnect();
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));
  }

  function initNavigation() {
    const navLinks = document.getElementById("nav-links");
    const hamburger = document.getElementById("hamburger-btn");

    if (hamburger && navLinks) {
      hamburger.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        hamburger.setAttribute("aria-expanded", String(isOpen));
      });

      navLinks.querySelectorAll(".nav-link").forEach((link) => {
        link.addEventListener("click", () => {
          navLinks.classList.remove("open");
          hamburger.setAttribute("aria-expanded", "false");
        });
      });
    }

    const sections = document.querySelectorAll("main section[id], footer[id]");
    const linkItems = document.querySelectorAll(".nav-link");

    window.addEventListener("scroll", () => {
      const scrollPos = window.scrollY + 140;
      sections.forEach((sec) => {
        const top = sec.offsetTop;
        const height = sec.offsetHeight;
        const id = sec.getAttribute("id");
        if (scrollPos >= top && scrollPos < top + height) {
          linkItems.forEach((lnk) => {
            lnk.classList.toggle("active", lnk.getAttribute("href") === `#${id}`);
          });
        }
      });
    });
  }

  // ==========================================================================
  // 11. FORM VALIDATION & SUBMISSION
  // ==========================================================================
  function initForm() {
    const form = document.getElementById("enroll-form");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const dict = UI_TEXT[state.lang] || UI_TEXT.uz;

      const nameInput = document.getElementById("full-name");
      const phoneInput = document.getElementById("phone-input");
      const emailInput = document.getElementById("email-input");
      const interestSelect = document.getElementById("interest-select");
      const successBox = document.getElementById("form-success");

      const errName = document.getElementById("err-name");
      const errPhone = document.getElementById("err-phone");
      const errEmail = document.getElementById("err-email");
      const errInterest = document.getElementById("err-interest");

      [errName, errPhone, errEmail, errInterest].forEach((el) => { el.textContent = ""; });
      successBox.classList.add("hidden");

      let valid = true;

      if (!nameInput.value.trim() || nameInput.value.trim().length < 2) {
        errName.textContent = dict.errRequired;
        valid = false;
      }

      const cleanPhone = phoneInput.value.replace(/[^\d+]/g, "");
      if (cleanPhone.length < 7) {
        errPhone.textContent = dict.errPhone;
        valid = false;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(emailInput.value.trim())) {
        errEmail.textContent = dict.errEmail;
        valid = false;
      }

      if (!interestSelect.value) {
        errInterest.textContent = dict.errRequired;
        valid = false;
      }

      if (!valid) return;

      successBox.textContent = dict.formSuccessMsg;
      successBox.classList.remove("hidden");
      form.reset();
    });
  }

  // ==========================================================================
  // 12. INITIALIZATION
  // ==========================================================================
  document.addEventListener("DOMContentLoaded", () => {
    applyTheme(state.theme);
    initHeroCanvas();
    initNavigation();
    initForm();

    // Theme Button
    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        applyTheme(state.theme === "dark" ? "light" : "dark");
      });
    }

    // Language Buttons
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLanguage(btn.dataset.lang);
      });
    });

    // Track Filter Tabs
    document.querySelectorAll(".filter-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        document.querySelectorAll(".filter-tab").forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        state.trackFilter = tab.dataset.filter;
        renderTracks();
        observeScrollReveal();
      });
    });

    // Project Filter Buttons
    document.querySelectorAll(".proj-filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".proj-filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.projFilter = btn.dataset.proj;
        renderProjects();
        observeScrollReveal();
      });
    });

    // Modal Close Events
    const closeBtn = document.getElementById("modal-close-btn");
    const modalBackdrop = document.getElementById("detail-modal");
    if (closeBtn) closeBtn.addEventListener("click", closeDetailModal);
    if (modalBackdrop) {
      modalBackdrop.addEventListener("click", (e) => {
        if (e.target === modalBackdrop) closeDetailModal();
      });
    }
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeDetailModal();
    });

    // Mouse Follow Glow
    const glow = document.getElementById("mouse-glow");
    if (glow) {
      window.addEventListener("pointermove", (e) => {
        glow.style.left = `${e.clientX}px`;
        glow.style.top = `${e.clientY}px`;
      });
    }

    // Initial Render & Preloader Dismissal
    applyLanguage(state.lang);
    const preloader = document.getElementById("preloader");
    if (preloader) {
      setTimeout(() => preloader.classList.add("fade-out"), 250);
    }
  });
})();