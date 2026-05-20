export const colors = {
  bg: "#07090f",
  card: "#0d1117",
  border: "#1c2333",
  amber: "#f59e0b",
  green: "#22c55e",
  red: "#ef4444",
  purple: "#a78bfa",
  blue: "#60a5fa",
  text: "#f1f5f9",
  muted: "#64748b",
};

export const appConfig = {
  churchName: import.meta.env.VITE_CHURCH_NAME || "EBD Digital",
  churchShortName: import.meta.env.VITE_CHURCH_SHORT_NAME || "EBD",
  churchLogoUrl: import.meta.env.VITE_CHURCH_LOGO_URL || "",
  churchFaviconUrl: import.meta.env.VITE_CHURCH_FAVICON_URL || "",
  primaryColor: import.meta.env.VITE_PRIMARY_COLOR || colors.amber,
  secondaryColor: import.meta.env.VITE_SECONDARY_COLOR || colors.green,
  churchWhatsapp: import.meta.env.VITE_CHURCH_WHATSAPP || "",
  churchEmail: import.meta.env.VITE_CHURCH_EMAIL || "",
  churchCity: import.meta.env.VITE_CHURCH_CITY || "",
  churchState: import.meta.env.VITE_CHURCH_STATE || "",
  supabaseUrl: import.meta.env.VITE_SUPABASE_URL || "",
  supabaseAnonKey: import.meta.env.VITE_SUPABASE_ANON_KEY || "",
  appEnv: import.meta.env.VITE_APP_ENV || "development",
  appUrl: import.meta.env.VITE_APP_URL || "",
  enableDemoMode: import.meta.env.VITE_ENABLE_DEMO_MODE !== "false",
  defaultCountryCode: import.meta.env.VITE_DEFAULT_COUNTRY_CODE || "55",
  defaultLocale: import.meta.env.VITE_DEFAULT_LOCALE || "pt-BR",
  defaultTimezone: import.meta.env.VITE_DEFAULT_TIMEZONE || "America/Sao_Paulo",
  whatsappAbsenceMessage:
    import.meta.env.VITE_WHATSAPP_ABSENCE_MESSAGE ||
    "Olá [nome], sentimos sua falta na EBD! Esperamos você no próximo domingo. 🙏",
};

export function applyBranding() {
  document.documentElement.style.setProperty("--primary", appConfig.primaryColor);
  document.title = appConfig.churchName;

  if (appConfig.churchFaviconUrl) {
    const favicon = document.querySelector<HTMLLinkElement>("link[rel='icon']") || document.createElement("link");
    favicon.rel = "icon";
    favicon.href = appConfig.churchFaviconUrl;
    document.head.appendChild(favicon);
  }
}
