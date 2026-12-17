import { ExternalLink } from "@/components/ui/ExternalLink";
import { cn } from "@/lib/utils/cn";

const VARIANT_CLASSES = {
  yellow: "bg-accent text-ink hover:text-ink hover:brightness-95",
  dark: "bg-ink text-canvas hover:bg-ink-soft hover:text-canvas",
  red: "bg-brand text-canvas hover:bg-brand-dark hover:text-canvas",
  light: "bg-canvas text-ink hover:text-ink hover:brightness-95",
};

const SIZE_CLASSES = {
  md: "h-11 px-[18px] text-body-sm",
  lg: "h-13 px-[26px] text-body",
};

/** Class string for the pill button style, usable on <a> and <button>. */
export function buttonClasses(variant = "dark", size = "md", className) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-pill font-bold whitespace-nowrap transition",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  );
}

/** Pill-shaped link button. Most CTAs on this site point to social platforms. */
export function ButtonLink({ variant, size, className, ...props }) {
  return <ExternalLink className={buttonClasses(variant, size, className)} {...props} />;
}

/** Row of CMS-managed buttons (label, link, colour variant). */
export function ButtonGroup({ buttons, size, className }) {
  if (buttons.length === 0) return null;
  return (
    <div className={cn("flex flex-wrap gap-2.5", className)}>
      {buttons.map((button) => (
        <ButtonLink
          key={`${button.label}-${button.href}`}
          variant={button.variant}
          size={size}
          href={button.href}
          external={button.external}
        >
          {button.label}
        </ButtonLink>
      ))}
    </div>
  );
}
