"use client";

import { ArrowUpRight, BookOpen, Github } from "lucide-react";
import { otherProducts, profile } from "@/data/portfolio";

export default function OtherProducts() {
  return (
    <section
      id="products"
      className="border-t border-border bg-muted/30 py-20 md:py-24"
    >
      <div className="editorial-container">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
              Beyond EdTech
            </p>
            <h2 className="mt-3 font-serif text-3xl font-normal tracking-[-0.02em] text-foreground md:text-4xl">
              More products &amp; engineering tools.
            </h2>
          </div>

          <a
            href={profile.links.hashnode}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-2 self-start rounded-full border border-border bg-card px-4 text-sm font-medium text-foreground transition-colors hover:border-foreground/30 hover:bg-muted md:self-auto"
          >
            <BookOpen className="h-4 w-4 text-primary" />
            Read my blog on Hashnode
            <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" />
          </a>
        </div>

        <div className="mt-12 border-t border-border">
          {otherProducts.map((product) => (
            <div
              key={product.title}
              className="group grid gap-4 border-b border-border py-6 transition-colors hover:bg-card/50 md:grid-cols-12 md:items-center md:px-3"
            >
              <div className="md:col-span-3">
                <h3 className="font-serif text-xl font-normal tracking-tight text-foreground">
                  {product.title}
                </h3>
                <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.08em] text-primary">
                  {product.kind}
                </p>
              </div>

              <p className="text-sm leading-relaxed text-muted-foreground md:col-span-5">
                {product.description}
              </p>

              <p className="font-mono text-xs text-muted-foreground md:col-span-2">
                {product.stack.slice(0, 2).join(" · ")}
              </p>

              <div className="flex items-center gap-4 md:col-span-2 md:justify-end">
                {product.githubUrl && (
                  <a
                    href={product.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${product.title} GitHub repository`}
                    className="inline-flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>Code</span>
                  </a>
                )}
                {product.liveUrl && (
                  <a
                    href={product.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${product.title}`}
                    className="inline-flex items-center gap-1 text-xs font-medium text-primary transition-opacity hover:opacity-80"
                  >
                    <span>Visit</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
