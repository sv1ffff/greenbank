import { Reveal } from "./Reveal";

const PARTNERS = [
  { name: "upwave", className: "text-[20px] font-semibold tracking-[-0.03em] lowercase" },
  { name: "Petalo", className: "text-[19px] font-normal tracking-[-0.01em]" },
  { name: "Rakuno", className: "text-[17px] font-medium tracking-[0.02em]" },
  { name: "The Meridian Post", className: "font-serif text-[14px] tracking-[0.01em]" },
  { name: "HALO", className: "text-[17px] font-semibold tracking-[0.34em]" },
  { name: "NOVEX", className: "text-[16px] font-semibold tracking-[0.2em]" },
];

export function Logos() {
  return (
    <section aria-label="Partners" className="relative py-12 sm:py-14">
      <div className="container-x">
        <Reveal>
          <ul className="grid grid-cols-3 items-center gap-y-8 text-center sm:grid-cols-6 sm:gap-y-0">
            {PARTNERS.map((partner) => (
              <li key={partner.name}>
                <span
                  className={`select-none text-[#3C4A40] transition-colors duration-300 hover:text-[#5B6D5F] ${partner.className}`}
                >
                  {partner.name}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
