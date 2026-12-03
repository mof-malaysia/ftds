import { fn } from "storybook/test";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { createStory } from "../utils";
import { Label } from "@mof-malaysia/ftds-react/label";
import { Checkbox } from "@mof-malaysia/ftds-react/checkbox";
import { Switch } from "@mof-malaysia/ftds-react/switch";

/**
 * ### Overview
 *
 * The Label component from @mof-malaysia/ftds-react/label is a customizable UI element used to associate text with form controls like checkboxes and toggles. It accepts props such as htmlFor to link it to a specific form element and size to adjust its appearance. This component ensures accessibility and consistent styling across the application.
 *
 *
 * > Label cantik dipandang mata,
 * Menghiasi form dengan gaya tersendiri,
 * Mudah digunakan, mesra semua,
 * Aksesibiliti terjaga, seragam rapi. --Copilot
 *
 *
 * ### Usage
 * ```tsx
 * import Label from "@mof-malaysia/ftds-react/label";
 *
 *  <Label htmlFor="checkbox" size={size}>
 *   Auto-delete notifications
 * </Label>
 * <Checkbox id="checkbox" size={size}></Checkbox>
 * ```
 */
const meta = {
  title: "Core/Label",
  component: Label,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  render: ({ size }) => {
    return (
      <div className="min-w-[360px] space-y-3">
        <div className="flex justify-between">
          <Label htmlFor="checkbox" size={size}>
            Auto-delete notifications
          </Label>
          <Checkbox id="checkbox" size={size}></Checkbox>
        </div>
        <div className="flex justify-between">
          <Label htmlFor="switch" size={size}>
            Enable 2FA security?
          </Label>
          <Switch id="switch" size={size ?? undefined} />
        </div>
      </div>
    );
  },
  args: { onClick: fn() },
  argTypes: {
    size: {
      table: {
        type: {
          summary: "enum",
        },
      },
      description: "Available sizes",
      control: "inline-radio",
      options: ["small", "medium", "large"],
    },
  },
} satisfies Meta<typeof Label>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = createStory({});
