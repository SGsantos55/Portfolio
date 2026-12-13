"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import type { NavItem } from "@/data/site";

export function isActive(item: NavItem, pathname: string | null): boolean {
  if (!pathname || !item.activeWhen) return false;
  const { exact, prefix } = item.activeWhen;
  if (exact !== undefined && pathname === exact) return true;
  if (prefix !== undefined && pathname.startsWith(prefix)) return true;
  return false;
}

export const navLinkClasses =
  "inline-flex min-h-11 items-center px-1 text-ink-muted hover:text-ink active:text-ink current:text-ink current:underline current:decoration-accent current:underline-offset-8 motion-safe:transition-colors motion-safe:duration-150 motion-safe:ease-out";

type NavLinksProps = {
  items: NavItem[];
  className?: string;
  itemClassName?: string;
  linkClassName?: string;
  onNavigate?: () => void;
};

function useActiveSection(items: NavItem[], enabled: boolean) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) return;
    const ids = items
      .map((i) => i.href.match(/^\/#(.+)$/)?.[1])
      .filter((id): id is string => !!id);
    const visible = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.set(e.target.id, e.intersectionRatio);
          else visible.delete(e.target.id);
        }
        const top = [...visible.entries()].sort((a, b) => b[1] - a[1])[0];
        setActive(top ? top[0] : null);
      },
      { rootMargin: "-30% 0px -50% 0px", threshold: [0, 0.25, 0.5, 1] },
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [items, enabled]);

  return active;
}

export function NavLinks(props: NavLinksProps) {
  const pathname = usePathname();
  const section = useActiveSection(props.items, pathname === "/");
  return <NavLinkList {...props} pathname={pathname} section={section} />;
}

export function NavLinkList({
  items,
  className,
  itemClassName,
  linkClassName,
  onNavigate,
  pathname = null,
  section = null,
}: NavLinksProps & { pathname?: string | null; section?: string | null }) {
  return (
    <ul className={className}>
      {items.map((item) => (
        <li key={item.href} className={itemClassName}>
          <Link
            href={item.href}
            aria-current={
              section
                ? item.href === `/#${section}`
                  ? "page"
                  : undefined
                : isActive(item, pathname)
                  ? "page"
                  : undefined
            }
            className={cn(navLinkClasses, linkClassName)}
            onClick={onNavigate}
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
