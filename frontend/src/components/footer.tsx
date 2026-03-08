import Link from "next/link";

const footerLinks = {
  Product: [
    { label: "Features", href: "#services" },
    { label: "Pricing", href: "#pricing" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "FAQ", href: "#faq" },
  ],
  Company: [
    { label: "About", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Contact", href: "#contact" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "HIPAA Compliance", href: "#" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-ink border-t border-white/[0.06]">
      <div className="mx-auto max-w-6xl px-6 lg:px-12 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
          {/* Brand column */}
          <div className="col-span-2">
            <span className="font-serif text-[24px] font-semibold text-white tracking-tight">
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
            <p className="text-[15px] text-white/30 leading-relaxed mt-4 max-w-xs">
              AI reception for modern salons. Intelligence and elegance,
              unified.
            </p>

            {/* Social icons */}
            <div className="flex gap-3 mt-6">
              {["X", "In", "IG"].map((social) => (
                <Link
                  key={social}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/[0.06] flex items-center justify-center text-[12px] font-semibold text-white/30 transition-all duration-200 hover:bg-white/[0.08] hover:text-white/60"
                >
                  {social}
                </Link>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-[12px] font-bold uppercase tracking-[0.12em] text-white/50 mb-4">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[15px] text-white/25 hover:text-white/60 transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[13px] text-white/20">
            &copy; {new Date().getFullYear()} Kalon. All rights reserved.
          </p>
          <p className="text-[13px] text-white/20">
            Beauty businesses deserve intelligent automation.
          </p>
        </div>
      </div>
    </footer>
  );
}
