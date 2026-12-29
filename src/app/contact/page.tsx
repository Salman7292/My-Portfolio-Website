import type { Metadata } from "next";
import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ContactForm } from "@/components/contact/ContactForm";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description:
    "Contact Muhammad Salman for academic research collaborations, PhD opportunities, and AI/ML engineering inquiries.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: "Contact" }]} />

      <SectionHeading
        eyebrow="Get in Touch"
        title="Contact & Academic Inquiries"
        description="Reach out for research collaborations, PhD and graduate research opportunities, peer review, or AI engineering consulting."
      />

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-surface-dark">
            <h2 className="font-serif text-xl font-semibold text-slate-900 dark:text-white">
              Direct Contact Information
            </h2>

            <div className="mt-5 space-y-4 text-sm text-slate-600 dark:text-slate-300">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">Email</p>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="hover:text-teal hover:underline"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">Phone</p>
                  <p>{SITE_CONFIG.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">Location</p>
                  <p>{SITE_CONFIG.location}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-slate-200 pt-5 dark:border-slate-800">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Academic & Developer Profiles
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <a
                  href={SITE_CONFIG.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-teal hover:text-teal dark:border-slate-700 dark:text-slate-200"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
                {SITE_CONFIG.social.linkedin && (
                  <a
                    href={SITE_CONFIG.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-teal hover:text-teal dark:border-slate-700 dark:text-slate-200"
                  >
                    <Linkedin className="h-3.5 w-3.5" />
                    <span>LinkedIn</span>
                  </a>
                )}
                {SITE_CONFIG.social.kaggle && (
                  <a
                    href={SITE_CONFIG.social.kaggle}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-teal hover:text-teal dark:border-slate-700 dark:text-slate-200"
                  >
                    <span>Kaggle</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
