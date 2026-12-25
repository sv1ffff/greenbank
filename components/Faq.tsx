"use client";

import { useState } from "react";
import { ChevronDown } from "./icons";

const ITEMS = [
  {
    q: "What do I need to apply?",
    a: "A government ID, your address and about two minutes. No payslips, no branch visit, and no impact on your credit score to check eligibility.",
  },
  {
    q: "Is there an annual fee?",
    a: "The Everyday card has no annual fee. The Metal card carries a flat yearly fee that is waived for the first twelve months.",
  },
  {
    q: "How long does approval take?",
    a: "Most applications are decided in under five minutes. If we need one more document, you upload it in the app and the decision usually lands the same day.",
  },
  {
    q: "Can I freeze my card instantly?",
    a: "Yes. Freeze and unfreeze from the app in one tap, set per-merchant limits, and get a push notification for every transaction above the amount you choose.",
  },
  {
    q: "Where can I use the card?",
    a: "Anywhere that accepts card payments, online or in person, plus Apple Pay and Google Pay. Cash withdrawals work at any ATM in the network.",
  },
];

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative scroll-mt-24 py-14 sm:py-20">
      <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1fr] lg:gap-16">
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-brand-400/80">FAQ</p>
          <h2 className="display mt-3 max-w-[320px] text-[clamp(1.7rem,2.9vw,2.4rem)] text-white">
            Questions, answered.
          </h2>
          <p className="mt-4 max-w-[300px] text-[13.5px] leading-[1.7] text-dim">
            Still unsure about something? Send us a message and a real person replies within one
            working day.
          </p>
        </div>

        <ul className="divide-y divide-white/[0.07] border-y border-white/[0.07]">
          {ITEMS.map((item, index) => {
            const open = openIndex === index;
            return (
              <li key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(open ? null : index)}
                  aria-expanded={open}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left"
                >
                  <span
                    className={`text-[15px] font-medium transition-colors ${
                      open ? "text-white" : "text-[#C3D0C5]"
                    }`}
                  >
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-brand-400 transition-transform duration-300 ${
                      open ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className={`grid overflow-hidden transition-all duration-300 ease-out ${
                    open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[520px] pb-5 pr-8 text-[13.5px] leading-[1.75] text-dim">
                      {item.a}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
