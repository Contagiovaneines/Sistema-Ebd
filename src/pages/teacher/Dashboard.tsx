import { Cake, ClipboardList, Percent, UserRoundCheck, AlertTriangle } from "lucide-react";
import { Link } from "react-router-dom";
import { AreaChart } from "../../components/charts/AreaChart";
import { Button } from "../../components/ui/Button";
import { StatCard } from "../../components/ui/StatCard";
import { TaskList } from "../../components/ui/TaskList";
import { useAuth } from "../../hooks/useAuth";
import { attendanceRate, getRoomStudents, weeklyMetrics } from "../../lib/demoData";
import { percent, whatsappUrl } from "../../lib/format";

export default function TeacherDashboard() {
  const profile = useAuth().profile;
  const roomId = profile?.roomId || "jovens";
  const students = getRoomStudents(roomId);
  const risk = students.filter((student) => student.absences >= 3);
  const top = [...students].sort((a, b) => b.presences - a.presences).slice(0, 3);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold">Minha sala</h1>
          <p className="text-sm text-[#94a3b8]">Resumo do semestre atual.</p>
        </div>
        <Button icon={<ClipboardList size={18} />}><Link to={`/attendance/${roomId}`}>Fazer Chamada</Link></Button>
      </div>
      <section className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Matriculados" value={students.filter((student) => student.status === "enrolled").length} icon={<UserRoundCheck size={20} />} />
        <StatCard title="Presença" value={percent(attendanceRate(roomId))} icon={<Percent size={20} />} tone="green" />
        <StatCard title="Em risco" value={risk.length} icon={<AlertTriangle size={20} />} tone="red" />
        <StatCard title="Aniversários" value={students.filter((student) => student.birthDate?.slice(5, 7) === "05").length} helper="Mês atual" icon={<Cake size={20} />} tone="blue" />
      </section>
      <TaskList
        title="Minha rotina"
        items={[
          { id: "call", title: "Próxima chamada", description: "Abra a chamada da sua sala e marque P/F/J dos alunos.", tone: "info", action: <Button><Link to={`/attendance/${roomId}`}>Abrir</Link></Button> },
          ...risk.slice(0, 2).map((student) => ({ id: student.id, title: "Aluno em risco", description: `${student.name} está com ${student.absences} faltas.`, tone: "danger" as const, action: <Button variant="secondary" onClick={() => window.open(whatsappUrl(student.whatsapp, student.name), "_blank")}>WhatsApp</Button> })),
          { id: "birthday", title: "Aniversariantes", description: "Confira os alunos do mês e planeje um contato.", tone: "success" },
        ]}
      />
      <section className="min-w-0 overflow-hidden rounded-xl border border-[#1c2333] bg-[#0d1117]/95 p-3 min-[420px]:p-4">
        <h2 className="mb-4 text-lg font-extrabold">Semana a semana</h2>
        <AreaChart data={weeklyMetrics} />
      </section>
      <section className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-[#1c2333] bg-[#0d1117]/95 p-4">
          <h2 className="mb-4 text-lg font-extrabold">Top 3 presença</h2>
          <div className="space-y-3">
            {top.map((student, index) => (
              <div key={student.id} className="rounded-lg border border-[#1c2333] bg-[#07090f] p-3">
                <strong>{["🥇", "🥈", "🥉"][index]} {student.name}</strong>
                <p className="text-sm text-[#94a3b8]">{student.presences} presenças</p>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-xl border border-[#1c2333] bg-[#0d1117]/95 p-4">
          <h2 className="mb-4 text-lg font-extrabold">Alunos em risco</h2>
          <div className="space-y-3">
            {risk.map((student) => (
              <div key={student.id} className="flex items-center justify-between rounded-lg border border-[#1c2333] bg-[#07090f] p-3">
                <span>{student.name} · {student.absences} faltas</span>
                <Button variant="secondary" onClick={() => window.open(whatsappUrl(student.whatsapp, student.name), "_blank")}>WhatsApp</Button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
