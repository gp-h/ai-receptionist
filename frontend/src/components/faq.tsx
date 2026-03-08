"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Will my clients know they're talking to AI?",
    answer:
      "Kalon uses advanced natural language processing to hold conversations that feel genuinely human. Most clients don't realize they're speaking with AI. You can customize the voice, tone, and personality to match your salon's brand.",
  },
  {
    question: "How long does setup take?",
    answer:
      "Most salons are fully operational within 30 minutes. You'll forward your phone number to Kalon, input your services and hours, and the AI starts handling calls immediately. No technical expertise required.",
  },
  {
    question: "What happens if the AI can't answer a question?",
    answer:
      "Kalon gracefully escalates to you via text or email when it encounters something outside its training. Over time, you can teach it new responses. It learns and improves with every interaction.",
  },
  {
    question: "Can I use my existing phone number?",
    answer:
      "Absolutely. Kalon works with call forwarding — your clients call the same number they always have. You can also get a dedicated Kalon number if you prefer to keep things separate.",
  },
  {
    question: "Is there a contract or commitment?",
    answer:
      "No long-term contracts. All plans are month-to-month. You can upgrade, downgrade, or cancel at any time. We believe the results speak for themselves.",
  },
  {
    question: "How does Kalon handle multiple appointments at once?",
    answer:
      "Unlike a human receptionist, Kalon can handle unlimited simultaneous calls. Whether it's 2 clients or 20 calling at the same time, every call gets answered instantly with zero wait time.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="py-24 lg:py-32 bg-cream">
      <div className="mx-auto max-w-3xl px-6 lg:px-12">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-[12px] font-bold uppercase tracking-[0.17em] text-rose mb-2 block">
            FAQ
          </span>
          <h2 className="font-serif text-[clamp(30px,4vw,52px)] font-light text-ink tracking-tight leading-[1.05] mb-4">
            Common <em className="italic text-rose">questions</em>
          </h2>
        </div>

        {/* Accordion */}
        <Accordion className="space-y-3">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              className="bg-white border border-grey rounded-2xl px-7 py-1 shadow-kalon data-[open]:shadow-kalon-lg transition-shadow duration-300"
            >
              <AccordionTrigger className="text-[16px] font-medium text-charcoal hover:text-ink hover:no-underline text-left py-5">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-[15px] text-mid leading-relaxed pb-5">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
