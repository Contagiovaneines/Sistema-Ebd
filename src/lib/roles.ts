import type { Profile, Role } from "../types";

export function isPrivilegedRole(role?: Role) {
  return role === "ti" || role === "diretor";
}

export function homeForProfile(profile?: Profile | null) {
  if (!profile) return "/login";
  return isPrivilegedRole(profile.role) ? "/director/dashboard" : "/teacher/dashboard";
}
