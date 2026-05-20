import { create } from "zustand";
import { profiles as demoProfiles } from "../lib/demoData";
import type { Profile } from "../types";

type AuthResult = { ok: boolean; message?: string; profile?: Profile };
type TeacherRequest = Pick<Profile, "name" | "whatsapp" | "email" | "username"> & {
  password: string;
};
type SubstituteRequest = Pick<Profile, "name" | "whatsapp" | "email" | "username" | "roomId" | "tempAccessExpiresAt"> & {
  password: string;
};

type AuthState = {
  profile: Profile | null;
  profiles: Profile[];
  login: (identifier: string, password: string) => AuthResult;
  requestTeacherAccess: (teacher: TeacherRequest) => AuthResult;
  createSubstituteAccess: (substitute: SubstituteRequest) => AuthResult;
  approveProfile: (profileId: string, roomId: string) => void;
  updateProfile: (profileId: string, changes: Partial<Profile>) => AuthResult;
  setProfile: (profile: Profile | null) => void;
  logout: () => void;
};

function normalize(value: string) {
  return value.trim().toLowerCase();
}

export const useAuthStore = create<AuthState>((set, get) => ({
  profile: null,
  profiles: demoProfiles,
  login: (identifier, password) => {
    const normalizedIdentifier = normalize(identifier);
    const profile = get().profiles.find(
      (item) => normalize(item.email) === normalizedIdentifier || normalize(item.username) === normalizedIdentifier,
    );

    if (!profile || profile.demoPassword !== password) {
      return { ok: false, message: "Email/usuário ou senha inválidos." };
    }

    if (profile.role === "substituto" && profile.tempAccessExpiresAt && new Date(profile.tempAccessExpiresAt) < new Date()) {
      return { ok: false, message: "Seu acesso temporário expirou." };
    }

    if (profile.role === "professor" && !profile.loginApproved) {
      return { ok: false, message: "Seu acesso ainda precisa ser liberado pelo diretor." };
    }

    if (profile.role === "professor" && !profile.roomId) {
      return { ok: false, message: "Seu acesso foi liberado, mas ainda falta o diretor vincular uma sala." };
    }

    set({ profile });
    return { ok: true, profile };
  },
  requestTeacherAccess: (teacher) => {
    const email = normalize(teacher.email);
    const username = normalize(teacher.username);
    const exists = get().profiles.some((profile) => normalize(profile.email) === email);
    const usernameExists = get().profiles.some((profile) => normalize(profile.username) === username);

    if (exists) {
      return { ok: false, message: "Este email já está cadastrado. Cada usuário precisa ter um email único." };
    }

    if (usernameExists) {
      return { ok: false, message: "Este usuário já está em uso. Escolha outro." };
    }

    const profile: Profile = {
      id: crypto.randomUUID(),
      name: teacher.name,
      role: "professor",
      email,
      username,
      whatsapp: teacher.whatsapp,
      loginApproved: false,
      requestedAt: new Date().toISOString(),
      demoPassword: teacher.password,
    };
    set((state) => ({ profiles: [...state.profiles, profile] }));
    return { ok: true };
  },
  createSubstituteAccess: (substitute) => {
    const email = normalize(substitute.email);
    const username = normalize(substitute.username);
    const exists = get().profiles.some((profile) => normalize(profile.email) === email);
    const usernameExists = get().profiles.some((profile) => normalize(profile.username) === username);

    if (exists) return { ok: false, message: "Este email já está cadastrado." };
    if (usernameExists) return { ok: false, message: "Este usuário já está em uso." };
    if (!substitute.roomId) return { ok: false, message: "Selecione uma sala para o substituto." };
    if (!substitute.tempAccessExpiresAt) return { ok: false, message: "Informe a data de expiração do acesso." };

    const profile: Profile = {
      id: crypto.randomUUID(),
      name: substitute.name,
      role: "substituto",
      email,
      username,
      whatsapp: substitute.whatsapp,
      roomId: substitute.roomId,
      tempAccessExpiresAt: substitute.tempAccessExpiresAt,
      loginApproved: true,
      demoPassword: substitute.password,
      requestedAt: new Date().toISOString(),
    };
    set((state) => ({ profiles: [...state.profiles, profile] }));
    return { ok: true, profile };
  },
  approveProfile: (profileId, roomId) => {
    set((state) => ({
      profiles: state.profiles.map((profile) =>
        profile.id === profileId ? { ...profile, roomId, loginApproved: true } : profile,
      ),
    }));
  },
  updateProfile: (profileId, changes) => {
    const email = changes.email ? normalize(changes.email) : undefined;
    const username = changes.username ? normalize(changes.username) : undefined;

    if (email && get().profiles.some((profile) => profile.id !== profileId && normalize(profile.email) === email)) {
      return { ok: false, message: "Este email já está cadastrado para outro usuário." };
    }

    if (username && get().profiles.some((profile) => profile.id !== profileId && normalize(profile.username) === username)) {
      return { ok: false, message: "Este usuário já está cadastrado para outra pessoa." };
    }

    let updatedProfile: Profile | undefined;
    set((state) => ({
      profiles: state.profiles.map((profile) => {
        if (profile.id !== profileId) return profile;
        updatedProfile = { ...profile, ...changes, email: email || profile.email, username: username || profile.username };
        return updatedProfile;
      }),
      profile:
        state.profile?.id === profileId
          ? { ...state.profile, ...changes, email: email || state.profile.email, username: username || state.profile.username }
          : state.profile,
    }));

    return { ok: true, profile: updatedProfile };
  },
  setProfile: (profile) => set({ profile }),
  logout: () => set({ profile: null }),
}));
