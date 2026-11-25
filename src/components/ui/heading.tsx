import { cn } from "@/lib/cn";

const sizes = {
  hero: "text-hero leading-display",
  "4xl": "text-4xl leading-display",
  "3xl": "text-3xl leading-tight",
  "2xl": "text-2xl leading-tight",
  xl: "text-xl leading-snug",
  lg: "text-lg leading-snug",
} as const;

const defaultSize = {
  1: "4xl",
  2: "3xl",
  3: "xl",
  4: "lg",
} as const;

export type HeadingProps = {
  level: 1 | 2 | 3 | 4;
  size?: keyof typeof sizes;
} & React.ComponentPropsWithoutRef<"h1">;

export function Heading({ level, size, className, ...props }: HeadingProps) {
  const Tag = `h${level}` as const;
  return (
    <Tag
      className={cn(
        level <= 2 ? "font-display" : "font-sans font-semibold",
        "text-ink",
        sizes[size ?? defaultSize[level]],
        className,
      )}
      {...props}
    />
  );
}
