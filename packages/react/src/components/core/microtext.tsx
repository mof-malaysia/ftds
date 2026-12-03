import { ComponentProps, forwardRef } from "react";
import { microtext_class } from "@mof-malaysia/ftds-style/variants/guilloche";
import { cn } from "../../utils";

/**
 * Microtext is a 4.6px line of repeated capitals between two hairlines, as on a
 * banknote. It is the only brand ornament on officer screens, under the header
 * bar. It is decoration: hidden from screen readers and not selectable. Never
 * put anything people need to read in it.
 *
 * @example
 * <Microtext className="text-txt-on-brand/60" />
 */
interface MicrotextProps extends Omit<ComponentProps<"div">, "children"> {
  /** Repeated to fill the line. */
  text?: string;
}

const Microtext = forwardRef<HTMLDivElement, MicrotextProps>(
  (
    { text = "KEMENTERIAN KEWANGAN MALAYSIA · FTDS · ", className, ...props },
    ref,
  ) => (
    <div
      ref={ref}
      aria-hidden
      className={cn(microtext_class, className)}
      {...props}
    >
      {text.repeat(40)}
    </div>
  ),
);
Microtext.displayName = "Microtext";

export { Microtext };
export type { MicrotextProps };
