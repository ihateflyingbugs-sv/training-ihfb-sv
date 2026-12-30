/**
 * Configuración centralizada de IHFB Training Portal
 * Única fuente de verdad para URLs y constantes de entorno.
 */
window.IHFB_CONFIG = Object.freeze({
  SUPABASE_URL: "https://tcrzqkdcigiewsxglkjg.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_WEMqrRRUw0X-pGX0ZTe33g_OGg6Z3lx", // Pega aquí tu clave pública anon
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
