"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown, Download, Menu, X } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { ThemeToggle } from "./ThemeToggle";
import { MobileNavigation } from "./MobileNavigation";
import { cn } from "@/lib/utils";

export interface NavSubLink {
  href: string;
  label: string;
}

export interface NavItem {
  href: string;
  label: string;
  children?: NavSubLink[];
}

export const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Home" },
  {
    href: "/research",
    label: "Research",
    children: [
      { href: "/research", label: "Research Areas" },
      { href: "/publications", label: "Publications" },
      { href: "/blog", label: "Research Notes" },
      { href: "/collaborators", label: "Collaborations" },
    ],
  },
  { href: "/demos", label: "Projects" },
  {
    href: "/about",
    label: "About",
    children: [
      { href: "/about", label: "Biography & Skills" },
      { href: "/experience", label: "Experience" },
    ],
  },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string, children?: NavSubLink[]) => {
    if (href === "/") return pathname === "/";
    if (pathname === href || pathname.startsWith(`${href}/`)) return true;
    return Boolean(
      children?.some((c) => pathname === c.href || pathname.startsWith(`${c.href}/`))
    );
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-slate-800/80 dark:bg-navy-900/85">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="font-serif text-base font-semibold tracking-tight text-slate-900 transition-opacity hover:opacity-85 dark:text-white sm:text-lg"
        >
          {SITE_CONFIG.name}
        </Link>

        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href, item.children);

            if (!item.children) {
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                    active
                      ? "bg-teal/10 text-teal"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-navy-800 dark:hover:text-white"
                  )}
                >
                  {item.label}
                </Link>
              );
            }

            return (
              <div key={item.href} className="group relative">
                <Link
                  href={item.href}
                  className={cn(
                    "inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                    active
                      ? "bg-teal/10 text-teal"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-navy-800 dark:hover:text-white"
                  )}
                >
                  <span>{item.label}</span>
                  <ChevronDown className="h-3.5 w-3.5 opacity-70 transition-transform group-hover:rotate-180" />
                </Link>

                <div className="pointer-events-none invisible absolute left-0 top-full pt-1.5 opacity-0 transition-all duration-150 group-focus-within:pointer-events-auto group-focus-within:visible group-focus-within:opacity-100 group-hover:pointer-events-auto group-hover:visible group-hover:opacity-100">
                  <div className="w-52 rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg dark:border-slate-700/80 dark:bg-surface-dark">
                    {item.children.map((sub) => {
                      const subActive =
                        pathname === sub.href || pathname.startsWith(`${sub.href}/`);
                      return (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          className={cn(
                            "block rounded-lg px-3 py-2 text-sm transition-colors",
                            subActive
                              ? "bg-teal/10 font-medium text-teal"
                              : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-navy-800"
                          )}
                        >
                          {sub.label}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={SITE_CONFIG.cv}
            download
            className="hidden items-center gap-1.5 rounded-xl bg-teal px-3.5 py-2 text-xs font-semibold text-navy-950 transition-colors hover:bg-teal-400 sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download CV</span>
          </a>

          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-slate-700 transition-colors hover:border-teal hover:text-teal dark:border-slate-700/80 dark:bg-navy-800/80 dark:text-slate-200 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <MobileNavigation
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        items={NAV_ITEMS}
        pathname={pathname}
      />
    </header>
  );
}
