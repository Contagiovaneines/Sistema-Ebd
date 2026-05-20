import { LogOut, PanelLeftClose, PanelLeftOpen, UserRound } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { appConfig } from "../../lib/config";
import { useAuth } from "../../hooks/useAuth";
import { useAppStore } from "../../stores/appStore";
import { Avatar } from "../ui/Avatar";
import { Tooltip } from "../ui/Tooltip";
import { BrandMark } from "../ui/BrandMark";

export function TopBar() {
  const { profile, logout } = useAuth();
  const { sidebarCollapsed, toggleSidebar, semesterName } = useAppStore();
  const navigate = useNavigate();

  function switchProfile() {
    logout();
    navigate("/login");
  }

  return (
    <header className="sticky top-0 z-30 flex h-16 min-w-0 items-center justify-between gap-2 border-b border-[#1c2333] bg-[#07090f]/90 px-3 backdrop-blur min-[420px]:px-4 md:px-6">
      <div className="flex min-w-0 items-center gap-2 min-[420px]:gap-3">
        <Tooltip label={sidebarCollapsed ? "Expandir menu" : "Recolher menu"}>
          <button
            className="hidden size-10 place-items-center rounded-lg border border-[#1c2333] bg-[#0d1117] text-[#f1f5f9] md:grid"
            onClick={toggleSidebar}
            aria-label="Alternar menu"
          >
            {sidebarCollapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
          </button>
        </Tooltip>
        <BrandMark className="size-10 md:hidden" iconSize={18} />
        <div className="min-w-0">
          <p className="truncate text-sm font-extrabold text-[#f1f5f9]">{appConfig.churchName}</p>
          <p className="text-xs font-semibold text-[#64748b]">{semesterName}</p>
        </div>
      </div>
      {profile ? (
        <div className="flex shrink-0 items-center gap-2 min-[420px]:gap-3">
          <div className="hidden text-right sm:block">
            <p className="text-sm font-bold text-[#f1f5f9]">{profile.name}</p>
            <p className="text-xs capitalize text-[#64748b]">{profile.role}</p>
          </div>
          <button className="flex items-center" onClick={() => navigate("/profile")} title="Meu perfil" aria-label="Meu perfil">
            <Avatar name={profile.name} src={profile.photoUrl} color={profile.role === "professor" ? "#22c55e" : profile.role === "ti" ? "#60a5fa" : "var(--primary)"} />
          </button>
          <button
            className="hidden size-10 place-items-center rounded-lg border border-[#1c2333] bg-[#0d1117] text-[#94a3b8] transition hover:border-[var(--primary)] hover:text-[#f1f5f9] sm:grid"
            onClick={() => navigate("/profile")}
            title="Editar perfil"
            aria-label="Editar perfil"
          >
            <UserRound size={18} />
          </button>
          <button
            className="grid size-10 place-items-center rounded-lg border border-[#1c2333] bg-[#0d1117] text-[#94a3b8] transition hover:border-[var(--primary)] hover:text-[#f1f5f9]"
            onClick={switchProfile}
            title="Trocar perfil"
            aria-label="Trocar perfil"
          >
            <LogOut size={18} />
          </button>
        </div>
      ) : null}
    </header>
  );
}
