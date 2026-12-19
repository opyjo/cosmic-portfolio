"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Github, X } from "lucide-react";
import type { EdTechProject } from "@/data/portfolio";
import SmartTeacherPreview from "./smart-teacher-preview";

interface ProjectDrawerProps {
  project: EdTechProject | null;
  onClose: () => void;
}

export default function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-drawer-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-foreground/35 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 34, stiffness: 320 }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-border bg-background shadow-2xl"
          >
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-border bg-background/95 px-6 py-4 backdrop-blur-sm md:px-8">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-muted-foreground">
                  CASE {project.index}
                </span>
                <span className="text-border">·</span>
                <span className="text-xs font-medium text-primary">
                  {project.category}
                </span>
              </div>

              <button
                type="button"
                id="drawer-close-btn"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-8 p-6 md:p-8">
              <div>
                <p className="font-mono text-xs text-muted-foreground">
                  {project.year} · {project.domain}
                </p>
                <h2
                  id="project-drawer-title"
                  className="mt-2 font-serif text-3xl font-normal tracking-tight text-foreground md:text-4xl"
                >
                  {project.title}
                </h2>
                <p className="mt-2 text-base text-muted-foreground">
                  {project.subtitle}
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-1.5 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                    >
                      Visit Live Site
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-1.5 rounded-full border border-border bg-card px-5 text-sm font-medium text-foreground transition-colors hover:border-foreground/30 hover:bg-muted"
                  >
                    <Github className="h-4 w-4" />
                    View Source
                  </a>
                </div>
              </div>

              <div className="overflow-hidden rounded-xl border border-border bg-muted/40 aspect-[16/9]">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={`${project.title} interface preview`}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <SmartTeacherPreview />
                )}
              </div>

              <div className="space-y-6 border-t border-border pt-6">
                <div>
                  <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">
                    The Problem
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.7] text-foreground/90">
                    {project.problem}
                  </p>
                </div>

                <div>
                  <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">
                    Design &amp; Engineering Approach
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.7] text-foreground/90">
                    {project.approach}
                  </p>
                </div>

                <div>
                  <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">
                    Key Capabilities
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {project.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-[15px] leading-relaxed text-foreground/90"
                      >
                        <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-primary" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-border pt-5">
                  <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">
                    Technology Stack
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-border bg-muted/50 px-2.5 py-1 font-mono text-xs text-foreground/85"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
