import {
  ComponentProps,
  forwardRef,
  ForwardRefExoticComponent,
  RefAttributes,
} from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import { type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/ftds/utils";
import { Link } from "@/components/ui/link";
import {
  footer_cva,
  footer_link_class,
  footer_muted_class,
  footer_strong_class,
  footer_surface,
} from "@/components/ui/footer.variants";

/**
 * Footer is the plain government footer every MOF site and service needs:
 * one compact band with the copyright line, an optional "last updated" note
 * and the required links (privacy policy, disclaimer, accessibility...).
 * Paper or Well background, one Hairline rule on top, hidden when printing.
 *
 * It renders a `<footer>` (the page's contentinfo landmark). When it sits
 * under a marketing `SiteFooter`, pass `render={<div />}` so the page keeps a
 * single contentinfo landmark.
 *
 * @example
 * <Footer>
 *   <FooterCopyright>© 2026 Kementerian Kewangan Malaysia</FooterCopyright>
 *   <FooterMeta>Last updated: 28 Oct 2026</FooterMeta>
 *   <FooterLinks aria-label="Legal">
 *     <FooterLink href="/privacy">Privacy policy</FooterLink>
 *     <FooterLink href="/disclaimer">Disclaimer</FooterLink>
 *     <FooterLink href="/accessibility">Accessibility</FooterLink>
 *   </FooterLinks>
 * </Footer>
 */

interface FooterProps
  extends useRender.ComponentProps<"footer">, VariantProps<typeof footer_cva> {
  /** Class for the inner max-width row. */
  containerClassName?: string;
}

const Footer: ForwardRefExoticComponent<FooterProps> = forwardRef(
  (
    { render, className, containerClassName, tone, children, ...props },
    ref,
  ) => {
    return useRender({
      defaultTagName: "footer",
      render,
      ref,
      props: mergeProps<"footer">(
        {
          ...footer_surface(tone),
          className: cn(footer_cva({ tone }), className),
          children: (
            <div
              className={cn(
                "gap-stack-sm py-surface mx-auto flex w-full max-w-[1280px] flex-col px-4 md:flex-row md:flex-wrap md:items-center md:gap-x-6 md:px-6",
                "md:in-data-[density=compact]:gap-x-4",
                containerClassName,
              )}
            >
              {children}
            </div>
          ),
        },
        props,
      ),
    });
  },
);
Footer.displayName = "Footer";

interface FooterCopyrightProps extends ComponentProps<"p"> {}
/** The copyright line, e.g. "© 2026 Kementerian Kewangan Malaysia". */
const FooterCopyright: ForwardRefExoticComponent<
  FooterCopyrightProps & RefAttributes<HTMLParagraphElement>
> = forwardRef(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn(footer_strong_class, "font-semibold", className)}
    {...props}
  />
));
FooterCopyright.displayName = "FooterCopyright";

interface FooterMetaProps extends ComponentProps<"p"> {}
/** Secondary information such as "Last updated: 28 Oct 2026". */
const FooterMeta: ForwardRefExoticComponent<
  FooterMetaProps & RefAttributes<HTMLParagraphElement>
> = forwardRef(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn(footer_muted_class, "tabular-nums lining-nums", className)}
    {...props}
  />
));
FooterMeta.displayName = "FooterMeta";

interface FooterLinksProps extends ComponentProps<"nav"> {}
/**
 * The row of required links. Renders a labelled `<nav>` with a list;
 * override the label with `aria-label` (defaults to "Footer").
 * Placed last in the Footer, it aligns to the end of the row on desktop.
 */
const FooterLinks: ForwardRefExoticComponent<
  FooterLinksProps & RefAttributes<HTMLElement>
> = forwardRef(({ className, children, ...props }, ref) => (
  <nav
    ref={ref}
    aria-label="Footer"
    className={cn("md:last:ml-auto", className)}
    {...props}
  >
    <ul className="flex flex-wrap gap-x-6 gap-y-2 in-data-[density=compact]:gap-x-4">
      {children}
    </ul>
  </nav>
));
FooterLinks.displayName = "FooterLinks";

interface FooterLinkProps extends ComponentProps<typeof Link> {}
/** One required link, rendered inside a list item. */
const FooterLink: ForwardRefExoticComponent<FooterLinkProps> = forwardRef(
  ({ className, ...props }, ref) => (
    <li>
      <Link
        ref={ref}
        underline="hover"
        className={cn(footer_link_class, className)}
        {...props}
      />
    </li>
  ),
);
FooterLink.displayName = "FooterLink";

export {
  Footer,
  FooterCopyright,
  FooterMeta,
  FooterLinks,
  FooterLink,
  footer_link_class,
};
export type {
  FooterProps,
  FooterCopyrightProps,
  FooterMetaProps,
  FooterLinksProps,
  FooterLinkProps,
};
