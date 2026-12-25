import { Reveal } from "./Reveal";

const STATS = [
  { value: "16y", label: "Years of experience" },
  { value: "250+", label: "Projects completed" },
  { value: "18+", label: "Awards won" },
  { value: "10.2k+", label: "Satisfied clients" },
];

export function Stats() {
  return (
    <section id="about" className="relative scroll-mt-24">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[26px] border border-white/[0.07] bg-[linear-gradient(115deg,rgba(255,255,255,0.055),rgba(255,255,255,0.018))] px-6 py-9 sm:px-10 sm:py-10">
            <div className="pointer-events-none absolute -left-16 -top-24 h-56 w-56 rounded-full bg-brand-500/20 blur-[70px]" />
            <div className="pointer-events-none absolute inset-0 grain opacity-[0.25]" />
            <dl className="relative grid grid-cols-2 gap-y-8 sm:grid-cols-4">
              {STATS.map((stat) => (
                <div key={stat.label} className="sm:border-l sm:border-white/[0.08] sm:pl-8 sm:first:border-0 sm:first:pl-0">
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="block text-[28px] font-semibold tracking-[-0.02em] text-white sm:text-[32px]">
                      {stat.value}
                    </span>
                    <span className="mt-1 block text-[11.5px] text-brand-400/75">{stat.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
