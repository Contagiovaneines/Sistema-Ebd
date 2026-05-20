import { BookOpenCheck, Building2, ClipboardList, LayoutDashboard, Settings, UserRound, Users } from "lucide-react";
import { NavLink } from "react-router-dom";
import clsx from "clsx";
import { useAuth } from "../../hooks/useAuth";

export function BottomNav() {
  const profile = useAuth().profile;
  const items =
    profile?.role === "diretor" || profile?.role === "ti"
      ? [
          { to: "/director/dashboard", label: "Início", icon: LayoutDashboard },
          { to: "/director/rooms", label: "Salas", icon: Building2 },
          { to: "/attendance", label: "Chamada", icon: ClipboardList },
          { to: "/director/admin", label: "Admin", icon: Settings },
          { to: "/profile", label: "Perfil", icon: UserRound },
        ]
      : [
          { to: "/teacher/dashboard", label: "Início", icon: LayoutDashboard },
          { to: "/teacher/students", label: "Alunos", icon: Users },
          { to: "/attendance", label: "Chamada", icon: BookOpenCheck },
          { to: "/profile", label: "Perfil", icon: UserRound },
        ];

  if (!profile) return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 grid border-t border-[#1c2333] bg-[#07090f]/95 p-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] backdrop-blur md:hidden" style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}>
      {items.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) =>
            clsx(
              "flex min-h-14 flex-col items-center justify-center gap-1 rounded-lg text-[11px] font-bold",
              isActive ? "bg-[var(--primary)] text-[#07090f]" : "text-[#94a3b8]",
            )
          }
        >
          <item.icon size={18} />
          <span>{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
