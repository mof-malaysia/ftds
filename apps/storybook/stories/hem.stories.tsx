import type { Meta, StoryObj } from "@storybook/react-vite";
import { createRender, createStory } from "../utils";
import { Hem } from "@mof-malaysia/ftds-react/hem";

/** The guilloché border strip. Decorative, in the current text colour. */
const meta = {
  title: "Core/Hem",
  component: Hem,
  args: { height: 12, className: "text-brand-line" },
  argTypes: {
    height: { control: "inline-radio", options: [8, 10, 12] },
  },
} satisfies Meta<typeof Hem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = createStory({});

/** 12px Emas under the public header. */
export const UnderHeader: Story = createRender(() => (
  <div className="bg-bg-brand pt-6">
    <Hem className="text-brand-gold" />
  </div>
));

export const Heights: Story = createRender(() => (
  <div className="flex flex-col gap-4">
    {([8, 10, 12] as const).map((height) => (
      <Hem key={height} height={height} className="text-brand-line" />
    ))}
  </div>
));
