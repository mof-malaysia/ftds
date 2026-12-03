import type { Meta, StoryObj } from "@storybook/react-vite";
import { createRender, createStory } from "../utils";
import { Mark } from "@mof-malaysia/ftds-react/mark";

/**
 * The FTDS mark: a bunga raya on a coin face. Solid below 96px, engraved at
 * 96px and above. Decorative unless given a `title`.
 */
const meta = {
  title: "Core/Mark",
  component: Mark,
  parameters: { layout: "centered" },
  args: { size: 36 },
  argTypes: {
    size: { control: "number" },
    variant: { control: "inline-radio", options: ["solid", "engraved"] },
    title: { control: "text" },
  },
} satisfies Meta<typeof Mark>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = createStory({ title: "FTDS" });

export const Sizes: Story = createRender(() => (
  <div className="flex flex-wrap items-end gap-8">
    {[16, 36, 48, 96, 160].map((size) => (
      <figure key={size} className="flex flex-col items-center gap-2">
        <Mark size={size} title={`FTDS, ${size}px`} />
        <figcaption className="text-txt-black-700 text-label-compact">
          {size}px
        </figcaption>
      </figure>
    ))}
  </div>
));

/** The header lockup: the mark, then `ftds` in lowercase small capitals. */
export const Lockup: Story = createRender(() => (
  <div className="bg-bg-brand text-txt-on-brand flex items-center gap-3 rounded-lg p-4">
    <Mark />
    <span className="font-wordmark text-[26px] font-semibold tracking-[0.2em] lowercase">
      ftds
    </span>
  </div>
));
