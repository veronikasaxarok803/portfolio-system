/**
 * Усі тексти сайту двома мовами. Англійська — за замовчуванням, українська — для перемикача EN/UA.
 * Ключі в обох мовах однакові: тип `Dictionary` береться з англійської версії.
 */
const en = {
  title: "Veronika Haran — UI/UX Designer",
  titleAbout: "About me — Veronika Haran",
  titleContact: "Contact — Veronika Haran",
  preview: {
    label: "PREVIEW",
    text: "You're seeing drafts and changes that aren't on the live site yet.",
    expired: "Preview session has ended. Open the case from Keystatic again to see drafts.",
    exit: "Exit preview",
  },
  casePage: {
    marker: "CASE",
    draftMarker: "DRAFT",
    titleSuffix: "Veronika Haran",
  },
  moreWork: {
    marker: "WORK",
    heading: "Other work",
  },
  notFoundPage: {
    title: "Page not found — Veronika Haran",
    marker: "ERROR",
    heading: "Page not found",
    text: "This address doesn't exist or the page has been moved.",
    home: "Go to homepage",
    work: "See my work",
  },
  nav: {
    ariaLabel: "Main",
    menu: "Menu",
    about: "ABOUT",
    services: "SERVICES",
    contact: "CONTACT",
    writeToMe: "TEXT ME",
  },
  language: { label: "Language", en: "English", uk: "Ukrainian" },
  hero: {
    marker: "UI/UX DESIGNER",
    volume: "PORTFOLIO / VOL. 2026",
    name: "Veronika Haran",
    heading: "I design SaaS for store chains from brief to handoff",
    text: "I agree each task with the manager, get approval and hand designs to developers. One of the company's products is fully my design.",
    write: "TEXT ME",
    help: "HOW I CAN HELP",
    portraitAlt: "Veronika Haran",
    portraitName: "VERONIKA HARAN",
    portraitRole: "UI/UX DESIGNER",
  },
  work: {
    marker: "WORK",
    heading: "Selected work",
  },
  about: {
    marker: "ABOUT",
    heading: "A bit about me",
    text: "I'm a UI/UX designer. For the past year I've worked with Modisoft on SaaS products for store and fuel station chains. Mobile interfaces are what I enjoy most.",
    more: "More about me",
  },
  aboutPage: {
    intro: {
      marker: "ABOUT",
      heading: "About me",
      text: "I'm a UI/UX designer. I design interfaces for SaaS products: desktop screens and their mobile adaptations. I enjoy working with mobile devices most. In every task I look for ways to make things simpler to use, and I suggest new arrangements of elements on the screen. I'm now looking for a remote middle UI/UX designer role, most likely at a product company.",
      portraitAlt: "Veronika Haran",
      portraitName: "Veronika Haran",
      portraitRole: "UI/UX designer",
    },
    experience: {
      marker: "EXPERIENCE",
      heading: "Experience",
      text: "For the past year I've been a freelancer at Modisoft, designing SaaS for store and fuel station chains. In these products, managers check supplier stock, order what's missing and process orders. I fully designed one of the company's products (details under NDA). Before that, as a freelancer, also under NDA, I worked on an app for finding bugs in software, a mobile app for gym trainers, software for owners of CCTV cameras and an app for learning languages with AI.",
    },
    process: {
      marker: "PROCESS",
      heading: "How I work",
      items: [
        { title: "Approval", text: "I discuss the task with the manager and hand designs to the developer once the manager has approved it." },
        { title: "Team", text: "I work in a team of three designers." },
        { title: "Mobile adaptations", text: "I adapt desktop screens for mobile; I was the first on the team to start the foldable iPhone adaptation." },
        { title: "Slots in Figma", text: "I introduced slots; previously every small difference meant a new component variant, now the component is fixed, and the order of elements and the data change without breaking it; designers use this all the time." },
        { title: "Simpler screens", text: "I make things easier to use and suggest new arrangements of elements on the screen." },
      ],
    },
    cta: {
      marker: "CONTACT",
      text: "I'm looking for a remote middle UI/UX designer role. Write to me if your team has one.",
      button: "Text me",
    },
  },
  contactPage: {
    intro: {
      marker: "CONTACT",
      heading: "Contact",
      text: "Write to me about a role or just say hello.",
    },
    channels: {
      marker: "CHANNELS",
      copy: "Copy email",
      copied: "Copied",
      copyFailed: "Could not copy",
      linkedin: "LinkedIn",
      behance: "Behance",
    },
    form: {
      marker: "FORM",
      heading: "Or write here",
    },
  },
  services: {
    marker: "SERVICES",
    heading: "How I can help",
    items: [
      {
        title: "Desktop and mobile SaaS interfaces",
        text: "I design desktop screens for SaaS products and adapt them for mobile. I was the first to start the foldable iPhone adaptation.",
      },
      {
        title: "Figma components",
        text: "I introduced slots where our system needed them. Designers now reorder elements and add data without making new variants.",
      },
      {
        title: "From task to handoff",
        text: "I discuss each task with the manager and hand designs to developers once it's approved. One of the company's products is fully my design.",
      },
    ],
  },
  contact: {
    marker: "LET’S MAKE SOMETHING GOOD",
    headingLines: ["Your next idea.", "Our next project."],
    leadLines: ["Have something in mind? Tell me a little about it.", "Let’s find the right direction together."],
    otherBefore: "Other ways to get in touch are on the “",
    otherLink: "Contact",
    otherAfter: "” page",
  },
  form: {
    name: "Name",
    email: "Email",
    message: "Message",
    hint: "up to 1000 characters",
    trap: "Do not fill in this field",
    send: "Send message",
    sending: "Sending…",
    note: "I will reply within one business day.",
    summary: "Please check the form",
    errorPrefix: "Error:",
    success: "Message sent. I will reply to your email within one business day.",
    failure:
      "The message was not sent because of a site error. Please try again or write to me at veronikamorozenko495@gmail.com.",
    errors: {
      nameRequired: "Enter your name",
      emailRequired: "Enter your email",
      emailInvalid: "Email must contain @ and a domain, for example name@example.com",
      messageRequired: "Enter a message",
      messageTooLong: "Message must be up to 1000 characters",
    },
  },
  footer: {
    navLabel: "Footer",
    copy: "© 2026 VERONIKA HARAN",
    tagline: "THOUGHTFUL DESIGN. MEANINGFUL CONNECTIONS.",
  },
};

export type Dictionary = typeof en;
export type Language = "en" | "uk";

const uk: Dictionary = {
  title: "Вероніка Гаран — UI/UX дизайнерка",
  titleAbout: "Про мене — Вероніка Гаран",
  titleContact: "Контакти — Вероніка Гаран",
  preview: {
    label: "ПРЕВʼЮ",
    text: "Ви бачите чернетки й зміни, яких ще немає на сайті.",
    expired: "Сесія превʼю завершилась. Щоб побачити чернетки, відкрийте кейс з Keystatic ще раз.",
    exit: "Вийти з превʼю",
  },
  casePage: {
    marker: "КЕЙС",
    draftMarker: "ЧЕРНЕТКА",
    titleSuffix: "Вероніка Гаран",
  },
  moreWork: {
    marker: "РОБОТИ",
    heading: "Інші роботи",
  },
  notFoundPage: {
    title: "Сторінку не знайдено — Вероніка Гаран",
    marker: "ПОМИЛКА",
    heading: "Сторінку не знайдено",
    text: "Такої адреси немає або сторінку перенесли.",
    home: "На головну",
    work: "Подивитися роботи",
  },
  nav: {
    ariaLabel: "Головна навігація",
    menu: "Меню",
    about: "ПРО МЕНЕ",
    services: "ПОСЛУГИ",
    contact: "КОНТАКТИ",
    writeToMe: "НАПИШІТЬ МЕНІ",
  },
  language: { label: "Мова", en: "English", uk: "Українська" },
  hero: {
    marker: "UI/UX ДИЗАЙНЕРКА",
    volume: "ПОРТФОЛІО / ВИП. 2026",
    name: "Вероніка Гаран",
    heading: "Проєктую SaaS для мереж магазинів від брифу до передачі в розробку",
    text: "Обговорюю задачу з менеджером і після його підтвердження передаю макети розробникам. Один продукт компанії повністю спроєктувала я.",
    write: "НАПИШІТЬ МЕНІ",
    help: "ЯК Я МОЖУ ДОПОМОГТИ",
    portraitAlt: "Вероніка Гаран",
    portraitName: "ВЕРОНІКА ГАРАН",
    portraitRole: "UI/UX ДИЗАЙНЕРКА",
  },
  work: {
    marker: "РОБОТИ",
    heading: "Вибрані роботи",
  },
  about: {
    marker: "ПРО МЕНЕ",
    heading: "Трохи про мене",
    text: "Я UI/UX-дизайнер. Останній рік працюю з Modisoft над SaaS-продуктами для мереж магазинів і АЗС. Найбільше люблю мобільні інтерфейси.",
    more: "Більше про мене",
  },
  aboutPage: {
    intro: {
      marker: "ПРО МЕНЕ",
      heading: "Про мене",
      text: "Я UI/UX-дизайнерка. Проєктую інтерфейси для SaaS-продуктів: десктопні екрани та їхні мобільні адаптації. Найбільше люблю працювати з мобільними пристроями. У кожній задачі шукаю, як спростити користування, і пропоную нові розташування елементів на екрані. Зараз шукаю віддалену роботу middle UI/UX-дизайнерки, найімовірніше в продуктовій компанії.",
      portraitAlt: "Вероніка Гаран",
      portraitName: "Вероніка Гаран",
      portraitRole: "UI/UX дизайнерка",
    },
    experience: {
      marker: "ДОСВІД",
      heading: "Досвід",
      text: "Останній рік я фрилансерка в Modisoft: проєктую SaaS для мереж магазинів і АЗС. У цих продуктах менеджери перевіряють залишки в постачальника, замовляють те, чого бракує, й обробляють замовлення. Один продукт компанії я спроєктувала повністю (деталі під NDA). До цього на фрилансі, також під NDA, працювала над застосунком для пошуку помилок у ПЗ, мобільним застосунком для тренерів спортзалу, ПЗ для власників камер відеоспостереження та застосунком для вивчення мов зі ШІ.",
    },
    process: {
      marker: "ПРОЦЕС",
      heading: "Як я працюю",
      items: [
        { title: "Погодження", text: "Обговорюю задачу з менеджером і передаю макети розробнику, коли менеджер її підтвердив." },
        { title: "Команда", text: "Працюю в команді з трьох дизайнерів." },
        { title: "Мобільні адаптації", text: "Адаптую десктопні екрани під мобільні; першою в команді почала адаптацію під складний iPhone." },
        { title: "Слоти у Figma", text: "Впровадила слоти; раніше на кожну невелику відмінність робили новий варіант компонента, тепер компонент фіксований, а порядок елементів і дані змінюються без його поломки; дизайнери користуються цим постійно." },
        { title: "Простіші екрани", text: "Спрощую користування, пропоную нові розташування елементів на екрані." },
      ],
    },
    cta: {
      marker: "КОНТАКТИ",
      text: "Шукаю віддалену роботу middle UI/UX-дизайнерки. Напишіть мені, якщо у вашій команді є така роль.",
      button: "Написати мені",
    },
  },
  contactPage: {
    intro: {
      marker: "КОНТАКТИ",
      heading: "Контакти",
      text: "Напишіть про вакансію або просто напишіть.",
    },
    channels: {
      marker: "КАНАЛИ",
      copy: "Скопіювати пошту",
      copied: "Скопійовано",
      copyFailed: "Не вдалося скопіювати",
      linkedin: "LinkedIn",
      behance: "Behance",
    },
    form: {
      marker: "ФОРМА",
      heading: "Або напишіть тут",
    },
  },
  services: {
    marker: "ПОСЛУГИ",
    heading: "З чим я допомагаю",
    items: [
      {
        title: "Десктопні й мобільні інтерфейси для SaaS",
        text: "Проєктую десктопні екрани SaaS-продуктів і адаптую їх під мобільні пристрої. Першою почала адаптацію під складний iPhone.",
      },
      {
        title: "Компоненти у Figma",
        text: "Впровадила слоти там, де системі це було потрібно. Тепер дизайнери змінюють порядок елементів і додають дані, не створюючи нових варіантів.",
      },
      {
        title: "Від задачі до розробки",
        text: "Обговорюю задачу з менеджером і після його підтвердження передаю макети розробникам. Один продукт компанії повністю спроєктувала я.",
      },
    ],
  },
  contact: {
    marker: "ЗРОБИМО ЩОСЬ ДОБРЕ",
    headingLines: ["Ваша ідея.", "Наш проєкт."],
    leadLines: ["Є щось на думці? Розкажіть трохи про це.", "Разом знайдемо правильний напрямок."],
    otherBefore: "Інші способи зв'язку — на сторінці „",
    otherLink: "Контакти",
    otherAfter: "“",
  },
  form: {
    name: "Ім'я",
    email: "Пошта",
    message: "Повідомлення",
    hint: "до 1000 символів",
    trap: "Не заповнюйте це поле",
    send: "Надіслати повідомлення",
    sending: "Надсилаю…",
    note: "Відповім протягом одного робочого дня.",
    summary: "Перевірте форму",
    errorPrefix: "Помилка:",
    success: "Повідомлення надіслано. Відповім на вашу пошту протягом одного робочого дня.",
    failure:
      "Повідомлення не надіслалося через збій на сайті. Спробуйте ще раз або напишіть мені на veronikamorozenko495@gmail.com.",
    errors: {
      nameRequired: "Введіть ім'я",
      emailRequired: "Введіть пошту",
      emailInvalid: "Пошта має містити @ і домен, наприклад name@example.com",
      messageRequired: "Введіть повідомлення",
      messageTooLong: "Повідомлення має бути до 1000 символів",
    },
  },
  footer: {
    navLabel: "Футер",
    copy: "© 2026 ВЕРОНІКА ГАРАН",
    tagline: "ПРОДУМАНИЙ ДИЗАЙН. СПРАВЖНІ ЗВ'ЯЗКИ.",
  },
};

export const dictionaries: Record<Language, Dictionary> = { en, uk };
