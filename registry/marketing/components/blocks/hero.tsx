// registry:block — composed page section, installs to components/blocks
import {
  ComponentProps,
  forwardRef,
  ForwardRefExoticComponent,
  ReactNode,
  RefAttributes,
  useId,
} from "react";
import { cn } from "@/lib/ftds/utils";
import { Tag } from "@/components/ui/tag";
import { renderAction, type BlockAction } from "@/components/ui/section-heading";
import { band_cva } from "@/components/ui/section.variants";
import {
  actions_cva,
  band_class,
  container_cva,
  content_cva,
  description_cva,
  media_cva,
  plate_band_class,
  plate_class,
  plate_content_cva,
  plate_field_class,
  plate_rosette_class,
  plate_watermark_class,
  resolve_layout,
  secondary_action,
} from "@/components/ui/hero.variants";
import {
  fieldPaths,
  guilloche_class,
} from "@/components/ui/guilloche.variants";
import { Rosette } from "@/components/ui/rosette";
import { Watermark } from "@/components/ui/watermark";

/**
 * Hero is the opening section of an agency or landing page: an optional
 * eyebrow tag, the page's single h1, supporting text, a primary and a
 * secondary action, and optional media.
 *
 * Layouts: `stacked` (text only; the default without media), `split` (text
 * beside the media on desktop; the default with media, `mediaPosition` picks
 * the side) and `image` (the media fills the band and the text sits on a
 * solid panel over it, so it stays readable on any photo; on mobile the
 * picture is above the text). `align="center"` centres a stacked hero.
 * `tone` sets the band: Paper (default), Well, `primary` (the primary wash) or
 * `plate`, the front door's note plate: guilloché fading in from the right, a
 * rosette and the watermark window, with the text clear of all three. A plate
 * is text only; it ignores `media`.
 *
 * In `image` the picture is usually the page's largest paint: give it a
 * `srcset` with `sizes="100vw"`, `fetchpriority="high"`, and don't lazy-load
 * it.
 *
 * Actions accept `{ label, href }` (rendered as links styled as buttons) or
 * any node, such as your own `<Button>`.
 *
 * @example
 * <Hero
 *   eyebrow="New"
 *   title="Pay your government bills in one place"
 *   description="Settle fees, fines and assessments from 30 agencies with one MyDigital ID."
 *   primaryAction={{ label: "Start a payment", href: "/pay" }}
 *   secondaryAction={{ label: "How it works", href: "#how" }}
 *   media={<img src="/hero.png" alt="" />}
 * />
 */

type HeroAction = BlockAction;

interface HeroProps extends Omit<ComponentProps<"section">, "title"> {
  /** Short label above the title. A string renders a primary Tag. */
  eyebrow?: ReactNode;
  /** The page title, rendered as the only h1. */
  title: ReactNode;
  description?: ReactNode;
  primaryAction?: HeroAction;
  secondaryAction?: HeroAction;
  /** Image or illustration: beside the text (`split`) or behind it (`image`). */
  media?: ReactNode;
  /** Extra content under the actions, e.g. a short reassurance line. */
  footnote?: ReactNode;
  /** Defaults to `"split"` with media, `"stacked"` without. */
  layout?: "stacked" | "split" | "image";
  /** Text alignment of a stacked hero. Defaults to `"start"`. */
  align?: "start" | "center";
  /** Side of the media in a split hero on desktop. Defaults to `"right"`. */
  mediaPosition?: "left" | "right";
  /**
   * Band: Paper (default), Well, the primary wash, or the note `plate`. On
   * `image`, the panel's colour.
   */
  tone?: "paper" | "well" | "primary" | "plate";
}

const Hero: ForwardRefExoticComponent<HeroProps & RefAttributes<HTMLElement>> =
  forwardRef(
    (
      {
        eyebrow,
        title,
        description,
        primaryAction,
        secondaryAction,
        media,
        footnote,
        layout: layoutProp,
        align: alignProp = "start",
        mediaPosition = "right",
        tone = "paper",
        className,
        children,
        ...props
      },
      ref,
    ) => {
      const titleId = useId();
      const plate = tone === "plate";
      const { layout, align } = resolve_layout(
        Boolean(media) && !plate,
        layoutProp,
        alignProp,
      );
      const secondary = secondary_action(tone, layout);

      return (
        <section
          ref={ref}
          aria-labelledby={titleId}
          className={cn(
            band_cva({ tone: plate ? "paper" : tone }),
            plate ? plate_band_class : band_class,
            className,
          )}
          {...props}
        >
          <div className={plate ? plate_class : container_cva({ layout })}>
            {plate && (
              <>
                <svg
                  viewBox="0 0 1600 640"
                  preserveAspectRatio="xMidYMid slice"
                  aria-hidden
                  focusable="false"
                  className={cn(guilloche_class, plate_field_class)}
                >
                  <path d={fieldPaths()} />
                </svg>
                <Rosette className={plate_rosette_class} />
              </>
            )}
            <div
              className={
                plate
                  ? cn(
                      plate_content_cva({ align }),
                      content_cva({ layout, align, mediaPosition, tone }),
                      "max-w-none md:max-w-[60%]",
                    )
                  : content_cva({ layout, align, mediaPosition, tone })
              }
            >
              {eyebrow &&
                (typeof eyebrow === "string" ? (
                  <Tag variant="primary" size="medium">
                    {eyebrow}
                  </Tag>
                ) : (
                  eyebrow
                ))}
              <div className="flex flex-col gap-4">
                <h1
                  id={titleId}
                  className={cn(
                    "text-txt-black-900 text-headline text-balance",
                    plate && "md:text-display",
                  )}
                >
                  {title}
                </h1>
                {description && (
                  <p className={description_cva({ align })}>{description}</p>
                )}
              </div>
              {(primaryAction || secondaryAction) && (
                <div className={actions_cva({ align })}>
                  {primaryAction && renderAction(primaryAction, "primary-fill")}
                  {secondaryAction &&
                    renderAction(
                      secondaryAction,
                      secondary.variant,
                      secondary.class,
                    )}
                </div>
              )}
              {footnote && (
                <p className="text-txt-black-700 text-body-md">{footnote}</p>
              )}
              {children}
            </div>
            {plate && <Watermark className={plate_watermark_class} />}
            {Boolean(media) && !plate && (
              <div className={media_cva({ layout })}>{media}</div>
            )}
          </div>
        </section>
      );
    },
  );
Hero.displayName = "Hero";

export { Hero };
export type { HeroProps, HeroAction };
