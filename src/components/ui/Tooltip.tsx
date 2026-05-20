import type { ReactNode } from "react";

export function Tooltip({ label, children }: { label: string; children: ReactNode }) {
  return (
    <span className="group relative inline-flex">
      {children}
      <span className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 hidden -translate-x-1/2 whitespace-nowrap rounded-md border border-[#1c2333] bg-[#0d1117] px-2 py-1 text-xs text-[#f1f5f9] shadow-xl group-hover:block">
        {label}
      </span>
    </span>
  );
}
