"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Download } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { cn } from "@/lib/utils";
import type { NavItem } from "./Navbar";

interface MobileNavigationProps {
  open: boolean;
  onClose: () => void;
  items: NavItem[];
  pathname: string;
}

export function MobileNavigation({
  open,
  onClose,
  items,
  pathname,
}: MobileNavigationProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.2, ease: "easeInOut" }}
          className="overflow-hidden border-t border-slate-200 bg-white/95 backdrop-blur-md dark:border-slate-800 dark:bg-navy-900/95 lg:hidden"
        >
          <nav
            aria-label="Mobile Navigation"
            className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6"
          >
            {items.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <div key={item.href} className="flex flex-col">
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={cn(
                      "rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors",
                      active
                        ? "bg-teal/15 text-teal"
                        : "text-slate-800 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-navy-800"
                    )}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="ml-4 flex flex-col border-l border-slate-200 pl-3 dark:border-slate-700">
                      {item.children.map((sub) => {
                        const subActive = pathname === sub.href;
                        return (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            onClick={onClose}
                            className={cn(
                              "rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                              subActive
                                ? "text-teal"
                                : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                            )}
                          >
                            {sub.label}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
            <a
              href={SITE_CONFIG.cv}
              download
              onClick={onClose}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-teal px-4 py-2.5 text-sm font-semibold text-navy-950 transition-colors hover:bg-teal-400"
            >
              <Download className="h-4 w-4" />
              <span>Download CV</span>
            </a>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
