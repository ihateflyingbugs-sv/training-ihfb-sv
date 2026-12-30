/**
 * Configuración centralizada de IHFB Training Portal
 * Única fuente de verdad para URLs y constantes de entorno.
 */
window.IHFB_CONFIG = Object.freeze({
  SUPABASE_URL: "https://tcrzqkdcigiewsxglkjg.supabase.co",
  SUPABASE_ANON_KEY: "TU_ANON_KEY_ACTUAL_DE_SUPABASE", // Pega aquí tu clave pública anon
  DEFAULT_ROLE: "Docente",
  VALID_ROLES: Object.freeze([
    "Docente",
    "Tutor",
    "Facilitador",
    "Monitor",
    "Supervisor",
    "Auditor"
  ]),
  REQUEST_TIMEOUT_MS: 15000
});
