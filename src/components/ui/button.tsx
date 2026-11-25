import Link from "next/link";
import { cn } from "@/lib/cn";

const base =
  "inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-md border px-5 py-2 font-sans text-base font-medium motion-safe:transition-colors motion-safe:duration-150 motion-safe:ease-out";

const variants = {
  primary:
    "border-accent bg-accent text-accent-ink hover:border-accent-hover hover:bg-accent-hover active:bg-accent-hover",
  secondary:
    "border-ink bg-transparent text-ink hover:bg-ink hover:text-bg active:bg-ink active:text-bg",
  ghost:
    "border-transparent bg-transparent text-accent hover:text-accent-hover hover:underline active:text-accent-hover",
} as const;

const disabledStyles =
  "pointer-events-none cursor-not-allowed opacity-50 aria-disabled:opacity-50";

type CommonProps = {
  variant?: keyof typeof variants;
  loading?: boolean;
};

type ButtonAsButton = CommonProps &
  React.ComponentPropsWithoutRef<"button"> & { href?: undefined };
type ButtonAsLink = CommonProps &
  Omit<React.ComponentPropsWithoutRef<typeof Link>, "href"> & { href: string };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export function Button(props: ButtonProps) {
  const { variant = "primary", loading = false, className } = props;

  if (props.href !== undefined) {
    const { href, variant: _v, loading: _l, ...rest } = props;
    void _v;
    void _l;
    return (
      <Link
        href={href}
        aria-busy={loading || undefined}
        className={cn(
          base,
          variants[variant],
          loading && disabledStyles,
          className,
        )}
        {...rest}
      />
    );
  }

  const { variant: _v, loading: _l, disabled, type, ...rest } = props;
  void _v;
  void _l;
  return (
    <button
      type={type ?? "button"}
      disabled={disabled}
      aria-busy={loading || undefined}
      className={cn(
        base,
        variants[variant],
        (disabled || loading) && disabledStyles,
        className,
      )}
      {...rest}
    />
  );
}
