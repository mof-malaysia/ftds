import type { Meta, StoryObj } from "@storybook/react-vite";
import { createRender, createStory } from "../utils";
import { Microtext } from "@mof-malaysia/ftds-react/microtext";

/** A banknote's line of microtext. Decoration only: nobody is meant to read it. */
const meta = {
  title: "Core/Microtext",
  component: Microtext,
  args: { className: "text-brand-line" },
} satisfies Meta<typeof Microtext>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = createStory({});

export const UnderOfficerHeader: Story = createRender(() => (
  <div className="bg-bg-brand text-txt-on-brand px-4 pt-4 pb-1">
    <Microtext className="opacity-60" />
  </div>
));
