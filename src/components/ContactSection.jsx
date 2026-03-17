"use client";
import { useState } from "react";
import AnimatedSection from "@/components/AnimatedSection";

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    budget: "",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    // Wire up your preferred form service (Formspree, EmailJS, etc.) here.
    // Simulating a short delay for UX demonstration:
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("success");
  };

  return (
    <section
      id="contact"
      aria-label="Contact Pavan Naik"
      className="mt-24 sm:mt-32 pb-10"
    >
      {/* ── HEADER ── */}
      <AnimatedSection>
        <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-[#F46C38] uppercase mb-5">
          <span className="w-8 h-px bg-[#F46C38]" />
          Get in touch
        </span>
        <h2 className="text-[48px] sm:text-[60px] lg:text-[72px] font-extrabold leading-none tracking-tight">
          LET&apos;S WORK
        </h2>
        <h3 className="text-[48px] sm:text-[60px] lg:text-[72px] font-extrabold leading-none tracking-tight text-white/20">
          TOGETHER
        </h3>
        <p className="mt-5 sm:mt-6 text-white/60 max-w-lg leading-relaxed text-sm sm:text-base">
          Have a project in mind or want to collaborate? I&apos;m available for
          freelance work and full-time opportunities. Let&apos;s build something
          great.
        </p>
      </AnimatedSection>

      {/* ── CONTACT INFO CARDS ── */}
      <AnimatedSection delay={150} className="mt-8 sm:mt-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
          <ContactInfoCard
            icon={<EmailIcon />}
            label="Email"
            value="pavanpnaik321@gmail.com"
            href="mailto:pavanpnaik321@gmail.com"
          />
          <ContactInfoCard
            icon={<LocationIcon />}
            label="Location"
            value="Vishakhapatnam, India"
          />
          <ContactInfoCard
            icon={<StatusIcon />}
            label="Status"
            value="Available for work"
            highlight
          />
        </div>
      </AnimatedSection>

      {/* ── DIVIDER ── */}
      <AnimatedSection delay={200}>
        <div className="mt-10 sm:mt-12 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </AnimatedSection>

      {/* ── FORM ── */}
      <AnimatedSection delay={250} className="mt-10 sm:mt-12">
        {status === "success" ? (
          <SuccessMessage onReset={() => setStatus("idle")} />
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
            {/* NAME + EMAIL */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-8">
              <Field label="Name *">
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                  className="input-base"
                />
              </Field>
              <Field label="Email *">
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                  className="input-base"
                />
              </Field>
            </div>

            {/* BUDGET */}
            <Field label="Project Budget">
              <div className="relative">
                <select
                  name="budget"
                  value={form.budget}
                  onChange={handleChange}
                  className="input-base appearance-none"
                >
                  <option value="">Select a range...</option>
                  <option value="500-1k">$500 – $1,000</option>
                  <option value="1k-3k">$1,000 – $3,000</option>
                  <option value="3k-5k">$3,000 – $5,000</option>
                  <option value="5k+">$5,000+</option>
                  <option value="discuss">Let&apos;s discuss</option>
                </select>
                <svg
                  className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeOpacity="0.4"
                  strokeWidth="2"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </div>
            </Field>

            {/* MESSAGE */}
            <Field label="Message *">
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your project, timeline, and goals..."
                required
                rows={5}
                className="input-base resize-none"
              />
            </Field>

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={status === "sending"}
              className="group w-full h-[56px] rounded-xl bg-[#F46C38] text-white text-base font-semibold
                flex items-center justify-center gap-3
                hover:brightness-110 hover:shadow-[0_0_30px_rgba(244,108,56,0.4)]
                active:scale-[0.99] transition-all duration-300
                disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === "sending" ? (
                <>
                  <Spinner /> Sending...
                </>
              ) : (
                <>
                  Send Message
                  <svg
                    className="group-hover:translate-x-1 transition-transform duration-200"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </>
              )}
            </button>
          </form>
        )}
      </AnimatedSection>

      {/* ── FOOTER LINKS ── */}
      <AnimatedSection delay={300}>
        <div className="mt-14 sm:mt-16 flex flex-col sm:flex-row items-center justify-between gap-5 pt-8 border-t border-white/8">
          <p className="text-sm text-white/30">
            © {new Date().getFullYear()} Pavan Naik. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <FooterLink href="www.linkedin.com/in/pavannaikindia">
              LinkedIn
            </FooterLink>
            <FooterLink href="https://github.com/pavannaik321">
              GitHub
            </FooterLink>
            <FooterLink href="https://twitter.com/pavannaik">
              Twitter
            </FooterLink>
          </div>
        </div>
      </AnimatedSection>
    </section>
  );
}

/* ── Field wrapper ── */
function Field({ label, children }) {
  return (
    <div>
      <label className="block mb-2 text-sm text-white/50 font-medium">
        {label}
      </label>
      {children}
    </div>
  );
}

/* ── Contact info card ── */
function ContactInfoCard({ icon, label, value, href, highlight }) {
  const inner = (
    <div
      className={`flex items-start gap-3 p-4 rounded-2xl border transition-all duration-200 group cursor-default
        ${
          highlight
            ? "bg-[#F46C38]/10 border-[#F46C38]/25 hover:border-[#F46C38]/50"
            : "bg-white/4 border-white/8 hover:border-white/16"
        }`}
    >
      <div
        className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0
          ${highlight ? "bg-[#F46C38]/20 text-[#F46C38]" : "bg-white/8 text-white/60"}`}
      >
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-xs text-white/40 mb-0.5">{label}</p>
        <p
          className={`text-sm font-medium truncate ${
            highlight ? "text-[#F46C38]" : "text-white/80"
          }`}
        >
          {highlight && (
            <span className="inline-block w-2 h-2 rounded-full bg-[#c5ff41] mr-2 blink-dot" />
          )}
          {value}
        </p>
      </div>
    </div>
  );

  return href ? (
    <a href={href} className="block">
      {inner}
    </a>
  ) : (
    inner
  );
}

/* ── Success message ── */
function SuccessMessage({ onReset }) {
  return (
    <div className="text-center py-16 px-6 rounded-2xl bg-white/4 border border-white/8">
      <div className="w-16 h-16 rounded-full bg-[#c5ff41]/15 flex items-center justify-center mx-auto mb-5">
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#c5ff41"
          strokeWidth="2.5"
          strokeLinecap="round"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </div>
      <h4 className="text-2xl font-bold mb-2">Message Sent!</h4>
      <p className="text-white/50 text-sm mb-8 max-w-sm mx-auto">
        Thanks for reaching out. I&apos;ll get back to you within 24 hours.
      </p>
      <button
        onClick={onReset}
        className="px-6 py-2 rounded-full border border-white/15 text-sm text-white/60 hover:border-[#F46C38] hover:text-[#F46C38] transition"
      >
        Send another message
      </button>
    </div>
  );
}

/* ── Footer link ── */
function FooterLink({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-sm text-white/40 hover:text-white transition-colors duration-200"
    >
      {children}
    </a>
  );
}

/* ── Spinner ── */
function Spinner() {
  return (
    <svg
      className="animate-spin"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <circle cx="12" cy="12" r="10" strokeOpacity="0.3" />
      <path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round" />
    </svg>
  );
}

/* ── Icons ── */
function EmailIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function StatusIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}
