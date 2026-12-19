"use client";

import { motion } from "framer-motion";
import { experience } from "@/data/portfolio";

export default function ExperienceSection() {
  return (
    <section id="experience" className="border-t border-border py-20 md:py-28">
      <div className="editorial-container grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-primary">
              Career History
            </p>
            <h2 className="mt-3 font-serif text-3xl font-normal tracking-[-0.02em] text-foreground md:text-4xl">
              Experience across enterprise &amp; public scale.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Since 2018 I have helped enterprise telecommunications, federal
              government, and global consulting teams ship accessible, resilient,
              high-performance React and Next.js products.
            </p>
          </div>
        </div>

        <div className="divide-y divide-border lg:col-span-8">
          {experience.map((job, idx) => (
            <motion.article
              key={job.company}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className={`${idx === 0 ? "pb-10" : "py-10"}`}
            >
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                <div>
                  <h3 className="font-serif text-2xl font-normal tracking-tight text-foreground md:text-[1.75rem]">
                    {job.company}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-primary">
                    {job.role}
                  </p>
                </div>
                <div className="font-mono text-xs text-muted-foreground sm:text-right">
                  <p>{job.period}</p>
                  <p className="mt-0.5">{job.location}</p>
                </div>
              </div>

              <p className="mt-4 text-[15px] leading-relaxed text-foreground/85">
                {job.summary}
              </p>

              <ul className="mt-4 space-y-2.5">
                {job.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary/70"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
