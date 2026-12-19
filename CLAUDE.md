@AGENTS.md

## Git
- Уся робота йде в гілці `main`. Нових гілок не створюй, поки користувачка прямо не попросить.

## Проєкт і стек
Сайт-портфоліо UI/UX-дизайнерки Veronika Haran. Next.js (App Router) + React 19 + TypeScript, Tailwind CSS v4, GSAP (анімації), oxlint, Storybook 10. Шрифти через `next/font` (`app/fonts.ts`). Публікується на Vercel.
- `app/globals.css`, блок `@theme` — єдине джерело токенів (збігаються зі змінними Figma).
- `app/components/` — компоненти й їхні історії (`*.stories.tsx`).
- `app/sections/` — секції головної (`nav`, `hero`, `work`, `about`, `services`, `contact`, `footer`; id збігається з назвою), `app/sections.css` — їхні стилі.
- `assets/` — картинки (`forma-cover.png`, `portrait.webp`).

## Кольори
Стандартні кольори Tailwind скинуто (`--color-*: initial`), працюють тільки ці 7:
- `canvas` `#f5f1eb` — фон сторінки: `bg-canvas`.
- `surface` `#f4f3ef` — картки, поля, підписи під фото: `bg-surface`.
- `line` `#bab7ae` — лінії й рамки карток: `border-line`, `bg-line`.
- `accent` `#e94a22` — головна дія, курсор, рамка номера: `bg-accent`, `border-accent`.
- `ink` `#171715` — основний текст і сильні рамки: `text-ink`, `border-ink`.
- `ink-muted` `#68675f` — приглушений текст, плейсхолдери, вимкнене: `text-ink-muted`.
- `danger` `#b3123f` — помилка: `text-danger`, `border-danger`.

Акцент не для дрібного тексту на світлому фоні (контраст 3,41:1): лише заливки, рамки, текст на `ink`.
Мокапи концептів (Forma, Clarity) лежать у `assets/` як картинки, власних кольорів у коді немає.

## Типографіка
Розміри скинуто (`--text-*: initial`), кожен несе висоту рядка, трекінг і жирність:

| Клас | Розмір | Жирність | Для чого |
|---|---|---|---|
| `text-display` | 146px | 700 | головний заголовок першого екрана (від 1024px) |
| `text-display-sm` | 72px | 700 | той самий заголовок на екранах до 1024px: `text-display-sm lg:text-display` |
| `text-title` | 64px | 700 | заголовок секції |
| `text-heading` | 44px | 700 | підзаголовок секції |
| `text-subheading` | 28px | 700 | назва картки |
| `text-body` | 20px | 400 | основний текст, поля |
| `text-label` | 12px | 500 | мітки, підписи, помилки |
| `text-button` | 13px | 500 | текст кнопок |
| `text-logo` | 23px | 700 | підпис-лого |
| `text-arrow` | 23px | 400 | стрілка ↗ |

Шрифти: `font-display` (Space Grotesk, заголовки), `font-body` (Inter, текст), `font-ui` (IBM Plex Mono, мітки, кнопки, лого). Space Grotesk без кирилиці — для неї працює запасний шрифт.

## Відступи, радіуси й пропорції
- Відступи: окремих токенів немає. У компонентах тільки кроки 8, 12, 16, 24, 32 px, тобто числа 2, 3, 4, 6, 8 у класах: `p-4`, `gap-2`, `px-6 py-3`.
- Радіуси: `rounded-control` (кнопки, поля) і `rounded-card` (картки), обидва 0px.
- Пропорції: `aspect-portrait` (4/5, портрет), `aspect-cover` (4/3, обкладинка роботи).
- Токени розкладки (тільки для сторінок і секцій, не для компонентів): `--container-page` (1224px, ширина контенту) і `--spacing-section` (64px, верхній і нижній відступ секції). Бічні поля контейнера беруться з кроків системи: 16 px (375), 24 px (md), 32 px (lg).

## Компоненти
Лежать у `app/components/`, кожен має `<Name>.stories.tsx`. Приклад імпорту: `import { Button } from "./Button"`.

| Компонент | Варіанти / props | Стани |
|---|---|---|
| `Button` | `variant`: `primary`, `secondary`; `size`: `md`, `lg`; `disabled`, `disabledReason` | default, hover, focus, натискання, disabled |
| `LinkButton` | як `Button` + `href`, `arrow` (↗) | default, hover, focus, натискання |
| `FormField` | `label`, `error`, `errorText`, `errorPrefix` (прихований префікс, «Error:»), `multiline`, `id` (власний, помилка має `{id}-error`), `disabled`, будь-які props `<input>`, зокрема `autoComplete` | default, hover, focus, натискання, заповнене, помилка, disabled |
| `Navigation` | `items`, `action`, `menuLabel`, `ariaLabel`; поточну сторінку визначає сама через `usePathname` (`aria-current="page"`); ряд від 1024px (`lg:`), на вужчих (375, 768) кнопка-розкриття з `aria-expanded` і `aria-controls`; поле натискання кнопки й пунктів меню не менше 44×44 px | пункт: default, hover, focus, активний |
| `WorkCard` | `title`, `description`, `image`, `imageAlt`, `href`; вся картка — посилання | default, hover (межа, фото 105%, підкреслення), focus, натискання |
| `PortraitCard` | `image`, `imageAlt`, `name`, `role`, `priority` | не інтерактивна |
| `LanguageSwitch` | `value` (`en`/`uk`), `onChange`, `ariaLabel`, `names` | default, hover, focus, активна мова |
| `Signature` | `text`, `href` (через `Link`), `current` (`aria-current="page"`) | default, focus |
| `PreviewBanner` | `label`, `text`, `exitLabel`, `action` (куди POST-форма виходу, за замовчуванням `/api/preview/end/`) | кнопка: default, hover, focus |
| `SectionMarker` | `index`, `children`, `tone` (`default`, `onAccent` для акцентного фону) | не інтерактивна |
| `Card` | `index`, `title`, `children` (текст); заповнює висоту комірки | не інтерактивна |
| `Divider` | `className` | не інтерактивна |

Службові: `buttonStyles.ts` — спільні класи `Button` і `LinkButton`.

## Правила
- Кольори, розміри тексту, радіуси й пропорції беремо тільки з токенів `@theme`. Значення оголошуємо лише там; hex у компонентах не пишемо.
- Класів, яких немає в `@theme` (`text-white`, `bg-black`, `text-lg`, `rounded-lg`), не використовуємо: вони не працюють.
- Відступи в компонентах тільки з кроків 8, 12, 16, 24, 32 px (числа 2, 3, 4, 6, 8). Токени розкладки сторінки (`--container-page`, `--spacing-section`) тільки на сторінках і в секціях; ширину контенту й відстань між секціями задаємо тільки ними.
- Довільні значення в квадратних дужках заборонені: `p-[13px]`, `h-[150px]`, `text-[#e94a22]`.
- Нові кольори не додаємо. Потрібен інший колір — спершу запитай користувачку.
- Спершу використовуй готові компоненти, новий створюй, лише якщо жоден не підходить.
- Кожен інтерактивний елемент має стани default, hover, focus, натискання (`active:`) і disabled; поле форми ще й помилку. Стани робимо класами Tailwind, не GSAP: плавний перехід 150–300 мс (`transition duration-200 ease-out`, для збільшення фото `duration-300`), стискання при натисканні (`active:scale-98`, картки `scale-99`) і збільшення фото — лише з `motion-safe:`. Hover і натискання вимкненого елемента не спрацьовують (`not-aria-disabled:`). Focus: `focus-visible:outline-2 focus-visible:outline-ink`.
- Вимкнену кнопку робимо через `aria-disabled` (не атрибут `disabled`), з поясненням у `disabledReason`.
- Картинки лежать в `assets/` і імпортуються в код (`import cover from "@/assets/forma-cover.png"`).
- Після змін у компоненті оновлюй його історію (`*.stories.tsx`) і документацію в Storybook.
- Ширини курсу в класах Tailwind: 375 — без префікса, 768 — `md:`, 1024 — `lg:`, 1440 — `xl:` (діє від 1280). `sm:` і `2xl:` не використовуємо.
- Секції головної (`app/sections/`) — не компоненти системи: історій у Storybook вони не потребують. Кожна секція — окремий файл з `id` з `docs/homepage.md`.
- Шапка і футер — лише в `app/(site)/layout.tsx` (кореневий layout сайту), сторінки їх не повторюють. Адмінка Keystatic (`/keystatic`) має власний кореневий layout `app/keystatic/layout.tsx`, без шапки, футера й стилів сайту. Нові сторінки сайту кладемо в `app/(site)/`.
- Перед комітом: `npm run build` і `npm run lint`.

## Анімації (GSAP)
- Перед будь-якою роботою з рухом (поява, скрол, сітки, стани, перехід між сторінками, «зменшити рух») відкривай скіл `portfolio-motion`: там правила руху саме цього проєкту, тривалості й перевірка. Він доповнює скіли GSAP (`gsap-react`, `gsap-scrolltrigger` тощо), які пояснюють сам API. Головне правило: після переходу на іншу сторінку й повернення назад усі блоки мають бути видно, анімація не може лишати їх прозорими.
- Для анімацій використовуємо тільки GSAP (`gsap` + `@gsap/react`). Інших бібліотек анімацій (Framer Motion, AOS тощо) і CSS-анімацій появи не додаємо. Hover і focus елементів лишаються на класах Tailwind.
- Підключення — `app/lib/gsap.ts`: там один раз реєструються плагіни (`useGSAP`, `ScrollTrigger`). Імпортуємо тільки звідти: `import { gsap, ScrollTrigger, useGSAP } from "@/app/lib/gsap"`, не з пакета `gsap` напряму. Новий плагін спершу реєструємо в цьому файлі.
- Анімація живе в тій секції, яку анімує (`app/sections/*.tsx`, клієнтський компонент з `"use client"`): ref на кореневий елемент секції і `useGSAP(() => { … }, { scope: ref })`. `useEffect` для GSAP не використовуємо; код GSAP поза `useGSAP` не запускаємо (на сервері GSAP не працює).
- Якщо той самий рух потрібен у кількох секціях, виносимо його в хук у `app/animations/` і викликаємо із секцій.
- Компоненти дизайн-системи (`app/components/`) анімацій не містять: рух задає секція, у якій компонент стоїть.
- Поява при скролі: хук `useReveal(ref)` з `app/animations/useReveal.ts` у кожній секції сторінки (крім першої, де працює `useIntro`; там `useReveal` теж викликається, щоб фото рухалось за скролом). Елементи позначаємо атрибутом `data-reveal`: `heading` (заголовок секції, текст у `<Words text={…} />`, слова по черзі), `line` (обгортка `Divider`, малюється зліва направо), `text` (мітка, абзац, кнопка, посилання: виїжджає знизу), `items` (список чи сітка: дочірні елементи виходять по черзі, рядами, фото в картці розкривається), `photo` (окреме фото, розкривається згори вниз). Кожен елемент з'являється один раз, коли його верх доходить до 85% висоти екрана; одна поява триває 0,7–0,8 с. Фото next/image з `fill` (у `photo`, `items` і `data-intro="photo"`) ще й трохи зсуваються за скролом. Числа (тривалість, зсув, паузи) — константи на початку `useReveal.ts`.
- Новий блок секції одразу позначаємо `data-reveal`, а секція викликає `useReveal(ref)` з ref на `<section>`. Компонент дизайн-системи загортаємо в `<div data-reveal="…">`; `LinkButton` і `Link` передають атрибут самі.
- Анімуємо тільки `opacity`, трансформації (`y`, `x`, `scale`) і `clip-path` (розкриття фото), не `top`, `height`, `margin`.
- Режим «зменшити рух» (`prefers-reduced-motion: reduce`, люди вимикають анімації в системі, бо рух їм шкодить): сайт не рухається, але плавне проявлення лишається. Без зсувів (`y`, `x`), масштабування (`scale`, стискання кнопок і карток, збільшення фото), малювання ліній, розкриття фото через `clip-path` і руху фото за скролом; лишаються проявлення через прозорість (`opacity`/`autoAlpha`) у тому самому порядку й часі, зміна кольорів у станах і перетікання між сторінками. У GSAP: `gsap.matchMedia()` з двома умовами (`full` — `(prefers-reduced-motion: no-preference)`, `reduced` — `(prefers-reduced-motion: reduce)`), у `reduced` зсуви 0, а лінії й фото лише проявляються (див. `useIntro.ts`, `useReveal.ts`). У Tailwind рух у станах тільки з `motion-safe:`. Новий рух одразу робимо з цим розгалуженням.
- Контент не ховаємо класами (`opacity-0`, `invisible`): початковий стан задає GSAP (`gsap.fromTo`). Єдиний виняток — елементи з `data-intro` і `data-reveal` (нижче): їх ховає CSS до старту, лише коли JavaScript увімкнено (`@media (scripting: enabled)`, у тому числі в режимі «зменшити рух», бо там теж є проявлення), тож без JavaScript сайт лишається читабельним.
- Поява першого екрана: хук `useIntro(ref)` з `app/animations/useIntro.ts`, викликається в першій секції сторінки (`hero`, `about-intro`, `contact-intro`, `case-view`). Елементи позначаємо атрибутом `data-intro`: `marker` (мітка), `heading` (заголовок, текст загорнутий в `<Words text={…} />` з `app/animations/Words.tsx`, слова з'являються по черзі), `text` (текст і лінія), `actions` (обгортка кнопок), `photo` (фото, розкривається згори вниз). Чого немає, те пропускається; увесь вихід триває до 1,3 с. Компонент дизайн-системи не позначаємо напряму: загортаємо його в `<div data-intro="…">` у секції.
- Щоб нічого не блимало, у `app/sections.css` (блок «Поява») елементи `[data-intro]` і `[data-reveal]` сховані до старту, із запобіжником: через 3 с вони з'являються, навіть якщо скрипт не спрацював. Нові секції отримують ті самі хуки й атрибути, окремого CSS не пишемо.
- Перехід між сторінками сайту — легке перетікання (crossfade) засобами браузера (View Transitions), не GSAP: `app/animations/PageTransition.tsx` обгортає сторінки в `app/(site)/layout.tsx` (React `<ViewTransition>` з ключем за адресою, для переходів за `<Link>`), а правило `@view-transition { navigation: auto; }` у `app/sections.css` (блок «Перехід між сторінками») робить те саме для звичайних посилань `<a>`. Тривалість 300 мс; у режимі «зменшити рух» лишається тільки перетікання прозорості, анімацію груп (зміну розміру й положення) вимкнено. Адмінка `/keystatic` має свій layout без стилів сайту, тож переходів не отримує. Складніших ефектів переходу (слайди, морфінг) не додаємо без запиту.
- Довідка: скіли GSAP у `.claude/skills/gsap-*` (`gsap-react`, `gsap-scrolltrigger`, `gsap-timeline`, `gsap-core`, `gsap-performance`).

## Мови (EN/UA)
- Усі тексти сайту лежать в `app/i18n/dictionary.ts` двома мовами (`en`, `uk`) з однаковими ключами; у секціях тексти не пишемо, беремо через `const { t } = useLanguage()` з `app/i18n/LanguageProvider.tsx`.
- Перший показ завжди англійський; вибір зберігається в `localStorage` (ключ `lang`), перемикач `LanguageSwitch` стоїть у `app/sections/nav.tsx`. Змінюються `<html lang>` і заголовок вкладки.
- Українською звертаємося на «ви». Помилки сервера повертаються кодами (`ContactErrorCode`), текст бере форма зі словника. Лист на пошту завжди англійською.
- Новий текст додаємо в обидві мови одразу.

## Кейси й превʼю чернеток
- Кейси редагуються в Keystatic (`keystatic.config.ts`, колекція `cases`, файли в `content/cases/`), сторінка кейсу — `app/(site)/cases/[slug]/page.tsx`, вигляд — `app/sections/case-view.tsx`, читання — `app/lib/cases.ts`.
- Прапорець «Чернетка» (`draft`) за замовчуванням увімкнений: кейс без нього не видно відвідувачам (404). Щоб опублікувати, прапорець знімають, і кейс з'являється після нового деплою.
- Превʼю: кнопка превʼю в адмінці (`previewUrl` колекції) веде на `app/api/preview/start`, той перевіряє токен з cookie `keystatic-gh-access-token` (право запису в репозиторій) і вмикає Draft Mode Next.js. Окремого токена GitHub немає.
- У превʼю кейс читається з `main` на GitHub (`createGitHubReader`), тож видно зміни до деплою; нові картинки йдуть через `app/api/preview/file`. Над шапкою — плашка `PreviewBanner` з кнопкою «Вийти з превʼю» (POST на `app/api/preview/end`).
- Поза превʼю cookie не читаються, сторінки лишаються статичними. Логіка превʼю — в `app/lib/preview.ts`.
- У `npm run dev` (локальне сховище Keystatic) превʼю показує чернетки з локальних файлів, без токена.
- На головній секція `work` (`app/sections/work.tsx`) показує картки `WorkCard` опублікованих кейсів з обкладинкою; список читається під час збірки. `WorkCard` приймає обкладинку і як імпорт з `assets`, і як шлях з `public` (обкладинки кейсів).

## Форма заявки
- Форма — `app/sections/contact-form.tsx`, серверна функція (Server Action) — `app/actions/contact.ts`: перевіряє поля й пастку для ботів, потім надсилає лист через Resend (`resend.emails.send()`, клієнт створюється всередині функції).
- Ключ лежить у змінній `RESEND_API_KEY`: локально в `.env.local`, на Vercel в Environment Variables. У код ключ не записуємо.
- Файли `.env*` не читаємо й не відкриваємо; вони в `.gitignore`, у Git не потрапляють.
- Будь-який збій (немає ключа, виняток, error у відповіді Resend) показує повідомлення про збій над формою з усім введеним; помилка пишеться в `console.error` на сервері, без ключа.
- Лист іде на `veronikamorozenko495@gmail.com`: це пошта акаунта Resend, а у тестовому режимі (відправник `onboarding@resend.dev`) Resend інших одержувачів не пропускає. Якщо знадобиться інша адреса, треба верифікувати домен у Resend і змінити `from` та `MAIL_TO` у `app/actions/contact.ts`. Та сама адреса стоїть у тексті про збій у `app/sections/contact-form.tsx`.

## Посилання
- План сайту: `План сайту-портфоліо.md` у корені.
- Опис головної (секції, id, поведінка на 375/768/1024/1440): `docs/homepage.md`.
- Опис сторінки «Про мене» (`/about`): `docs/about.md`.
- Опис сторінки «Контакти» (`/contact`): `docs/contact.md`.
- Спільне для всіх сторінок (навігація, футер): `docs/layout.md`.
- Дизайн у Figma: посилання в `README.md` (вузол 2:3430).
- Storybook: `npm run storybook` (http://localhost:6006), збірка `npm run build-storybook`. Сторінка токенів — `stories/Tokens.mdx`.
