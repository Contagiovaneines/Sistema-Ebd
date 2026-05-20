import { useMemo, useState } from "react";
import { Plus, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { useAuth } from "../../hooks/useAuth";
import { getRoomStudents } from "../../lib/demoData";
import { shortDate, whatsappUrl } from "../../lib/format";

const schema = z.object({
  name: z.string().min(3),
  birthDate: z.string().optional(),
  whatsapp: z.string().min(10),
});

export default function TeacherStudents() {
  const roomId = useAuth().profile?.roomId || "jovens";
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const form = useForm({ resolver: zodResolver(schema), defaultValues: { name: "", birthDate: "", whatsapp: "" } });
  const students = useMemo(() => getRoomStudents(roomId).filter((student) => student.name.toLowerCase().includes(query.toLowerCase())), [query, roomId]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold">Alunos</h1>
          <p className="text-sm text-[#94a3b8]">Cadastro, busca e contato por WhatsApp.</p>
        </div>
        <Button icon={<Plus size={18} />} onClick={() => setOpen(true)}>Adicionar aluno</Button>
      </div>
      <label className="flex h-11 items-center gap-2 rounded-lg border border-[#1c2333] bg-[#0d1117] px-3">
        <Search size={18} className="text-[#64748b]" />
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar aluno" className="w-full bg-transparent outline-none" />
      </label>
      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {students.map((student) => (
          <article key={student.id} className="card-hover rounded-xl border border-[#1c2333] bg-[#0d1117]/95 p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-extrabold">{student.name}</h2>
                <p className="text-sm text-[#64748b]">Nasc. {shortDate(student.birthDate)}</p>
              </div>
              <Badge tone={student.status === "enrolled" ? "success" : "visitor"}>{student.status}</Badge>
            </div>
            <p className="mt-3 text-sm text-[#cbd5e1]">{student.presences} presenças · {student.absences} faltas · bíblia {student.bible}</p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <Button variant="secondary"><Link to={`/students/${student.id}`}>Perfil</Link></Button>
              <Button variant="secondary" onClick={() => window.open(whatsappUrl(student.whatsapp, student.name), "_blank")}>WhatsApp</Button>
            </div>
          </article>
        ))}
      </section>
      {open ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4">
          <form onSubmit={form.handleSubmit(() => setOpen(false))} className="w-full max-w-md rounded-xl border border-[#1c2333] bg-[#0d1117] p-5">
            <h2 className="text-lg font-extrabold">Adicionar aluno</h2>
            <div className="mt-4 space-y-3">
              <input {...form.register("name")} placeholder="Nome" className="h-11 w-full rounded-lg border border-[#1c2333] bg-[#07090f] px-3 outline-none focus:border-[var(--primary)]" />
              <input {...form.register("birthDate")} type="date" className="h-11 w-full rounded-lg border border-[#1c2333] bg-[#07090f] px-3 outline-none focus:border-[var(--primary)]" />
              <input {...form.register("whatsapp")} placeholder="WhatsApp" className="h-11 w-full rounded-lg border border-[#1c2333] bg-[#07090f] px-3 outline-none focus:border-[var(--primary)]" />
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <Button type="button" variant="ghost" onClick={() => setOpen(false)}>Cancelar</Button>
              <Button type="submit">Salvar</Button>
            </div>
          </form>
        </div>
      ) : null}
    </div>
  );
}
