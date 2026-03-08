"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "glass border-b border-grey/50 shadow-kalon"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5">
            <KalonLogo className={scrolled ? "text-ink" : "text-white"} />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[13px] font-medium uppercase tracking-[0.07em] transition-colors duration-200 ${
                  scrolled
                    ? "text-mid hover:text-charcoal"
                    : "text-white/40 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="#contact"
              className="rounded-lg bg-rose px-6 py-2.5 text-[13px] font-semibold uppercase tracking-[0.07em] text-white transition-all duration-200 hover:bg-rose/90 hover:shadow-lg hover:shadow-rose/25"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
          >
            <span
              className={`block h-[1.5px] w-5 transition-all duration-300 ${
                mobileOpen
                  ? `rotate-45 translate-y-[4.5px] ${scrolled ? "bg-ink" : "bg-white"}`
                  : scrolled
                  ? "bg-ink"
                  : "bg-white"
              }`}
            />
            <span
              className={`block h-[1.5px] w-5 transition-all duration-300 ${
                mobileOpen
                  ? "opacity-0"
                  : scrolled
                  ? "bg-ink"
                  : "bg-white"
              }`}
            />
            <span
              className={`block h-[1.5px] w-5 transition-all duration-300 ${
                mobileOpen
                  ? `-rotate-45 -translate-y-[4.5px] ${scrolled ? "bg-ink" : "bg-white"}`
                  : scrolled
                  ? "bg-ink"
                  : "bg-white"
              }`}
            />
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden glass-dark rounded-2xl mt-2 p-6 border border-white/10 animate-fade-up">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-[14px] font-medium uppercase tracking-[0.07em] text-white/60 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 rounded-lg bg-rose px-5 py-2.5 text-center text-[14px] font-semibold uppercase tracking-[0.07em] text-white"
              >
                Get Started
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

function KalonLogo({ className }: { className?: string }) {
  return (
    <span
      className={`font-serif text-[22px] font-semibold tracking-tight ${className}`}
    >
      kalon
      <svg
        className="inline-block ml-1 -mt-2"
        width="8"
        height="8"
        viewBox="0 0 8 8"
        fill="none"
      >
        <path
          d="M4 0L4.8 3.2L8 4L4.8 4.8L4 8L3.2 4.8L0 4L3.2 3.2Z"
          fill="#F472B6"
        />
      </svg>
    </span>
  );
}
