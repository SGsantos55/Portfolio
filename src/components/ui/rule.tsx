import { cn } from "@/lib/cn";

export function Rule({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"hr">) {
  return (
    <hr className={cn("border-0 border-t border-line", className)} {...props} />
  );
}
