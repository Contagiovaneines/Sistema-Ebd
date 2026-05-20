import { useState } from "react";
import { CalendarPlus, History, Palette, RefreshCw, UserCheck, UserCog } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { Badge } from "../../components/ui/Badge";
import { auditLogs, meetingRequests, rooms } from "../../lib/demoData";
import { appConfig } from "../../lib/config";
import { useAuth } from "../../hooks/useAuth";
import { useAppStore } from "../../stores/appStore";

export default function Admin() {
  const [active, setActive] = useState(true);
  const [selectedRooms, setSelectedRooms] = useState<Record<string, string>>({});
  const [brand, setBrand] = useState({ churchName: appConfig.churchName, primaryColor: appConfig.primaryColor, logoUrl: "" });
  const [substitute, setSubstitute] = useState({
    name: "",
    email: "",
    username: "",
    whatsapp: "",
    password: "",
    roomId: rooms[0]?.id || "",
    tempAccessExpiresAt: "",
  });
  const { profile, profiles, approveProfile, createSubstituteAccess } = useAuth();
  const isTi = profile?.role === "ti";
  const showNotice = useAppStore((state) => state.showNotice);
  const teachers = profiles.filter((profile) => profile.role === "professor");
  const pendingTeachers = teachers.filter((profile) => !profile.loginApproved);

  function releaseTeacher(profileId: string) {
    const roomId = selectedRooms[profileId];
    if (!roomId) {
      showNotice({
        title: "Escolha uma sala",
        message: "Para liberar o professor, primeiro selecione qual sala ele vai assumir.",
        tone: "warning",
      });
      return;
    }

    approveProfile(profileId, roomId);
    showNotice({
      title: "Login liberado",
      message: "O professor já pode entrar no sistema e verá apenas a sala definida pelo diretor.",
      tone: "success",
    });
  }

  function releaseSubstitute() {
    if (!substitute.name.trim() || !substitute.email.trim() || !substitute.username.trim() || !substitute.password.trim()) {
      showNotice({
        title: "Dados incompletos",
        message: "Informe nome, email, usuário e senha para criar o acesso temporário.",
        tone: "warning",
      });
      return;
    }

    const result = createSubstituteAccess(substitute);
    if (!result.ok) {
      showNotice({ title: "Não foi possível liberar", message: result.message || "Revise os dados do substituto.", tone: "warning" });
      return;
    }

    showNotice({
      title: "Acesso temporário liberado",
      message: `Usuário: ${substitute.username}. Senha definida no cadastro. Envie esses dados ao substituto com segurança.`,
      tone: "success",
    });
    setSubstitute({ name: "", email: "", username: "", whatsapp: "", password: "", roomId: rooms[0]?.id || "", tempAccessExpiresAt: "" });
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold">Administração</h1>
        <p className="text-sm text-[#94a3b8]">Professores, substitutos e ciclo do semestre.</p>
      </div>

      <section className="rounded-xl border border-[#1c2333] bg-[#0d1117]/95 p-4">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-extrabold"><UserCheck size={18} /> Liberação de primeiro acesso</h2>
        {pendingTeachers.length ? (
          <div className="grid gap-3">
            {pendingTeachers.map((teacher) => (
              <div key={teacher.id} className="grid gap-3 rounded-lg border border-[#854d0e] bg-[#422006]/55 p-3 lg:grid-cols-[1fr_220px_auto] lg:items-center">
                <div>
                  <strong>{teacher.name}</strong>
                  <p className="text-sm text-[#fcd34d]">{teacher.email} · {teacher.whatsapp}</p>
                  <p className="mt-1 text-xs text-[#fbbf24]">Aguardando o diretor definir a sala.</p>
                </div>
                <select
                  value={selectedRooms[teacher.id] || ""}
                  onChange={(event) => setSelectedRooms((state) => ({ ...state, [teacher.id]: event.target.value }))}
                  className="h-11 rounded-lg border border-[#1c2333] bg-[#07090f] px-3 outline-none focus:border-[var(--primary)]"
                >
                  <option value="">Selecionar sala</option>
                  {rooms.map((room) => (
                    <option key={room.id} value={room.id}>
                      {room.name}
                    </option>
                  ))}
                </select>
                <Button onClick={() => releaseTeacher(teacher.id)}>Liberar login</Button>
              </div>
            ))}
          </div>
        ) : (
          <p className="rounded-lg border border-[#1c2333] bg-[#07090f] p-3 text-sm text-[#94a3b8]">Nenhum professor aguardando liberação.</p>
        )}
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        {isTi ? (
          <article className="rounded-xl border border-[#1c2333] bg-[#0d1117]/95 p-4">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-extrabold"><Palette size={18} /> Configurações white-label</h2>
            <div className="grid gap-3">
              <input value={brand.churchName} onChange={(event) => setBrand((state) => ({ ...state, churchName: event.target.value }))} placeholder="Nome da igreja" className="h-11 rounded-lg border border-[#1c2333] bg-[#07090f] px-3 outline-none focus:border-[var(--primary)]" />
              <input value={brand.primaryColor} onChange={(event) => setBrand((state) => ({ ...state, primaryColor: event.target.value }))} placeholder="#f59e0b" className="h-11 rounded-lg border border-[#1c2333] bg-[#07090f] px-3 outline-none focus:border-[var(--primary)]" />
              <input value={brand.logoUrl} onChange={(event) => setBrand((state) => ({ ...state, logoUrl: event.target.value }))} placeholder="URL do logo" className="h-11 rounded-lg border border-[#1c2333] bg-[#07090f] px-3 outline-none focus:border-[var(--primary)]" />
              <Button
                onClick={() =>
                  showNotice({
                    title: "Configurações salvas",
                    message: "No modo demo, as configurações foram simuladas. Em produção, serão salvas por igreja/tenant.",
                    tone: "success",
                  })
                }
              >
                Salvar aparência
              </Button>
            </div>
          </article>
        ) : null}

        <article className="rounded-xl border border-[#1c2333] bg-[#0d1117]/95 p-4">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-extrabold"><CalendarPlus size={18} /> Reuniões com professores</h2>
          <div className="space-y-3">
            {meetingRequests.map((meeting) => {
              const teacher = profiles.find((profile) => profile.id === meeting.teacherId);
              return (
                <div key={meeting.id} className="rounded-lg border border-[#1c2333] bg-[#07090f] p-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-bold">{teacher?.name || "Professor"}</p>
                      <p className="text-sm text-[#94a3b8]">{meeting.subject}</p>
                      <p className="mt-1 text-xs text-[#64748b]">{meeting.date} às {meeting.time}</p>
                    </div>
                    <Badge tone={meeting.status === "scheduled" ? "success" : "warning"}>{meeting.status}</Badge>
                  </div>
                </div>
              );
            })}
            <Button variant="secondary" onClick={() => showNotice({ title: "Nova reunião", message: "Na próxima etapa, este botão abrirá um modal usando a disponibilidade do perfil do professor.", tone: "info" })}>Marcar reunião</Button>
          </div>
        </article>

        <article className="rounded-xl border border-[#1c2333] bg-[#0d1117]/95 p-4">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-extrabold"><UserCog size={18} /> Professores por sala</h2>
          <div className="space-y-3">
            {rooms.map((room) => {
              const teacher = teachers.find((profile) => profile.id === room.teacherId || profile.roomId === room.id);
              return (
                <div key={room.id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#1c2333] bg-[#07090f] p-3">
                  <div>
                    <strong>{room.name}</strong>
                    <p className="text-sm text-[#94a3b8]">{teacher ? `${teacher.name} · ${teacher.email}` : "Sem professor"}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {teacher ? <Badge tone={teacher.loginApproved ? "success" : "warning"}>{teacher.loginApproved ? "Liberado" : "Pendente"}</Badge> : null}
                    <Button
                      variant="secondary"
                      onClick={() =>
                        showNotice({
                          title: "Trocar professor",
                          message: "Este fluxo está preparado para a integração com Supabase. Na próxima etapa, ele abrirá um modal para escolher o novo professor da sala.",
                          tone: "info",
                        })
                      }
                    >
                      Trocar Professor
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </article>
        <article className="rounded-xl border border-[#1c2333] bg-[#0d1117]/95 p-4">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-extrabold"><CalendarPlus size={18} /> Acesso temporário</h2>
          <div className="grid gap-3">
            <input value={substitute.name} onChange={(event) => setSubstitute((state) => ({ ...state, name: event.target.value }))} placeholder="Nome do substituto" className="h-11 rounded-lg border border-[#1c2333] bg-[#07090f] px-3 outline-none focus:border-[var(--primary)]" />
            <div className="grid gap-3 md:grid-cols-2">
              <input value={substitute.email} onChange={(event) => setSubstitute((state) => ({ ...state, email: event.target.value }))} placeholder="Email" type="email" className="h-11 rounded-lg border border-[#1c2333] bg-[#07090f] px-3 outline-none focus:border-[var(--primary)]" />
              <input value={substitute.username} onChange={(event) => setSubstitute((state) => ({ ...state, username: event.target.value }))} placeholder="Usuário" className="h-11 rounded-lg border border-[#1c2333] bg-[#07090f] px-3 outline-none focus:border-[var(--primary)]" />
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              <input value={substitute.whatsapp} onChange={(event) => setSubstitute((state) => ({ ...state, whatsapp: event.target.value }))} placeholder="WhatsApp" className="h-11 rounded-lg border border-[#1c2333] bg-[#07090f] px-3 outline-none focus:border-[var(--primary)]" />
              <input value={substitute.password} onChange={(event) => setSubstitute((state) => ({ ...state, password: event.target.value }))} placeholder="Senha temporária" type="password" className="h-11 rounded-lg border border-[#1c2333] bg-[#07090f] px-3 outline-none focus:border-[var(--primary)]" />
            </div>
            <select value={substitute.roomId} onChange={(event) => setSubstitute((state) => ({ ...state, roomId: event.target.value }))} className="h-11 rounded-lg border border-[#1c2333] bg-[#07090f] px-3 outline-none focus:border-[var(--primary)]">{rooms.map((room) => <option key={room.id} value={room.id}>{room.name}</option>)}</select>
            <input value={substitute.tempAccessExpiresAt} onChange={(event) => setSubstitute((state) => ({ ...state, tempAccessExpiresAt: event.target.value }))} type="datetime-local" className="h-11 rounded-lg border border-[#1c2333] bg-[#07090f] px-3 outline-none focus:border-[var(--primary)]" />
            <Button onClick={releaseSubstitute}>Liberar acesso</Button>
          </div>
        </article>
      </section>

      {isTi ? (
        <section className="rounded-xl border border-[#1c2333] bg-[#0d1117]/95 p-4">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-extrabold"><History size={18} /> Auditoria recente</h2>
          <div className="grid gap-3 md:grid-cols-3">
            {auditLogs.map((log) => (
              <div key={log.id} className="rounded-lg border border-[#1c2333] bg-[#07090f] p-3">
                <p className="font-bold">{log.action}</p>
                <p className="mt-1 text-sm text-[#94a3b8]">{log.actor} · {log.target}</p>
                <p className="mt-2 text-xs text-[#64748b]">{new Date(log.createdAt).toLocaleString("pt-BR")}</p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <section className="rounded-xl border border-[#1c2333] bg-[#0d1117]/95 p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold">Semestre</h2>
            <p className="text-sm text-[#94a3b8]">Encerrar salva snapshot histórico e zera painéis ativos dos professores.</p>
          </div>
          <Badge tone={active ? "success" : "danger"}>{active ? "Ativo" : "Encerrado"}</Badge>
        </div>
        <div className="mt-4 flex gap-2">
          <Button icon={<RefreshCw size={18} />} onClick={() => setActive(true)}>Iniciar semestre</Button>
          <Button variant="danger" onClick={() => setActive(false)}>Encerrar semestre</Button>
        </div>
      </section>
    </div>
  );
}
