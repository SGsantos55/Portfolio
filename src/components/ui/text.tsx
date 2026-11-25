import { cn } from "@/lib/cn";

const variants = {
  body: "text-base text-ink",
  muted: "text-base text-ink-muted",
  "mono-meta": "font-mono text-sm text-ink-muted",
} as const;

export function Text({
  variant = "body",
  className,
  ...props
}: { variant?: keyof typeof variants } & React.ComponentPropsWithoutRef<"p">) {
  return <p className={cn(variants[variant], className)} {...props} />;
}
