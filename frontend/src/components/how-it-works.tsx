"use client";

const steps = [
  {
    number: "01",
    title: "Connect Your Number",
    description:
      "Forward your salon line to Kalon or get a new AI-powered number. Setup takes less than 5 minutes — no technical knowledge needed.",
    detail: "Works with any existing phone system",
  },
  {
    number: "02",
    title: "Customize Your AI",
    description:
      "Tell Kalon about your services, pricing, hours, and tone. The AI learns your salon's personality and handles calls exactly the way you would.",
    detail: "Natural language — no scripts or coding",
  },
  {
    number: "03",
    title: "Watch Clients Flow In",
    description:
      "Every call gets answered, every booking gets confirmed, every follow-up gets sent. Track everything from a real-time dashboard built for salon owners.",
    detail: "Average 40% increase in bookings within 30 days",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 lg:py-32 bg-ink relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-rose/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-12">
        {/* Section header */}
        <div className="text-center mb-20">
          <span className="text-[12px] font-bold uppercase tracking-[0.17em] text-rose mb-2 block">
            How It Works
          </span>
          <h2 className="font-serif text-[clamp(30px,4vw,52px)] font-light text-white tracking-tight leading-[1.05] mb-4">
            Three steps to{" "}
            <em className="italic text-rose">freedom</em>
          </h2>
          <p className="text-[16px] text-white/35 max-w-md mx-auto leading-relaxed">
            From overwhelmed to organized in an afternoon. No contracts. No
            complex setup. Just results.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <div
              key={step.number}
              className="group relative"
            >
              {/* Connector line (desktop) */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-full w-full h-px bg-gradient-to-r from-white/10 via-rose/20 to-white/10 z-0" />
              )}

              <div className="relative bg-white/[0.03] border border-white/[0.06] rounded-2xl p-8 transition-all duration-300 hover:bg-white/[0.05] hover:border-rose/20">
                {/* Number */}
                <span className="font-serif text-[56px] font-light text-white/[0.06] leading-none block mb-4">
                  {step.number}
                </span>

                {/* Star accent */}
                <svg
                  className="mb-5"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M8 0L9.6 6.4L16 8L9.6 9.6L8 16L6.4 9.6L0 8L6.4 6.4Z"
                    fill="#F472B6"
                    fillOpacity="0.6"
                  />
                </svg>

                <h3 className="text-[20px] font-semibold text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-[15px] text-white/40 leading-relaxed mb-5">
                  {step.description}
                </p>

                {/* Detail badge */}
                <span className="inline-flex items-center gap-1.5 text-[12px] font-medium uppercase tracking-wide text-rose/70 bg-rose/[0.06] rounded-full px-3.5 py-1.5">
                  <span className="w-1 h-1 rounded-full bg-rose/60" />
                  {step.detail}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
