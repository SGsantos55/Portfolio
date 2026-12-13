import { Suspense } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { nav, site } from "@/data/site";
import { MobileMenu, MobileMenuFallback } from "./mobile-menu";
import { NavLinkList, NavLinks } from "./nav-links";

const desktopNav = nav.filter((i) => i.href !== "/#contact");
const desktopListClasses = "flex items-center gap-6 text-sm lg:gap-8";

export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-bg">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="min-w-0 truncate font-display text-xl text-ink hover:text-accent-hover motion-safe:transition-colors motion-safe:duration-150 motion-safe:ease-out"
        >
          {site.name}
        </Link>
        <div className="flex shrink-0 items-center gap-2">
          <nav aria-label="Primary" className="flex shrink-0 items-center">
            <div className="hidden items-center gap-6 md:flex lg:gap-8">
              <Suspense
                fallback={
                  <NavLinkList
                    items={desktopNav}
                    className={desktopListClasses}
                  />
                }
              >
                <NavLinks items={desktopNav} className={desktopListClasses} />
              </Suspense>
              <Button href="/#contact" className="text-sm">
                Contact
              </Button>
              {site.resume ? (
                <Button
                  href={site.resume.href}
                  variant="secondary"
                  download
                  prefetch={false}
                  aria-label="Download resume (PDF)"
                  className="text-sm"
                >
                  Resume
                </Button>
              ) : null}
            </div>
            <Suspense fallback={<MobileMenuFallback />}>
              <MobileMenu items={nav} resume={site.resume} />
            </Suspense>
          </nav>
        </div>
      </Container>
    </header>
  );
}
