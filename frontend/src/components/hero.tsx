"use client";

import Link from "next/link";

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center bg-ink overflow-hidden px-6">
      {/* Radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_46%,rgba(244,114,182,0.12)_0%,transparent_68%)] pointer-events-none" />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Floating orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-rose/5 blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full bg-rose/3 blur-3xl animate-pulse-glow delay-200" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2.5 rounded-full bg-white/5 border border-white/10 px-5 py-2 mb-8 animate-fade-up">
          <span className="w-1.5 h-1.5 rounded-full bg-rose animate-pulse" />
          <span className="text-[13px] font-semibold uppercase tracking-[0.15em] text-rose">
            AI Reception Platform
          </span>
        </div>

        {/* Headline */}
        <h1 className="font-serif text-[clamp(48px,8vw,96px)] font-light text-white leading-[1.01] tracking-tight mb-6 animate-fade-up delay-100">
          Never miss a{" "}
          <em className="italic text-rose">client</em>
          <br />
          again.
        </h1>

        {/* Divider line */}
        <div className="w-px h-12 bg-white/8 mx-auto mb-6 animate-fade-in delay-200" />

        {/* Subtitle */}
        <p className="text-[17px] text-white/40 max-w-lg mx-auto leading-relaxed mb-10 animate-fade-up delay-300">
          Kalon handles bookings, reminders, and follow-ups for your salon —
          24 hours a day. No hiring. No missed opportunities.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up delay-400">
          <Link
            href="#contact"
            className="group relative rounded-xl bg-rose px-8 py-3.5 text-[15px] font-semibold text-white transition-all duration-300 hover:shadow-lg hover:shadow-rose/30 hover:-translate-y-0.5"
          >
            <span className="relative z-10">Start Free Trial</span>
            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-rose to-pink opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </Link>
          <Link
            href="#how-it-works"
            className="rounded-xl border border-white/10 px-8 py-3.5 text-[15px] font-medium text-white/50 transition-all duration-300 hover:border-white/25 hover:text-white/80"
          >
            See How It Works
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in delay-600">
        <span className="text-[11px] uppercase tracking-[0.2em] text-white/20">
          Scroll
        </span>
        <div className="w-px h-8 bg-gradient-to-b from-white/20 to-transparent" />
      </div>
    </section>
  );
}
