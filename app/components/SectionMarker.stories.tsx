import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { SectionMarker } from "./SectionMarker";

const meta = {
  title: "Components/SectionMarker",
  component: SectionMarker,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "Позначка розділу: номер в акцентній рамці й назва капсом. Варіант onAccent — для акцентного фону, рамка номера `ink`. Токени: accent, ink, font-ui, text-label." } } },
  args: { index: "01", children: "INDEPENDENT UI/UX & WEB DESIGNER", tone: "default" },
  argTypes: { tone: { control: "inline-radio", options: ["default", "onAccent"] } },
} satisfies Meta<typeof SectionMarker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

