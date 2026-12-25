import { Reveal } from "./Reveal";

const STEPS = [
  {
    number: "01",
    title: "Apply online",
    body: "Two minutes, no paperwork. Tell us who you are and pick the card that fits.",
  },
  {
    number: "02",
    title: "Verify identity",
    body: "Upload your ID and we confirm it the same day, with a live status you can follow.",
  },
  {
    number: "03",
    title: "Get approved",
    body: "A decision in minutes. Your virtual card is ready to spend before the plastic ships.",
  },
  {
    number: "04",
    title: "Start spending",
    body: "Your card arrives in 3-5 days. Freeze, unfreeze and set limits from the app.",
  },
];

export function Process() {
  return (
    <section id="process" className="relative scroll-mt-24 py-14 sm:py-20">
      <div className="container-x">
        <Reveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-brand-400/80">
                Our process
              </p>
              <h2 className="display mt-3 text-[clamp(1.7rem,2.9vw,2.4rem)] text-white">
                From application to first tap.
              </h2>
            </div>
            <p className="max-w-[320px] text-[13.5px] leading-[1.7] text-dim">
              Four steps, no branch visit, no phone calls. Most applications are decided before you
              finish your coffee.
            </p>
          </div>
        </Reveal>

        <div className="relative mt-12">
          <div className="pointer-events-none absolute left-0 right-0 top-[26px] hidden h-px bg-[linear-gradient(90deg,rgba(52,208,88,0.35),rgba(52,208,88,0.06))] sm:block" />
          <ol className="grid gap-8 sm:grid-cols-4 sm:gap-6">
            {STEPS.map((step, index) => (
              <Reveal as="li" key={step.number} delay={index * 90}>
                <div className="relative">
                  <span className="relative z-10 inline-flex h-[52px] w-[52px] items-center justify-center rounded-full border border-white/[0.09] bg-ink-850 text-[13px] font-semibold text-brand-400">
                    {step.number}
                  </span>
                  <h3 className="mt-5 text-[15px] font-semibold text-white">{step.title}</h3>
                  <p className="mt-2 max-w-[240px] text-[13px] leading-[1.7] text-dim">
                    {step.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
