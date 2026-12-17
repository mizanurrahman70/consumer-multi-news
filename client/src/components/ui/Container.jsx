import { cn } from "@/lib/utils/cn";

/** Centered page-width wrapper with responsive side gutters. */
export function Container({ as, className, ...props }) {
  const Component = as ?? "div";
  return <Component className={cn("mx-auto w-full max-w-wrap px-4 md:px-6", className)} {...props} />;
}
