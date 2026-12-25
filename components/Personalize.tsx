import Link from "next/link";
import { CreditCard } from "./CreditCard";
import { Reveal } from "./Reveal";
import { ArrowRight, Sparkle } from "./icons";

function StackArt() {
  return (
    <div className="relative mx-auto h-[330px] w-full max-w-[430px] sm:h-[420px] lg:h-[440px]">
      <div className="pointer-events-none absolute inset-x-6 bottom-2 h-40 rounded-full bg-brand-500/20 blur-[70px]" />

      <svg
        className="pointer-events-none absolute -left-6 top-8 h-40 w-40 text-brand-400/25 sm:-left-10"
        viewBox="0 0 120 120"
        fill="none"
        aria-hidden
      >
        <path d="M60 12 108 36v48L60 108 12 84V36L60 12Z" stroke="currentColor" strokeWidth="0.8" />
        <path d="M60 12v48m0 0v48m0-48 48-24m-48 24L12 36" stroke="currentColor" strokeWidth="0.8" />
      </svg>

      <div className="absolute inset-x-0 top-0 z-30 mx-auto w-[76%] rotate-[-5deg]">
        <CreditCard variant="dark" />
      </div>
      <div className="absolute inset-x-0 top-[26%] z-20 mx-auto w-[76%] translate-x-[6%] rotate-[5deg]">
        <CreditCard variant="green" />
      </div>
      <div className="absolute inset-x-0 top-[52%] z-10 mx-auto w-[76%] translate-x-[10%] rotate-[-2deg]">
        <CreditCard variant="light" />
      </div>

      <Sparkle className="absolute right-[2%] top-[22%] h-4 w-4 text-brand-400" />
      <Sparkle className="absolute left-[10%] top-[54%] h-3 w-3 text-brand-300/80" />
      <Sparkle className="absolute bottom-[6%] right-[16%] h-3.5 w-3.5 text-brand-400/70" />
    </div>
  );
}

export function Personalize() {
  return (
    <section id="design" className="relative scroll-mt-24 overflow-hidden py-14 sm:py-20">
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(52,208,88,0.14),transparent_70%)]" />
      <div className="container-x grid items-center gap-12 lg:grid-cols-[0.92fr_1fr] lg:gap-6">
        <div>
          <Reveal>
            <h2 className="display max-w-[420px] text-[clamp(1.7rem,3vw,2.5rem)] text-white">
              Design your personalized credit card.
            </h2>
          </Reveal>
          <Reveal delay={90}>
            <p className="mt-5 max-w-[400px] text-[14.5px] leading-[1.75] text-mist">
              You have the freedom to personalize the design of your credit card, enhancing your
              style, and improving your overall experience.
            </p>
          </Reveal>
          <Reveal delay={160}>
            <Link href="#contact" className="btn-primary group mt-8">
              Create New Card
              <ArrowRight className="h-[18px] w-[18px] transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <StackArt />
        </Reveal>
      </div>
    </section>
  );
}
