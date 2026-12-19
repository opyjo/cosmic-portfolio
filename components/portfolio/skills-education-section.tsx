"use client";

import { GraduationCap } from "lucide-react";
import { education, skillGroups } from "@/data/portfolio";

export default function SkillsEducationSection() {
  return (
    <section
      id="capabilities"
      className="border-t border-border bg-muted/25 py-20 md:py-24"
    >
      <div className="editorial-container">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-primary">
            Capabilities &amp; Education
          </p>
          <h2 className="mt-3 font-serif text-3xl font-normal tracking-[-0.02em] text-foreground md:text-4xl">
            Tools, systems &amp; foundations.
          </h2>
        </div>

        <div className="mt-12 grid gap-10 border-t border-border pt-10 md:grid-cols-3 md:gap-8">
          {skillGroups.map((group) => (
            <div key={group.category} className="space-y-4">
              <div>
                <h3 className="font-serif text-xl font-normal tracking-tight text-foreground">
                  {group.category}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {group.description}
                </p>
              </div>
              <ul className="space-y-1.5 text-sm text-foreground/85">
                {group.skills.map((skill) => (
                  <li key={skill} className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="h-px w-2.5 bg-border"
                    />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Education Strip */}
        <div className="mt-16 border-t border-border pt-10">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
            Education
          </p>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {education.map((edu) => (
              <div
                key={edu.degree}
                className="flex items-start gap-4 rounded-xl border border-border bg-card p-5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-normal tracking-tight text-foreground">
                    {edu.degree}
                  </h3>
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    {edu.institution} · {edu.location}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
