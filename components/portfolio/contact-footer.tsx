"use client";

import type React from "react";
import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
  Twitter,
} from "lucide-react";
import emailjs from "emailjs-com";
import { profile } from "@/data/portfolio";

export default function ContactFooter() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "submitting" | "sent" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(profile.phone);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage(null);

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus("error");
      setErrorMessage(
        `Email service isn't configured in this preview environment. Please reach out directly at ${profile.email}.`
      );
      return;
    }

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formState.name,
          from_email: formState.email,
          message: formState.message,
        },
        publicKey
      );
      setStatus("sent");
      setFormState({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
      setErrorMessage(
        `Something went wrong sending your message. Please email me directly at ${profile.email}.`
      );
    }
  };

  return (
    <footer id="contact" className="border-t border-border bg-background pt-20 pb-12 md:pt-28">
      <div className="editorial-container">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-primary">
              Contact
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal tracking-[-0.02em] text-foreground md:text-5xl">
              Let&apos;s build something thoughtful.
            </h2>
            <p className="mt-5 text-[15px] leading-[1.7] text-muted-foreground">
              {profile.availability}. Reach out to discuss senior frontend roles,
              EdTech product partnerships, or custom engineering work.
            </p>

            <div className="mt-8 space-y-3 text-sm">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3 text-foreground transition-colors hover:text-primary"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-muted-foreground">
                  <Mail className="h-4 w-4" />
                </span>
                <span>{profile.email}</span>
              </a>

              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-muted-foreground">
                  <Phone className="h-4 w-4" />
                </span>
                <span className="text-foreground">{profile.phone}</span>
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  aria-label="Copy phone number"
                  className="inline-flex h-7 items-center gap-1 rounded-full border border-border px-2.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
                >
                  {copiedPhone ? (
                    <>
                      <Check className="h-3 w-3 text-primary" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-2.5">
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-card px-3.5 text-xs font-medium text-foreground transition-colors hover:border-foreground/30 hover:bg-muted"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-card px-3.5 text-xs font-medium text-foreground transition-colors hover:border-foreground/30 hover:bg-muted"
              >
                <Linkedin className="h-3.5 w-3.5" />
                LinkedIn
              </a>
              <a
                href={profile.links.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter)"
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-card px-3.5 text-xs font-medium text-foreground transition-colors hover:border-foreground/30 hover:bg-muted"
              >
                <Twitter className="h-3.5 w-3.5" />
                X / Twitter
              </a>
              <a
                href={profile.links.linktree}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-1 rounded-full border border-border bg-card px-3.5 text-xs font-medium text-foreground transition-colors hover:border-foreground/30 hover:bg-muted"
              >
                All Links
                <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
              {status === "sent" ? (
                <div className="py-12 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Check className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-serif text-2xl font-normal text-foreground">
                    Message sent
                  </h3>
                  <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
                    Thanks for reaching out! I&apos;ll get back to you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-6 inline-flex h-9 items-center rounded-full border border-border px-4 text-sm text-foreground hover:bg-muted"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) =>
                          setFormState((prev) => ({
                            ...prev,
                            name: e.target.value,
                          }))
                        }
                        placeholder="Your name"
                        className="h-11 w-full rounded-lg border border-input bg-background px-3.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) =>
                          setFormState((prev) => ({
                            ...prev,
                            email: e.target.value,
                          }))
                        }
                        placeholder="you@company.com"
                        className="h-11 w-full rounded-lg border border-input bg-background px-3.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      value={formState.message}
                      onChange={(e) =>
                        setFormState((prev) => ({
                          ...prev,
                          message: e.target.value,
                        }))
                      }
                      placeholder="Tell me about your role, EdTech idea, or project timeline..."
                      className="w-full resize-none rounded-lg border border-input bg-background px-3.5 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  </div>

                  {status === "error" && errorMessage && (
                    <p
                      role="alert"
                      className="rounded-lg border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-xs text-destructive"
                    >
                      {errorMessage}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <p className="text-xs text-muted-foreground">
                      Usually replies within 1 business day.
                    </p>
                    <button
                      type="submit"
                      id="contact-submit-btn"
                      disabled={status === "submitting"}
                      className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
                    >
                      <Send className="h-4 w-4" />
                      {status === "submitting" ? "Sending..." : "Send message"}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {profile.name}. Built with Next.js,
            TypeScript &amp; Framer Motion.
          </p>
          <p className="font-mono text-[11px]">
            Mississauga, ON · EdTech &amp; Frontend Engineering
          </p>
        </div>
      </div>
    </footer>
  );
}
