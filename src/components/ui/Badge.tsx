import clsx from "clsx";
import type { ReactNode } from "react";

export function Badge({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "neutral" | "success" | "warning" | "danger" | "info" | "visitor";
}) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-bold",
        tone === "neutral" && "border-[#334155] bg-[#111827] text-[#cbd5e1]",
        tone === "success" && "border-[#14532d] bg-[#052e16] text-[#86efac]",
        tone === "warning" && "border-[#854d0e] bg-[#422006] text-[#fcd34d]",
        tone === "danger" && "border-[#7f1d1d] bg-[#450a0a] text-[#fca5a5]",
        tone === "info" && "border-[#1e3a8a] bg-[#0b1738] text-[#93c5fd]",
        tone === "visitor" && "border-[#5b21b6] bg-[#241044] text-[#c4b5fd]",
      )}
    >
      {children}
    </span>
  );
}
