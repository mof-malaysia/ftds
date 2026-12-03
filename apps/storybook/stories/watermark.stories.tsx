import type { Meta, StoryObj } from "@storybook/react-vite";
import { createStory } from "../utils";
import { Watermark } from "@mof-malaysia/ftds-react/watermark";

/** The watermark window with its pale bunga raya. Decorative. */
const meta = {
  title: "Core/Watermark",
  component: Watermark,
  parameters: { layout: "centered" },
} satisfies Meta<typeof Watermark>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = createStory({});
