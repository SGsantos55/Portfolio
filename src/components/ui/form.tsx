import { cn } from "@/lib/cn";

export function Label({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"label">) {
  return (
    <label
      className={cn("mb-2 block text-sm font-medium text-ink", className)}
      {...props}
    />
  );
}

const fieldStyles =
  "w-full rounded-sm border border-line-strong bg-surface px-3 py-2 text-base text-ink placeholder:text-ink-muted hover:border-ink disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-danger motion-safe:transition-colors motion-safe:duration-150 motion-safe:ease-out";

export function Input({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"input">) {
  return (
    <input className={cn(fieldStyles, "min-h-11", className)} {...props} />
  );
}

export function Textarea({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"textarea">) {
  return (
    <textarea
      className={cn(fieldStyles, "min-h-32 resize-y", className)}
      {...props}
    />
  );
}

export function FieldError({
  className,
  children,
  ...props
}: React.ComponentPropsWithoutRef<"p">) {
  if (!children) return null;
  return (
    <p className={cn("mt-2 text-sm text-danger", className)} {...props}>
      {children}
    </p>
  );
}
