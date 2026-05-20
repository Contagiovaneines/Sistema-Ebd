import { AlertTriangle, Coins, Percent, UserRoundCheck, UsersRound } from "lucide-react";
import { Link } from "react-router-dom";
import { AreaChart } from "../../components/charts/AreaChart";
import { PieChart } from "../../components/charts/PieChart";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { StatCard } from "../../components/ui/StatCard";
import { TaskList } from "../../components/ui/TaskList";
import { attendanceRate, profiles, roomFinance, rooms, students, weeklyMetrics } from "../../lib/demoData";
import { currency, percent, whatsappUrl } from "../../lib/format";

export default function DirectorDashboard() {
  const enrolled = students.filter((student) => student.status === "enrolled").length;
  const risk = students.filter((student) => student.absences >= 3);
  const pendingTeachers = profiles.filter((profile) => profile.role === "professor" && !profile.loginApproved);
  const finance = rooms.reduce((acc, room) => {
    const item = roomFinance(room.id);
    return acc + item.offering + item.tithe;
  }, 0);
  const pieData = rooms.map((room) => ({ name: room.name, value: students.filter((student) => student.roomId === room.id).length, color: room.color }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#f1f5f9]">Dashboard geral</h1>
        <p className="text-sm text-[#94a3b8]">Visão consolidada das salas, presença, visitantes e finanças.</p>
      </div>
      <section className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 lg:grid-cols-5">
        <StatCard title="Matriculados" value={enrolled} helper="Alunos ativos" icon={<UserRoundCheck size={20} />} />
        <StatCard title="Presença média" value={percent(attendanceRate())} helper="Semestre atual" icon={<Percent size={20} />} tone="green" />
        <StatCard title="Finanças" value={currency(finance)} helper="Ofertas + dízimos" icon={<Coins size={20} />} tone="blue" />
        <StatCard title="Visitantes" value={weeklyMetrics.at(-1)?.visitors || 0} helper="Último domingo" icon={<UsersRound size={20} />} tone="purple" />
        <StatCard title="Em risco" value={risk.length} helper="3+ faltas" icon={<AlertTriangle size={20} />} tone="red" />
      </section>

      <TaskList
        title="Pendências do diretor"
        items={[
          ...pendingTeachers.map((teacher) => ({
            id: `teacher-${teacher.id}`,
            title: "Professor aguardando liberação",
            description: `${teacher.name} precisa ter uma sala definida para acessar o sistema.`,
            tone: "warning" as const,
            action: <Link className="text-sm font-bold text-[var(--primary)]" to="/director/admin">Abrir admin</Link>,
          })),
          ...risk.slice(0, 2).map((student) => ({
            id: `risk-${student.id}`,
            title: "Aluno em risco",
            description: `${student.name} está com ${student.absences} faltas no semestre.`,
            tone: "danger" as const,
            action: <Button variant="secondary" onClick={() => window.open(whatsappUrl(student.whatsapp, student.name), "_blank")}>WhatsApp</Button>,
          })),
          {
            id: "attendance-check",
            title: "Conferir chamadas da semana",
            description: "Revise salas que ainda podem estar sem chamada antes do fechamento semanal.",
            tone: "info" as const,
            action: <Link className="text-sm font-bold text-[var(--primary)]" to="/attendance">Fazer chamada</Link>,
          },
        ]}
      />

      <section className="grid gap-4 lg:grid-cols-[1.4fr_0.8fr]">
        <div className="min-w-0 overflow-hidden rounded-xl border border-[#1c2333] bg-[#0d1117]/95 p-3 min-[420px]:p-4">
          <h2 className="mb-4 text-lg font-extrabold">Presença semanal geral</h2>
          <AreaChart data={weeklyMetrics} />
        </div>
        <div className="min-w-0 overflow-hidden rounded-xl border border-[#1c2333] bg-[#0d1117]/95 p-3 min-[420px]:p-4">
          <h2 className="mb-4 text-lg font-extrabold">Distribuição por sala</h2>
          <PieChart data={pieData} />
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <div className="min-w-0 rounded-xl border border-[#1c2333] bg-[#0d1117]/95 p-3 min-[420px]:p-4">
          <h2 className="mb-4 text-lg font-extrabold">Ranking de salas</h2>
          <div className="space-y-3">
            {rooms
              .map((room) => ({ ...room, rate: attendanceRate(room.id) }))
              .sort((a, b) => b.rate - a.rate)
              .map((room, index) => (
                <Link to={`/director/rooms/${room.id}`} key={room.id} className="flex min-w-0 items-center justify-between gap-3 rounded-lg border border-[#1c2333] bg-[#07090f] p-3">
                  <div className="min-w-0">
                    <p className="font-bold">{index + 1}. {room.name}</p>
                    <p className="text-sm text-[#64748b]">{room.category}</p>
                  </div>
                  <Badge tone="success">{percent(room.rate)}</Badge>
                </Link>
              ))}
          </div>
        </div>
        <div className="min-w-0 rounded-xl border border-[#1c2333] bg-[#0d1117]/95 p-3 min-[420px]:p-4">
          <h2 className="mb-4 text-lg font-extrabold">Alunos em risco</h2>
          <div className="space-y-3">
            {risk.map((student) => (
              <div key={student.id} className="flex min-w-0 flex-wrap items-center justify-between gap-3 rounded-lg border border-[#1c2333] bg-[#07090f] p-3">
                <div className="min-w-0">
                  <p className="font-bold">{student.name}</p>
                  <p className="text-sm text-[#ef4444]">{student.absences} faltas no semestre</p>
                </div>
                <Button variant="secondary" onClick={() => window.open(whatsappUrl(student.whatsapp, student.name), "_blank")}>
                  WhatsApp
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
