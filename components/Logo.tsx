import Link from "next/link";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="#home" className={`group flex items-center gap-2.5 ${className}`} aria-label="GreenBank home">
      <span className="grid h-[26px] w-[26px] place-items-center rounded-[8px] bg-brand-500 transition group-hover:bg-brand-400">
        <span className="h-[9px] w-[9px] rounded-full bg-[#05230F]" />
      </span>
      <span className="text-[15px] font-semibold tracking-[-0.01em] text-white">
        Green<span className="text-brand-400">Bank</span>
      </span>
    </Link>
  );
}
