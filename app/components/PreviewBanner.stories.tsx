import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { PreviewBanner } from "./PreviewBanner";

const meta = {
  title: "Components/PreviewBanner",
  component: PreviewBanner,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Плашка режиму превʼю чернеток над шапкою сайту. Показується тільки в превʼю (Draft Mode). Кнопка «Вийти з превʼю» — Button secondary у формі, яка надсилає POST на /api/preview/end/ і повертає на ту саму сторінку. Кнопка має стани default, hover, focus. Токени: surface, line, accent, ink, ink-muted, font-ui, text-label, text-body.",
      },
    },
  },
  args: {
    label: "PREVIEW",
    text: "You're seeing drafts and changes that aren't on the live site yet.",
    exitLabel: "Exit preview",
  },
} satisfies Meta<typeof PreviewBanner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Ukrainian: Story = {
  args: {
    label: "ПРЕВʼЮ",
    text: "Ви бачите чернетки й зміни, яких ще немає на сайті.",
    exitLabel: "Вийти з превʼю",
  },
};

export const Expired: Story = {
  args: {
    text: "Preview session has ended. Open the case from Keystatic again to see drafts.",
  },
};
