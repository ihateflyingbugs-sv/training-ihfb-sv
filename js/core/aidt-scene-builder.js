// =================================================================================================
// AIDT SCENE BUILDER & DECLARATIVE PRACTICE ENGINE (js/core/aidt-scene-builder.js)
// Biblioteca visual pura y motor declarativo para crear prácticas 100% independientes y sin
// distorsión visual en pantallas simples o divididas (Vista Docente + Vista Estudiante).
// =================================================================================================
window.AIDT_SCENES = {
  // Catálogo oficial de escenas visuales disponibles para cualquier práctica (M1–M10+)
  CATALOG: {
    LOGIN_AIDT: 'Pantalla de Inicio de Sesión AIDT (aidt.app)',
    GOOGLE_CHOOSER: 'Selector de Cuenta Institucional Google',
    LISTA_AULAS: 'Lista de Aulas (Selector de año 2026/2025 y tarjetas)',
    DOCENTE_HOY: 'Vista Docente · Clase de hoy',
    DOCENTE_REALTIME: 'Vista Docente · Clase regular en tiempo real (Actividad / Resumen)',
    DOCENTE_PROGRESO: 'Vista Docente · Mi progreso (Tablero, Gráfica, Registro y Modal IA)',
    DOCENTE_LISTA_CLASES: 'Vista Docente · Lista de clases regulares (Visibilidad)',
    DOCENTE_TAREAS: 'Vista Docente · Lista de tareas',
    DOCENTE_INFO_AULA: 'Vista Docente · Información del aula (Temas)',
    DOCENTE_ASISTENCIA: 'Vista Docente · Control de asistencia',
    MODO_CLASE_DIVIDIDO: 'Pantalla Dividida · Modo Clase (Docente + Estudiante)',
    DOCENTE_ESTUDIANTE_TAREAS: 'Pantalla Dividida · Docente + Estudiante (Lista de tareas)'
  },

  // Contenedor dividido anti-distorsión (fuerza min-w-0 y altura completa sin aplastar tablas)
  splitViewport(leftPaneHTML, rightPaneHTML) {
    return `
      <div class="flex-1 h-full grid grid-cols-1 xl:grid-cols-12 gap-2 p-2 bg-[#E2E8F0] overflow-hidden">
        <div class="xl:col-span-6 min-w-0 flex flex-col h-full overflow-hidden rounded-xl border border-slate-300 shadow-sm bg-white relative">
          ${leftPaneHTML}
        </div>
        <div class="xl:col-span-6 min-w-0 flex flex-col h-full overflow-hidden rounded-xl border border-slate-300 shadow-sm bg-white relative">
          ${rightPaneHTML}
        </div>
      </div>
    `;
  },

  // Encabezado uniforme de ventana (Docente o Estudiante)
  paneHeader({ role = 'docente', title = '', badgeRight = '' }) {
    const isStu = role === 'estudiante';
    const bgCls = isStu ? 'bg-[#064E3B]' : 'bg-[#0F172A]';
    const iconCls = isStu ? 'fa-user-graduate text-[#34D399]' : 'fa-chalkboard-user text-[#38BDF8]';
    const label = isStu ? 'Vista de estudiante' : 'Vista de docente';
    return `
      <div class="px-3 py-1 ${bgCls} text-white text-[10px] font-bold flex items-center justify-between shrink-0">
        <span><i class="fa-solid ${iconCls} mr-1"></i>${label}${title ? ` · ${title}` : ''}</span>
        ${badgeRight ? `<span class="opacity-80 font-mono truncate">${badgeRight}</span>` : ''}
      </div>
    `;
  },

  // Barra de pestañas y URL independiente para ventana secundaria
  browserChrome({ tabs = [], activeTab = '', url = '', onSwitchTabFn = '', onCloseTabFn = '', onNewTabFn = '' }) {
    return `
      <div class="bg-[#DFE1E5] px-2 pt-1.5 flex items-end gap-1 border-b border-slate-300 shrink-0 text-[10.5px] select-none">
        ${tabs.map(t => `
          <div onclick="${onSwitchTabFn}('${t.id}')"
               class="px-3 py-1 rounded-t-lg flex items-center gap-1.5 max-w-[170px] transition cursor-pointer ${activeTab === t.id ? 'bg-white text-slate-900 font-bold shadow-2xs' : 'bg-[#CFD3D9] hover:bg-white/70 text-slate-700 font-medium'}">
            <span class="w-3.5 h-3.5 rounded ${t.iconBg || 'bg-[#0B0F17]'} text-white text-[8px] flex items-center justify-center shrink-0">${t.icon || '✦'}</span>
            <span class="truncate">${t.label}</span>
            ${t.closable ? `<button type="button" onclick="event.stopPropagation(); ${onCloseTabFn}('${t.id}')" class="text-slate-400 hover:text-slate-800 text-xs leading-none ml-0.5 cursor-pointer">×</button>` : ''}
          </div>
        `).join('')}
        ${onNewTabFn ? `<button type="button" onclick="${onNewTabFn}()" title="Nueva pestaña (+)" class="w-6 h-6 mb-0.5 rounded-full hover:bg-slate-300/80 text-slate-700 font-bold text-sm flex items-center justify-center transition cursor-pointer shrink-0">+</button>` : ''}
      </div>
      <div class="bg-white px-2.5 py-1 border-b border-slate-200 flex items-center gap-2 text-[10px] shrink-0">
        <div class="flex items-center gap-1.5 text-slate-400 shrink-0">
          <i class="fa-solid fa-arrow-left"></i>
          <i class="fa-solid fa-arrow-right"></i>
          <i class="fa-solid fa-rotate-right"></i>
        </div>
        <div class="flex-1 min-w-0 px-2.5 py-0.5 rounded-full bg-[#F1F3F4] text-slate-700 font-mono flex items-center gap-1.5 truncate">
          <i class="fa-solid fa-lock text-emerald-600 text-[9px] shrink-0"></i>
          <span class="truncate">${url}</span>
        </div>
      </div>
    `;
  },

  // Fábrica de Prácticas Aisladas: crea un gestor de estado privado por módulo sin compartir variables
  createIsolatedPracticeStore(moduleId, initialFactory) {
    const stores = window.__aidtIsolatedStores = window.__aidtIsolatedStores || {};
    return {
      get() {
        if (!stores[moduleId]) stores[moduleId] = initialFactory();
        return stores[moduleId];
      },
      reset() {
        stores[moduleId] = initialFactory();
        return stores[moduleId];
      }
    };
  }
};
