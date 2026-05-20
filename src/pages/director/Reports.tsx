import { useState } from "react";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { rooms, roomFinance, students } from "../../lib/demoData";
import { currency, whatsappUrl } from "../../lib/format";

export default function Reports() {
  const [mode, setMode] = useState<"semester" | "annual">("semester");
  const risk = students.filter((student) => student.absences >= 3);
  const rankings = [
    ["Quem mais teve presença", [...students].sort((a, b) => b.presences - a.presences).slice(0, 5).map((s) => `${s.name} · ${s.presences}`)],
    ["Quem mais trouxe bíblia", [...students].sort((a, b) => b.bible - a.bible).slice(0, 5).map((s) => `${s.name} · ${s.bible}`)],
    ["Quem mais trouxe revista", [...students].sort((a, b) => b.magazine - a.magazine).slice(0, 5).map((s) => `${s.name} · ${s.magazine}`)],
    ["Quem menos faltou", [...students].sort((a, b) => a.absences - b.absences).slice(0, 5).map((s) => `${s.name} · ${s.absences}`)],
    ["Sala com maior oferta/dízimo", rooms.map((room) => ({ room, total: roomFinance(room.id).offering + roomFinance(room.id).tithe })).sort((a, b) => b.total - a.total).map((item) => `${item.room.name} · ${currency(item.total)}`)],
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold">Relatórios e rankings</h1>
          <p className="text-sm text-[#94a3b8]">Resultados por semestre ou acumulado anual.</p>
        </div>
        <div className="grid grid-cols-2 rounded-lg bg-[#0d1117] p-1">
          <button onClick={() => setMode("semester")} className={`h-10 rounded-md px-4 text-sm font-bold ${mode === "semester" ? "bg-[var(--primary)] text-[#07090f]" : "text-[#94a3b8]"}`}>Semestre</button>
          <button onClick={() => setMode("annual")} className={`h-10 rounded-md px-4 text-sm font-bold ${mode === "annual" ? "bg-[var(--primary)] text-[#07090f]" : "text-[#94a3b8]"}`}>Anual</button>
        </div>
      </div>
      <section className="grid gap-4 lg:grid-cols-2">
        {rankings.map(([title, items]) => (
          <article key={title as string} className="rounded-xl border border-[#1c2333] bg-[#0d1117]/95 p-4">
            <h2 className="mb-3 text-lg font-extrabold">{title as string}</h2>
            <ol className="space-y-2">
              {(items as string[]).map((item, index) => (
                <li key={item} className="flex justify-between rounded-lg border border-[#1c2333] bg-[#07090f] p-3">
                  <span>{index + 1}. {item}</span>
                  <Badge tone={index === 0 ? "success" : "neutral"}>{mode === "semester" ? "sem." : "ano"}</Badge>
                </li>
              ))}
            </ol>
          </article>
        ))}
      </section>
      <section className="rounded-xl border border-[#1c2333] bg-[#0d1117]/95 p-4">
        <h2 className="mb-3 text-lg font-extrabold">Alunos em risco</h2>
        <div className="grid gap-3 md:grid-cols-2">
          {risk.map((student) => (
            <div key={student.id} className="flex items-center justify-between rounded-lg border border-[#1c2333] bg-[#07090f] p-3">
              <span>{student.name} · {student.absences} faltas</span>
              <Button variant="secondary" onClick={() => window.open(whatsappUrl(student.whatsapp, student.name), "_blank")}>WhatsApp</Button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
