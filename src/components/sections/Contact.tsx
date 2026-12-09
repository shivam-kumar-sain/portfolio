import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
} from "lucide-react";
import type { FormEvent } from "react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { profile } from "@/config/profile";
import { Reveal } from "@/components/ui/Reveal";
import { SocialLinks } from "@/components/ui/SocialLinks";

const fieldClass =
  "mt-2 w-full rounded-xl border border-white/[0.08] bg-[#0b0f0c]/70 px-3.5 py-3 text-[0.8rem] text-cream outline-none transition-colors placeholder:text-muted/30 focus:border-gold/30 focus:bg-[#0b0f0c] aria-[invalid=true]:border-[#f0a3a3]/40";

type FormState = {
  name: string;
  email: string;
  message: string;
};

export function Contact() {
  const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });
  const [error, setError] = useState("");
  const [opened, setOpened] = useState(false);
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const updateField = (field: keyof FormState, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    if (error) setError("");
    if (opened) setOpened(false);
  };

  const copyEmail = async () => {
    if (!navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Please complete your name, email, and message.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name.trim()}`);
    const body = encodeURIComponent(
      `${form.message.trim()}\n\n— ${form.name.trim()}\n${form.email.trim()}`,
    );

    setError("");
    setOpened(true);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-space relative border-t border-white/[0.045]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-[34rem] w-[52rem] -translate-x-1/2 rounded-full aura-gold opacity-35"
      />
      <div className="container-shell relative">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.25rem] border border-gold/15 bg-[linear-gradient(145deg,rgba(30,30,22,0.92),rgba(15,18,15,0.96)_58%,rgba(18,23,19,0.95))] p-6 shadow-[0_40px_100px_-60px_rgba(0,0,0,0.9)] sm:p-9 lg:p-12">
            <div
              aria-hidden="true"
              className="grid-surface pointer-events-none absolute inset-0 opacity-30"
              style={{ backgroundSize: "48px 48px" }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full aura-gold opacity-70 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-32 -left-16 h-72 w-72 rounded-full aura-sage opacity-40 blur-2xl"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-14 right-4 select-none font-display text-[13rem] font-semibold leading-none tracking-[-0.08em] text-white/[0.018] sm:text-[18rem]"
            >
              {profile.initials}
            </span>

            <div className="relative grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
              <div className="flex flex-col">
                <p className="eyebrow">
                  <span>Contact</span>
                  <span className="eyebrow-index">/ 08</span>
                </p>

                <h2
                  id="contact-heading"
                  className="mt-5 max-w-[34rem] text-balance font-display text-[2.2rem] font-medium leading-[1.03] tracking-[-0.04em] text-cream sm:text-5xl lg:text-[3.5rem]"
                >
                  Let&apos;s build{" "}
                  <span className="gold-text">something meaningful.</span>
                </h2>

                <p className="mt-5 max-w-lg text-[0.88rem] leading-7 text-muted">
                  I&apos;m always open to discussing backend systems, AI products,
                  full-stack roles, and ambitious projects. If you have a problem worth
                  solving, my inbox is open.
                </p>

                <div className="mt-7 overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.03]">
                  <div className="flex items-center gap-3 p-3.5 sm:p-4">
                    <a
                      href={`mailto:${profile.email}`}
                      className="group flex min-w-0 flex-1 items-center gap-3"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold/20 bg-gold/[0.06] text-gold transition-colors group-hover:border-gold/35 group-hover:text-saffron">
                        <Mail aria-hidden="true" className="h-4 w-4" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-mono text-[0.45rem] uppercase tracking-[0.12em] text-muted/40">
                          Email
                        </span>
                        <span className="mt-0.5 block break-all text-[0.78rem] font-medium text-cream/90 transition-colors group-hover:text-gold">
                          {profile.email}
                        </span>
                      </span>
                    </a>
                    <button
                      type="button"
                      onClick={copyEmail}
                      aria-label={copied ? "Email copied" : "Copy email address"}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] text-muted/50 transition-colors hover:border-gold/25 hover:text-gold"
                    >
                      {copied ? (
                        <Check aria-hidden="true" className="h-3.5 w-3.5 text-sage" />
                      ) : (
                        <Copy aria-hidden="true" className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                  <div className="grid grid-cols-2 border-t border-white/[0.06]">
                    <a
                      href={`tel:${profile.phoneHref}`}
                      className="flex items-center gap-2 border-r border-white/[0.06] px-4 py-3 text-[0.68rem] text-muted/70 transition-colors hover:text-cream"
                    >
                      <Phone aria-hidden="true" className="h-3 w-3 text-gold/60" />
                      {profile.phone}
                    </a>
                    <div className="flex items-center gap-2 px-4 py-3 text-[0.68rem] text-muted/70">
                      <MapPin aria-hidden="true" className="h-3 w-3 text-gold/60" />
                      {profile.location}
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-sage/20 bg-sage/[0.05] px-3 py-1.5 font-mono text-[0.48rem] uppercase tracking-[0.07em] text-sage/75">
                    <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-sage" />
                    Open to meaningful work
                  </span>
                  <Link
                    to={profile.resumeRoute}
                    className="inline-flex items-center gap-1.5 text-[0.66rem] font-medium text-muted/60 transition-colors hover:text-gold"
                  >
                    <FileText aria-hidden="true" className="h-3 w-3" />
                    Resume
                    <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
                  </Link>
                </div>

                <SocialLinks className="mt-5" showLabels />

                <p className="mt-auto hidden items-center gap-2 pt-8 font-mono text-[0.46rem] uppercase tracking-[0.09em] text-muted/25 lg:flex">
                  <Sparkles aria-hidden="true" className="h-2.5 w-2.5 text-gold/35" />
                  Noida, India · working across time zones
                </p>
              </div>

              <div className="relative">
                <div className="rounded-2xl border border-white/[0.08] bg-[#0d120e]/75 p-4 backdrop-blur-sm sm:p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-display text-[1rem] font-medium tracking-[-0.02em] text-cream">
                        Start a conversation
                      </p>
                      <p className="mt-1 text-[0.62rem] leading-4 text-muted/45">
                        Opens your email client with the draft prefilled.
                      </p>
                    </div>
                    <span className="mt-0.5 flex h-7 w-7 items-center justify-center rounded-lg border border-gold/15 bg-gold/[0.04]">
                      <Send aria-hidden="true" className="h-3 w-3 text-gold/65" />
                    </span>
                  </div>

                  <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-3.5">
                    <div className="grid gap-3.5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="font-mono text-[0.48rem] uppercase tracking-[0.1em] text-muted/50"
                        >
                          Name
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          value={form.name}
                          onChange={(event) => updateField("name", event.target.value)}
                          placeholder="Your name"
                          aria-invalid={Boolean(error && !form.name.trim())}
                          className={fieldClass}
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="font-mono text-[0.48rem] uppercase tracking-[0.1em] text-muted/50"
                        >
                          Email
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          value={form.email}
                          onChange={(event) => updateField("email", event.target.value)}
                          placeholder="you@company.com"
                          aria-invalid={Boolean(error && !form.email.trim())}
                          className={fieldClass}
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="font-mono text-[0.48rem] uppercase tracking-[0.1em] text-muted/50"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        value={form.message}
                        onChange={(event) => updateField("message", event.target.value)}
                        placeholder="Tell me what you're building, the problem you're solving, or the role you have in mind."
                        aria-invalid={Boolean(error && !form.message.trim())}
                        className={`${fieldClass} resize-none leading-6`}
                      />
                    </div>

                    <div aria-live="polite">
                      {error ? (
                        <p className="mb-2 rounded-lg border border-[#f0a3a3]/20 bg-[#f0a3a3]/[0.05] px-3 py-2 text-[0.62rem] text-[#f0b9b9]">
                          {error}
                        </p>
                      ) : null}
                      {opened && !error ? (
                        <p className="mb-2 rounded-lg border border-sage/20 bg-sage/[0.055] px-3 py-2 text-[0.62rem] leading-4 text-sage/85">
                          Your email app should be opening. If it didn&apos;t, write to{" "}
                          <a
                            href={`mailto:${profile.email}`}
                            className="underline decoration-sage/30 underline-offset-2"
                          >
                            {profile.email}
                          </a>
                          .
                        </p>
                      ) : null}
                    </div>

                    <button type="submit" className="btn btn-primary w-full justify-center">
                      Prepare email
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </button>

                    <p className="text-center text-[0.55rem] leading-4 text-muted/30">
                      Nothing is sent or stored by this site — your own mail app handles
                      delivery.
                    </p>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
