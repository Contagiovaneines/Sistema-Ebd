import { useEffect, useMemo, useState } from "react";
import { format } from "date-fns";
import { ChevronDown, Save, UserPlus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../components/ui/Button";
import { useAuth } from "../../hooks/useAuth";
import { useRoom } from "../../hooks/useRoom";
import { getRoomStudents, rooms } from "../../lib/demoData";
import { useAppStore } from "../../stores/appStore";
import type { AttendanceRecordDraft, AttendanceStatus, VisitorDraft } from "../../types";
import { isPrivilegedRole } from "../../lib/roles";

const statusTone = {
  P: "border-[#14532d] bg-[#052e16]",
  F: "border-[#7f1d1d] bg-[#450a0a]",
  J: "border-[#1e3a8a] bg-[#0b1738]",
};

function emptyRecords(roomStudents: ReturnType<typeof getRoomStudents>) {
  return Object.fromEntries(
    roomStudents.map((student) => [
      student.id,
      { studentId: student.id, broughtBible: false, broughtMagazine: false },
    ]),
  );
}

export default function Attendance() {
  const { profile } = useAuth();
  const navigate = useNavigate();
  const routeRoom = useRoom();
  const teacherRoom = rooms.find((item) => item.id === profile?.roomId);
  const canPickRoom = isPrivilegedRole(profile?.role);
  const room = canPickRoom ? routeRoom || rooms[0] : teacherRoom;

  useEffect(() => {
    if (!room) return;
    if (routeRoom?.id !== room.id) {
      navigate(`/attendance/${room.id}`, { replace: true });
    }
  }, [navigate, room, routeRoom?.id]);

  if (!room) return <p>Sala não encontrada.</p>;

  return <AttendanceForm key={room.id} room={room} isDirector={canPickRoom} />;
}

function AttendanceForm({ room, isDirector }: { room: (typeof rooms)[number]; isDirector: boolean }) {
  const navigate = useNavigate();
  const showNotice = useAppStore((state) => state.showNotice);
  const students = useMemo(() => getRoomStudents(room.id), [room.id]);
  const [date, setDate] = useState(format(new Date(), "yyyy-MM-dd"));
  const [records, setRecords] = useState<Record<string, AttendanceRecordDraft>>(() => emptyRecords(students));
  const [visitorsOpen, setVisitorsOpen] = useState(true);
  const [visitors, setVisitors] = useState<VisitorDraft[]>([]);
  const [offering, setOffering] = useState("0");
  const [tithe, setTithe] = useState("0");

  const counts = Object.values(records).reduce(
    (acc, record) => {
      if (record.status) acc[record.status] += 1;
      return acc;
    },
    { P: 0, F: 0, J: 0 },
  );

  function mark(studentId: string, status: AttendanceStatus) {
    setRecords((state) => ({
      ...state,
      [studentId]: {
        ...state[studentId],
        status,
        broughtBible: status === "P" ? state[studentId].broughtBible : false,
        broughtMagazine: status === "P" ? state[studentId].broughtMagazine : false,
      },
    }));
  }

  function toggle(studentId: string, key: "broughtBible" | "broughtMagazine") {
    setRecords((state) => ({ ...state, [studentId]: { ...state[studentId], [key]: !state[studentId][key] } }));
  }

  function addVisitor() {
    setVisitors((state) => [...state, { id: crypto.randomUUID(), name: "", whatsapp: "" }]);
  }

  function markAllPresent() {
    setRecords(
      Object.fromEntries(
        students.map((student) => [
          student.id,
          { studentId: student.id, status: "P" as AttendanceStatus, broughtBible: false, broughtMagazine: false },
        ]),
      ),
    );
  }

  function convertVisitor(visitor: VisitorDraft) {
    if (!visitor.name.trim()) {
      showNotice({ title: "Nome obrigatório", message: "Informe o nome do visitante antes de convertê-lo em aluno.", tone: "warning" });
      return;
    }
    showNotice({
      title: "Visitante pronto para cadastro",
      message: `${visitor.name} será enviado para o cadastro de alunos da sala ${room.name} na integração real. No modo demo, o fluxo está sinalizado.`,
      tone: "success",
    });
  }

  function save() {
    showNotice({
      title: "Chamada salva",
      message: `Modo demonstração: ${counts.P} presentes, ${counts.F} faltas e ${counts.J} justificados em ${room.name}.`,
      tone: "success",
    });
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold">Chamada · {room.name}</h1>
          <p className="text-sm text-[#94a3b8]">Marque presença, materiais, visitantes, ofertas e dízimos.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {isDirector ? (
            <select
              className="h-11 rounded-lg border border-[#1c2333] bg-[#0d1117] px-3 text-[#f1f5f9] outline-none focus:border-[var(--primary)]"
              value={room.id}
              onChange={(event) => navigate(`/attendance/${event.target.value}`)}
              aria-label="Selecionar sala"
            >
              {rooms.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          ) : null}
          <input
            className="h-11 rounded-lg border border-[#1c2333] bg-[#0d1117] px-3 text-[#f1f5f9] outline-none focus:border-[var(--primary)]"
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
          />
          <Button variant="secondary" onClick={markAllPresent}>Marcar todos P</Button>
        </div>
      </div>

      <section className="grid grid-cols-4 gap-2 rounded-xl border border-[#1c2333] bg-[#0d1117]/95 p-3 text-center">
        <div><strong className="block text-xl text-[#22c55e]">{counts.P}</strong><span className="text-xs text-[#94a3b8]">Presentes</span></div>
        <div><strong className="block text-xl text-[#ef4444]">{counts.F}</strong><span className="text-xs text-[#94a3b8]">Faltas</span></div>
        <div><strong className="block text-xl text-[#60a5fa]">{counts.J}</strong><span className="text-xs text-[#94a3b8]">Just.</span></div>
        <div><strong className="block text-xl">{students.length}</strong><span className="text-xs text-[#94a3b8]">Total</span></div>
      </section>

      <section className="grid gap-3">
        {students.map((student) => {
          const record = records[student.id];
          return (
            <article key={student.id} className={`rounded-xl border bg-[#0d1117]/95 p-3 ${record.status ? statusTone[record.status] : "border-[#1c2333]"}`}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="font-extrabold">{student.name}</h2>
                  <p className="text-sm text-[#94a3b8]">{student.status === "visitor" ? "Visitante recorrente" : "Matriculado"}</p>
                </div>
                <div className="grid w-full grid-cols-3 gap-2 min-[420px]:w-auto">
                  {(["P", "F", "J"] as AttendanceStatus[]).map((status) => (
                    <button key={status} onClick={() => mark(student.id, status)} className={`h-11 min-w-14 rounded-lg border text-lg font-extrabold ${record.status === status ? "border-[var(--primary)] bg-[var(--primary)] text-[#07090f]" : "border-[#334155] bg-[#07090f]"}`}>
                      {status}
                    </button>
                  ))}
                </div>
              </div>
              {record.status === "P" ? (
                <div className="mt-3 flex flex-wrap gap-3 text-sm font-semibold text-[#cbd5e1]">
                  <label className="flex items-center gap-2"><input type="checkbox" checked={record.broughtBible} onChange={() => toggle(student.id, "broughtBible")} /> trouxe bíblia?</label>
                  <label className="flex items-center gap-2"><input type="checkbox" checked={record.broughtMagazine} onChange={() => toggle(student.id, "broughtMagazine")} /> trouxe revista?</label>
                </div>
              ) : null}
            </article>
          );
        })}
      </section>

      <section className="rounded-xl border border-[#1c2333] bg-[#0d1117]/95 p-4">
        <button className="flex w-full items-center justify-between text-left font-extrabold" onClick={() => setVisitorsOpen((value) => !value)}>
          Visitantes <ChevronDown size={18} />
        </button>
        {visitorsOpen ? (
          <div className="mt-4 space-y-3">
            {visitors.map((visitor) => (
              <div key={visitor.id} className="grid gap-2 md:grid-cols-[1fr_1fr_auto]">
                <input placeholder="Nome" value={visitor.name} onChange={(event) => setVisitors((state) => state.map((item) => item.id === visitor.id ? { ...item, name: event.target.value } : item))} className="h-11 rounded-lg border border-[#1c2333] bg-[#07090f] px-3 outline-none focus:border-[var(--primary)]" />
                <input placeholder="WhatsApp" value={visitor.whatsapp} onChange={(event) => setVisitors((state) => state.map((item) => item.id === visitor.id ? { ...item, whatsapp: event.target.value } : item))} className="h-11 rounded-lg border border-[#1c2333] bg-[#07090f] px-3 outline-none focus:border-[var(--primary)]" />
                <Button variant="secondary" onClick={() => convertVisitor(visitor)}>Virar aluno</Button>
              </div>
            ))}
            <Button variant="secondary" icon={<UserPlus size={18} />} onClick={addVisitor}>Adicionar visitante</Button>
          </div>
        ) : null}
      </section>

      <section className="grid gap-3 rounded-xl border border-[#1c2333] bg-[#0d1117]/95 p-4 md:grid-cols-2">
        <label><span className="mb-2 block text-sm font-bold">Oferta</span><input value={offering} onChange={(event) => setOffering(event.target.value)} type="number" className="h-11 w-full rounded-lg border border-[#1c2333] bg-[#07090f] px-3 outline-none focus:border-[var(--primary)]" /></label>
        <label><span className="mb-2 block text-sm font-bold">Dízimo</span><input value={tithe} onChange={(event) => setTithe(event.target.value)} type="number" className="h-11 w-full rounded-lg border border-[#1c2333] bg-[#07090f] px-3 outline-none focus:border-[var(--primary)]" /></label>
      </section>

      <div className="sticky bottom-20 z-30 md:static">
        <Button className="w-full md:w-auto" icon={<Save size={18} />} onClick={save}>Salvar chamada</Button>
      </div>
    </div>
  );
}
