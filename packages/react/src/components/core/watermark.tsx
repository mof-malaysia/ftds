import { ComponentProps, forwardRef } from "react";
import { watermarkPaths } from "@mof-malaysia/ftds-style/variants/guilloche";
import { cn } from "../../utils";

/**
 * Watermark is the note's watermark window: a 230 × 300 oval with a feathered
 * edge holding a pale bunga raya. It belongs to the front door and title
 * plates only, and never sits behind text. It is decorative.
 *
 * @example
 * <Watermark className="absolute right-24 top-1/2 -translate-y-1/2" />
 */
type WatermarkProps = Omit<ComponentProps<"div">, "children">;

const Watermark = forwardRef<HTMLDivElement, WatermarkProps>(
  ({ className, ...props }, ref) => {
    const art = watermarkPaths();
    return (
      <div
        ref={ref}
        aria-hidden
        className={cn(
          "bg-bg-white grid h-[300px] w-[230px] shrink-0 place-items-center rounded-[50%]",
          "[mask-image:radial-gradient(closest-side,#000_88%,transparent_100%)]",
          className,
        )}
        {...props}
      >
        <svg viewBox="-120 -120 240 240" className="size-4/5" focusable="false">
          <path d={art.flower} className="fill-bg-washed-active" />
          <path
            d={art.veins}
            strokeWidth={2.2}
            className="stroke-bg-white fill-none"
          />
          <circle r={9} className="fill-bg-white" />
        </svg>
      </div>
    );
  },
);
Watermark.displayName = "Watermark";

export { Watermark };
export type { WatermarkProps };
