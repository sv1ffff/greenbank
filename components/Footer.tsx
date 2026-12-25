import Link from "next/link";
import { Logo } from "./Logo";

const COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "Credit cards", href: "#home" },
      { label: "Savings", href: "#services" },
      { label: "Investing", href: "#services" },
      { label: "Card design", href: "#design" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#about" },
      { label: "Our process", href: "#process" },
      { label: "FAQ", href: "#faq" },
      { label: "Contact", href: "#contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.07] pt-12">
      <div className="container-x">
        <div className="grid gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-[280px] text-[13px] leading-[1.7] text-dim">
              Credit cards built around you: instant approval, real-time controls and cashback that
              adds up.
            </p>
          </div>

          {COLUMNS.map((column) => (
            <div key={column.title}>
              <h3 className="text-[12px] uppercase tracking-[0.18em] text-[#7C8B7E]">
                {column.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[13.5px] text-[#B2C0B4] transition hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-3 border-t border-white/[0.07] py-6 text-[12px] text-[#6F7E71] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} GreenBank. All rights reserved.</p>
          <p className="max-w-[420px] sm:text-right">
            GreenBank is a fictional brand created as a design concept. Not a real bank, no real
            cards.
          </p>
        </div>
      </div>
    </footer>
  );
}
