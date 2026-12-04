"use client";

import * as React from "react";
import { Mail, Phone, MapPin, Send, Github, Linkedin, Twitter, Globe, Download, Printer } from "lucide-react";
import { SectionTitle } from "./About";
import { Tilt3D } from "./Tilt3D";
import { PROFILE, type SocialLink } from "@/lib/portfolio-data";
import { useSound } from "@/hooks/use-sound";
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
  const { play } = useSound();

  // Route legacy navbar and terminal resume actions to the generated Europass CV.
  // Capture before React's delegated click handlers so the old static PDF never opens.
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
      void import("@/lib/achievements").then((m) => m.unlock("archivist"));
    };

    document.addEventListener("click", routeCvDownload, true);
    return () => document.removeEventListener("click", routeCvDownload, true);
  }, []);

  const downloadCv = () => {
    play("click");
    downloadGeneratedCv();
    void import("@/lib/achievements").then((m) => m.unlock("archivist"));
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-20 md:px-6">
      <SectionTitle index="06" title="CONTACT" accent="magenta" />

      <div className="grid gap-6 md:grid-cols-2">
        <Tilt3D max={7} className="h-full">
          <div className="neon-border-magenta relative h-full overflow-hidden bg-card/70 p-6 backdrop-blur-sm">
            <div className="font-pixel text-[11px] neon-magenta">{"// ESTABLISH_CONNECTION"}</div>
            <h3 className="mt-3 font-pixel text-lg neon-amber">LET&apos;S BUILD SOMETHING</h3>
            <p className="mt-3 font-retro text-base text-foreground/80">
              Open to remote roles worldwide and project collaborations. Drop a line — I read every message.
            </p>

            <div className="mt-6 space-y-3">
              <ContactRow icon={<Mail size={16} />} label="EMAIL" value={PROFILE.email} href={`mailto:${PROFILE.email}`} color="var(--neon-amber)" />
              <ContactRow icon={<Phone size={16} />} label="PHONE" value={PROFILE.phone} href={`tel:${PROFILE.phone.replace(/\s/g, "")}`} color="var(--neon-green)" />
              <ContactRow icon={<MapPin size={16} />} label="LOCATION" value={PROFILE.location} color="var(--neon-magenta)" />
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
                    onMouseEnter={() => play("hover")}
                    onClick={() => play("click")}
                    className="grid h-10 w-10 place-items-center border border-[color-mix(in_oklch,var(--neon-amber)_35%,transparent)] text-foreground/70 transition-all hover:border-[color-mix(in_oklch,var(--neon-amber)_70%,transparent)] hover:text-neon-amber"
                  >
                    {LINK_ICON[social.platform] ?? <Globe size={16} />}
                  </a>
                ))}
              </div>
            )}

            <div className="mt-5 border border-[color-mix(in_oklch,var(--neon-green)_35%,transparent)] bg-[color-mix(in_oklch,var(--neon-green)_6%,transparent)] p-3">
              <div className="mb-2 flex items-center gap-1.5 font-pixel text-[11px] text-[var(--neon-green)]">
                <Printer size={10} /> CV.PDF
              </div>
              <button
                type="button"
                onClick={downloadCv}
                onMouseEnter={() => play("hover")}
                className="group flex w-full items-center justify-center gap-2 border border-[color-mix(in_oklch,var(--neon-green)_60%,transparent)] bg-[color-mix(in_oklch,var(--neon-green)_14%,transparent)] py-2.5 font-pixel text-[11px] neon-green transition-all hover:bg-[color-mix(in_oklch,var(--neon-green)_24%,transparent)]"
              >
                <Download size={13} className="transition-transform group-hover:translate-y-0.5" /> DOWNLOAD MOIZ-CV.PDF
              </button>
              <p className="mt-2 text-center font-retro text-[10px] text-muted-foreground">
                generates a fresh Europass-style CV from current portfolio data
              </p>
            </div>
          </div>
        </Tilt3D>

        <Tilt3D max={7} className="h-full">
          <form className="neon-border-amber h-full bg-card/70 p-6 backdrop-blur-sm" action={`mailto:${PROFILE.email}`} method="post" encType="text/plain">
            <div className="font-pixel text-[11px] neon-amber">{"// COMPOSE_MESSAGE"}</div>
            <label className="mt-4 block font-retro text-xs text-muted-foreground">{"<"}FROM{">"}</label>
            <input type="email" name="from" required placeholder="you@domain.com" className="mt-1 w-full border border-[color-mix(in_oklch,var(--neon-amber)_30%,transparent)] bg-background/60 px-3 py-2 font-retro text-base text-foreground outline-none focus:border-[var(--neon-amber)]" />
            <label className="mt-4 block font-retro text-xs text-muted-foreground">{"<"}SUBJECT{">"}</label>
            <input type="text" name="subject" required placeholder="Project / role / collaboration" className="mt-1 w-full border border-[color-mix(in_oklch,var(--neon-amber)_30%,transparent)] bg-background/60 px-3 py-2 font-retro text-base text-foreground outline-none focus:border-[var(--neon-amber)]" />
            <label className="mt-4 block font-retro text-xs text-muted-foreground">{"<"}BODY{">"}</label>
            <textarea name="body" required rows={5} placeholder="Tell me about the opportunity…" className="mt-1 w-full resize-none border border-[color-mix(in_oklch,var(--neon-amber)_30%,transparent)] bg-background/60 px-3 py-2 font-retro text-base text-foreground outline-none focus:border-[var(--neon-amber)]" />
            <button type="submit" className="mt-5 flex w-full items-center justify-center gap-2 border border-[color-mix(in_oklch,var(--neon-amber)_60%,transparent)] bg-[color-mix(in_oklch,var(--neon-amber)_12%,transparent)] py-2.5 font-pixel text-[11px] neon-amber transition-all hover:bg-[color-mix(in_oklch,var(--neon-amber)_22%,transparent)]">
              <Send size={14} /> TRANSMIT
            </button>
            <p className="mt-2 text-center font-retro text-[11px] text-muted-foreground">opens your email client</p>
          </form>
        </Tilt3D>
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
