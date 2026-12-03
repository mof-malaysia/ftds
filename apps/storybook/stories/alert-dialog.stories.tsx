import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogAction,
  AlertDialogTitle,
  AlertDialogTrigger,
  AlertDialogClose,
} from "@mof-malaysia/ftds-react/alert-dialog";
import { Button } from "@mof-malaysia/ftds-react/button";
import { DialogBody } from "@mof-malaysia/ftds-react/dialog";
import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ComponentProps } from "react";
import { createStory } from "../utils";

/**
 * ### Overview
 * A dialog that displays a message with an optional action.
 *
 * ### Usage
 * ```tsx
 * import { AlertDialog, AlertDialogTrigger } from "@mof-malaysia/ftds-react/alert-dialog";
 *
 *  <AlertDialog variant={variant}>
 *       <AlertDialogTrigger>
 *         <Button variant="primary-fill" size="medium">
 *           Lihat Dialog
 *         </Button>
 *       </AlertDialogTrigger>
 *       <AlertDialogContent>
 *         <AlertDialogTitle>
 *          Berjaya
 *         </AlertDialogTitle>
 *
 *         <AlertDialogDescription>
 *           Tindakan anda berjaya dilaksanakan.
 *         </AlertDialogDescription>
 *
 *         <AlertDialogAction>
 *           <AlertDialogClose>
 *             <Button variant="default-outline" size="medium">
 *               Batal
 *             </Button>
 *           </AlertDialogClose>
 *           <AlertDialogClose>
 *             <Button
 *               variant="primary-fill"
 *               size="medium"
 *             >
 *               Teruskan
 *             </Button>
 *           </AlertDialogClose>
 *         </AlertDialogAction>
 *       </AlertDialogContent>
 *     </AlertDialog>
 * ```
 */
const meta: Meta = {
  title: "Core/AlertDialog",
  component: AlertDialog,
  render: ({ dismissible, align, variant }) => {
    return (
      <AlertDialog variant={variant}>
        <AlertDialogTrigger>
          <Button variant="primary-fill" size="medium">
            Lihat Dialog
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent dismissible={dismissible}>
          <AlertDialogTitle>
            {variant === "success"
              ? "Berjaya"
              : variant === "warning"
                ? "Perhatian"
                : variant === "danger"
                  ? "Bahaya"
                  : null}
          </AlertDialogTitle>

          <AlertDialogDescription>
            {variant === "success"
              ? "Dialog sedang ditunjukkan tanpa sebarang masalah."
              : variant === "warning"
                ? "Mengubah tetapan ini akan mempengaruhi cara perisian anda berfungsi. Adakah anda mahu meneruskan?"
                : variant === "danger"
                  ? "Tindakan ini akan memadamkan data secara kekal dan tidak dapat dikembalikan. Adakah anda mahu meneruskan?"
                  : null}
          </AlertDialogDescription>
          <AlertDialogAction align={align}>
            <AlertDialogClose>
              <Button variant="default-outline" size="medium">
                {variant === "warning" ? "Kembali" : "Batal"}
              </Button>
            </AlertDialogClose>
            <AlertDialogClose>
              <Button
                variant={variant === "danger" ? "danger-fill" : "primary-fill"}
                size="medium"
              >
                {variant === "success" ? "Teruskan" : "Ya, teruskan"}
              </Button>
            </AlertDialogClose>
          </AlertDialogAction>
        </AlertDialogContent>
      </AlertDialog>
    );
  },
  parameters: {
    layout: "centered",
  },
  args: {
    variant: "success",
    open: false,
    dismissible: true,
    align: "end",
    defaultOpen: false,
    onDismiss: () => {},
    action: "",
  },

  argTypes: {
    variant: {
      description: "The variant of the alert dialog",
      control: "inline-radio",
      options: ["default", "success", "info", "warning", "danger"],
    },
    open: {
      description: "Controls the visibility of the dialog (controlled)",
      control: {
        type: "boolean",
      },
      table: {
        category: "AlertDialog",
      },
    },
    onOpenChange: {
      description:
        "Event listener for when the dialog is opened or closed (controlled)",
      action: "onOpenChange",
      control: undefined,
      table: {
        category: "AlertDialog",
      },
    },
    defaultOpen: {
      description: "Initial state of the dialog (uncontrolled)",
      control: {
        type: "boolean",
      },
      table: {
        category: "AlertDialog",
      },
    },
    dismissible: {
      description: "The dialog should have a close button",
      defaultValue: true,
      control: {
        type: "boolean",
      },
      table: {
        category: "AlertDialogContent",
      },
    },
    onDismiss: {
      description: "Event listener for when the dialog is dismissed",
      action: "onDismiss",
      control: undefined,
      table: {
        category: "AlertDialogContent",
      },
    },
    // action: {
    //   description:
    //     "The footer action space. Opposite to action buttons (children)",
    //   action: "action",
    //   // @ts-expect-error
    //   type: "ReactNode",
    //   table: {
    //     category: "AlertDialogAction",
    //   },
    // },
    align: {
      description: "The footer children should fill up the available width",
      control: "inline-radio",
      options: ["start", "full", "end"],
      table: {
        category: "AlertDialogAction",
      },
    },
  },
} satisfies Meta<
  ComponentProps<typeof AlertDialog> &
    ComponentProps<typeof AlertDialogAction> &
    ComponentProps<typeof DialogBody>
>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * This story represents the dialog component with default variant.
 */
export const SuccessLight: Story = createStory({});

/**
 * This story represents the dialog component with warning variant.
 */
export const WarningLight: Story = createStory({ variant: "warning" });

/**
 * This story represents the dialog component with danger variant.
 */
export const DangerLight: Story = createStory({ variant: "danger" });
