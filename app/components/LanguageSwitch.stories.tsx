import { useState, type ComponentProps } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { LanguageSwitch } from "./LanguageSwitch";

const meta = {
  title: "Components/LanguageSwitch",
  component: LanguageSwitch,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Перемикач мови EN / UA для хедера. Дві кнопки, поточна мова має `aria-pressed` і підкреслення акценту. Стани: default, hover, focus, активна мова. Токени: ink, ink-muted, accent, rounded-control, font-ui, text-label.",
      },
    },
  },
  args: { value: "en", onChange: () => {} },
  argTypes: { value: { control: "inline-radio", options: ["en", "uk"] } },
} satisfies Meta<typeof LanguageSwitch>;

export default meta;
type Story = StoryObj<typeof meta>;

function Interactive(args: ComponentProps<typeof LanguageSwitch>) {
  const [value, setValue] = useState(args.value);
  return <LanguageSwitch {...args} value={value} onChange={setValue} />;
}

/** Інтерактивна історія: клік перемикає мову. */
export const Playground: Story = {
  render: (args) => <Interactive {...args} />,
};
