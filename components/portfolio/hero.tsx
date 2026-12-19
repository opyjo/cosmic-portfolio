"use client";

import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { profile } from "@/data/portfolio";

export default function Hero() {
  return (
    <section
      id="top"
      className="editorial-container pb-12 pt-8 md:pb-16 md:pt-10 lg:pt-12"
    >
      <div className="max-w-4xl">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mb-4 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground"
        >
          {profile.role} · {profile.location}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06, ease: "easeOut" }}
          className="text-balance font-serif text-[clamp(2.65rem,5.8vw,4.85rem)] font-normal leading-[1.03] tracking-[-0.025em] text-foreground"
        >
          Engineering interfaces that help people{" "}
          <span className="italic text-primary">learn.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.14, ease: "easeOut" }}
          className="mt-5 max-w-2xl text-base leading-[1.68] text-muted-foreground md:text-[17px]"
        >
          {profile.subheadline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.22, ease: "easeOut" }}
          className="mt-7 flex flex-wrap items-center gap-4"
        >
          <a
            href="#edtech"
            id="hero-explore-edtech"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5 hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            Explore EdTech Portfolio
            <ArrowDownRight className="h-4 w-4" />
          </a>

          <a
            href="#experience"
            id="hero-view-experience"
            className="inline-flex h-11 items-center gap-1.5 rounded-full border border-border bg-card px-6 text-sm font-medium text-foreground transition-colors hover:border-foreground/30 hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Experience & Background
          </a>

          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-1 px-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            GitHub
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.55, delay: 0.32 }}
        className="mt-10 grid grid-cols-2 gap-x-8 gap-y-5 border-t border-border pt-6 md:mt-11 md:grid-cols-4"
      >
        {profile.stats.map((stat) => (
          <div key={stat.label} className="space-y-1">
            <p className="font-serif text-2xl font-normal tracking-tight text-foreground md:text-[1.75rem]">
              {stat.value}
            </p>
            <p className="text-xs leading-relaxed text-muted-foreground md:text-[13px]">
              {stat.label}
            </p>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
