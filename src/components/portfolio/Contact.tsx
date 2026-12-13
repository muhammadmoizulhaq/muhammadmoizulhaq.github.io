"use client";

import * as React from "react";
import { Mail, Phone, MapPin, Send, Github, Linkedin, Twitter, Globe, Download, Printer } from "lucide-react";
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

  const downloadCv = () => {
    downloadGeneratedCv();
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-20 md:px-6">
      <SectionTitle index="06" title="CONTACT" accent="magenta" />

      <div className="grid gap-6 md:grid-cols-2">
        <div className="h-full">
          <div className="neon-border-magenta relative h-full overflow-hidden bg-card/70 p-6 backdrop-blur-sm">
            <h3 className="font-sans text-xl font-semibold text-foreground">Let&apos;s connect</h3>
            <p className="mt-3 font-retro text-base text-foreground/80">
              Open to remote roles worldwide and project collaborations. Drop a line — I read every message.
            </p>

            <div className="mt-6 space-y-3">
              <ContactRow icon={<Mail size={16} />} label="Email" value={PROFILE.email} href={`mailto:${PROFILE.email}`} color="var(--neon-amber)" />
              <ContactRow icon={<Phone size={16} />} label="Phone" value={PROFILE.phone} href={`tel:${PROFILE.phone.replace(/\s/g, "")}`} color="var(--neon-green)" />
              <ContactRow icon={<MapPin size={16} />} label="Location" value={PROFILE.location} color="var(--neon-magenta)" />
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
                    className="grid h-10 w-10 place-items-center border border-[color-mix(in_oklch,var(--neon-amber)_35%,transparent)] text-foreground/70 transition-all hover:border-[color-mix(in_oklch,var(--neon-amber)_70%,transparent)] hover:text-neon-amber"
                  >
                    {LINK_ICON[social.platform] ?? <Globe size={16} />}
                  </a>
                ))}
              </div>
            )}

            <div className="mt-5 border border-[color-mix(in_oklch,var(--neon-green)_35%,transparent)] bg-[color-mix(in_oklch,var(--neon-green)_6%,transparent)] p-3">
              <div className="mb-2 flex items-center gap-1.5 font-pixel text-[11px] text-[var(--neon-green)]">
                <Printer size={14} /> Resume
              </div>
              <button
                type="button"
                onClick={downloadCv}
                className="group flex w-full items-center justify-center gap-2 border border-[color-mix(in_oklch,var(--neon-green)_60%,transparent)] bg-[color-mix(in_oklch,var(--neon-green)_14%,transparent)] py-2.5 font-pixel text-[11px] neon-green transition-all hover:bg-[color-mix(in_oklch,var(--neon-green)_24%,transparent)]"
              >
                <Download size={15} /> Download my CV (PDF)
              </button>
              <p className="mt-2 text-center font-retro text-[10px] text-muted-foreground">
                generates a fresh Europass-style CV from current portfolio data
              </p>
            </div>
          </div>
        </div>

        <div className="h-full">
          <form className="neon-border-amber h-full bg-card/70 p-6 backdrop-blur-sm" action={`mailto:${PROFILE.email}`} method="post" encType="text/plain">
            <h3 className="font-sans text-xl font-semibold text-foreground">Send a message</h3>
            <label htmlFor="contact-email" className="mt-4 block font-sans text-sm font-medium text-muted-foreground">Your email</label>
            <input id="contact-email" type="email" name="from" required placeholder="you@domain.com" className="mt-1 w-full border border-border bg-background px-3 py-2 font-sans text-base text-foreground outline-none focus:border-primary" />
            <label htmlFor="contact-subject" className="mt-4 block font-sans text-sm font-medium text-muted-foreground">Subject</label>
            <input id="contact-subject" type="text" name="subject" required placeholder="Project / role / collaboration" className="mt-1 w-full border border-border bg-background px-3 py-2 font-sans text-base text-foreground outline-none focus:border-primary" />
            <label htmlFor="contact-message" className="mt-4 block font-sans text-sm font-medium text-muted-foreground">Message</label>
            <textarea id="contact-message" name="body" required rows={5} placeholder="Tell me about the opportunity…" className="mt-1 w-full resize-none border border-border bg-background px-3 py-2 font-sans text-base text-foreground outline-none focus:border-primary" />
            <button type="submit" className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-2.5 font-sans text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
              <Send size={15} /> Send message
            </button>
            <p className="mt-2 text-center font-retro text-[11px] text-muted-foreground">opens your email client</p>
          </form>
        </div>
      </div>
    </section>
  );
}

function ContactRow({ icon, label, value, href, color }: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
  color: string;
}) {
  const inner = (
    <div className="flex items-center gap-3 border border-[color-mix(in_oklch,var(--neon-amber)_25%,transparent)] bg-background/40 px-3 py-2.5 transition-all hover:border-[color-mix(in_oklch,var(--neon-amber)_55%,transparent)]" style={{ borderColor: `color-mix(in oklch, ${color} 35%, transparent)` }}>
      <span className="grid h-9 w-9 shrink-0 place-items-center border" style={{ borderColor: `color-mix(in oklch, ${color} 55%, transparent)`, color, textShadow: `0 0 6px color-mix(in oklch, ${color} 70%, transparent)` }}>
        {icon}
      </span>
      <div className="min-w-0">
        <div className="font-retro text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
        <div className="truncate font-retro text-base text-foreground">{value}</div>
      </div>
    </div>
  );
  return href ? <a href={href} className="block">{inner}</a> : inner;
}
