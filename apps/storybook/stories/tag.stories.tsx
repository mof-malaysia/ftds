import type { Meta, StoryObj } from "@storybook/react-vite";
import { createRender, createStory } from "../utils";
import { Tag } from "@mof-malaysia/ftds-react/tag";
import { CheckCircleIcon, ClockIcon } from "@mof-malaysia/ftds-react/icon";

/**
 * ### Overview
 * Tag labels the status or category of an item: a pale tint with a 1px edge of
 * its own hue, 3px corners, an icon and the word (DESIGN.md, Tags).
 * The words carry the meaning, so status never rests on colour alone.
 *
 * - Variants: `default` (neutral), `primary` (in progress, information), `success`,
 *   `warning` (due soon, incomplete) and `danger` (overdue, rejected).
 * - Sizes follow the density toolbar. `small` is 24px for tables and dense lists.
 *   `medium` (the default) is 28px, 24px in compact. `large` is 32px, 28px in compact.
 * - Each status shows its own 15px icon; `icon={false}` hides it, an element replaces it.
 * - Tag renders a `<span>`, so it sits inside a sentence.
 * - For a tag people can remove, use `Pill`.
 *
 * ### Usage
 * ```tsx
 * import { Tag } from "@mof-malaysia/ftds-react/tag";
 *
 * <Tag variant="success">Paid</Tag>
 * <Tag variant="warning">Due in 3 days</Tag>
 * <Tag variant="danger" size="small">Overdue</Tag>
 * ```
 */
const meta = {
  title: "Core/Tag",
  component: Tag,
  parameters: {
    layout: "centered",
  },
  argTypes: {
    children: {
      control: "text",
    },
    variant: {
      control: "select",
      options: ["default", "primary", "success", "warning", "danger"],
    },
    size: {
      control: "inline-radio",
      options: ["small", "medium", "large"],
    },
    icon: {
      control: "boolean",
    },
  },
  args: {
    children: "In review",
    variant: "primary",
    size: "medium",
    icon: true,
  },
} satisfies Meta<typeof Tag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = createStory({});

const variants = (
  <div className="flex flex-wrap items-center gap-2">
    <Tag>Draft</Tag>
    <Tag variant="primary">In review</Tag>
    <Tag variant="success">Approved</Tag>
    <Tag variant="warning">Needs info</Tag>
    <Tag variant="danger">Rejected</Tag>
  </div>
);

/** One per status. Pick by meaning, not by colour. */
export const Variants: Story = createRender(() => variants);

/** Switch the density toolbar to see `medium` and `large` step down in compact. */
export const Sizes: Story = createRender(() => (
  <div className="flex flex-col gap-3">
    {(["small", "medium", "large"] as const).map((size) => (
      <div key={size} className="flex flex-wrap items-center gap-2">
        <span className="text-txt-black-700 text-label-sm w-16">{size}</span>
        <Tag size={size}>Draft</Tag>
        <Tag size={size} variant="primary">
          In review
        </Tag>
        <Tag size={size} variant="success">
          Approved
        </Tag>
        <Tag size={size} variant="warning">
          Needs info
        </Tag>
        <Tag size={size} variant="danger">
          Rejected
        </Tag>
      </div>
    ))}
  </div>
));

/** Hide a status icon, or replace it with one that says more. */
export const Icons: Story = createRender(() => (
  <div className="flex flex-wrap items-center gap-2">
    <Tag variant="warning">Due in 3 days</Tag>
    <Tag variant="warning" icon={false}>
      Due in 3 days
    </Tag>
    <Tag variant="success" icon={<CheckCircleIcon aria-hidden />}>
      Paid
    </Tag>
    <Tag variant="primary" icon={<ClockIcon aria-hidden />}>
      Processing
    </Tag>
  </div>
));

/** Tag is a `<span>`, so it can sit in running text. */
export const InSentence: Story = createRender(() => (
  <p className="text-txt-black-900 text-content max-w-md">
    Your application APP-2025-00418 is <Tag variant="primary">In review</Tag>.
    We'll email you when an officer makes a decision.
  </p>
));
