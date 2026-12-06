/**
 * Усі тексти сайту двома мовами. Англійська — за замовчуванням, українська — для перемикача EN/UA.
 * Ключі в обох мовах однакові: тип `Dictionary` береться з англійської версії.
 */
const en = {
  title: "Veronika Haran — UI/UX Designer",
  nav: {
    ariaLabel: "Main",
    menu: "Menu",
    about: "ABOUT",
    services: "SERVICES",
    contact: "CONTACT",
    writeToMe: "WRITE TO ME",
  },
  language: { label: "Language", en: "English", uk: "Ukrainian" },
  hero: {
    marker: "UI/UX DESIGNER",
    volume: "PORTFOLIO / VOL. 2026",
    name: "Veronika Haran",
    heading: "I design SaaS for store chains from brief to handoff",
    text: "I agree each task with the manager, get approval and hand designs to developers. One of the company's products is fully my design.",
    write: "WRITE TO ME",
    help: "HOW I CAN HELP",
    portraitAlt: "Veronika Haran",
    portraitName: "VERONIKA HARAN",
    portraitRole: "UI/UX DESIGNER",
  },
  about: {
    marker: "ABOUT",
    heading: "A bit about me",
    text: "I'm a UI/UX designer. For the past year I've worked with Modisoft on SaaS products for store and fuel station chains. Managers use them to check supplier stock and process orders. There are 3 designers on our team. Before that, I freelanced on apps for gym trainers and for AI language learning. I work in Figma and Jira, and I also use Claude and ChatGPT. Mobile interfaces are what I enjoy most. I'm looking for a remote middle designer role at a product company.",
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
    copy: "© 2026 VERONIKA HARAN",
    tagline: "THOUGHTFUL DESIGN. MEANINGFUL CONNECTIONS.",
  },
};

export type Dictionary = typeof en;
export type Language = "en" | "uk";

const uk: Dictionary = {
  title: "Вероніка Гаран — UI/UX дизайнерка",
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
  about: {
    marker: "ПРО МЕНЕ",
    heading: "Трохи про мене",
    text: "Я UI/UX-дизайнер. Останній рік працюю з Modisoft над SaaS-продуктами для мереж магазинів і АЗС. Менеджери в цих продуктах перевіряють залишки в постачальника й обробляють замовлення. У нашій команді 3 дизайнери. До цього на фрилансі робила застосунки для тренерів спортзалу та для вивчення мов зі ШІ. Працюю у Figma і Jira, також використовую Claude і ChatGPT. Найбільше люблю мобільні інтерфейси. Шукаю віддалену роботу middle-дизайнера в продуктовій компанії.",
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
    copy: "© 2026 ВЕРОНІКА ГАРАН",
    tagline: "ПРОДУМАНИЙ ДИЗАЙН. СПРАВЖНІ ЗВ'ЯЗКИ.",
  },
};

export const dictionaries: Record<Language, Dictionary> = { en, uk };
