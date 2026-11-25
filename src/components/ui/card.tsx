import { cn } from "@/lib/cn";

export function Card({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div">) {
  return (
    <div
      className={cn("rounded-md border border-line bg-surface p-6", className)}
      {...props}
    />
  );
}
