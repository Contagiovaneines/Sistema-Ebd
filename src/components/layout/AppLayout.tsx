import { Outlet } from "react-router-dom";
import clsx from "clsx";
import { BottomNav } from "./BottomNav";
import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";
import { useAppStore } from "../../stores/appStore";
import { NoticeModal } from "../ui/NoticeModal";

export function AppLayout() {
  const collapsed = useAppStore((state) => state.sidebarCollapsed);

  return (
    <div className="min-h-screen bg-transparent">
      <Sidebar />
      <div className={clsx("min-w-0 min-h-screen transition-all", collapsed ? "md:pl-16" : "md:pl-[220px]")}>
        <TopBar />
        <main className="mx-auto w-full min-w-0 max-w-7xl px-3 py-5 pb-safe min-[420px]:px-4 md:px-6 md:py-6">
          <Outlet />
        </main>
      </div>
      <BottomNav />
      <NoticeModal />
    </div>
  );
}
