import Link from "next/link";
import { Github, Linkedin, Mail, MapPin, Rss } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800/80 dark:bg-navy-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <Link
              href="/"
              className="font-serif text-lg font-semibold text-slate-900 dark:text-white"
            >
              {SITE_CONFIG.name}
            </Link>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {SITE_CONFIG.title}. {SITE_CONFIG.tagline}
            </p>
            <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-teal" />
              <span>{SITE_CONFIG.location}</span>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex flex-col gap-2">
              <span className="font-semibold text-slate-900 dark:text-white">Academic</span>
              <Link
                href="/about"
                className="text-slate-600 hover:text-teal dark:text-slate-400 dark:hover:text-teal"
              >
                About
              </Link>
              <Link
                href="/research"
                className="text-slate-600 hover:text-teal dark:text-slate-400 dark:hover:text-teal"
              >
                Research
              </Link>
              <Link
                href="/publications"
                className="text-slate-600 hover:text-teal dark:text-slate-400 dark:hover:text-teal"
              >
                Publications
              </Link>
              <Link
                href="/experience"
                className="text-slate-600 hover:text-teal dark:text-slate-400 dark:hover:text-teal"
              >
                Experience
              </Link>
            </div>
            <div className="flex flex-col gap-2">
              <span className="font-semibold text-slate-900 dark:text-white">Explore</span>
              <Link
                href="/demos"
                className="text-slate-600 hover:text-teal dark:text-slate-400 dark:hover:text-teal"
              >
                Projects & Demos
              </Link>
              <Link
                href="/blog"
                className="text-slate-600 hover:text-teal dark:text-slate-400 dark:hover:text-teal"
              >
                Research Blog
              </Link>
              <Link
                href="/collaborators"
                className="text-slate-600 hover:text-teal dark:text-slate-400 dark:hover:text-teal"
              >
                Collaborations
              </Link>
            </div>
          </div>

          <div>
            <span className="text-sm font-semibold text-slate-900 dark:text-white">
              Connect
            </span>
            <div className="mt-3 flex flex-wrap items-center gap-2.5">
              <a
                href={SITE_CONFIG.social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:border-teal hover:text-teal dark:border-slate-800 dark:text-slate-300 dark:hover:border-teal dark:hover:text-teal"
              >
                <Github className="h-4 w-4" />
              </a>
              {SITE_CONFIG.social.linkedin && (
                <a
                  href={SITE_CONFIG.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:border-teal hover:text-teal dark:border-slate-800 dark:text-slate-300 dark:hover:border-teal dark:hover:text-teal"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              )}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                aria-label="Email"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:border-teal hover:text-teal dark:border-slate-800 dark:text-slate-300 dark:hover:border-teal dark:hover:text-teal"
              >
                <Mail className="h-4 w-4" />
              </a>
              <Link
                href="/rss.xml"
                aria-label="RSS Feed"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:border-teal hover:text-teal dark:border-slate-800 dark:text-slate-300 dark:hover:border-teal dark:hover:text-teal"
              >
                <Rss className="h-4 w-4" />
              </Link>
            </div>
            <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
              {SITE_CONFIG.email} · {SITE_CONFIG.phone}
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-slate-200 pt-6 text-xs text-slate-500 dark:border-slate-800/80 dark:text-slate-400 sm:flex-row">
          <p>
            © {currentYear} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <p>AI Researcher · Explainable AI · Trustworthy AI · Medical AI</p>
        </div>
      </div>
    </footer>
  );
}
