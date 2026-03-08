"use client";

const testimonials = [
  {
    quote:
      "I was losing 15-20 calls a week because I was with clients. Kalon answered every single one. My bookings jumped 40% the first month.",
    name: "Jessica M.",
    role: "Owner, Luxe Hair Studio",
    metric: "+40% bookings",
  },
  {
    quote:
      "It feels like having a full-time receptionist who never takes a day off. My clients can't even tell they're talking to AI.",
    name: "Marcus T.",
    role: "Owner, The Gentlemen's Parlour",
    metric: "Zero missed calls",
  },
  {
    quote:
      "The automated follow-ups alone paid for Kalon three times over. Clients rebook without me having to chase them down.",
    name: "Priya K.",
    role: "Owner, Glow Skin Studio",
    metric: "3x ROI",
  },
];

export function Testimonials() {
  return (
    <section className="py-24 lg:py-32 bg-warm">
      <div className="mx-auto max-w-6xl px-6 lg:px-12">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-[12px] font-bold uppercase tracking-[0.17em] text-rose mb-2 block">
            Testimonials
          </span>
          <h2 className="font-serif text-[clamp(30px,4vw,52px)] font-light text-ink tracking-tight leading-[1.05] mb-4">
            Salon owners{" "}
            <em className="italic text-rose">love</em> Kalon
          </h2>
          <p className="text-[16px] text-mid max-w-md mx-auto leading-relaxed">
            Real results from real businesses. No fluff.
          </p>
        </div>

        {/* Testimonial cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="group bg-white border border-grey rounded-2xl p-8 shadow-kalon transition-all duration-300 hover:-translate-y-1 hover:shadow-kalon-lg"
            >
              {/* Metric badge */}
              <div className="inline-flex items-center gap-1.5 bg-rose-light rounded-full px-3.5 py-1.5 mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-rose" />
                <span className="text-[12px] font-semibold text-rose">
                  {t.metric}
                </span>
              </div>

              {/* Quote */}
              <blockquote className="font-serif text-[20px] font-normal italic text-ink leading-snug mb-6">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="border-t border-grey pt-4">
                <p className="text-[15px] font-semibold text-charcoal">
                  {t.name}
                </p>
                <p className="text-[13px] text-mid">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
