import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./Button";

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
Кнопка для дій на сторінці: надіслати форму, відкрити розділ, перейти до контактів. Має два варіанти, два розміри й п'ять станів. Усі кольори, шрифти й кути беруться з токенів системи, власних значень у компоненті немає.

### Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`variant\` | \`primary\`, \`secondary\` | \`primary\` |
| \`size\` | \`md\`, \`lg\` | \`md\` |
| \`disabled\` | \`true\`, \`false\` | \`false\` |
| \`disabledReason\` | текст пояснення | не задано |
| \`type\` | як у \`<button>\` | \`button\` |

Решта атрибутів \`<button>\` (\`onClick\`, \`aria-*\`, \`className\`) передаються далі. Атрибут \`disabled\` самого \`<button>\` не передається: вимкнений стан робить пропс \`disabled\`.

### Варіанти

- **primary** — основна дія, заливка \`accent\`, текст \`ink\`. Контраст тексту на \`accent\` вищий за 4,5:1. На сторінці має бути одна така кнопка на екран.
- **secondary** — другорядна дія, без заливки, межа \`ink-muted\` (контраст межі вищий за 3:1), текст \`ink\`.

### Розміри

- **md** — звичайний, відступи \`px-6 py-3\`.
- **lg** — великий, відступи \`px-8 py-4\`.

### Стани

Зміна стану плавна: колір, заливка, межа й розмір переходять за 200 мс (\`transition duration-200 ease-out\`), без різких стрибків. Усе зроблено класами Tailwind, без GSAP.

| Стан | primary | secondary |
| --- | --- | --- |
| default | заливка й межа \`accent\`, текст \`ink\` | без заливки, межа \`ink-muted\`, текст \`ink\` |
| hover (наведення) | заливка й межа \`ink\`, текст \`canvas\` | заливка й межа \`ink-muted\`, текст \`canvas\` |
| active (натискання) | заливка й межа \`ink-muted\`, текст \`canvas\`, кнопка стискається до 98% | заливка й межа \`ink\`, текст \`canvas\`, кнопка стискається до 98% |
| focus (клавіатура) | контур \`ink\` навколо кнопки | контур \`ink\` навколо кнопки |
| disabled | заливка \`surface\`, межа \`line\`, текст \`ink-muted\` | так само |

- **default** — як у варіанті.
- **hover** — заливка змінюється плавно, за 200 мс. Контраст тексту \`canvas\` на \`ink\` і \`ink-muted\` вищий за 4,5:1.
- **active** — поки кнопку натиснуто (мишею, пальцем, клавішею Enter чи пробілом), заливка стає іншою, ніж у hover, і кнопка трохи стискається (\`active:scale-98\`), тож натискання відчутне. Відпустили — кнопка плавно повертається. Хто в системі увімкнув «зменшити рух», бачить тільки зміну кольору, без стискання (\`motion-safe:\`).
- **focus** — контур \`ink\` (\`outline-2\` з відступом \`outline-offset-2\`) з'являється при навігації клавішею Tab (\`focus-visible\`). Контраст контуру вищий за 3:1. Клік мишею контуру не показує.
- **disabled** — \`aria-disabled="true"\`: кнопка лишається у фокусі, але клік нічого не робить, hover і натискання вимкнено. Заливка \`surface\`, текст \`ink-muted\`, межа \`line\`. Якщо передати \`disabledReason\`, пояснення з'являється під кнопкою й зв'язується з нею через \`aria-describedby\`, тож скрінрідер читає причину разом з кнопкою.

### Токени

Кольори: \`accent\`, \`ink\`, \`ink-muted\`, \`canvas\`, \`surface\`, \`line\`. Текст: \`font-ui\`, \`text-button\` (кнопка), \`text-label\` (пояснення). Кути: \`rounded-control\`. Відступи: кроки 2, 3, 4, 6, 8 (\`py-3\`, \`px-6\`, \`gap-2\` тощо).

### Коли використовувати

- Дія в межах сторінки: відправка, перехід, відкриття.
- Для переходу на іншу сторінку краще посилання, а не кнопка.
- Вимикай кнопку тільки з поясненням у \`disabledReason\`: користувач має зрозуміти, що зробити, щоб вона стала активною.
- Не став на екран дві \`primary\` поруч: друга дія — \`secondary\`.

### Як брати в код

\`\`\`tsx
import { Button } from "@/app/components/Button";

<Button>Написати мені</Button>
<Button variant="secondary" size="lg">Дивитися кейси</Button>
<Button disabled disabledReason="Заповніть форму, щоб продовжити">
  Надіслати
</Button>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    variant: { control: "select", options: ["primary", "secondary"] },
    size: { control: "select", options: ["md", "lg"] },
    disabled: { control: "boolean" },
    disabledReason: { control: "text" },
  },
  args: {
    children: "Get in touch",
    variant: "primary",
    size: "md",
    disabled: false,
    disabledReason: "Fill in the form to continue.",
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
