"use client";

import { motion } from "framer-motion";

interface StatCounterProps {
  value: number | string;
  label: string;
  sublabel?: string;
}

export function StatCounter({ value, label, sublabel }: StatCounterProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35 }}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-surface-dark"
    >
      <div className="font-serif text-3xl font-bold text-teal sm:text-4xl">{value}</div>
      <div className="mt-1.5 text-sm font-semibold text-slate-900 dark:text-white">
        {label}
      </div>
      {sublabel && (
        <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{sublabel}</div>
      )}
    </motion.div>
  );
}
