import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { navItems, profile } from "@/config/profile";
import { SocialLinks } from "@/components/ui/SocialLinks";

const currentYear = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.06] pb-8 pt-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-0 h-64 w-64 rounded-full opacity-60 blur-none"
        style={{
          background:
            "radial-gradient(closest-side, rgba(214,183,122,0.08), transparent 72%)",
        }}
      />
      <div className="container-shell relative">
        <div className="grid gap-12 lg:grid-cols-[1.35fr_0.65fr_1fr] lg:gap-16">
          <div>
            <a href="#home" className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-gold/25 bg-gold/[0.07] font-display text-sm font-semibold text-gold">
                {profile.initials}
              </span>
              <span>
                <span className="block text-sm font-semibold tracking-tight text-cream">
                  {profile.name}
                </span>
                <span className="mt-0.5 block font-mono text-[0.55rem] uppercase tracking-[0.17em] text-muted/75">
                  {profile.role}
                </span>
              </span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-7 text-muted">
              {profile.footerLine}
            </p>
            <SocialLinks className="mt-6" showLabels />
          </div>

          <div>
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-muted/60">
              Explore
            </p>
            <ul className="mt-4 grid gap-2.5">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-sm text-muted transition-colors hover:text-cream"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:justify-self-end">
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-muted/60">
              Reach out
            </p>
            <ul className="mt-4 grid gap-3.5">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="group flex items-start gap-3 text-sm text-muted transition-colors hover:text-cream"
                >
                  <Mail
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold/80"
                  />
                  <span className="break-all">{profile.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${profile.phoneHref}`}
                  className="flex items-start gap-3 text-sm text-muted transition-colors hover:text-cream"
                >
                  <Phone
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold/80"
                  />
                  {profile.phone}
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-muted">
                <MapPin
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold/80"
                />
                {profile.location}
              </li>
            </ul>
            <Link
              to={profile.resumeRoute}
              className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-gold transition-colors hover:text-saffron"
            >
              View & download resume
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-white/[0.06] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.66rem] text-muted/60">
            <p>
              © {currentYear} {profile.name}
            </p>
            <span aria-hidden="true" className="hidden h-3 w-px bg-white/10 sm:block" />
            <p>Built with React, TypeScript &amp; Three.js</p>
          </div>
          <a
            href="#home"
            className="inline-flex items-center gap-2 self-start rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 text-[0.66rem] font-medium text-muted transition-colors hover:border-gold/30 hover:text-gold sm:self-auto"
          >
            Back to top
            <ArrowUp aria-hidden="true" className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
