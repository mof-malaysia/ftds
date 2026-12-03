import { ComponentProps, forwardRef } from "react";
import {
  guilloche_class,
  rosettePaths,
} from "@mof-malaysia/ftds-style/variants/guilloche";
import { cn } from "../../utils";

/**
 * Rosette is a round guilloché ornament in the text colour: `a`, the large one
 * on a homepage plate, or `s`, a small one. It is decorative. Use at most one
 * per screen, and never behind body text, a form or a table.
 *
 * @example
 * <Rosette size={480} className="text-brand-line opacity-45" />
 */
interface RosetteProps extends Omit<ComponentProps<"svg">, "children"> {
  /** @default "a" */
  kind?: "a" | "s";
  /** Width and height in px. @default 320 (`a`), 96 (`s`) */
  size?: number;
}

const Rosette = forwardRef<SVGSVGElement, RosetteProps>(
  ({ kind = "a", size, className, ...props }, ref) => {
    const art = rosettePaths(kind);
    const width = size ?? (kind === "a" ? 320 : 96);
    return (
      <svg
        ref={ref}
        width={width}
        height={width}
        viewBox={art.viewBox}
        aria-hidden
        focusable="false"
        className={cn(guilloche_class, "shrink-0", className)}
        {...props}
      >
        <path d={art.d} />
        {art.rings.map((r) => (
          <circle key={r} r={r} />
        ))}
      </svg>
    );
  },
);
Rosette.displayName = "Rosette";

export { Rosette };
export type { RosetteProps };
