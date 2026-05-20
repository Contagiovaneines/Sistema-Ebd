import type { ReactNode } from "react";
import clsx from "clsx";

export function StatCard({
  title,
  value,
  helper,
  icon,
  tone = "amber",
}: {
  title: string;
  value: string | number;
  helper?: string;
  icon?: ReactNode;
  tone?: "amber" | "green" | "red" | "purple" | "blue";
}) {
  const tones = {
    amber: "text-[#f59e0b]",
    green: "text-[#22c55e]",
    red: "text-[#ef4444]",
    purple: "text-[#a78bfa]",
    blue: "text-[#60a5fa]",
  };

  return (
    <article className="card-hover min-w-0 rounded-xl border border-[#1c2333] bg-[#0d1117]/95 p-3 min-[420px]:p-4">
      <div className="flex min-w-0 items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="break-words text-[11px] font-bold uppercase leading-4 tracking-wide text-[#64748b] min-[420px]:text-xs">{title}</p>
          <strong className="mt-2 block break-words text-[clamp(1.1rem,5vw,1.5rem)] font-extrabold leading-tight text-[#f1f5f9]">{value}</strong>
        </div>
        {icon ? <div className={clsx("shrink-0 rounded-lg bg-[#111827] p-2", tones[tone])}>{icon}</div> : null}
      </div>
      {helper ? <p className="mt-3 break-words text-xs leading-5 text-[#94a3b8] min-[420px]:text-sm">{helper}</p> : null}
    </article>
  );
}
