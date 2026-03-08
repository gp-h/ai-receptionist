"use client";

import Link from "next/link";

export function CTA() {
  return (
    <section
      id="contact"
      className="relative py-24 lg:py-32 bg-ink overflow-hidden"
    >
      {/* Background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(244,114,182,0.08)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-rose/20 to-transparent" />

      <div className="relative z-10 mx-auto max-w-3xl px-6 lg:px-12 text-center">
        {/* Star */}
        <svg
          className="mx-auto mb-8 animate-float"
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
        >
          <path
            d="M16 0L19.2 12.8L32 16L19.2 19.2L16 32L12.8 19.2L0 16L12.8 12.8Z"
            fill="#F472B6"
            fillOpacity="0.3"
          />
        </svg>

        <h2 className="font-serif text-[clamp(32px,5vw,64px)] font-light text-white tracking-tight leading-[1.05] mb-6">
          Ready to never miss a{" "}
          <em className="italic text-rose">client</em> again?
        </h2>

        <p className="text-[17px] text-white/35 max-w-md mx-auto leading-relaxed mb-10">
          Join hundreds of salon owners who chose growth over chaos. Start your
          free trial today — no credit card required.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="#"
            className="group relative rounded-xl bg-rose px-10 py-4 text-[15px] font-semibold text-white transition-all duration-300 hover:shadow-lg hover:shadow-rose/30 hover:-translate-y-0.5"
          >
            <span className="relative z-10">Start Your Free Trial</span>
            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-rose to-pink opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </Link>
          <Link
            href="#"
            className="rounded-xl border border-white/10 px-10 py-4 text-[15px] font-medium text-white/50 transition-all duration-300 hover:border-white/25 hover:text-white/80"
          >
            Book a Demo
          </Link>
        </div>

        {/* Trust indicators */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-[13px] text-white/25">
          <span className="flex items-center gap-1.5">
            <svg width="14" height="14" viewBox="0 0 12 12" fill="none">
              <path
                d="M10 3L4.5 8.5L2 6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            No credit card required
          </span>
          <span className="flex items-center gap-1.5">
            <svg width="14" height="14" viewBox="0 0 12 12" fill="none">
              <path
                d="M10 3L4.5 8.5L2 6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            14-day free trial
          </span>
          <span className="flex items-center gap-1.5">
            <svg width="14" height="14" viewBox="0 0 12 12" fill="none">
              <path
                d="M10 3L4.5 8.5L2 6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Cancel anytime
          </span>
        </div>
      </div>
    </section>
  );
}
