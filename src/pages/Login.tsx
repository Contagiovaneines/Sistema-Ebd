import { useState } from "react";
import { LogIn, Send, ShieldCheck } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "../components/ui/Button";
import { appConfig } from "../lib/config";
import { useAuth } from "../hooks/useAuth";
import { homeForProfile } from "../lib/roles";
import { BrandMark } from "../components/ui/BrandMark";

type Mode = "login" | "register";
const rememberedIdentifierKey = "ebd-digital:remembered-identifier";

export default function Login() {
  const [mode, setMode] = useState<Mode>("login");
  const [identifier, setIdentifier] = useState(() => window.localStorage.getItem(rememberedIdentifierKey) || "");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(() => Boolean(window.localStorage.getItem(rememberedIdentifierKey)));
  const [message, setMessage] = useState("");
  const [request, setRequest] = useState({
    name: "",
    email: "",
    username: "",
    whatsapp: "",
    password: "",
  });
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { login, requestTeacherAccess } = useAuth();

  function submit() {
    setMessage("");
    const result = login(identifier, password);
    if (!result.ok) {
      setMessage(result.message || "Não foi possível entrar.");
      return;
    }
    if (remember) {
      window.localStorage.setItem(rememberedIdentifierKey, identifier.trim());
    } else {
      window.localStorage.removeItem(rememberedIdentifierKey);
    }
    navigate(homeForProfile(result.profile));
  }

  function sendRequest() {
    if (!request.name.trim() || !request.email.trim() || !request.username.trim() || !request.whatsapp.trim() || !request.password.trim()) {
      setMessage("Preencha nome, email, usuário, WhatsApp e senha para solicitar acesso.");
      return;
    }

    const result = requestTeacherAccess(request);
    if (!result.ok) {
      setMessage(result.message || "Não foi possível enviar o cadastro.");
      return;
    }

    setRequest({ name: "", email: "", username: "", whatsapp: "", password: "" });
    setMode("login");
    setMessage("Cadastro enviado. O diretor vai definir sua sala e liberar seu primeiro login.");
  }

  function changeMode(nextMode: Mode) {
    setMode(nextMode);
    setMessage("");
  }

  return (
    <main className="grid min-h-screen place-items-center px-4 py-8">
      <section className="grid w-full max-w-5xl overflow-hidden rounded-xl border border-[#1c2333] bg-[#0d1117] shadow-2xl md:grid-cols-[0.9fr_1.1fr]">
        <aside className="hidden border-r border-[#1c2333] bg-[#07090f] p-8 md:block">
          <BrandMark className="size-12 rounded-xl" iconSize={24} />
          <p className="mt-8 text-sm font-bold text-[var(--primary)]">{appConfig.churchName}</p>
          <h1 className="mt-3 text-4xl font-extrabold leading-tight text-[#f1f5f9]">EBD Digital</h1>
          <p className="mt-4 text-sm leading-6 text-[#94a3b8]">
            Gestão de salas, professores, alunos, chamadas, visitantes e finanças da Escola Bíblica Dominical.
          </p>
          <div className="mt-10 overflow-hidden rounded-xl border border-[#1c2333] bg-[#0d1117]">
            <div className="relative aspect-[4/3]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(245,158,11,0.28),transparent_32%),linear-gradient(145deg,#0d1117_0%,#101827_50%,#07090f_100%)]" />
              <div className="absolute inset-x-8 top-8 h-28 rounded-xl border border-[#1c2333] bg-[#07090f]/80 p-4 shadow-2xl">
                <div className="h-3 w-28 rounded-full bg-[#f1f5f9]/80" />
                <div className="mt-4 grid grid-cols-3 gap-2">
                  <div className="h-12 rounded-lg bg-[var(--primary)]/80" />
                  <div className="h-12 rounded-lg bg-[#60a5fa]/35" />
                  <div className="h-12 rounded-lg bg-[#22c55e]/35" />
                </div>
              </div>
              <div className="absolute bottom-8 left-8 right-8 rounded-xl border border-[#1c2333] bg-[#07090f]/85 p-4">
                <div className="mb-3 h-2 w-20 rounded-full bg-[var(--primary)]" />
                <div className="space-y-2">
                  <div className="h-2 rounded-full bg-[#334155]" />
                  <div className="h-2 w-3/4 rounded-full bg-[#334155]" />
                  <div className="h-2 w-1/2 rounded-full bg-[#334155]" />
                </div>
              </div>
            </div>
          </div>
          {mode === "register" ? (
            <div className="mt-8 rounded-xl border border-[#1c2333] bg-[#0d1117] p-4">
              <div className="flex items-center gap-2 text-sm font-extrabold text-[#f1f5f9]">
                <ShieldCheck size={18} className="text-[#22c55e]" />
                Primeiro acesso protegido
              </div>
              <p className="mt-2 text-sm leading-6 text-[#94a3b8]">
                Professor se cadastra, mas quem define a sala e libera o login é o diretor.
              </p>
            </div>
          ) : null}
        </aside>

        <div className="p-5 sm:p-8">
          <div className="mb-6 md:hidden">
            <BrandMark className="mb-4 size-11 rounded-xl" iconSize={22} />
            <p className="text-sm font-bold text-[var(--primary)]">{appConfig.churchName}</p>
            <h1 className="mt-2 text-3xl font-extrabold text-[#f1f5f9]">EBD Digital</h1>
          </div>

          <div className="relative grid grid-cols-2 rounded-xl bg-[#07090f] p-1">
            <span
              className={`absolute bottom-1 top-1 w-[calc(50%-0.25rem)] rounded-lg bg-[var(--primary)] transition-transform duration-300 ease-out ${
                mode === "register" ? "translate-x-[calc(100%+0.5rem)]" : "translate-x-0"
              }`}
            />
            <button
              className={`relative z-10 min-h-11 rounded-lg text-sm font-extrabold transition-colors duration-300 ${mode === "login" ? "text-[#07090f]" : "text-[#94a3b8] hover:text-[#f1f5f9]"}`}
              onClick={() => changeMode("login")}
            >
              Entrar
            </button>
            <button
              className={`relative z-10 min-h-11 rounded-lg text-sm font-extrabold transition-colors duration-300 ${mode === "register" ? "text-[#07090f]" : "text-[#94a3b8] hover:text-[#f1f5f9]"}`}
              onClick={() => changeMode("register")}
            >
              Cadastro
            </button>
          </div>

          <div className="mt-6">
            <h2 className="text-2xl font-extrabold text-[#f1f5f9]">
              {mode === "login" ? "Acessar sistema" : "Cadastro de professor"}
            </h2>
            <p className="mt-2 text-sm text-[#94a3b8]">
              {mode === "login"
                ? "Use email ou usuário com sua senha."
                : "A sala será definida pelo diretor durante a liberação."}
            </p>
            {mode === "login" ? <p className="mt-2 text-xs text-[#64748b]">Demo: ti, diretor ou ana / 123456</p> : null}
          </div>

          {params.get("expired") ? <p className="mt-4 rounded-lg border border-[#7f1d1d] bg-[#450a0a] p-3 text-sm text-[#fca5a5]">Acesso temporário expirado.</p> : null}
          {message ? <p className="mt-4 rounded-lg border border-[#854d0e] bg-[#422006] p-3 text-sm text-[#fcd34d]">{message}</p> : null}

          {mode === "login" ? (
            <div className="mt-6 space-y-4">
              <label className="block">
                <span className="mb-2 block text-sm font-bold text-[#f1f5f9]">Email ou usuário</span>
                <input
                  value={identifier}
                  onChange={(event) => setIdentifier(event.target.value)}
                  placeholder="ex: ana@ebd.local ou ana"
                  autoComplete="username"
                  className="h-12 w-full rounded-lg border border-[#1c2333] bg-[#07090f] px-3 text-[#f1f5f9] outline-none focus:border-[var(--primary)]"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-bold text-[#f1f5f9]">Senha</span>
                <input
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  type="password"
                  autoComplete="current-password"
                  className="h-12 w-full rounded-lg border border-[#1c2333] bg-[#07090f] px-3 text-[#f1f5f9] outline-none focus:border-[var(--primary)]"
                />
              </label>
              <label className="flex items-center gap-2 text-sm text-[#94a3b8]">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(event) => setRemember(event.target.checked)}
                />
                <span><strong className="text-[#f1f5f9]">Lembrar usuário</strong> neste dispositivo</span>
              </label>
              <Button className="w-full" icon={<LogIn size={18} />} onClick={submit}>
                Entrar
              </Button>
            </div>
          ) : (
            <div className="mt-6 grid gap-3">
              <input
                placeholder="Nome completo"
                value={request.name}
                onChange={(event) => setRequest((state) => ({ ...state, name: event.target.value }))}
                className="h-12 rounded-lg border border-[#1c2333] bg-[#07090f] px-3 outline-none focus:border-[var(--primary)]"
              />
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  placeholder="Email"
                  type="email"
                  value={request.email}
                  onChange={(event) => setRequest((state) => ({ ...state, email: event.target.value }))}
                  autoComplete="email"
                  className="h-12 rounded-lg border border-[#1c2333] bg-[#07090f] px-3 outline-none focus:border-[var(--primary)]"
                />
                <input
                  placeholder="Usuário"
                  value={request.username}
                  onChange={(event) => setRequest((state) => ({ ...state, username: event.target.value }))}
                  autoComplete="username"
                  className="h-12 rounded-lg border border-[#1c2333] bg-[#07090f] px-3 outline-none focus:border-[var(--primary)]"
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  placeholder="WhatsApp"
                  value={request.whatsapp}
                  onChange={(event) => setRequest((state) => ({ ...state, whatsapp: event.target.value }))}
                  className="h-12 rounded-lg border border-[#1c2333] bg-[#07090f] px-3 outline-none focus:border-[var(--primary)]"
                />
                <input
                  placeholder="Senha"
                  type="password"
                  value={request.password}
                  onChange={(event) => setRequest((state) => ({ ...state, password: event.target.value }))}
                  autoComplete="new-password"
                  className="h-12 rounded-lg border border-[#1c2333] bg-[#07090f] px-3 outline-none focus:border-[var(--primary)]"
                />
              </div>
              <div className="rounded-lg border border-[#1c2333] bg-[#07090f] p-3 text-sm leading-6 text-[#94a3b8]">
                <span className="mb-1 flex items-center gap-2 font-bold text-[#f1f5f9]">
                  <ShieldCheck size={16} className="text-[#22c55e]" />
                  Primeiro acesso protegido
                </span>
                Após o envio, o diretor vai revisar seu cadastro, escolher sua sala e liberar o primeiro login.
              </div>
              <Button variant="secondary" icon={<Send size={18} />} onClick={sendRequest}>
                Enviar cadastro para aprovação
              </Button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
