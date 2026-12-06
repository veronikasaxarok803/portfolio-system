import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Card } from "./Card";

const meta = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Картка з текстом: мітка, назва й опис на `surface` з рамкою `line`. Не інтерактивна. Заповнює всю висоту комірки, тож у сітці картки мають однакову висоту. Токени: `surface`, `line`, `ink`, `ink-muted`, `rounded-card`, `font-display`, `text-subheading`, `font-body`, `text-body`, `font-ui`, `text-label`. Відступи: кроки 4 і 6 (`gap-4`, `p-6`).",
      },
    },
  },
  args: {
    index: "01",
    title: "Figma components",
    children:
      "I introduced slots where our system needed them. Designers now reorder elements and add data without making new variants.",
  },
  argTypes: {
    index: { control: "text", description: "Мітка над назвою; без неї не показується." },
    title: { control: "text", description: "Назва картки." },
    children: { control: "text", description: "Текст картки." },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
