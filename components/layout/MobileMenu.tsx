"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { X } from "lucide-react";
import type { NavItem } from "@/types";
import { siteConfig } from "@/lib/config";
import { useLockBodyScroll } from "@/hooks";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui";
import { Logo } from "@/components/shared";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  items: readonly NavItem[];
  pathname: string;
}

const panel = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const listItem = {
  hidden: { opacity: 0, y: 12 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.05 + i * 0.05 },
  }),
};

/** Full-screen mobile navigation overlay. */
export function MobileMenu({ open, onClose, items, pathname }: MobileMenuProps) {
  useLockBodyScroll(open);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          id="mobile-menu"
          variants={panel}
          initial="hidden"
          animate="visible"
          exit="hidden"
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
        >
          <div className="absolute inset-0 bg-ink/95 backdrop-blur-xl" />

          <div className="relative flex h-full flex-col">
            <div className="flex items-center justify-between px-5 py-4">
              <Logo />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-foreground-muted transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-500/80"
              >
                <X size={20} aria-hidden />
              </button>
            </div>

            <nav className="flex flex-1 flex-col gap-1 px-5 pt-6" aria-label="Mobile">
              {items.map((item, i) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <motion.div key={item.href} custom={i} variants={listItem}>
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className={cn(
                        "flex items-center justify-between rounded-2xl px-4 py-4 text-lg font-medium transition-colors",
                        active
                          ? "bg-white/5 text-white"
                          : "text-foreground-muted hover:bg-white/5 hover:text-white",
                      )}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="border-t border-white/10 px-5 py-6">
              <Button href="/contact" size="lg" fullWidth onClick={onClose}>
                Book a Free Consultation
              </Button>
              <a
                href={siteConfig.contact.phoneHref}
                className="mt-4 block text-center text-sm text-foreground-muted"
              >
                Call {siteConfig.contact.phone}
              </a>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
