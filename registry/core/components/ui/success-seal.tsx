import { ComponentProps, forwardRef } from "react";
import { CheckIcon } from "@/components/ui/icons/check";
import { cn } from "@/lib/ftds/utils";
import { Rosette } from "@/components/ui/rosette";

/**
 * SuccessSeal is the stamp on a completed payment: a Hijau Nota rosette around
 * a disc with a white tick (DESIGN.md, Success seal). It settles in once, and
 * not at all under reduced motion. It is decorative: the heading beside it
 * ("Bayaran berjaya") says what happened.
 *
 * @example
 * <SuccessSeal />
 * <h1 className="text-headline">Bayaran berjaya</h1>
 */
type SuccessSealProps = Omit<ComponentProps<"div">, "children">;

const SuccessSeal = forwardRef<HTMLDivElement, SuccessSealProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      aria-hidden
      className={cn(
        "text-key-4 relative grid size-[132px] shrink-0 place-items-center",
        "motion-safe:animate-in motion-safe:fade-in-0 motion-safe:zoom-in-110 motion-safe:ease-standard motion-safe:duration-500",
        className,
      )}
      {...props}
    >
      <Rosette kind="s" size={132} className="absolute inset-0" />
      <span className="bg-key-4 text-txt-white relative grid size-16 place-items-center rounded-full">
        <CheckIcon className="size-9" />
      </span>
    </div>
  ),
);
SuccessSeal.displayName = "SuccessSeal";

export { SuccessSeal };
export type { SuccessSealProps };
