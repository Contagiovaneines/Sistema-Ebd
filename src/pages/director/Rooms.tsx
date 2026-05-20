import { useState } from "react";
import { Plus, X } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../../components/ui/Button";
import { Badge } from "../../components/ui/Badge";
import { SparkAreaChart } from "../../components/charts/AreaChart";
import { attendanceRate, getRoomStudents, weeklyMetrics } from "../../lib/demoData";
import { percent } from "../../lib/format";
import { useAppStore } from "../../stores/appStore";

export default function Rooms() {
  const { rooms, addRoom, showNotice } = useAppStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");

  function createRoom() {
    const cleanName = name.trim();
    if (!cleanName) {
      showNotice({
        title: "Nome obrigatório",
        message: "Informe o nome da sala antes de salvar.",
        tone: "warning",
      });
      return;
    }

    addRoom({
      id: `${cleanName.toLowerCase().replace(/\s+/g, "-")}-${Date.now()}`,
      name: cleanName,
      category: category.trim() || "Nova turma",
      color: "#60a5fa",
      active: true,
    });
    setName("");
    setCategory("");
    setModalOpen(false);
    showNotice({
      title: "Sala criada",
      message: `A sala ${cleanName} foi criada em modo demonstração.`,
      tone: "success",
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold">Salas</h1>
          <p className="text-sm text-[#94a3b8]">Gerencie turmas, professores e chamadas.</p>
        </div>
        <Button icon={<Plus size={18} />} onClick={() => setModalOpen(true)}>Criar sala</Button>
      </div>
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {rooms.map((room) => {
          const rate = attendanceRate(room.id);
          const roomStudents = getRoomStudents(room.id);
          const last = weeklyMetrics.at(-1);
          const previous = weeklyMetrics.at(-2);
          const trend = last && previous ? last.presences - previous.presences : 0;

          return (
          <Link key={room.id} to={`/director/rooms/${room.id}`} className="card-hover overflow-hidden rounded-xl border border-[#1c2333] bg-[#0d1117]/95 p-4">
            <div className="mb-3 flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h2 className="text-lg font-extrabold">{room.name}</h2>
                <p className="text-sm text-[#64748b]">{room.category}</p>
              </div>
              <Badge tone="info">{roomStudents.length} alunos</Badge>
            </div>
            <div className="rounded-xl border border-[#1c2333] bg-[#07090f] p-3">
              <div className="mb-2 flex items-center justify-between text-xs font-bold text-[#64748b]">
                <span>Últimas semanas</span>
                <span style={{ color: trend >= 0 ? "#22c55e" : "#ef4444" }}>{trend >= 0 ? "+" : ""}{trend}</span>
              </div>
              <div className="h-24">
                <SparkAreaChart data={weeklyMetrics.slice(-5)} color={room.color} />
              </div>
            </div>
            <div className="mt-4 flex items-end justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase text-[#64748b]">Presença média</p>
                <p className="text-2xl font-extrabold" style={{ color: room.color }}>{percent(rate)}</p>
              </div>
              <p className="text-right text-xs leading-5 text-[#94a3b8]">Última chamada<br /><strong className="text-[#f1f5f9]">{last?.presences || 0} presentes</strong></p>
            </div>
          </Link>
        );
        })}
      </section>

      {modalOpen ? (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-black/70 p-4">
          <section className="w-full max-w-md rounded-xl border border-[#1c2333] bg-[#0d1117] p-5 shadow-2xl">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-extrabold">Criar sala</h2>
              <button className="grid size-9 place-items-center rounded-lg text-[#94a3b8] hover:bg-[#07090f] hover:text-[#f1f5f9]" onClick={() => setModalOpen(false)} aria-label="Fechar modal">
                <X size={18} />
              </button>
            </div>
            <div className="mt-4 grid gap-3">
              <label>
                <span className="mb-2 block text-sm font-bold">Nome</span>
                <input value={name} onChange={(event) => setName(event.target.value)} className="h-11 w-full rounded-lg border border-[#1c2333] bg-[#07090f] px-3 outline-none focus:border-[var(--primary)]" />
              </label>
              <label>
                <span className="mb-2 block text-sm font-bold">Categoria</span>
                <input value={category} onChange={(event) => setCategory(event.target.value)} placeholder="ex: Jovens 18+" className="h-11 w-full rounded-lg border border-[#1c2333] bg-[#07090f] px-3 outline-none focus:border-[var(--primary)]" />
              </label>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setModalOpen(false)}>Cancelar</Button>
              <Button onClick={createRoom}>Salvar</Button>
            </div>
          </section>
        </div>
      ) : null}
    </div>
  );
}
