// =================================================================================================
// AIDT SCENE BUILDER & DECLARATIVE PRACTICE ENGINE (js/core/aidt-scene-builder.js)
// Catálogo unificado de pantallas en Pantalla Completa (_COMPLETA) y Pantalla Dividida (DIVIDIDA_)
// para Docente y Estudiante. 100 % sin estado compartido (Stateless UI Mold).
// =================================================================================================
window.AIDT_SCENES = {
  CATALOG: {
    // Acceso y Navegación
    LOGIN_AIDT_COMPLETA: 'Inicio de sesión AIDT (Pantalla completa)',
    GOOGLE_CHOOSER_COMPLETA: 'Selector de cuenta Google (Pantalla completa)',
    LISTA_AULAS_DOC_COMPLETA: 'Lista de Aula — Docente (Pantalla completa)',
    LISTA_AULAS_EST_COMPLETA: 'Lista de Aula — Estudiante (Pantalla completa)',
    FINALIZAR_PRACTICA: 'Botón Finalizar práctica + Exploración libre permanente',

    // Plataforma del Docente — Pantalla Completa
    DOCENTE_HOY_COMPLETA: 'Clase de hoy — Docente (Pantalla completa)',
    DOCENTE_LISTA_CLASES_COMPLETA: 'Lista de clases regulares — Docente (Pantalla completa)',
    DOCENTE_REALTIME_COMPLETA: 'Clase regular en tiempo real — Docente (Pantalla completa)',
    DOCENTE_PROGRESO_COMPLETA: 'Mi progreso / Tablero del aula — Docente (Pantalla completa)',
    DOCENTE_PANEL_INDIVIDUAL_COMPLETA: 'Panel individual del estudiante — Docente (Pantalla completa)',
    DOCENTE_TAREAS_COMPLETA: 'Lista de tareas — Docente (Pantalla completa)',
    DOCENTE_INFO_AULA_COMPLETA: 'Información del aula — Docente (Pantalla completa)',
    DOCENTE_ASISTENCIA_COMPLETA: 'Control de asistencia — Docente (Pantalla completa)',

    // Plataforma del Estudiante — Pantalla Completa
    ESTUDIANTE_LISTA_CLASES_COMPLETA: 'Lista de clases regulares — Estudiante (Pantalla completa)',
    ESTUDIANTE_APRENDER_COMPLETA: 'Aprender — Área de estudio Estudiante (Pantalla completa)',
    ESTUDIANTE_TAREAS_COMPLETA: 'Lista de tareas — Estudiante (Pantalla completa)',
    ESTUDIANTE_PROGRESO_COMPLETA: 'Mi progreso — Estudiante (Pantalla completa)',
    ESTUDIANTE_AUTONOMO_COMPLETA: 'Aprendizaje autónomo — Estudiante (Pantalla completa)',
    ESTUDIANTE_FALLOS_COMPLETA: 'Libreta de fallos — Estudiante (Pantalla completa)',

    // Vistas Divididas (Docente + Estudiante lado a lado)
    DIVIDIDA_MODO_CLASE: 'Modo Clase Dividido (Vista docente izquierda + Vista estudiante derecha)',
    DIVIDIDA_MODO_CLASE_PANEL_10: 'Modo Clase Dividido + Detalle por estudiante (10)',
    DIVIDIDA_LISTA_CLASES: 'Visibilidad en vivo (Docente izquierda + Estudiante derecha)',
    DIVIDIDA_REALTIME_SYNC: 'Clase regular en tiempo real (Docente izquierda + Estudiante derecha)',
    DIVIDIDA_PROGRESO_TAREAS: 'Mi progreso Docente (izquierda) + Lista de tareas Estudiante (derecha)'
  },

  // Contenedor dividido anti-distorsión (min-w-0 + altura completa)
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

  // Barra de pestañas y URL independiente para navegador secundario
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

  // Fábrica de Prácticas Aisladas: crea un almacén privado por módulo sin compartir variables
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
