import { cn } from "@/lib/cn";

export function Tag({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"span">) {
  return (
    <span
      className={cn(
        "inline-block max-w-full truncate rounded-full border border-line px-3 py-1 font-mono text-xs text-ink-muted",
        className,
      )}
      {...props}
    />
  );
}
