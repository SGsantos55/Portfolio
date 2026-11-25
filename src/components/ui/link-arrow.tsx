import Link from "next/link";
import { cn } from "@/lib/cn";

export type LinkArrowProps = {
  href: string;
  external?: boolean;
} & Omit<React.ComponentPropsWithoutRef<"a">, "href">;

export function LinkArrow({
  href,
  external = false,
  className,
  children,
  ...props
}: LinkArrowProps) {
  const classes = cn(
    "inline-flex items-center gap-1 font-medium text-accent underline-offset-4 hover:text-accent-hover hover:underline motion-safe:transition-colors motion-safe:duration-150 motion-safe:ease-out",
    className,
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        {...props}
      >
        {children}
        <span aria-hidden="true">→</span>
        <span className="sr-only">(opens in new tab)</span>
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {children}
      <span aria-hidden="true">→</span>
    </Link>
  );
}
