"use client";

import { useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import type { NavItem } from "@/data/site";
import { NavLinkList } from "./nav-links";

type MobileMenuProps = {
  items: NavItem[];
  resume: { href: string } | null;
};

export function MobileMenu({ items, resume }: MobileMenuProps) {
  const pathname = usePathname();
  // Storing the pathname the menu was opened on closes it automatically on route change.
  const [openedOn, setOpenedOn] = useState<string | null>(null);
  const open = openedOn !== null && openedOn === pathname;
  const panelId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);

  const close = () => setOpenedOn(null);

  return (
    <div
      className="md:hidden"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          close();
          toggleRef.current?.focus();
        }
      }}
      onBlur={(event) => {
        const next = event.relatedTarget as Node | null;
        if (!next || !event.currentTarget.contains(next)) close();
      }}
    >
      <Button
        ref={toggleRef}
        variant="ghost"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpenedOn(open ? null : pathname)}
      >
        {open ? "Close" : "Menu"}
      </Button>
      <div
        id={panelId}
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-line bg-bg"
      >
        <Container className="py-4">
          <NavLinkList
            items={items}
            pathname={pathname}
            onNavigate={close}
            itemClassName="border-b border-line last:border-b-0"
            linkClassName="flex w-full text-lg"
          />
          {resume ? (
            <Button
              href={resume.href}
              variant="secondary"
              download
              prefetch={false}
              aria-label="Download resume (PDF)"
              className="mt-4 w-full"
              onClick={close}
            >
              Resume
            </Button>
          ) : null}
        </Container>
      </div>
    </div>
  );
}

export function MobileMenuFallback() {
  return (
    <div className="md:hidden">
      <Button variant="ghost" disabled aria-hidden="true" tabIndex={-1}>
        Menu
      </Button>
    </div>
  );
}
