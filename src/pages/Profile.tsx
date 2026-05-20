import { useMemo, useState } from "react";
import { Camera, Save } from "lucide-react";
import { Avatar } from "../components/ui/Avatar";
import { Button } from "../components/ui/Button";
import { useAuth } from "../hooks/useAuth";
import { useAppStore } from "../stores/appStore";
import type { AvailabilitySlot } from "../types";

const weekDays = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado", "Domingo"];

function defaultAvailability(): AvailabilitySlot[] {
  return weekDays.map((day) => ({ day, enabled: false, start: "19:00", end: "20:00" }));
}

export default function Profile() {
  const { profile, updateProfile } = useAuth();
  const showNotice = useAppStore((state) => state.showNotice);
  const initialAvailability = useMemo(() => profile?.availability?.length ? profile.availability : defaultAvailability(), [profile]);
  const [form, setForm] = useState({
    name: profile?.name || "",
    email: profile?.email || "",
    username: profile?.username || "",
    whatsapp: profile?.whatsapp || "",
    photoUrl: profile?.photoUrl || "",
    address: profile?.address || "",
    bio: profile?.bio || "",
    availability: initialAvailability,
  });

  if (!profile) return null;

  function setAvailability(index: number, changes: Partial<AvailabilitySlot>) {
    setForm((state) => ({
      ...state,
      availability: state.availability.map((slot, slotIndex) => slotIndex === index ? { ...slot, ...changes } : slot),
    }));
  }

  function save() {
    if (!profile) return;

    if (!form.name.trim() || !form.email.trim() || !form.username.trim()) {
      showNotice({
        title: "Dados obrigatórios",
        message: "Nome, email e usuário são obrigatórios.",
        tone: "warning",
      });
      return;
    }

    const result = updateProfile(profile.id, {
      name: form.name.trim(),
      email: form.email.trim(),
      username: form.username.trim(),
      whatsapp: form.whatsapp.trim(),
      photoUrl: form.photoUrl.trim(),
      address: form.address.trim(),
      bio: form.bio.trim(),
      availability: form.availability,
    });

    showNotice({
      title: result.ok ? "Perfil atualizado" : "Não foi possível salvar",
      message: result.message || "Suas informações foram salvas com sucesso.",
      tone: result.ok ? "success" : "warning",
    });
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold">Meu perfil</h1>
        <p className="text-sm text-[#94a3b8]">Atualize seus dados pessoais, foto e horários disponíveis para reunião.</p>
      </div>

      <section className="grid gap-4 lg:grid-cols-[320px_1fr]">
        <aside className="rounded-xl border border-[#1c2333] bg-[#0d1117]/95 p-4">
          <div className="flex flex-col items-center text-center">
            <Avatar name={form.name || profile.name} src={form.photoUrl} color={profile.role === "professor" ? "#22c55e" : "var(--primary)"} className="size-24 text-3xl" />
            <h2 className="mt-4 text-xl font-extrabold">{form.name || profile.name}</h2>
            <p className="text-sm capitalize text-[#94a3b8]">{profile.role}</p>
          </div>
          <label className="mt-5 block">
            <span className="mb-2 flex items-center gap-2 text-sm font-bold"><Camera size={16} /> Foto de perfil</span>
            <input
              value={form.photoUrl}
              onChange={(event) => setForm((state) => ({ ...state, photoUrl: event.target.value }))}
              placeholder="URL da imagem"
              className="h-11 w-full rounded-lg border border-[#1c2333] bg-[#07090f] px-3 outline-none focus:border-[var(--primary)]"
            />
          </label>
          <p className="mt-3 text-xs leading-5 text-[#64748b]">No modo demo, use uma URL de imagem. Na integração real, isso deve virar upload no Supabase Storage.</p>
        </aside>

        <section className="space-y-4">
          <div className="rounded-xl border border-[#1c2333] bg-[#0d1117]/95 p-4">
            <h2 className="text-lg font-extrabold">Dados pessoais</h2>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <label>
                <span className="mb-2 block text-sm font-bold">Nome</span>
                <input value={form.name} onChange={(event) => setForm((state) => ({ ...state, name: event.target.value }))} className="h-11 w-full rounded-lg border border-[#1c2333] bg-[#07090f] px-3 outline-none focus:border-[var(--primary)]" />
              </label>
              <label>
                <span className="mb-2 block text-sm font-bold">WhatsApp</span>
                <input value={form.whatsapp} onChange={(event) => setForm((state) => ({ ...state, whatsapp: event.target.value }))} className="h-11 w-full rounded-lg border border-[#1c2333] bg-[#07090f] px-3 outline-none focus:border-[var(--primary)]" />
              </label>
              <label>
                <span className="mb-2 block text-sm font-bold">Email</span>
                <input value={form.email} onChange={(event) => setForm((state) => ({ ...state, email: event.target.value }))} className="h-11 w-full rounded-lg border border-[#1c2333] bg-[#07090f] px-3 outline-none focus:border-[var(--primary)]" />
              </label>
              <label>
                <span className="mb-2 block text-sm font-bold">Usuário</span>
                <input value={form.username} onChange={(event) => setForm((state) => ({ ...state, username: event.target.value }))} className="h-11 w-full rounded-lg border border-[#1c2333] bg-[#07090f] px-3 outline-none focus:border-[var(--primary)]" />
              </label>
            </div>
            <label className="mt-3 block">
              <span className="mb-2 block text-sm font-bold">Endereço</span>
              <input value={form.address} onChange={(event) => setForm((state) => ({ ...state, address: event.target.value }))} className="h-11 w-full rounded-lg border border-[#1c2333] bg-[#07090f] px-3 outline-none focus:border-[var(--primary)]" />
            </label>
            <label className="mt-3 block">
              <span className="mb-2 block text-sm font-bold">Bio</span>
              <textarea value={form.bio} onChange={(event) => setForm((state) => ({ ...state, bio: event.target.value }))} rows={4} className="w-full rounded-lg border border-[#1c2333] bg-[#07090f] px-3 py-3 outline-none focus:border-[var(--primary)]" />
            </label>
          </div>

          <div className="rounded-xl border border-[#1c2333] bg-[#0d1117]/95 p-4">
            <h2 className="text-lg font-extrabold">Disponibilidade para reunião</h2>
            <p className="mt-1 text-sm text-[#94a3b8]">O diretor pode usar esses dias e horários para marcar conversas com professores.</p>
            <div className="mt-4 grid gap-3">
              {form.availability.map((slot, index) => (
                <div key={slot.day} className="grid gap-3 rounded-lg border border-[#1c2333] bg-[#07090f] p-3 md:grid-cols-[140px_1fr_1fr] md:items-center">
                  <label className="flex items-center gap-2 text-sm font-bold">
                    <input type="checkbox" checked={slot.enabled} onChange={(event) => setAvailability(index, { enabled: event.target.checked })} />
                    {slot.day}
                  </label>
                  <input type="time" value={slot.start} disabled={!slot.enabled} onChange={(event) => setAvailability(index, { start: event.target.value })} className="h-11 rounded-lg border border-[#1c2333] bg-[#0d1117] px-3 outline-none focus:border-[var(--primary)] disabled:opacity-40" />
                  <input type="time" value={slot.end} disabled={!slot.enabled} onChange={(event) => setAvailability(index, { end: event.target.value })} className="h-11 rounded-lg border border-[#1c2333] bg-[#0d1117] px-3 outline-none focus:border-[var(--primary)] disabled:opacity-40" />
                </div>
              ))}
            </div>
          </div>

          <Button className="w-full md:w-auto" icon={<Save size={18} />} onClick={save}>Salvar perfil</Button>
        </section>
      </section>
    </div>
  );
}
