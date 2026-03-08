"use client";

import { Check } from "lucide-react";
import Link from "next/link";

const plans = [
  {
    name: "Starter",
    price: "97",
    period: "/mo",
    description: "For solo stylists ready to stop missing calls.",
    features: [
      "AI call answering (up to 100 calls/mo)",
      "Smart appointment scheduling",
      "Automated confirmations & reminders",
      "Basic analytics dashboard",
      "Email support",
    ],
    cta: "Start Free Trial",
    featured: false,
  },
  {
    name: "Professional",
    price: "197",
    period: "/mo",
    description: "For growing salons that want to maximize every opportunity.",
    features: [
      "Unlimited AI calls",
      "Advanced scheduling & waitlist management",
      "SMS & email follow-ups",
      "Client rebooking automation",
      "Revenue & retention analytics",
      "Priority support",
      "Custom AI voice & personality",
    ],
    cta: "Start Free Trial",
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For multi-location businesses with complex needs.",
    features: [
      "Everything in Professional",
      "Multi-location management",
      "API access & integrations",
      "Dedicated account manager",
      "Custom reporting & SLAs",
      "Team training & onboarding",
      "White-label options",
    ],
    cta: "Contact Sales",
    featured: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 lg:py-32 bg-cream">
      <div className="mx-auto max-w-6xl px-6 lg:px-12">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-[12px] font-bold uppercase tracking-[0.17em] text-rose mb-2 block">
            Pricing
          </span>
          <h2 className="font-serif text-[clamp(30px,4vw,52px)] font-light text-ink tracking-tight leading-[1.05] mb-4">
            Invest in <em className="italic text-rose">growth</em>
          </h2>
          <p className="text-[16px] text-mid max-w-md mx-auto leading-relaxed">
            Every plan pays for itself. One recovered booking covers the monthly
            cost. The rest is pure profit.
          </p>
        </div>

        {/* Plans grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-8 transition-all duration-300 ${
                plan.featured
                  ? "bg-ink text-white shadow-kalon-lg scale-[1.02] lg:scale-105 border border-rose/20"
                  : "bg-white border border-grey shadow-kalon hover:-translate-y-1 hover:shadow-kalon-lg"
              }`}
            >
              {/* Popular badge */}
              {plan.featured && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1.5 bg-rose rounded-full px-4 py-1.5 text-[12px] font-semibold uppercase tracking-wider text-white">
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                    Most Popular
                  </span>
                </div>
              )}

              {/* Plan name */}
              <h3 className="text-[13px] font-bold uppercase tracking-[0.12em] text-rose mb-6">
                {plan.name}
              </h3>

              {/* Price */}
              <div className="flex items-baseline gap-1 mb-2">
                {plan.price !== "Custom" && (
                  <span
                    className={`text-[16px] font-medium ${
                      plan.featured ? "text-white/50" : "text-mid"
                    }`}
                  >
                    $
                  </span>
                )}
                <span
                  className={`font-serif text-[48px] font-light leading-none ${
                    plan.featured ? "text-white" : "text-ink"
                  }`}
                >
                  {plan.price}
                </span>
                {plan.period && (
                  <span
                    className={`text-[16px] ${
                      plan.featured ? "text-white/30" : "text-mid"
                    }`}
                  >
                    {plan.period}
                  </span>
                )}
              </div>

              <p
                className={`text-[15px] leading-relaxed mb-8 ${
                  plan.featured ? "text-white/40" : "text-mid"
                }`}
              >
                {plan.description}
              </p>

              {/* Features */}
              <ul className="space-y-3.5 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="w-4 h-4 mt-0.5 flex-shrink-0 text-rose" />
                    <span
                      className={`text-[15px] ${
                        plan.featured ? "text-white/60" : "text-charcoal"
                      }`}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Link
                href="#contact"
                className={`block w-full text-center rounded-xl py-3.5 text-[14px] font-semibold uppercase tracking-wider transition-all duration-300 ${
                  plan.featured
                    ? "bg-rose text-white hover:bg-rose/90 hover:shadow-lg hover:shadow-rose/25"
                    : "bg-ink text-white hover:bg-charcoal"
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
