import { BarChart3, BookOpenCheck, Building2, ClipboardList, LayoutDashboard, Settings, UserRound, Users, WalletCards } from "lucide-react";
import { NavLink } from "react-router-dom";
import clsx from "clsx";
import { useAuth } from "../../hooks/useAuth";
import { useAppStore } from "../../stores/appStore";
import type { Role } from "../../types";
import { BrandMark } from "../ui/BrandMark";

const directorItems = [
  { to: "/director/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/director/rooms", label: "Salas", icon: Building2 },
  { to: "/attendance", label: "Chamada", icon: ClipboardList },
  { to: "/director/reports", label: "Relatórios", icon: BarChart3 },
  { to: "/director/finance", label: "Finanças", icon: WalletCards },
  { to: "/director/admin", label: "Admin", icon: Settings },
  { to: "/profile", label: "Perfil", icon: UserRound },
];

const teacherItems = [
  { to: "/teacher/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/teacher/students", label: "Alunos", icon: Users },
  { to: "/attendance", label: "Chamada", icon: BookOpenCheck },
  { to: "/profile", label: "Perfil", icon: UserRound },
];

function itemsFor(role?: Role) {
  if (role === "diretor" || role === "ti") return directorItems;
  return teacherItems;
}

export function Sidebar() {
  const profile = useAuth().profile;
  const collapsed = useAppStore((state) => state.sidebarCollapsed);
  const items = itemsFor(profile?.role);

  return (
    <aside
      className={clsx(
        "fixed left-0 top-0 z-40 hidden h-screen border-r border-[#1c2333] bg-[#07090f] transition-all md:block",
        collapsed ? "w-16 px-2 py-4" : "w-[220px] p-3",
      )}
    >
      <div className={clsx("mb-6 flex h-11 items-center overflow-hidden", collapsed ? "justify-center" : "gap-3 rounded-lg px-2")}>
        <BrandMark className={collapsed ? "size-10" : "size-9"} />
        {!collapsed ? <strong className="whitespace-nowrap text-[#f1f5f9]">EBD Digital</strong> : null}
      </div>
      <nav className="space-y-2">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            title={collapsed ? item.label : undefined}
            className={({ isActive }) =>
              clsx(
                "flex h-11 items-center rounded-lg text-sm font-bold transition",
                collapsed ? "justify-center px-0" : "gap-3 px-3",
                isActive ? "bg-[var(--primary)] text-[#07090f]" : "text-[#94a3b8] hover:bg-[#0d1117] hover:text-[#f1f5f9]",
              )
            }
          >
            <item.icon size={18} className="shrink-0" />
            {!collapsed ? <span>{item.label}</span> : null}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
