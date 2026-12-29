"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Maximize2,
  X,
} from "lucide-react";
import type { Project } from "@/types";
import { Tag } from "@/components/ui/Tag";

export function ProjectCard({ project }: { project: Project }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const screenshots = project.screenshots;
  const hasMultiple = screenshots.length > 1;
  const currentImage = screenshots[activeIndex];

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev === 0 ? screenshots.length - 1 : prev - 1));
  }, [screenshots.length]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev === screenshots.length - 1 ? 0 : prev + 1));
  }, [screenshots.length]);

  useEffect(() => {
    if (!lightboxOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (hasMultiple && e.key === "ArrowLeft") handlePrev();
      if (hasMultiple && e.key === "ArrowRight") handleNext();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxOpen, hasMultiple, handlePrev, handleNext]);

  return (
    <>
      <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-colors hover:border-teal/50 dark:border-slate-800 dark:bg-surface-dark">
        {currentImage ? (
          <div className="border-b border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-navy-950">
            <div className="group relative aspect-video w-full overflow-hidden">
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={`Open ${project.name} gallery`}
                className="relative block h-full w-full cursor-zoom-in text-left"
              >
                <Image
                  src={currentImage}
                  alt={`${project.name} screenshot ${activeIndex + 1} of ${screenshots.length}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-md bg-navy-950/75 px-2 py-1 text-[11px] font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
                  <Maximize2 className="h-3 w-3" />
                  <span>Expand</span>
                </span>
              </button>

              {hasMultiple && (
                <>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePrev();
                    }}
                    aria-label="Previous screenshot"
                    className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-navy-950/75 p-1.5 text-white opacity-0 transition-opacity hover:bg-navy-950 group-hover:opacity-100 focus:opacity-100"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleNext();
                    }}
                    aria-label="Next screenshot"
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-navy-950/75 p-1.5 text-white opacity-0 transition-opacity hover:bg-navy-950 group-hover:opacity-100 focus:opacity-100"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <span className="pointer-events-none absolute bottom-2 right-2 rounded-md bg-navy-950/80 px-2 py-0.5 font-mono text-[11px] text-white">
                    {activeIndex + 1} / {screenshots.length}
                  </span>
                </>
              )}
            </div>

            {hasMultiple && (
              <div className="flex gap-1.5 overflow-x-auto bg-slate-50 px-3 py-2 dark:bg-navy-900/80">
                {screenshots.map((src, idx) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View screenshot ${idx + 1}`}
                    className={`relative h-9 w-14 shrink-0 overflow-hidden rounded-md border transition-all ${
                      idx === activeIndex
                        ? "border-teal ring-1 ring-teal"
                        : "border-slate-300 opacity-65 hover:opacity-100 dark:border-slate-700"
                    }`}
                  >
                    <Image
                      src={src}
                      alt={`${project.name} thumbnail ${idx + 1}`}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="flex aspect-video w-full items-center justify-center border-b border-slate-200 bg-slate-50 p-6 text-center dark:border-slate-800 dark:bg-navy-950">
            <div>
              <p className="font-mono text-xs font-medium text-teal">
                {project.category}
              </p>
              <p className="mt-1.5 font-serif text-lg font-semibold text-slate-900 dark:text-white">
                {project.name}
              </p>
            </div>
          </div>
        )}

        <div className="flex flex-1 flex-col p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Tag variant="teal">{project.category}</Tag>
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
              {project.status}
            </span>
          </div>

          <h3 className="mt-3 font-serif text-xl font-semibold text-slate-900 dark:text-white">
            {project.name}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {project.detailedDescription}
          </p>

          {project.researchContribution && (
            <p className="mt-3 rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-600 dark:bg-navy-900/70 dark:text-slate-300">
              <strong className="text-slate-900 dark:text-white">Research Focus: </strong>
              {project.researchContribution}
            </p>
          )}

          <ul className="mt-4 space-y-1 text-xs text-slate-600 dark:text-slate-400">
            {project.keyFeatures.slice(0, 4).map((feature) => (
              <li key={feature} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <Tag key={tech} variant="outline">
                {tech}
              </Tag>
            ))}
          </div>

          <div className="mt-auto flex flex-wrap items-center gap-3 pt-5">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-teal hover:text-teal dark:border-slate-700 dark:text-slate-200 dark:hover:border-teal dark:hover:text-teal"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
            )}
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-teal px-3.5 py-2 text-xs font-semibold text-navy-950 transition-colors hover:bg-teal-400"
              >
                <span>Live Demo</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </article>

      {/* Popup Carousel / Slider Modal */}
      <AnimatePresence>
        {lightboxOpen && currentImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setLightboxOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label={`${project.name} image gallery`}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-navy-950/90 p-4 backdrop-blur-sm sm:p-6"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-700/80 bg-navy-900 shadow-2xl"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3 sm:px-6">
                <div className="min-w-0">
                  <h4 className="truncate font-serif text-base font-semibold text-white sm:text-lg">
                    {project.name}
                  </h4>
                  <p className="font-mono text-xs text-slate-400">
                    Screenshot {activeIndex + 1} of {screenshots.length}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close gallery"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700 text-slate-300 transition-colors hover:border-teal hover:text-teal"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Main Slider Stage */}
              <div className="relative flex h-[55vh] w-full items-center justify-center bg-navy-950 sm:h-[65vh]">
                <Image
                  src={currentImage}
                  alt={`${project.name} screenshot ${activeIndex + 1}`}
                  fill
                  sizes="100vw"
                  className="object-contain p-2 sm:p-4"
                />

                {hasMultiple && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous slide"
                      className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-slate-700 bg-navy-900/85 p-2.5 text-white shadow-lg transition-colors hover:border-teal hover:text-teal"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next slide"
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-slate-700 bg-navy-900/85 p-2.5 text-white shadow-lg transition-colors hover:border-teal hover:text-teal"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnail Strip */}
              {hasMultiple && (
                <div className="flex gap-2 overflow-x-auto border-t border-slate-800 bg-navy-900 px-4 py-3">
                  {screenshots.map((src, idx) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Jump to screenshot ${idx + 1}`}
                      className={`relative h-12 w-20 shrink-0 overflow-hidden rounded-lg border transition-all ${
                        idx === activeIndex
                          ? "border-teal ring-2 ring-teal"
                          : "border-slate-700 opacity-55 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={src}
                        alt={`${project.name} slide ${idx + 1}`}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
