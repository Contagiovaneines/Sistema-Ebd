import { AlertTriangle, CheckCircle2, Info } from "lucide-react";
import type { ReactNode } from "react";

export function TaskList({
  title,
  items,
}: {
  title: string;
  items: { id: string; title: string; description: string; tone?: "info" | "warning" | "danger" | "success"; action?: ReactNode }[];
}) {
  const icons = {
    info: <Info size={17} className="text-[#60a5fa]" />,
    warning: <AlertTriangle size={17} className="text-[#f59e0b]" />,
    danger: <AlertTriangle size={17} className="text-[#ef4444]" />,
    success: <CheckCircle2 size={17} className="text-[#22c55e]" />,
  };

  return (
    <section className="rounded-xl border border-[#1c2333] bg-[#0d1117]/95 p-3 min-[420px]:p-4">
      <h2 className="mb-4 text-lg font-extrabold">{title}</h2>
      <div className="space-y-3">
        {items.length ? (
          items.map((item) => (
            <div key={item.id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#1c2333] bg-[#07090f] p-3">
              <div className="flex min-w-0 gap-3">
                <div className="mt-0.5 shrink-0">{icons[item.tone || "info"]}</div>
                <div className="min-w-0">
                  <p className="font-bold text-[#f1f5f9]">{item.title}</p>
                  <p className="text-sm leading-5 text-[#94a3b8]">{item.description}</p>
                </div>
              </div>
              {item.action}
            </div>
          ))
        ) : (
          <p className="rounded-lg border border-[#1c2333] bg-[#07090f] p-3 text-sm text-[#94a3b8]">Nada pendente por enquanto.</p>
        )}
      </div>
    </section>
  );
}
