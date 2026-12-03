import type { Meta, StoryObj } from "@storybook/react-vite";
import { createRender, createStory } from "../utils";
import { SuccessSeal } from "@mof-malaysia/ftds-react/success-seal";

/** The stamp on a completed payment. It settles in once. */
const meta = {
  title: "Core/Success Seal",
  component: SuccessSeal,
  parameters: { layout: "centered" },
} satisfies Meta<typeof SuccessSeal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = createStory({});

export const WithHeading: Story = createRender(() => (
  <div className="flex flex-col items-center gap-4 text-center">
    <SuccessSeal />
    <h1 className="text-headline">Bayaran berjaya</h1>
    <p className="text-txt-black-700 font-heading italic">Payment successful</p>
  </div>
));
