"use client";

import * as React from "react";
import { Mail, Phone, MapPin, Send, Github, Linkedin, Twitter, Globe } from "lucide-react";
import { SectionTitle } from "./About";
import { PROFILE, type SocialLink } from "@/lib/portfolio-data";
import { downloadGeneratedCv } from "@/lib/cv-pdf";

const LEGACY_RESUME_PATH = "/resume/Muhammad-Moiz-Resume.pdf";

/** Map a social-link platform key to its Lucide icon. */
const LINK_ICON: Record<SocialLink["platform"], React.ReactNode> = {
  github: <Github size={16} />,
  linkedin: <Linkedin size={16} />,
  twitter: <Twitter size={16} />,
  website: <Globe size={16} />,
  email: <Mail size={16} />,
  phone: <Phone size={16} />,
};

export function Contact() {
  // Route legacy resume links to the generated CV instead of the archived PDF.
  React.useEffect(() => {
    const routeCvDownload = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const resumeButton = target.closest('[aria-label="Open resume — print or save as PDF"]');
      const legacyResumeLink = target.closest<HTMLAnchorElement>("a[href]");
      const isLegacyResume = legacyResumeLink?.getAttribute("href")?.endsWith(LEGACY_RESUME_PATH);
      if (!resumeButton && !isLegacyResume) return;

      event.preventDefault();
      event.stopImmediatePropagation();
      downloadGeneratedCv();
    };

    document.addEventListener("click", routeCvDownload, true);
    return () => document.removeEventListener("click", routeCvDownload, true);
  }, []);

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-20 md:px-6">
      <SectionTitle title="Contact" />

      <div className="grid gap-6 md:grid-cols-2">
        <div className="h-full">
          <div className="h-full rounded-xl border border-border bg-card p-6">
            <h3 className="font-sans text-xl font-semibold text-foreground">Let&apos;s connect</h3>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Open to remote roles worldwide and project collaborations. Drop a line — I read every message.
            </p>

            <div className="mt-6 space-y-3">
              <ContactRow icon={<Mail size={16} />} label="Email" value={PROFILE.email} href={`mailto:${PROFILE.email}`} />
              <ContactRow icon={<Phone size={16} />} label="Phone" value={PROFILE.phone} href={`tel:${PROFILE.phone.replace(/\s/g, "")}`} />
              <ContactRow icon={<MapPin size={16} />} label="Location" value={PROFILE.location} />
            </div>

            {PROFILE.links.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-3">
                {PROFILE.links.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={`${social.label}${social.handle ? ` · ${social.handle}` : ""}`}
                    className="grid h-10 w-10 place-items-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                  >
                    {LINK_ICON[social.platform] ?? <Globe size={16} />}
                  </a>
                ))}
              </div>
            )}

          </div>
        </div>

        <div className="h-full">
          <form className="h-full rounded-xl border border-border bg-card p-6" action={`mailto:${PROFILE.email}`} method="post" encType="text/plain">
            <h3 className="font-sans text-xl font-semibold text-foreground">Send a message</h3>
            <label htmlFor="contact-email" className="mt-4 block text-sm font-medium text-foreground">Your email</label>
            <input id="contact-email" type="email" name="from" required placeholder="you@domain.com" className="mt-1 min-h-11 w-full rounded-lg border border-border bg-background px-3 py-2 text-base text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring" />
            <label htmlFor="contact-subject" className="mt-4 block text-sm font-medium text-foreground">Subject</label>
            <input id="contact-subject" type="text" name="subject" required placeholder="Project / role / collaboration" className="mt-1 min-h-11 w-full rounded-lg border border-border bg-background px-3 py-2 text-base text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring" />
            <label htmlFor="contact-message" className="mt-4 block text-sm font-medium text-foreground">Message</label>
            <textarea id="contact-message" name="body" required rows={5} placeholder="Tell me about the opportunity…" className="mt-1 w-full resize-y rounded-lg border border-border bg-background px-3 py-2 text-base text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring" />
            <button type="submit" className="mt-5 flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
              <Send size={15} /> Send message
            </button>
            <p className="mt-2 text-center text-xs text-muted-foreground">This opens your email app.</p>
          </form>
        </div>
      </div>
    </section>
  );
}

function ContactRow({ icon, label, value, href }: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const inner = (
    <div className="flex items-center gap-3 rounded-lg border border-border px-3 py-2.5">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-secondary text-secondary-foreground">
        {icon}
      </span>
      <div className="min-w-0">
        <div className="text-xs text-muted-foreground">{label}</div>
        <div className="truncate text-sm font-medium text-foreground">{value}</div>
      </div>
    </div>
  );
  return href ? <a href={href} className="block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{inner}</a> : inner;
}
