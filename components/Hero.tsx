import Link from "next/link";
import { CreditCard } from "./CreditCard";
import { Reveal } from "./Reveal";
import { ArrowRight, PlusMark, Sparkle, Star } from "./icons";

const AVATARS = [
  "/avatars/women-44.jpg",
  "/avatars/men-32.jpg",
  "/avatars/women-68.jpg",
  "/avatars/men-75.jpg",
];

function HeroArt() {
  return (
    <div className="relative mx-auto mt-8 h-[300px] w-full max-w-[520px] sm:h-[370px] lg:mt-0 lg:h-[430px]">
      <div className="pointer-events-none absolute right-[-6%] top-[-8%] h-[250px] w-[250px] rounded-full bg-brand-500/25 blur-[80px] sm:h-[340px] sm:w-[340px]" />
      <div className="absolute right-[-13%] top-[-5%] z-0 h-[128px] w-[128px] rounded-full bg-[radial-gradient(circle_at_34%_28%,#6BEB8A,#22A948_68%)] shadow-[0_0_90px_-8px_rgba(52,208,88,.75)] sm:h-[165px] sm:w-[165px] lg:h-[185px] lg:w-[185px]" />

      <div className="absolute right-[0%] top-[21%] z-10 w-[56%] max-w-[290px] rotate-[12deg] animate-float-slow drop-shadow-[0_30px_50px_rgba(0,0,0,0.6)]">
        <CreditCard variant="green" number="1602 0911 2019 2021" />
      </div>

      <div className="absolute left-0 top-[3%] z-20 w-[63%] max-w-[315px] rotate-[-9deg] animate-float">
        <CreditCard variant="dark" number="1602 0911 2019 2021" />
      </div>

      <Sparkle className="absolute left-[50%] top-[-4%] z-30 h-4 w-4 text-brand-400 sm:h-5 sm:w-5" />
      <Sparkle className="absolute left-[26%] top-[82%] h-3 w-3 text-brand-300/80" />
      <PlusMark className="absolute right-[2%] top-[86%] h-3.5 w-3.5 text-brand-300/70" />
      <PlusMark className="absolute left-[2%] top-[0%] h-3 w-3 text-white/30" />
    </div>
  );
}

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pb-10 pt-24 sm:pt-28 lg:pb-16 lg:pt-32">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-40 -top-56 h-[640px] w-[640px] rounded-full bg-[radial-gradient(circle,rgba(52,208,88,0.22),rgba(52,208,88,0.05)_45%,transparent_72%)]" />
        <div className="absolute -left-56 top-24 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(52,208,88,0.09),transparent_70%)]" />
      </div>

      <svg
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-full w-full opacity-[0.35]"
        viewBox="0 0 1200 640"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden
      >
        <path
          d="M1180 40C980 120 760 60 660 180c-96 115 30 210-40 300"
          stroke="url(#heroLine)"
          strokeWidth="1"
        />
        <defs>
          <linearGradient id="heroLine" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#34D058" stopOpacity="0.7" />
            <stop offset="1" stopColor="#34D058" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      <div className="container-x grid items-center gap-8 lg:grid-cols-[1.04fr_1fr] lg:gap-10">
        <div>
          <Reveal>
            <h1 className="display max-w-[540px] text-[clamp(2.1rem,5.1vw,3.85rem)] text-white">
              Discover the Perfect{" "}
              <span className="relative inline-block whitespace-nowrap">
                <span className="relative z-10">Credit Card</span>
                <svg
                  className="pointer-events-none absolute -left-[16px] -top-[15px] z-0 h-[calc(100%+30px)] w-[calc(100%+32px)]"
                  viewBox="0 0 300 80"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden
                >
                  <ellipse
                    cx="160"
                    cy="42"
                    rx="152"
                    ry="33"
                    stroke="white"
                    strokeOpacity="0.9"
                    strokeWidth="2.6"
                  />
                  <path
                    d="M296 46c-6 16-64 24-136 24S32 62 24 46"
                    stroke="white"
                    strokeOpacity="0.45"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{" "}
              for You
            </h1>
          </Reveal>

          <Reveal delay={90}>
            <p className="mt-6 max-w-[430px] text-[15px] leading-[1.75] text-mist">
              Discover the power of our secure and rewarding credit cards. Explore our range of
              cards and take control of your financial future.
            </p>
          </Reveal>

          <Reveal delay={160}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="#contact" className="btn-primary group">
                Get Started
                <ArrowRight className="h-[18px] w-[18px] transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href="#services"
                className="text-[14px] text-[#B9C6BB] underline decoration-white/20 underline-offset-4 transition hover:text-white hover:decoration-brand-400"
              >
                See what&apos;s included
              </Link>
            </div>
          </Reveal>

          <Reveal delay={230}>
            <div className="mt-9 flex items-center gap-3.5">
              <div className="flex -space-x-2.5">
                {AVATARS.map((src) => (
                  <span
                    key={src}
                    className="h-8 w-8 overflow-hidden rounded-full border-2 border-ink-900 bg-ink-700"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={src}
                      alt=""
                      width={32}
                      height={32}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </span>
                ))}
                <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-ink-900 bg-brand-500 text-[10px] font-semibold text-[#05230F]">
                  9k+
                </span>
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="flex items-center gap-0.5 text-brand-400">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star key={i} className="h-3 w-3" />
                    ))}
                  </span>
                  <span className="text-[12.5px] text-[#C6D2C8]">4.9/5</span>
                </div>
                <div className="mt-0.5 text-[12px] text-dim">Trusted by 10.2k+ users</div>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={120} className="relative">
          <HeroArt />
        </Reveal>
      </div>
    </section>
  );
}
