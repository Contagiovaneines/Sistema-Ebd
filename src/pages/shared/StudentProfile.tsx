import { Link, useParams } from "react-router-dom";
import { ArrowLeft, BookOpen, CalendarDays, MessageCircle, NotebookTabs, UserRoundCheck } from "lucide-react";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { StatCard } from "../../components/ui/StatCard";
import { rooms, students, weeklyMetrics } from "../../lib/demoData";
import { shortDate, whatsappUrl } from "../../lib/format";
import { BarChart } from "../../components/charts/BarChart";

export default function StudentProfile() {
  const { studentId } = useParams();
  const student = students.find((item) => item.id === studentId);
  const room = rooms.find((item) => item.id === student?.roomId);

  if (!student) return <p>Aluno não encontrado.</p>;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link to={room ? `/director/rooms/${room.id}` : "/teacher/students"} className="mb-3 inline-flex items-center gap-2 text-sm font-bold text-[var(--primary)]">
            <ArrowLeft size={16} /> Voltar
          </Link>
          <h1 className="text-2xl font-extrabold">{student.name}</h1>
          <p className="text-sm text-[#94a3b8]">{room?.name || "Sala não definida"} · Nasc. {shortDate(student.birthDate)}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge tone={student.status === "enrolled" ? "success" : student.status === "visitor" ? "visitor" : "danger"}>{student.status}</Badge>
          <Button variant="secondary" icon={<MessageCircle size={18} />} onClick={() => window.open(whatsappUrl(student.whatsapp, student.name), "_blank")}>WhatsApp</Button>
        </div>
      </div>

      <section className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Presenças" value={student.presences} icon={<UserRoundCheck size={20} />} tone="green" />
        <StatCard title="Faltas" value={student.absences} icon={<CalendarDays size={20} />} tone={student.absences >= 3 ? "red" : "blue"} />
        <StatCard title="Bíblia" value={student.bible} icon={<BookOpen size={20} />} />
        <StatCard title="Revista" value={student.magazine} icon={<NotebookTabs size={20} />} tone="purple" />
      </section>

      <section className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="min-w-0 overflow-hidden rounded-xl border border-[#1c2333] bg-[#0d1117]/95 p-4">
          <h2 className="mb-4 text-lg font-extrabold">Histórico de presença</h2>
          <BarChart data={weeklyMetrics} />
        </div>
        <div className="rounded-xl border border-[#1c2333] bg-[#0d1117]/95 p-4">
          <h2 className="text-lg font-extrabold">Observações pastorais</h2>
          <p className="mt-3 rounded-lg border border-[#1c2333] bg-[#07090f] p-3 text-sm leading-6 text-[#94a3b8]">
            {student.notes || "Sem observações cadastradas no modo demonstração."}
          </p>
          <div className="mt-4 rounded-lg border border-[#1c2333] bg-[#07090f] p-3">
            <p className="text-sm font-bold text-[#f1f5f9]">Próximo passo sugerido</p>
            <p className="mt-1 text-sm leading-6 text-[#94a3b8]">
              {student.absences >= 3 ? "Enviar mensagem de cuidado e acompanhar no próximo domingo." : "Manter acompanhamento regular da turma."}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
