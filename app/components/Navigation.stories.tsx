import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, userEvent, within } from "storybook/test";
import { Navigation } from "./Navigation";

const items = [
  { label: "ABOUT", href: "/about" },
  { label: "SERVICES", href: "/#services" },
  { label: "CONTACT", href: "/contact" },
];

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  parameters: {
    // Без appDirectory usePathname в історії не працює; pathname задає поточну сторінку.
    nextjs: { appDirectory: true, navigation: { pathname: "/about" } },
    docs: {
      description: {
        component: `
Навігація сайту: пункти меню. Від 1024px (\`lg\`) пункти стоять у ряд, на вужчих екранах (375 і 768) меню згортається в кнопку-розкриття. Відкрите меню показується поверх контенту й не зсуває сторінку вниз. Усі кольори, шрифти й кути беруться з токенів системи, власних значень у компоненті немає.

### Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`items\` | масив \`{ label, href }\` | обов'язковий |
| \`ariaLabel\` | підпис навігації для скрінрідерів | \`Main\` |
| \`menuLabel\` | текст кнопки на вузькому екрані (її доступна назва) | \`Menu\` |
| \`action\` | необов'язкова дія в кінці меню, наприклад \`LinkButton\` | не задано |
| \`className\` | додаткові класи для розкладки | порожньо |

Поточна сторінка визначається всередині компонента через \`usePathname\` з \`next/navigation\`. Пропа \`active\` немає.

### Варіанти і стани

Варіантів немає. Стани пункту:

- **default** — текст \`ink-muted\`. Контраст вищий за 4,5:1.
- **hover** — текст \`ink\` і підкреслення.
- **focus** — контур \`ink\` (\`outline-2\` з відступом \`outline-offset-2\`) при навігації клавішею Tab. Контраст контуру вищий за 3:1.
- **активний** — пункт, чия адреса збігається з поточною сторінкою: текст \`ink\`, товсте підкреслення \`accent\`, \`aria-current="page"\`. Адреси з якорем (\`/#services\`) активними не бувають. У Storybook поточна сторінка задається параметром \`parameters.nextjs.navigation.pathname\`, а \`parameters.nextjs.appDirectory: true\` вмикає роботу \`usePathname\`.

Вузький екран (менше за \`lg\`, 1024px):

- Меню згорнуте в кнопку-розкриття (disclosure; компонент Button, варіант secondary) з доступною назвою з \`menuLabel\`, \`aria-expanded\`, \`aria-controls\` і іконкою, що перемикається за \`aria-expanded\`. Без \`role="menu"\`.
- Закрите меню має атрибут \`hidden\`: Tab не заходить у його пункти, сам список лишається в коді.
- Відкрите меню — панель поверх контенту (\`absolute\`, \`z-10\`), сторінка не зсувається. Enter і пробіл відкривають і закривають меню, Tab і Shift+Tab ходять по пунктах, Escape закриває меню і повертає фокус на кнопку. Меню закривається також кліком поза ним, натисканням будь-якого пункту (зокрема пункту поточної сторінки) і зміною адреси.
- Поле натискання кнопки й кожного пункту не менше 44×44 px.
- Щоб перевірити, у тулбарі Storybook відкрий **Viewport** і вибери вузький екран або подивись історії MenuClosed і MenuOpen.

### Токени

Кольори: \`ink\`, \`ink-muted\`, \`accent\`, \`canvas\`, \`line\`. Текст: \`font-ui\`, \`text-label\`. Кути: \`rounded-control\`. Відступи: кроки 2, 3, 4, 8 (\`py-2\`, \`px-3\`, \`px-4\`, \`py-4\`, \`gap-2\`, \`p-4\`, \`gap-8\`, \`mt-2\`). Кнопка меню використовує токени компонента Button.

### Коли використовувати

- Головне меню сайту у шапці: 3–5 пунктів.
- Один пункт активний: той, що відповідає поточній сторінці.
- Не клади в навігацію дії на кшталт «Написати»: для них є кнопка (передається в \`action\`).
- Підписи коротко, одним словом.

### Як брати в код

\`\`\`tsx
import { Navigation } from "@/app/components/Navigation";

<Navigation
  items={[
    { label: "ABOUT", href: "/about" },
    { label: "SERVICES", href: "/#services" },
    { label: "CONTACT", href: "/contact" },
  ]}
/>
\`\`\`
        `,
      },
    },
  },
  args: { items },
  argTypes: { items: { control: false } },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

// Нижній абзац показує, що відкрите меню лежить поверх контенту й не зсуває його.
const page = (args: Parameters<typeof Navigation>[0]) => (
  <div className="flex flex-col gap-4">
    <div className="flex items-center justify-between">
      <span className="font-ui text-logo text-ink">vh</span>
      <Navigation {...args} />
    </div>
    <p className="font-body text-body text-ink-muted">
      Вміст сторінки під навігацією. Коли меню відкрите на вузькому екрані, воно накладається на цей текст і не
      зсуває його вниз.
    </p>
  </div>
);

const narrow = { viewport: { value: "mobile1", isRotated: false } };

export const Playground: Story = { render: page };

/** Головна: пункти-сторінки не активні (головна — це підпис-лого, його підсвічує `Signature`). */
export const ActiveHome: Story = {
  parameters: { nextjs: { appDirectory: true, navigation: { pathname: "/" } } },
  render: page,
};

/** Активний пункт на сторінці «Про мене». */
export const ActiveAbout: Story = {
  parameters: { nextjs: { appDirectory: true, navigation: { pathname: "/about" } } },
  render: page,
};

/** Активний пункт на сторінці «Контакти». */
export const ActiveContact: Story = {
  parameters: { nextjs: { appDirectory: true, navigation: { pathname: "/contact" } } },
  render: page,
};

/** Вузький екран, меню закрите: пункти приховані, Tab на них не заходить. */
export const MenuClosed: Story = {
  globals: narrow,
  render: page,
};

/** Вузький екран, меню відкрите кнопкою. */
export const MenuOpen: Story = {
  globals: narrow,
  render: page,
  play: async ({ canvasElement }) => {
    // На широкому екрані (від 1024px) кнопки меню немає: історія працює у вузькому вікні.
    const button = within(canvasElement).queryByRole("button");
    if (!button) return;
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-expanded", "true");
  },
};
