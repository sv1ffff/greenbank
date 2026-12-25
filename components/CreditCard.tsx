import { Contactless, QrMark } from "./icons";

type Variant = "dark" | "green" | "light";

const VARIANTS: Record<
  Variant,
  {
    shell: string;
    label: string;
    number: string;
    small: string;
    value: string;
    mark: string;
    icon: string;
  }
> = {
  dark: {
    shell:
      "border-white/25 bg-[linear-gradient(135deg,rgba(163,182,166,0.62)_0%,rgba(84,105,92,0.68)_34%,rgba(28,43,34,0.92)_100%)] text-white shadow-[0_36px_70px_-28px_rgba(0,0,0,0.95)] backdrop-blur-xl",
    label: "text-white/60",
    number: "text-white",
    small: "text-white/50",
    value: "text-white",
    mark: "bg-white",
    icon: "text-white/85",
  },
  green: {
    shell:
      "border-white/30 bg-[linear-gradient(135deg,#5BE47D_0%,#2FCB5B_46%,#128C3C_100%)] text-white shadow-[0_36px_70px_-28px_rgba(6,60,25,0.9)]",
    label: "text-white/75",
    number: "text-white",
    small: "text-white/70",
    value: "text-white",
    mark: "bg-white",
    icon: "text-white/90",
  },
  light: {
    shell:
      "border-black/10 bg-[linear-gradient(135deg,#FFFFFF_0%,#EFF5F0_52%,#D8E4DA_100%)] text-[#0A0F0C] shadow-[0_36px_70px_-28px_rgba(0,0,0,0.85)]",
    label: "text-black/45",
    number: "text-[#0A0F0C]",
    small: "text-black/45",
    value: "text-[#0A0F0C]",
    mark: "bg-[#0A0F0C]",
    icon: "text-black/55",
  },
};

export function CreditCard({
  variant = "dark",
  className = "",
  number = "1602 0911 2019 2021",
  holder = "ALEX MORGAN",
  expiry = "05/28",
}: {
  variant?: Variant;
  className?: string;
  number?: string;
  holder?: string;
  expiry?: string;
}) {
  const v = VARIANTS[variant];

  return (
    <div
      className={`relative aspect-[1.6/1] w-full overflow-hidden rounded-[4.5cqw] border p-[6.4%] [container-type:inline-size] ${v.shell} ${className}`}
    >
      <div className="flex items-start justify-between">
        <span className="flex items-center">
          <span className={`block h-[4.3cqw] w-[4.3cqw] rounded-full ${v.mark} opacity-95`} />
          <span className={`-ml-[1.5cqw] block h-[4.3cqw] w-[4.3cqw] rounded-full ${v.mark} opacity-95`} />
        </span>
        <Contactless className={`h-[5.6cqw] w-[5.6cqw] ${v.icon}`} />
      </div>

      <div className={`mt-[8%] text-[2.7cqw] font-medium ${v.label}`}>Credit Card</div>
      <div className={`mt-[1.5%] text-[4.5cqw] font-semibold tracking-[0.06em] ${v.number}`}>
        {number}
      </div>

      <div className="absolute inset-x-[6.4%] bottom-[6.4%] flex items-end justify-between">
        <div className="flex gap-[5cqw]">
          <div>
            <div className={`text-[1.9cqw] uppercase tracking-[0.16em] ${v.small}`}>Card Holder</div>
            <div className={`mt-[0.4cqw] text-[2.9cqw] font-medium tracking-[0.02em] ${v.value}`}>
              {holder}
            </div>
          </div>
          <div>
            <div className={`text-[1.9cqw] uppercase tracking-[0.16em] ${v.small}`}>Valid Thru</div>
            <div className={`mt-[0.4cqw] text-[2.9cqw] font-medium tracking-[0.02em] ${v.value}`}>
              {expiry}
            </div>
          </div>
        </div>
        <QrMark className={`h-[7cqw] w-[7cqw] ${v.value}`} />
      </div>
    </div>
  );
}
