"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { BookOpen, FlaskConical } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { NeuralNetworkBackground } from "./NeuralNetworkBackground";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-slate-200/80 bg-surface-light pb-14 pt-6 dark:border-slate-800/80 dark:bg-navy-900 sm:pb-16 sm:pt-8">
      <NeuralNetworkBackground />

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="flex flex-col items-center text-center"
        >
          <div className="relative h-40 w-40 overflow-hidden rounded-full border-2 border-teal/50 bg-navy-950 shadow-lg sm:h-48 sm:w-48">
            <Image
              src={SITE_CONFIG.profileImage}
              alt={SITE_CONFIG.name}
              fill
              priority
              sizes="(max-width: 640px) 160px, 192px"
              className="object-cover"
            />
          </div>

          <p className="mt-6 font-mono text-xs font-medium uppercase tracking-wider text-teal">
            {SITE_CONFIG.title}
          </p>

          <h1 className="mt-3 font-serif text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            {SITE_CONFIG.name}
          </h1>

          <p className="mt-4 max-w-2xl text-base font-medium leading-relaxed text-slate-700 dark:text-slate-200 sm:text-lg">
            {SITE_CONFIG.tagline}
          </p>

          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {SITE_CONFIG.heroDescription}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/research"
              className="inline-flex items-center gap-2 rounded-xl bg-teal px-4 py-2.5 text-sm font-semibold text-navy-950 transition-colors hover:bg-teal-400"
            >
              <FlaskConical className="h-4 w-4" />
              <span>Explore Research</span>
            </Link>

            <Link
              href="/publications"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:border-teal hover:text-teal dark:border-slate-700 dark:bg-navy-800 dark:text-white dark:hover:border-teal dark:hover:text-teal"
            >
              <BookOpen className="h-4 w-4" />
              <span>Publications</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
