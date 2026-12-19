"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Github, Search, X } from "lucide-react";
import {
  edTechCategories,
  edTechProjects,
  type EdTechCategory,
  type EdTechProject,
} from "@/data/portfolio";
import ProjectDrawer from "./project-drawer";
import SmartTeacherPreview from "./smart-teacher-preview";

export default function EdTechShowcase() {
  const [selectedCategory, setSelectedCategory] =
    useState<EdTechCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeProject, setActiveProject] = useState<EdTechProject | null>(
    null
  );

  const featuredProjects = useMemo(
    () => edTechProjects.filter((project) => project.featured),
    []
  );

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return edTechProjects.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        project.title.toLowerCase().includes(query) ||
        project.subtitle.toLowerCase().includes(query) ||
        project.summary.toLowerCase().includes(query) ||
        project.category.toLowerCase().includes(query) ||
        project.stack.some((tech) => tech.toLowerCase().includes(query))
      );
    });
  }, [selectedCategory, searchQuery]);

  const categoryCounts = useMemo(() => {
    const counts: Record<EdTechCategory, number> = {
      All: edTechProjects.length,
      "Adaptive & AI": 0,
      "Exam Prep": 0,
      Language: 0,
      "Dev Education": 0,
      "K–12 & Study": 0,
    };
    edTechProjects.forEach((p) => {
      counts[p.category] += 1;
    });
    return counts;
  }, []);

  return (
    <section id="edtech" className="border-t border-border py-20 md:py-28">
      <div className="editorial-container">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-primary">
              Selected EdTech Work
            </p>
            <h2 className="mt-3 font-serif text-3xl font-normal tracking-[-0.02em] text-foreground md:text-5xl">
              Featured learning platforms.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            From adaptive learner APIs to language companions and exam prep
            suites—each platform is built end-to-end with real learners in mind.
          </p>
        </div>

        {/* Flagship 3 Case Study Rows */}
        <div className="mt-14 space-y-20 md:mt-20 md:space-y-28">
          {featuredProjects.map((project, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.55, ease: "easeOut" }}
                className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
              >
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className={`group relative block aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border bg-muted/40 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 lg:col-span-7 ${
                    isReversed ? "lg:order-2" : ""
                  }`}
                  aria-label={`Open case note for ${project.title}`}
                >
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={`${project.title} user interface preview`}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                    />
                  ) : (
                    <SmartTeacherPreview />
                  )}
                </button>

                <div
                  className={`flex flex-col lg:col-span-5 ${
                    isReversed ? "lg:order-1" : ""
                  }`}
                >
                  <div className="flex items-center gap-3 font-mono text-xs text-muted-foreground">
                    <span>{project.index}</span>
                    <span className="h-px w-5 bg-border" aria-hidden="true" />
                    <span className="text-primary">{project.category}</span>
                    <span className="ml-auto">{project.year}</span>
                  </div>

                  <h3 className="mt-4 font-serif text-3xl font-normal tracking-[-0.02em] text-foreground md:text-[2.15rem]">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-foreground/75">
                    {project.subtitle}
                  </p>
                  <p className="mt-4 text-[15px] leading-[1.7] text-muted-foreground">
                    {project.summary}
                  </p>

                  <p className="mt-5 font-mono text-xs text-muted-foreground">
                    {project.stack.join(" · ")}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-10 items-center gap-1.5 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                      >
                        Live site
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex h-10 items-center rounded-full border border-border bg-card px-5 text-sm font-medium text-foreground transition-colors hover:border-foreground/30 hover:bg-muted/70"
                    >
                      Read case note
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Full 12 EdTech Ecosystem Directory */}
        <div
          id="edtech-directory"
          className="mt-24 border-t border-border pt-16 md:mt-32 md:pt-20"
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                Complete Index · {edTechProjects.length} Websites &amp; Tools
              </p>
              <h3 className="mt-2 font-serif text-3xl font-normal tracking-[-0.02em] text-foreground md:text-4xl">
                The full EdTech library.
              </h3>
            </div>

            <div className="relative w-full lg:w-72">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                type="search"
                id="edtech-search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search title, topic, or stack..."
                aria-label="Search EdTech projects"
                className="h-10 w-full rounded-full border border-border bg-card pl-10 pr-9 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter EdTech websites by category"
            className="mt-8 flex flex-wrap gap-2"
          >
            {edTechCategories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  id={`filter-tab-${category
                    .toLowerCase()
                    .replace(/[^a-z0-9]+/g, "-")}`}
                  onClick={() => setSelectedCategory(category)}
                  className={`inline-flex h-9 items-center gap-1.5 rounded-full border px-4 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card/60 text-muted-foreground hover:border-foreground/25 hover:text-foreground"
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`font-mono text-[11px] ${
                      active
                        ? "text-primary-foreground/80"
                        : "text-muted-foreground/80"
                    }`}
                  >
                    {categoryCounts[category]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Directory Grid */}
          <motion.div
            layout
            className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                  className="group flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-border bg-muted/40 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    aria-label={`View details for ${project.title}`}
                  >
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={`${project.title} preview`}
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <SmartTeacherPreview />
                    )}
                  </button>

                  <div className="mt-4 flex flex-1 flex-col">
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <span>{project.index}</span>
                        <span>·</span>
                        <span className="text-primary">{project.category}</span>
                      </div>
                      <span>{project.year}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="mt-2 text-left"
                    >
                      <h4 className="font-serif text-2xl font-normal tracking-tight text-foreground transition-colors group-hover:text-primary">
                        {project.title}
                      </h4>
                    </button>

                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                      {project.summary}
                    </p>

                    <div className="mt-4 flex items-center justify-between gap-4 border-t border-border/70 pt-3.5 text-xs">
                      <span className="truncate font-mono text-[11px] text-muted-foreground">
                        {project.stack.slice(0, 3).join(" · ")}
                      </span>

                      <div className="flex shrink-0 items-center gap-3">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} GitHub repository`}
                          className="inline-flex items-center gap-1 text-muted-foreground transition-colors hover:text-foreground"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>Code</span>
                        </a>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Visit ${project.title} live website`}
                            className="inline-flex items-center gap-1 font-medium text-primary transition-opacity hover:opacity-80"
                          >
                            <span>Live</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredProjects.length === 0 && (
            <div className="mt-12 rounded-2xl border border-dashed border-border py-14 text-center">
              <p className="text-base text-foreground">
                No EdTech projects match &ldquo;{searchQuery}&rdquo; in{" "}
                {selectedCategory}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="mt-4 inline-flex h-9 items-center rounded-full border border-border bg-card px-4 text-sm font-medium text-foreground hover:bg-muted"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </div>

      <ProjectDrawer
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
