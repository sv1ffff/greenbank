import { Reveal } from "./Reveal";
import { Growth, ShieldCheck, Transfer } from "./icons";

const OFFERS = [
  {
    icon: ShieldCheck,
    title: "Security Guarantee",
    body: "Your card and funds will be securely protected with bank-grade encryption and 24/7 fraud monitoring.",
  },
  {
    icon: Growth,
    title: "Investing",
    body: "Your shares and savings will be securely protected, with round-ups that grow your balance quietly.",
  },
  {
    icon: Transfer,
    title: "Multiple Method",
    body: "You can send funds in various methods: card, wallet or instant transfer, in the way that suits you.",
  },
];

export function Services() {
  return (
    <section id="services" className="relative scroll-mt-24 py-14 sm:py-20">
      <div className="container-x">
        <Reveal>
          <h2 className="display text-center text-[clamp(1.7rem,2.9vw,2.4rem)] text-white">
            What do we offer?
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-10 sm:grid-cols-3 sm:gap-8">
          {OFFERS.map((offer, index) => {
            const Icon = offer.icon;
            return (
              <Reveal key={offer.title} delay={index * 90}>
                <div className="group flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/[0.08] bg-white/[0.05] text-brand-400 transition duration-300 group-hover:border-brand-400/40 group-hover:bg-brand-500/10">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-[15px] font-semibold tracking-[-0.01em] text-white">
                      {offer.title}
                    </h3>
                    <p className="mt-1.5 max-w-[280px] text-[13px] leading-[1.65] text-dim">
                      {offer.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
