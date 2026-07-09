"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { useEffect, useState } from "react";
import { mainNav } from "@/lib/config";
import { useScrolled } from "@/hooks";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui";
import { Logo } from "@/components/shared";
import { MobileMenu } from "./MobileMenu";

/** Sticky, glass-on-scroll primary navigation. */
export function Navbar() {
  const pathname = usePathname();
  const scrolled = useScrolled(12);
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "transition-all duration-300 ease-out-expo",
          scrolled
            ? "border-b border-white/10 bg-ink/70 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-6 px-5 sm:px-6 lg:h-[4.5rem] lg:px-8"
        >
          <Logo />

          <ul className="hidden items-center gap-1 lg:flex">
            {mainNav.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200",
                      active
                        ? "text-white"
                        : "text-foreground-muted hover:text-white",
                    )}
                  >
                    {item.label}
                    {active ? (
                      <span className="absolute inset-x-3.5 -bottom-px h-px bg-gradient-to-r from-transparent via-royal-400 to-transparent" />
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <Button href="/contact" size="sm" className="hidden sm:inline-flex">
              Free Consultation
            </Button>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-foreground-muted transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-500/80 lg:hidden"
            >
              <Menu size={20} aria-hidden />
            </button>
          </div>
        </nav>
      </div>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        items={mainNav}
        pathname={pathname}
      />
    </header>
  );
}
