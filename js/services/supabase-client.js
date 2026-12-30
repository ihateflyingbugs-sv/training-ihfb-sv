/**
 * Cliente único y estricto para Supabase (IHFB Training Portal)
 * - Sin fallos silenciosos.
 * - Sin headers manuales inconsistentes.
 * - Timeout y formato de respuesta estandarizado.
 */
(function (global) {
  "use strict";

  const cfg = global.IHFB_CONFIG;
  if (!cfg || !cfg.SUPABASE_URL || !cfg.SUPABASE_ANON_KEY) {
    throw new Error("IHFB_CONFIG no está cargado antes de supabase-client.js");
  }

  let _client = null;

  function getClient() {
    if (!_client) {
      if (!global.supabase || typeof global.supabase.createClient !== "function") {
        throw new Error("El SDK de Supabase (@supabase/supabase-js) no está cargado.");
      }
      _client = global.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true
        }
      });
    }
    return _client;
  }

  /**
   * Obtiene la sesión real verificada por Supabase Auth.
   */
  async function getSession() {
    try {
      const { data, error } = await getClient().auth.getSession();
      if (error) {
        return { ok: false, status: 401, code: error.name || "AUTH_ERROR", message: error.message };
      }
      return { ok: true, data: data?.session || null };
    } catch (err) {
      return { ok: false, status: 0, code: "NETWORK_ERROR", message: err?.message || "Error al verificar sesión." };
    }
  }

  /**
   * Llamada centralizada a funciones RPC en PostgreSQL.
   * Nunca oculta errores; siempre devuelve { ok, data | message }.
   */
  async function callRpc(fnName, params = {}) {
    const sessionRes = await getSession();
    const token = sessionRes.ok && sessionRes.data?.access_token
      ? sessionRes.data.access_token
      : cfg.SUPABASE_ANON_KEY;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), cfg.REQUEST_TIMEOUT_MS);

    try {
      const res = await fetch(`${cfg.SUPABASE_URL}/rest/v1/rpc/${encodeURIComponent(fnName)}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "apikey": cfg.SUPABASE_ANON_KEY,
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(params),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      const text = await res.text();
      let payload = null;
      if (text) {
        try { payload = JSON.parse(text); } catch { payload = text; }
      }

      if (!res.ok) {
        const msg = (payload && typeof payload === "object" && (payload.message || payload.error || payload.details))
          ? `${payload.message || payload.error}${payload.details ? " (" + payload.details + ")" : ""}`
          : `Error HTTP ${res.status} en ${fnName}`;
        console.error(`[IHFB API] RPC ${fnName} falló (${res.status}):`, payload);
        return {
          ok: false,
          status: res.status,
          code: (payload && payload.code) || `HTTP_${res.status}`,
          message: msg
        };
      }

      return { ok: true, status: res.status, data: payload };
    } catch (err) {
      clearTimeout(timeoutId);
      const isTimeout = err && err.name === "AbortError";
      const message = isTimeout
        ? `Tiempo de espera agotado al conectar con el servidor (${fnName}).`
        : (err?.message || "No se pudo conectar con Supabase.");
      console.error(`[IHFB API] Excepción en RPC ${fnName}:`, err);
      return {
        ok: false,
        status: 0,
        code: isTimeout ? "TIMEOUT" : "NETWORK_ERROR",
        message
      };
    }
  }

  /**
   * API de dominio (contratos exactos con tus funciones RPC en Supabase)
   */
  const IHFB_API = {
    client: getClient,
    getSession,

    getAllAdminPortalData() {
      return callRpc("get_all_admin_portal_data", {});
    },

    saveModuleProgressAtomic(payload) {
      return callRpc("save_module_progress_atomic", payload);
    },

    syncUserProfileAndMigrateRole(payload) {
      return callRpc("sync_user_profile_and_migrate_role", payload);
    }
  };

  global.IHFB_API = IHFB_API;
})(window);
