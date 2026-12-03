import { ComponentProps, forwardRef } from "react";
import {
  guilloche_class,
  mark_petals_path,
  medallion,
} from "@mof-malaysia/ftds-style/variants/guilloche";
import { cn } from "../../utils";

/**
 * Mark is the FTDS mark: a bunga raya on a coin face, five Merah Nota petals in
 * a Biru Nota ring with an Emas core (DESIGN.md, Mark and header lockup). At
 * 96px and above it is engraved; below that the solid mark takes over.
 *
 * It is decorative unless given a `title`, which names it as an image. Never
 * set it in a shield or crest, recolour its petals or add a gradient.
 *
 * @example
 * <Mark />
 * <Mark size={160} title="FTDS" />
 */
interface MarkProps extends Omit<ComponentProps<"svg">, "children"> {
  /** Width and height in px. @default 36 */
  size?: number;
  /** @default "engraved" at 96px and above, otherwise "solid" */
  variant?: "solid" | "engraved";
  /** Accessible name. Leave out when the name is written beside the mark. */
  title?: string;
}

const Engraved = () => {
  const art = medallion();
  return (
    <>
      <circle r={490} className="fill-txt-on-brand" />
      <g className={cn(guilloche_class, "text-brand-line")}>
        <path d={art.ring} />
        {art.rings.map((r) => (
          <circle key={r} r={r} />
        ))}
        <path d={art.inner} className="opacity-55" />
      </g>
      {art.petals.map((part) => (
        <g key={part.outline} className={cn(guilloche_class, "text-brand-red")}>
          <path d={part.outline} className="fill-txt-on-brand" />
          <path d={part.contours} />
        </g>
      ))}
      <g className="fill-brand-gold stroke-brand-line" strokeWidth={2}>
        <circle r={46} />
        {art.stigmas.map(({ cx, cy }) => (
          <circle key={`${cx} ${cy}`} cx={cx} cy={cy} r={12} />
        ))}
      </g>
      <circle r={18} className="fill-brand-line" />
    </>
  );
};

const Solid = () => (
  <>
    <circle
      cx={50}
      cy={50}
      r={46}
      strokeWidth={7}
      className="fill-txt-on-brand stroke-brand-line"
    />
    <path
      d={mark_petals_path}
      strokeWidth={2.5}
      strokeLinejoin="round"
      className="fill-brand-red stroke-txt-on-brand"
    />
    <circle
      cx={50}
      cy={50}
      r={7}
      strokeWidth={2}
      className="fill-brand-gold stroke-txt-on-brand"
    />
  </>
);

const Mark = forwardRef<SVGSVGElement, MarkProps>(
  ({ size = 36, variant, title, className, ...props }, ref) => {
    const engraved =
      (variant ?? (size >= 96 ? "engraved" : "solid")) !== "solid";
    return (
      <svg
        ref={ref}
        width={size}
        height={size}
        viewBox={engraved ? "-500 -500 1000 1000" : "0 0 100 100"}
        role={title ? "img" : undefined}
        aria-label={title}
        aria-hidden={title ? undefined : true}
        focusable="false"
        className={cn("shrink-0", className)}
        {...props}
      >
        {engraved ? <Engraved /> : <Solid />}
      </svg>
    );
  },
);
Mark.displayName = "Mark";

export { Mark };
export type { MarkProps };
