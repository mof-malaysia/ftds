import { ComponentProps, forwardRef } from "react";
import {
  guilloche_class,
  hemPath,
} from "@mof-malaysia/ftds-style/variants/guilloche";
import { cn } from "../../utils";

/**
 * Hem is the five-strand guilloché border: 12px in Emas under the public
 * header, 10px in Biru Nota above a bill's total, 8px along the top of a
 * notice. It is decorative and takes its colour from the text colour.
 *
 * @example
 * <Hem className="text-brand-gold" />
 * <Hem height={10} className="text-brand-line" />
 */
interface HemProps extends Omit<ComponentProps<"svg">, "children" | "height"> {
  /** Height in px. @default 12 */
  height?: 8 | 10 | 12;
}

const Hem = forwardRef<SVGSVGElement, HemProps>(
  ({ height = 12, className, ...props }, ref) => (
    <svg
      ref={ref}
      width="100%"
      height={height}
      viewBox="0 0 1440 12"
      preserveAspectRatio="xMinYMid slice"
      aria-hidden
      focusable="false"
      className={cn(guilloche_class, "block w-full shrink-0", className)}
      {...props}
    >
      <path d={hemPath()} />
    </svg>
  ),
);
Hem.displayName = "Hem";

export { Hem };
export type { HemProps };
