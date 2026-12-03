import type { Meta, StoryObj } from "@storybook/react-vite";
import { createRender, createStory } from "../utils";
import { Rosette } from "@mof-malaysia/ftds-react/rosette";

/** A round guilloché ornament in hairlines. Decorative. */
const meta = {
  title: "Core/Rosette",
  component: Rosette,
  parameters: { layout: "centered" },
  args: { kind: "a", size: 300, className: "text-brand-line" },
  argTypes: {
    kind: { control: "inline-radio", options: ["a", "s"] },
    size: { control: "number" },
  },
} satisfies Meta<typeof Rosette>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = createStory({});

export const Small: Story = createStory({ kind: "s", size: 132 });

export const OnBrand: Story = createRender(() => (
  <div className="bg-bg-brand rounded-lg p-4">
    <Rosette size={280} className="text-brand-gold" />
  </div>
));
