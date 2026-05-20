import { BookOpenCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { BarChart } from "../../components/charts/BarChart";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { useRoom } from "../../hooks/useRoom";
import { getRoomStudents, weeklyMetrics } from "../../lib/demoData";
import { whatsappUrl } from "../../lib/format";

export default function RoomDetail() {
  const room = useRoom();
  const students = room ? getRoomStudents(room.id) : [];

  if (!room) return <p>Sala não encontrada.</p>;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold">{room.name}</h1>
          <p className="text-sm text-[#94a3b8]">{room.category}</p>
        </div>
        <Button icon={<BookOpenCheck size={18} />}>
          <Link to={`/attendance/${room.id}`}>Fazer Chamada</Link>
        </Button>
      </div>
      <section className="rounded-xl border border-[#1c2333] bg-[#0d1117]/95 p-4">
        <div className="mb-4 flex gap-2">
          <Badge>Alunos</Badge>
          <Badge tone="info">Histórico</Badge>
        </div>
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full text-left text-sm">
            <thead className="text-xs uppercase text-[#64748b]">
              <tr>
                <th className="py-3">Nome</th><th>Faltas</th><th>Presenças</th><th>Bíblia</th><th>Revista</th><th>Status</th><th></th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id} className="border-t border-[#1c2333]">
                  <td className="py-3 font-bold"><Link className="text-[var(--primary)]" to={`/students/${student.id}`}>{student.name}</Link></td>
                  <td>{student.absences}</td>
                  <td>{student.presences}</td>
                  <td>{student.bible}</td>
                  <td>{student.magazine}</td>
                  <td><Badge tone={student.status === "enrolled" ? "success" : student.status === "visitor" ? "visitor" : "danger"}>{student.status}</Badge></td>
                  <td><Button variant="ghost" onClick={() => window.open(whatsappUrl(student.whatsapp, student.name), "_blank")}>WhatsApp</Button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="grid gap-3 md:hidden">
          {students.map((student) => (
            <div key={student.id} className="rounded-lg border border-[#1c2333] bg-[#07090f] p-3">
              <div className="flex items-center justify-between"><Link className="font-bold text-[var(--primary)]" to={`/students/${student.id}`}>{student.name}</Link><Badge>{student.status}</Badge></div>
              <p className="mt-2 text-sm text-[#94a3b8]">{student.presences} presenças · {student.absences} faltas · bíblia {student.bible} · revista {student.magazine}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="rounded-xl border border-[#1c2333] bg-[#0d1117]/95 p-4">
        <h2 className="mb-4 text-lg font-extrabold">Histórico semanal</h2>
        <BarChart data={weeklyMetrics} />
      </section>
    </div>
  );
}
