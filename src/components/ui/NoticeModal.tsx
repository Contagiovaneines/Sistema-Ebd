import { AlertTriangle, CheckCircle2, Info, X, XCircle } from "lucide-react";
import { Button } from "./Button";
import { useAppStore } from "../../stores/appStore";

const toneStyle = {
  info: { icon: Info, color: "#60a5fa" },
  success: { icon: CheckCircle2, color: "#22c55e" },
  warning: { icon: AlertTriangle, color: "#f59e0b" },
  danger: { icon: XCircle, color: "#ef4444" },
};

export function NoticeModal() {
  const notice = useAppStore((state) => state.notice);
  const hideNotice = useAppStore((state) => state.hideNotice);

  if (!notice) return null;

  const tone = toneStyle[notice.tone || "info"];
  const Icon = tone.icon;

  return (
    <div className="fixed inset-0 z-[80] grid place-items-center bg-black/70 p-4">
      <section className="w-full max-w-md rounded-xl border border-[#1c2333] bg-[#0d1117] p-5 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div className="flex gap-3">
            <div className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#07090f]" style={{ color: tone.color }}>
              <Icon size={20} />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-[#f1f5f9]">{notice.title}</h2>
              <p className="mt-2 text-sm leading-6 text-[#94a3b8]">{notice.message}</p>
            </div>
          </div>
          <button className="grid size-9 place-items-center rounded-lg text-[#94a3b8] hover:bg-[#07090f] hover:text-[#f1f5f9]" onClick={hideNotice} aria-label="Fechar aviso">
            <X size={18} />
          </button>
        </div>
        <Button className="mt-5 w-full" onClick={hideNotice}>
          Entendi
        </Button>
      </section>
    </div>
  );
}
