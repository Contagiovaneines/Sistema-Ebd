import { create } from "zustand";
import type { Room } from "../types";
import { activeSemester, rooms } from "../lib/demoData";

type AppState = {
  sidebarCollapsed: boolean;
  rooms: Room[];
  semesterName: string;
  notice: { title: string; message: string; tone?: "info" | "success" | "warning" | "danger" } | null;
  toggleSidebar: () => void;
  addRoom: (room: Room) => void;
  showNotice: (notice: NonNullable<AppState["notice"]>) => void;
  hideNotice: () => void;
};

export const useAppStore = create<AppState>((set) => ({
  sidebarCollapsed: false,
  rooms,
  semesterName: activeSemester.name,
  notice: null,
  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  addRoom: (room) => set((state) => ({ rooms: [room, ...state.rooms] })),
  showNotice: (notice) => set({ notice }),
  hideNotice: () => set({ notice: null }),
}));
