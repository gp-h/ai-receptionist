"use client";

import {
  Phone,
  Calendar,
  MessageSquare,
  BarChart3,
  Clock,
  Shield,
} from "lucide-react";

const services = [
  {
    icon: Phone,
    title: "AI Call Handling",
    description:
      "Every call answered instantly with natural, human-like conversation. Clients book appointments without ever being put on hold.",
  },
  {
    icon: Calendar,
    title: "Smart Scheduling",
    description:
      "Intelligent calendar management that fills gaps, prevents double-bookings, and optimizes your day for maximum revenue.",
  },
  {
    icon: MessageSquare,
    title: "Automated Follow-Ups",
    description:
      "Personalized reminders, review requests, and rebooking nudges sent at the perfect moment. Reduce no-shows by up to 60%.",
  },
  {
    icon: BarChart3,
    title: "Business Intelligence",
    description:
      "Real-time dashboards tracking bookings, revenue, client retention, and peak hours. Make decisions backed by data.",
  },
  {
    icon: Clock,
    title: "24/7 Availability",
    description:
      "Your AI receptionist never sleeps, never takes breaks, and never has a bad day. Capture every lead, day or night.",
  },
  {
    icon: Shield,
    title: "HIPAA Compliant",
    description:
      "Enterprise-grade security protecting your client data. Encrypted at rest and in transit.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 lg:py-32 bg-cream">
      <div className="mx-auto max-w-6xl px-6 lg:px-12">
        {/* Section header */}
        <div className="mb-16">
          <span className="text-[12px] font-bold uppercase tracking-[0.17em] text-rose mb-2 block">
            What We Do
          </span>
          <h2 className="font-serif text-[clamp(30px,4vw,52px)] font-light text-ink tracking-tight leading-[1.05] mb-4">
            Intelligence that works{" "}
            <em className="italic text-rose">while you do</em>
          </h2>
          <p className="text-[16px] text-mid max-w-lg leading-relaxed">
            Six core capabilities designed for salon owners who run 12-hour
            days. Set it once. Let Kalon handle the rest.
          </p>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`group relative bg-white border border-grey rounded-2xl p-8 shadow-kalon transition-all duration-300 hover:-translate-y-1 hover:shadow-kalon-lg ${
                i === 2 || i === 5 ? "lg:col-span-2" : ""
              }`}
            >
              {/* Icon */}
              <div className="w-11 h-11 rounded-xl bg-rose-light flex items-center justify-center mb-5">
                <service.icon className="w-5 h-5 text-rose" />
              </div>

              {/* Content */}
              <h3 className="font-serif text-[20px] font-semibold text-ink mb-3">
                {service.title}
              </h3>
              <p className="text-[15px] text-mid leading-relaxed">
                {service.description}
              </p>

              {/* Hover glow */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-rose/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
