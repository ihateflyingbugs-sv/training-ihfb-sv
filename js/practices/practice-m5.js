// =================================================================================================
// CONFIGURACIÓN EDITABLE DE ADMINISTRADOR — PRÁCTICA 5 (M5)
// Plan (24) + 25 Capturas Oficiales M5 (151654..154935) · 100% Aislada (m5Store)
// =================================================================================================
window.__aidtPracticeConfigs = window.__aidtPracticeConfigs || {};
window.__aidtPracticeConfigs.M5 = {
  id: 'M5',
  title: 'Monitoreo y Métricas del Aula',
  steps: [
    { id: 1, instruccion: 'Inicia sesión en la plataforma.', revisionDefault: 'Haz clic en "Iniciar sesión con Google".', isDone: () => m5IsolatedState.step > 1 },
    { id: 2, instruccion: 'En la ventana de selección, elige la cuenta institucional para acceder a la plataforma.', revisionDefault: 'Elige tu cuenta institucional para acceder a la plataforma.', isDone: () => m5IsolatedState.step > 2 },
    { id: 3, instruccion: 'Ingresa al aula 6A Clase de Lenguaje.', revisionDefault: 'Ingresa al aula "6A Clase de Lenguaje".', isDone: () => m5IsolatedState.step > 3 },
    { id: 4, instruccion: 'Inicia la clase « (2) Las tablas de doble entrada»', revisionDefault: 'En "Clase de hoy", haz clic en el botón "Iniciar clase".', isDone: () => m5IsolatedState.step > 4 },
    { id: 5, instruccion: 'Ingresa al Modo Clase y confirma su activación.', revisionDefault: 'Haz clic en el botón "Modo Clase" y confirma para abrir la vista de monitoreo.', isDone: () => m5IsolatedState.step >= 6 },
    { id: 6, instruccion: 'Abrir la herramienta «Detalle por estudiante».', revisionDefault: 'Abre la herramienta "Detalle por estudiante" en la vista del docente.', isDone: () => m5IsolatedState.step >= 6 && m5IsolatedState.detailPanelOpen },
    { id: 7, instruccion: 'En la vista de estudiante, inicia sesión e ingresa al aula 6A Clase de Lenguaje y a la clase «(2) Las tablas de doble entrada» para comprobar su estado «activo».', revisionDefault: 'Inicia sesión en la Vista de estudiante para comprobar que el estado de Carlos Aguilar aparece activo (Verde).', isDone: () => m5IsolatedState.step >= 6 && m5IsolatedState.stuEnteredClass2Active },
    { id: 8, instruccion: 'Abre una nueva pestaña (+) en el navegador de la Vista de estudiante para comprobar el cambio de estado «activo pero en otras pestañas».', revisionDefault: 'Abre una nueva pestaña (+) en el navegador del estudiante para comprobar que su estado cambia a Anaranjado.', isDone: () => m5IsolatedState.step >= 6 && m5IsolatedState.stuOpenedNewTabOrange },
    { id: 9, instruccion: 'Regresa a la pestaña de la plataforma en el navegador del estudiante para comprobar que vuelve a Verde.', revisionDefault: 'Regresa a la pestaña de la plataforma en el navegador del estudiante para verificar que su estado vuelve a Verde.', isDone: () => m5IsolatedState.step >= 6 && m5IsolatedState.stuReturnedPlatformGreen },
    { id: 10, instruccion: 'Cierra la sesión del estudiante desde su navegador para verificar que su estado cambia a Rojo.', revisionDefault: 'Cierra la sesión en la Vista de estudiante para comprobar que su indicador cambia a Rojo (Desconectado).', isDone: () => m5IsolatedState.step >= 6 && m5IsolatedState.stuLoggedOutRed },
    { id: 11, instruccion: 'Dirígete a «Clase regular en tiempo real». Abre «Resumen de aprendizaje» en la etapa “Repaso y anticipación” y haz clic sobre el nombre del estudiante con más respuestas incorrectas (×).', revisionDefault: 'Antes de ir a «Mi progreso», abre «Resumen de aprendizaje» y haz clic en el estudiante con más respuestas incorrectas.', isDone: () => m5IsolatedState.step >= 6 && m5IsolatedState.valeriaSelectedInResumen },
    { id: 12, instruccion: 'Dirígete a «Mi progreso», ubica la sección «Estado de aprendizaje por unidad» verifica la clase (2) Las tablas de doble entrada, en la etapa de «Repaso y anticipación», envía el aprendizaje personalizado en la fecha que elijas.', revisionDefault: 'En "Mi progreso", ve a "Estado de aprendizaje por unidad" → Clase (2) "Repaso y aprendizaje" y presiona "Enviar aprendizaje personalizado".', isDone: () => m5IsolatedState.step >= 6 && m5IsolatedState.aiPersonalizedSent },
    { id: 13, instruccion: 'En Vista de estudiante, haz clic en el aprendizaje personalizado que asignaste.', revisionDefault: 'Revisa la lista de tareas en la vista de estudiante y haz clic en la tarea con fecha asignada.', isDone: () => m5IsolatedState.step >= 6 && m5IsolatedState.stuClickedAssignedTask },
    { id: 14, instruccion: 'Abre el panel de control individual de Escobar Mejía, Valeria Sofía.', revisionDefault: 'Abre el panel de Escobar Mejía, Valeria Sofía desde cualquiera de las vistas disponibles en el tablero de la clase.', isDone: () => m5IsolatedState.step >= 6 && m5IsolatedState.valeriaDashboardOpened },
    { id: 15, instruccion: 'Haz clic en «Finalizar práctica».', revisionDefault: 'Haz clic en el botón "Finalizar práctica" para registrar tu avance.', isDone: () => isPracticeAt100('M5') }
  ]
};

// =================================================================================================
// ALMACÉN DE ESTADO 100% PRIVADO DE M5 (m5Store — CERO CRUCE CON M1–M4)
// =================================================================================================
function createInitialM5IsolatedState() {
  return {
    step: 1,
    activeClassId: '6A-lang',
    classroomYear: '2026',
    activeNav: 'hoy',
    sidebarCollapsed: false,
    classDropdownOpen: false,
    confirmModalOpen: false,
    docBrowserTab: 'portal', // 'portal' | 'modo_clase'
    inClassMode: false,
    detailPanelOpen: false,
    profDropdownOpen: false,
    subView: 'actividad', // 'actividad' | 'resumen'
    selectedSlide: 1,
    rtDetailOpen: true,
    lockOn: false,
    syncOn: false,
    wbOn: false,
    zoomLevel: 100,
    // Estado independiente del navegador y plataforma del estudiante
    stuAuthStep: 1, // 1: Login AIDT, 2: Google chooser, 3: Lista de Aula, 4: Dentro del aula
    stuYear: '2026',
    stuClassId: '6A-lang',
    stuView: 'lista_clases',
    stuLessonNum: 2,
    stuSlideIdx: 1,
    stuSelectedAns: {},
    stuShowRes: {},
    stuBrowserTab: 'aidt', // 'aidt' | 'new_tab'
    stuHasNewTab: false,
    stuProfileOpen: false,
    stuClassDropdownOpen: false,
    stuWbOpen: false,
    stuRefOpen: false,
    // Banderas de avance de pasos (Plan 24)
    stuEnteredClass2Active: false,
    stuOpenedNewTabOrange: false,
    stuReturnedPlatformGreen: false,
    stuLoggedOutRed: false,
    valeriaSelectedInResumen: false,
    // Mi progreso & Modal IA
    lesson1Open: false,
    lesson2Open: true,
    aiModalOpen: false,
    aiTaskTitle: '[Refuerzo] Aprendizaje personalizado',
    aiStartDate: '2026-12-07',
    aiEndDate: '2026-12-14',
    aiNoEndDate: false,
    aiPersonalizedSent: false,
    splitAfterAiSend: false,
    stuClickedAssignedTask: false,
    progressStudentFilter: 'Toda la clase',
    valeriaDashboardOpened: false
  };
}

const m5Store = (window.AIDT_SCENES && window.AIDT_SCENES.createIsolatedPracticeStore)
  ? window.AIDT_SCENES.createIsolatedPracticeStore('M5', createInitialM5IsolatedState)
  : { get: () => (window.__m5FallbackState = window.__m5FallbackState || createInitialM5IsolatedState()), reset: () => (window.__m5FallbackState = createInitialM5IsolatedState()) };

let m5IsolatedState = m5Store.get();

function ensureM5IsolatedState() {
  m5IsolatedState = m5Store.get();
  return m5IsolatedState;
}

function getM5ActiveStageIndex() {
  const st = ensureM5IsolatedState();
  if (!st.detailPanelOpen) return 6;
  if (!st.stuEnteredClass2Active) return 7;
  if (!st.stuOpenedNewTabOrange) return 8;
  if (!st.stuReturnedPlatformGreen) return 9;
  if (!st.stuLoggedOutRed) return 10;
  if (!st.valeriaSelectedInResumen) return 11;
  if (!st.aiPersonalizedSent) return 12;
  if (!st.stuClickedAssignedTask) return 13;
  if (!st.valeriaDashboardOpened) return 14;
  return 15;
}

function getM5WrongActionToast() {
  if (isPracticeAt100('M5')) return '';
  const st = ensureM5IsolatedState();
  if (st.step === 1) return 'Haz clic en "Iniciar sesión con Google".';
  if (st.step === 2) return 'Elige tu cuenta institucional para acceder a la plataforma.';
  if (st.step === 3) return 'Ingresa al aula "6A Clase de Lenguaje".';
  if (st.step === 4) return 'En "Clase de hoy", haz clic en el botón "Iniciar clase".';
  if (st.step === 5) return 'Haz clic en el botón "Modo Clase" y confirma para abrir la vista de monitoreo.';
  const stg = getM5ActiveStageIndex();
  if (stg === 6) return 'Abre la herramienta "Detalle por estudiante" en la vista del docente.';
  if (stg === 7) return 'Inicia sesión en la Vista de estudiante para comprobar que el estado de Carlos Aguilar aparece activo (Verde).';
  if (stg === 8) return 'Abre una nueva pestaña (+) en el navegador del estudiante para comprobar que su estado cambia a Anaranjado.';
  if (stg === 9) return 'Regresa a la pestaña de la plataforma en el navegador del estudiante para verificar que su estado vuelve a Verde.';
  if (stg === 10) return 'Cierra la sesión en la Vista de estudiante para comprobar que su indicador cambia a Rojo (Desconectado).';
  if (stg === 11) return 'Antes de ir a «Mi progreso», abre «Resumen de aprendizaje» y haz clic en el estudiante con más respuestas incorrectas.';
  if (stg === 12) return 'En "Mi progreso", ve a "Estado de aprendizaje por unidad" → Clase (2) "Repaso y aprendizaje" y presiona "Enviar aprendizaje personalizado".';
  if (stg === 13) return 'Revisa la lista de tareas en la vista de estudiante y haz clic en la tarea con fecha asignada.';
  if (stg === 14) return 'Abre el panel de Escobar Mejía, Valeria Sofía desde cualquiera de las vistas disponibles en el tablero de la clase.';
  return 'Haz clic en el botón "Finalizar práctica" para registrar tu avance.';
}

function rerenderM5() {
  const vp = document.getElementById('practiceStudioViewport');
  if (vp) renderM5MonitoringMetricsSimulator(vp);
}

function m5IsDualPaneNow() {
  const st = ensureM5IsolatedState();
  return Boolean((st.step >= 6 && st.inClassMode && st.docBrowserTab === 'modo_clase' && st.detailPanelOpen) || st.splitAfterAiSend);
}

// Miniaturas visuales idénticas a M4 (`renderSlideMiniThumbHTML` clonado exclusivamente para M5)
function renderM5SlideMiniThumbHTML(slNum) {
  if (slNum === 1) {
    return `
      <div class="h-14 rounded bg-white border border-slate-200 p-1.5 flex flex-col justify-between overflow-hidden">
        <div class="text-[5.5px] font-bold text-slate-700 truncate">Observemos las imágenes.</div>
        <div class="grid grid-cols-3 gap-1 flex-1 pt-0.5">
          <div class="rounded-xs bg-pink-50 border border-pink-200 flex flex-col items-center justify-center"><span class="px-1 bg-[#2639D8] text-white text-[5px] font-bold">A</span><span class="text-[6px] text-orange-500 font-bold">Invitados</span></div>
          <div class="rounded-xs bg-amber-100 border border-amber-300 flex flex-col items-center justify-center"><span class="px-1 bg-[#2639D8] text-white text-[5px] font-bold">B</span><span class="text-[6px] text-red-700 font-bold">Menú</span></div>
          <div class="rounded-xs bg-amber-50 border border-yellow-400 flex flex-col items-center justify-center"><span class="px-1 bg-[#2639D8] text-white text-[5px] font-bold">C</span><span class="text-[6px] text-amber-700 font-bold">Horario</span></div>
        </div>
      </div>
    `;
  }
  if (slNum === 2) {
    return `
      <div class="h-14 rounded bg-white border border-slate-200 p-1.5 flex flex-col items-center justify-center overflow-hidden">
        <div class="w-4/5 rounded border-2 border-amber-500 bg-amber-50 p-1 text-center">
          <div class="text-[5.5px] font-extrabold text-amber-700 leading-none">Horario de Actividades</div>
          <div class="grid grid-cols-3 gap-0.5 mt-0.5 text-[4.5px]">
            <span class="bg-slate-200"></span><span class="bg-[#78B13F] text-white">Sáb</span><span class="bg-[#78B13F] text-white">Dom</span>
            <span class="bg-[#FACC15]">9:00</span><span class="bg-white">Carpas</span><span class="bg-white">Caminata</span>
          </div>
        </div>
      </div>
    `;
  }
  if (slNum === 3) {
    return `
      <div class="h-14 rounded bg-white border border-slate-200 p-1.5 flex flex-col justify-between overflow-hidden">
        <div class="text-[6.5px] font-extrabold text-slate-900 text-center leading-none">Horario de deportes</div>
        <div class="grid grid-cols-4 text-center text-[6px] leading-none"><span>⚾</span><span>🏐</span><span>🏀</span><span>⚽</span></div>
        <div class="grid grid-cols-4 gap-px bg-slate-600 border border-slate-600 text-[4.5px] text-center font-bold">
          <span class="bg-[#C7D2FE]">Hora</span><span class="bg-[#FED7AA]">Mié</span><span class="bg-[#FED7AA]">Vie</span><span class="bg-[#FED7AA]">(C)</span>
          <span class="bg-[#E0E7FF]">(A)</span><span class="bg-white">Fútbol</span><span class="bg-white">Básquet</span><span class="bg-white">Nat.</span>
        </div>
      </div>
    `;
  }
  return `
    <div class="h-14 rounded bg-white border border-slate-200 p-1.5 flex flex-col justify-between overflow-hidden">
      <div class="h-2.5 rounded-full bg-[#EAF7EE] px-1.5 flex items-center gap-1">
        <span class="text-[#16A34A] text-[6px]">▶</span>
        <span class="flex-1 h-0.5 bg-emerald-300"></span>
      </div>
      <div class="rounded bg-[#FCE7B2] p-1 text-center">
        <div class="text-[5.5px] font-extrabold text-[#2563EB] leading-none">¿Dónde jugamos en el recreo?</div>
        <div class="grid grid-cols-4 gap-0.5 mt-0.5 text-[4px] font-bold">
          <span class="bg-[#FDE68A]">Grado</span><span class="bg-[#FB923C]">Patio</span><span class="bg-[#FB923C]">Cancha</span><span class="bg-[#FB923C]">Salón</span>
        </div>
      </div>
    </div>
  `;
}

function renderM5MonitoringMetricsSimulator(container) {
  const st = ensureM5IsolatedState();
  const prevDocScroll = (document.getElementById('m5DocRightScroll') || {}).scrollTop || 0;
  const prevStuScroll = (document.getElementById('m5StuRightScroll') || {}).scrollTop || 0;

  const mod = ALL_MODULES_MASTER.find(m => m.id === 'M5');
  const completedCount = [
    st.step > 1,
    st.step > 2,
    st.step > 3,
    st.step > 4,
    st.step >= 6,
    st.detailPanelOpen,
    st.stuEnteredClass2Active,
    st.stuOpenedNewTabOrange,
    st.stuReturnedPlatformGreen,
    st.stuLoggedOutRed,
    st.valeriaSelectedInResumen,
    st.aiPersonalizedSent,
    st.stuClickedAssignedTask,
    st.valeriaDashboardOpened
  ].filter(Boolean).length;
  const pct = isPracticeAt100('M5') ? 100 : Math.min(100, Math.round((completedCount / 14) * 100));

  const isMathDoc = st.activeClassId === '6A-math';
  const docClassTitle = isMathDoc ? '6A Clase de Matemática' : '6A Clase de Lenguaje';
  const docShortTitle = isMathDoc ? '6A Clase de M...' : '6A Clase de Le...';

  const navUrlMap = {
    hoy: 'https://global-aidt-base.vercel.app/#/classroom/c-04',
    realtime: 'https://global-aidt-base.vercel.app/#/classroom/c-04/realtime/lang-1-2',
    progreso: 'https://global-aidt-base.vercel.app/#/classroom/c-04/dashboard',
    lista_clases: 'https://global-aidt-base.vercel.app/#/classroom/c-04/regular-classes',
    lista_tareas: 'https://global-aidt-base.vercel.app/#/classroom/c-04/tasks',
    info_aula: 'https://global-aidt-base.vercel.app/#/classroom/c-04/info',
    asistencia: 'https://global-aidt-base.vercel.app/#/classroom/c-04/attendance'
  };
  const topBrowserUrl = st.step === 1
    ? 'https://global-aidt-base.vercel.app/#/'
    : (st.step === 2
      ? 'https://accounts.google.com/v3/signin/accountchooser'
      : (st.step === 3
        ? `https://global-aidt-base.vercel.app/#/class-room?year=${st.classroomYear}`
        : (st.inClassMode && st.docBrowserTab === 'modo_clase'
          ? 'https://global-aidt-base.vercel.app/#/classroom/c-04/class-mode/lang-1-2'
          : (navUrlMap[st.activeNav] || navUrlMap.hoy))));

  // Pestañas superiores del navegador del docente (Capturas 152050..154935)
  const tabsTopBar = document.getElementById('studioBrowserTabsTopBar');
  if (tabsTopBar) {
    if (st.step >= 6 && st.inClassMode) {
      tabsTopBar.classList.remove('hidden');
      tabsTopBar.innerHTML = `
        <button type="button" onclick="m5HandleSwitchDocBrowserTab('portal')"
                class="px-3.5 py-1.5 rounded-t-lg flex items-center gap-2 max-w-[195px] transition cursor-pointer ${st.docBrowserTab === 'portal' ? 'bg-[#E8EAED] text-slate-900 font-bold shadow-2xs' : 'bg-transparent hover:bg-white/40 text-slate-600 font-medium'}">
          <span class="w-3.5 h-3.5 rounded bg-[#0B0F17] text-white flex items-center justify-center text-[8px] shrink-0">✦</span>
          <span class="truncate">Global AIDT</span>
          <span class="text-slate-400 text-[10px] ml-1">×</span>
        </button>
        <button type="button" onclick="m5HandleSwitchDocBrowserTab('modo_clase')"
                class="px-3.5 py-1.5 rounded-t-lg flex items-center gap-2 max-w-[225px] transition cursor-pointer ${st.docBrowserTab === 'modo_clase' ? 'bg-[#E8EAED] text-slate-900 font-bold shadow-2xs' : 'bg-transparent hover:bg-white/40 text-slate-600 font-medium'}">
          <span class="w-3.5 h-3.5 rounded bg-[#181C24] text-white flex items-center justify-center text-[8px] shrink-0"><i class="fa-solid fa-chalkboard"></i></span>
          <span class="truncate">Modo Clase · (2) Las tablas de...</span>
          <span class="text-slate-400 text-[10px] ml-1">×</span>
        </button>
        <span class="px-2 py-1 text-slate-500 text-xs">+</span>
      `;
    } else {
      tabsTopBar.classList.add('hidden');
    }
  }

  // Estados en tiempo real de los 10 estudiantes de 6A (idénticos a Capturas 152304..153427)
  const stu1Green = st.stuEnteredClass2Active && st.stuAuthStep >= 3 && st.stuBrowserTab === 'aidt';
  const stu1Orange = st.stuEnteredClass2Active && st.stuAuthStep >= 3 && st.stuBrowserTab === 'new_tab';
  const stu1DotCls = stu1Orange ? 'bg-amber-400' : (stu1Green ? 'bg-emerald-500' : 'bg-rose-500');
  const stu1DotTitle = stu1Orange
    ? 'Activo pero en otras pestañas (Anaranjado)'
    : (stu1Green ? 'Activo en clase (Verde)' : 'Desconectado (Rojo)');
  const stu1StateBadge = stu1Green
    ? '<span class="inline-flex items-center gap-1 text-[#2563EB] font-bold text-[9.5px]"><span class="w-2 h-2 rounded-full border border-dashed border-[#2563EB]"></span>En curso</span>'
    : (stu1Orange ? '<span class="inline-flex items-center gap-1 text-amber-600 font-bold text-[9.5px]"><span class="w-2 h-2 rounded-full border border-dashed border-amber-500"></span>En curso</span>' : '');
  const stu1Time = stu1Green ? '00:01:37' : (stu1Orange ? '00:01:06' : '00:00:00');

  const students10 = [
    { id: 'hernandez', num: 1, name: 'Hernández Aguilar, Carlos', short: 'Hernández A...', email: 'student1@demo.aidt', dot: stu1DotCls, dotLabel: stu1DotTitle, stateHTML: stu1StateBadge, time: stu1Time, fin: '47.2%', acc: '61.5%', x: 47, y: 39, matrix: ['prog','empty','empty','empty','empty','empty','empty','empty','empty','empty','empty','empty','empty','empty'] },
    { id: 'alvarado', num: 2, name: 'Alvarado Guerrero, Jake Santiago', short: 'Alvarado Gu...', email: '10620191@aidt.app', dot: 'bg-emerald-500', dotLabel: 'Activo en clase', stateHTML: '<span class="font-mono font-bold text-[#2563EB]">○ C</span>', time: '00:01:29', fin: '61.1%', acc: '72.2%', x: 50, y: 29, matrix: ['ok','chk','ok','chk','ok','ok','err','ok','err','prog','empty','empty','empty','empty'] },
    { id: 'bonilla', num: 3, name: 'Bonilla Castro, María Fernanda', short: 'Bonilla Castr...', email: '10620228@aidt.app', dot: 'bg-slate-300', dotLabel: 'Inactivo', stateHTML: '', time: '00:00:00', fin: '50%', acc: '71.4%', x: 61, y: 28, matrix: ['empty','empty','empty','empty','empty','empty','empty','empty','empty','empty','empty','empty','empty','empty'] },
    { id: 'cruz', num: 4, name: 'Cruz Hernández, Diego Alejandro', short: 'Cruz Hernán...', email: '10620265@aidt.app', dot: 'bg-emerald-500', dotLabel: 'Activo en clase', stateHTML: '<span class="font-mono font-bold text-[#2563EB]">○ C</span>', time: '00:01:16', fin: '69.4%', acc: '71.4%', x: 69, y: 29, matrix: ['ok','chk','ok','chk','err','ok','err','ok','err','ok','ok','ok','prog','empty'] },
    { id: 'escobar', num: 5, name: 'Escobar Mejía, Valeria Sofía', short: 'Escobar Mejí...', email: '10620302@aidt.app', dot: 'bg-rose-500', dotLabel: '3 respuestas incorrectas en Repaso y anticipación', stateHTML: '<span class="font-mono font-bold text-rose-500">× B</span>', time: '00:01:13', fin: '55.6%', acc: '56.3%', x: 55, y: 44, matrix: ['err','chk','err','chk','ok','ok','err','ok','ok','ok','ok','prog','empty','empty'] },
    { id: 'flores', num: 6, name: 'Flores Ramírez, José Daniel', short: 'Flores Ramír...', email: '10620339@aidt.app', dot: 'bg-slate-300', dotLabel: 'Inactivo', stateHTML: '', time: '00:00:00', fin: '61.1%', acc: '88.9%', x: 61, y: 12, matrix: ['empty','empty','empty','empty','empty','empty','empty','empty','empty','empty','empty','empty','empty','empty'] },
    { id: 'garcia', num: 7, name: 'García López, Camila Andrea', short: 'García López...', email: '10620376@aidt.app', dot: 'bg-emerald-500', dotLabel: 'Activo en clase', stateHTML: '<span class="font-mono font-bold text-[#2563EB]">○ C</span>', time: '00:01:00', fin: '97.2%', acc: '100%', x: 78, y: 2, matrix: ['ok','chk','ok','chk','ok','ok','ok','ok','ok','ok','ok','ok','ok','ok'] },
    { id: 'henriquez', num: 8, name: 'Henríquez Portillo, Luis Fernando', short: 'Henríquez Po...', email: '10620413@aidt.app', dot: 'bg-emerald-500', dotLabel: 'Activo en clase', stateHTML: '<span class="font-mono font-bold text-[#2563EB]">○ C</span>', time: '00:01:38', fin: '97.2%', acc: '70%', x: 97, y: 30, matrix: ['ok','chk','ok','chk','ok','err','ok','err','ok','ok','ok','ok','ok','ok'] },
    { id: 'iraheta', num: 9, name: 'Iraheta Molina, Ana Gabriela', short: 'Iraheta Molin...', email: '10620450@aidt.app', dot: 'bg-slate-300', dotLabel: 'Inactivo', stateHTML: '', time: '00:00:00', fin: '77.8%', acc: '100%', x: 97, y: 2, matrix: ['empty','empty','empty','empty','empty','empty','empty','empty','empty','empty','empty','empty','empty','empty'] },
    { id: 'juarez', num: 10, name: 'Juárez Rivas, Carlos Eduardo', short: 'Juárez Rivas,...', email: '10620487@aidt.app', dot: 'bg-emerald-500', dotLabel: 'Activo en clase', stateHTML: '<span class="font-mono font-bold text-[#2563EB]">○ C</span>', time: '00:00:40', fin: '94.4%', acc: '75.9%', x: 94, y: 24, matrix: ['ok','chk','ok','chk','err','err','ok','err','ok','ok','ok','err','ok','ok'] }
  ];

  // ===============================================================================================
  // PANEL DERECHO: VISTA DEL ESTUDIANTE CLONADA AL PÍXEL (CAPTURAS 152304..154759)
  // ===============================================================================================
  const renderM5StudentPaneInner = () => {
    const stuIsMath = st.stuClassId === '6A-math';
    const stuClassTitle = stuIsMath ? '6A Clase de Matemática' : '6A Clase de Lenguaje';
    const stuUrl = st.stuBrowserTab === 'new_tab'
      ? 'Pregúntale a Google o escribe una URL'
      : (st.stuAuthStep === 1
        ? 'global-aidt-base.vercel.app/#/'
        : (st.stuAuthStep === 2
          ? 'accounts.google.com/v3/signin/accountchooser'
          : (st.stuAuthStep === 3
            ? `global-aidt-base.vercel.app/#/class-room?year=${st.stuYear}`
            : (st.stuView === 'aprender'
              ? 'global-aidt-base.vercel.app/#/classroom/c-04/learn/lang-1-2'
              : (st.stuView === 'tareas'
                ? 'global-aidt-base.vercel.app/#/classroom/c-04/assignments'
                : 'global-aidt-base.vercel.app/#/classroom/c-04')))));

    const browserTabs = [
      { id: 'aidt', label: 'Global AIDT', icon: '✦', iconBg: 'bg-[#0B0F17]', closable: false }
    ];
    if (st.stuHasNewTab) {
      browserTabs.push({ id: 'new_tab', label: 'Nueva pestaña', icon: 'G', iconBg: 'bg-[#2563EB]', closable: true });
    }

    const stuBrowserHeader = window.AIDT_SCENES.browserChrome({
      tabs: browserTabs,
      activeTab: st.stuBrowserTab,
      url: stuUrl,
      onSwitchTabFn: 'm5HandleStuSwitchTab',
      onCloseTabFn: 'm5HandleStuCloseNewTab',
      onNewTabFn: 'm5HandleStuOpenNewTab'
    });

    let stuBodyHTML = '';
    if (st.stuBrowserTab === 'new_tab') {
      // Captura 153213.png: Nueva pestaña de Google
      stuBodyHTML = `
        <div class="flex-1 bg-white flex flex-col items-center justify-center p-5 text-center space-y-4">
          <div class="text-4xl font-extrabold tracking-tight">
            <span class="text-[#4285F4]">G</span><span class="text-[#EA4335]">o</span><span class="text-[#FBBC05]">o</span><span class="text-[#4285F4]">g</span><span class="text-[#34A853]">l</span><span class="text-[#EA4335]">e</span>
          </div>
          <div class="w-full max-w-sm px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-between text-xs text-slate-400">
            <div class="flex items-center gap-2">
              <span>+</span>
              <span>Pregúntale a Google</span>
            </div>
            <div class="flex items-center gap-2 text-slate-500">
              <i class="fa-solid fa-microphone"></i>
              <i class="fa-solid fa-camera"></i>
            </div>
          </div>
          <div class="flex items-center justify-center gap-5 pt-2 text-[10px] text-slate-600">
            <div class="flex flex-col items-center gap-1">
              <span class="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-900">✦</span>
              <span>Global AIDT</span>
            </div>
            <div class="flex flex-col items-center gap-1">
              <span class="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">+</span>
              <span>Agregar acceso</span>
            </div>
          </div>
        </div>
      `;
    } else if (st.stuAuthStep === 1) {
      // Capturas 152304 & 153316: Portada exacta "Aprender sin fronteras. Crecer juntos"
      stuBodyHTML = `
        <div class="flex-1 bg-white overflow-y-auto custom-scroll p-4 grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
          <div class="space-y-2.5 p-2">
            <div class="text-[8.5px] font-bold uppercase tracking-wider text-slate-400">UN MUNDO POR DESCUBRIR</div>
            <h4 class="text-lg font-extrabold text-slate-900 leading-snug">Aprender sin fronteras.<br>Crecer juntos</h4>
            <p class="text-[10.5px] text-slate-500">Juntos, en cada paso del camino</p>
            <div class="pt-2 flex items-center gap-2">
              <span class="w-7 h-7 rounded-full bg-rose-500 inline-block"></span>
              <span class="w-7 h-7 rounded-full bg-amber-400 inline-block"></span>
              <span class="w-7 h-7 rounded-full bg-sky-400 inline-block"></span>
              <span class="w-7 h-7 rounded-full bg-purple-400 inline-block"></span>
            </div>
          </div>
          <div class="p-4 rounded-2xl border border-slate-100 bg-white space-y-3 text-center">
            <div class="w-8 h-8 rounded-lg bg-[#0B0F17] text-white text-xs flex items-center justify-center mx-auto font-bold">✦</div>
            <h5 class="text-base font-extrabold text-slate-900">¡Comencemos!</h5>
            <button type="button" onclick="m5HandleStuLoginGoogle()"
                    class="w-full py-2 px-3 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-bold text-[11px] flex items-center justify-center gap-2 shadow-2xs cursor-pointer">
              <svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"/><path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"/></svg>
              <span>Iniciar sesión con Google</span>
            </button>
            <div class="text-[9.5px] text-slate-400">O continúa con</div>
            <div class="text-left space-y-1.5 text-[10px]">
              <div>
                <div class="text-slate-500 font-semibold">Correo electrónico *</div>
                <input type="text" readonly value="student@demo.aidt" class="w-full px-2.5 py-1 rounded-lg border border-slate-200 bg-slate-50 text-slate-700">
              </div>
              <div>
                <div class="text-slate-500 font-semibold">Contraseña *</div>
                <input type="password" readonly value="••••••••" class="w-full px-2.5 py-1 rounded-lg border border-slate-200 bg-slate-50 text-slate-700">
              </div>
              <button type="button" onclick="showSimMistakeToast('Haz clic en \"Iniciar sesión con Google\" en la Vista de estudiante.')"
                      class="w-full py-1.5 rounded-lg bg-[#181C24] text-white font-bold text-[11px] cursor-pointer mt-1">
                Iniciar sesión
              </button>
            </div>
          </div>
        </div>
      `;
    } else if (st.stuAuthStep === 2) {
      stuBodyHTML = `
        <div class="flex-1 bg-[#F0F4F9] overflow-y-auto custom-scroll p-4 flex items-center justify-center">
          <div class="bg-white rounded-2xl border border-slate-200 shadow-sm max-w-sm w-full p-5 space-y-3.5">
            <div class="flex items-center gap-2 text-xs font-semibold text-slate-600 border-b border-slate-100 pb-2">
              <span class="w-4 h-4 rounded-full bg-[#4285F4] text-white text-[9px] font-extrabold flex items-center justify-center">G</span>
              <span>Acceder con Google</span>
            </div>
            <div>
              <h4 class="text-sm font-extrabold text-slate-900">Elige una cuenta institucional</h4>
              <p class="text-[10.5px] text-slate-500">Ir a <span class="text-[#1A64FF] font-semibold">schoolpt.info</span></p>
            </div>
            <div class="divide-y divide-slate-200 border-y border-slate-200">
              <button type="button" onclick="m5HandleStuPickAccount(true)"
                      class="w-full py-2.5 px-2 hover:bg-slate-50 flex items-center gap-3 text-left transition cursor-pointer">
                <span class="w-8 h-8 rounded-full bg-[#F97316] text-white font-bold text-xs flex items-center justify-center shrink-0">CH</span>
                <div class="min-w-0">
                  <div class="text-xs font-bold text-slate-900 truncate">Carlos Hernández Aguilar</div>
                  <div class="text-[10.5px] text-slate-500 truncate">student1@demo.aidt</div>
                </div>
              </button>
              <button type="button" onclick="m5HandleStuPickAccount(false)"
                      class="w-full py-2.5 px-2 hover:bg-slate-50 flex items-center gap-3 text-left transition cursor-pointer">
                <span class="w-8 h-8 rounded-full bg-slate-500 text-white font-bold text-xs flex items-center justify-center shrink-0">C</span>
                <div class="min-w-0">
                  <div class="text-xs font-bold text-slate-900 truncate">Carlos Hernández (Personal)</div>
                  <div class="text-[10.5px] text-slate-500 truncate">carlos.hernandez@gmail.com</div>
                </div>
              </button>
            </div>
          </div>
        </div>
      `;
    } else if (st.stuAuthStep === 3) {
      // Captura 152435.png: Lista de Aula del estudiante
      const stuClasses = st.stuYear === '2025'
        ? [
            { id: '5A-math', title: '5A Clase de Matemática', meta: '5 / - / - / A / Matemática / Clase', color: 'bg-[#F43F5E]' },
            { id: '5A-lang', title: '5A Clase de Lenguaje', meta: '5 / - / - / A / Lenguaje / Clase', color: 'bg-[#2563EB]' }
          ]
        : [
            { id: '6A-math', title: '6A Clase de Matemática', meta: '6 / - / - / A / Matemática / Clase', color: 'bg-[#F43F5E]' },
            { id: '6A-lang', title: '6A Clase de Lenguaje', meta: '6 / - / - / A / Lenguaje / Clase', color: 'bg-[#2563EB]' },
            { id: '2A-math', title: '2A Clase de Matemática', meta: '2 / - / - / A / Matemática / Clase', color: 'bg-[#F43F5E]' },
            { id: '2A-lang', title: '2A Clase de Lenguaje', meta: '2 / - / - / A / Lenguaje / Clase', color: 'bg-[#2563EB]' }
          ];
      stuBodyHTML = `
        <div class="flex-1 bg-white overflow-y-auto custom-scroll flex flex-col">
          <div class="px-4 py-2 border-b border-slate-200 flex items-center justify-between text-xs sticky top-0 bg-white z-20 relative">
            <div class="flex items-center gap-2">
              <span class="w-5 h-5 rounded bg-[#0B0F17] text-white flex items-center justify-center text-[9px]">✦</span>
              <span class="font-extrabold text-slate-900">Organización</span>
              <span class="text-slate-400">Gestión de Aula / <strong class="text-slate-800">Lista de Aula</strong></span>
            </div>
            <button type="button" onclick="m5IsolatedState.stuProfileOpen=!m5IsolatedState.stuProfileOpen; rerenderM5()"
                    class="w-6 h-6 rounded-full bg-[#2563EB] text-white font-bold text-[10px] flex items-center justify-center cursor-pointer">st</button>
            ${st.stuProfileOpen ? `
              <div onclick="event.stopPropagation()" style="background-color:#FFFFFF;" class="absolute right-3 top-9 z-40 w-44 bg-white rounded-xl border border-slate-200 shadow-xl p-2 text-xs space-y-1.5">
                <div class="font-bold text-slate-900 truncate">Carlos Hernández</div>
                <button type="button" onclick="m5HandleStuLogout()" class="w-full py-1 px-2 rounded-lg bg-rose-50 text-rose-700 font-bold text-left cursor-pointer">Cerrar sesión</button>
              </div>
            ` : ''}
          </div>
          <div class="p-4 space-y-3">
            <div>
              <div class="text-[10px] text-slate-400 font-semibold">2026</div>
              <div class="text-base font-extrabold text-slate-900">lun, 7 de diciembre</div>
            </div>
            <select onchange="m5IsolatedState.stuYear=this.value; rerenderM5()" class="px-2.5 py-1 rounded-lg border border-slate-300 text-xs font-bold bg-white cursor-pointer">
              <option value="2026" ${st.stuYear === '2026' ? 'selected' : ''}>2026</option>
              <option value="2025" ${st.stuYear === '2025' ? 'selected' : ''}>2025</option>
            </select>
            <div class="space-y-2">
              ${stuClasses.map(c => `
                <div class="p-3 rounded-xl border border-slate-200 bg-white flex items-center justify-between gap-2">
                  <div class="flex items-center gap-2.5 min-w-0">
                    <div class="w-9 h-9 rounded-lg ${c.color} text-white flex items-center justify-center text-[9px] font-mono font-extrabold shrink-0">○=<br>×≡</div>
                    <div class="min-w-0">
                      <div class="text-xs font-extrabold text-slate-900 truncate">${c.title}</div>
                      <div class="text-[10px] text-slate-400 truncate">${c.meta}</div>
                    </div>
                  </div>
                  <button type="button" onclick="m5HandleStuEnterClass('${c.id}')"
                          class="px-2.5 py-1 rounded-lg border border-slate-300 hover:bg-slate-900 hover:text-white text-slate-800 text-[11px] font-bold shrink-0 cursor-pointer">
                    Ir al aula ›
                  </button>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    } else {
      // Dentro del aula del estudiante (Capturas 153020, 153141, 154712, 154759)
      const stuNavItems = [
        { k: 'lista_clases', ic: 'fa-pen-to-square', lbl: 'Lista de clases regulares', group: 'Espacio de clase' },
        { k: 'progreso', ic: 'fa-chart-line', lbl: 'Mi progreso', group: 'Espacio de clase' },
        { k: 'tareas', ic: 'fa-file-lines', lbl: 'Lista de tareas', group: 'Espacio de clase' },
        { k: 'autonomo', ic: 'fa-graduation-cap', lbl: 'Lista de Aprendizaje autónomo', group: 'Mi aprendizaje' },
        { k: 'fallos', ic: 'fa-list-check', lbl: 'Libreta de fallos', group: 'Mi aprendizaje' }
      ];
      const stuLessonsList = stuIsMath
        ? [
            { n: 1, title: '(1) 2.8.2.1 Comparemos la capacidad de recipientes', unit: 'Repaso' },
            { n: 2, title: '(2) 2.8.2.2 Conozcamos el litro como unidad de medida', unit: 'Repaso' }
          ]
        : [
            { n: 1, title: '(1) Construcción - Producto: Un texto instructivo', unit: 'Repaso' },
            { n: 2, title: '(2) Las tablas de doble entrada', unit: 'Repaso' }
          ];

      let stuMainArea = '';
      if (st.stuView === 'aprender') {
        const lObj = stuLessonsList.find(x => x.n === st.stuLessonNum) || stuLessonsList[1];
        const sKey = `${st.stuClassId}_L${lObj.n}_S${st.stuSlideIdx}`;
        const pickedAns = st.stuSelectedAns[sKey] || '';
        const resShown = !!st.stuShowRes[sKey];
        const slideContent = stuIsMath
          ? renderMathCapacitySlideHTML(lObj.n === 2 ? 2 : 1, st.stuSlideIdx, true, pickedAns, resShown, 'm5HandleStuSelectAnswer')
          : renderSharedLanguageSlideHTML(lObj.n === 2 ? 2 : 1, st.stuSlideIdx, true, pickedAns, resShown, 'm5HandleStuSelectAnswer');

        stuMainArea = `
          <div class="flex-1 min-w-0 flex flex-col bg-white overflow-hidden">
            <div class="px-2.5 py-1.5 bg-[#F8FAFC] border-b border-slate-200 flex items-center justify-between gap-2 text-[10px] shrink-0">
              <div class="flex items-center gap-1.5 min-w-0">
                <button type="button" onclick="m5IsolatedState.stuView='lista_clases'; rerenderM5()"
                        class="text-slate-600 hover:text-slate-900 font-semibold cursor-pointer shrink-0">‹ Lista de clases regulares</button>
                <span class="font-extrabold text-slate-900">Aprender</span>
                <span class="text-slate-400 truncate">${stuClassTitle}</span>
              </div>
              <div class="flex items-center gap-1 shrink-0">
                <button type="button" onclick="m5IsolatedState.stuWbOpen=!m5IsolatedState.stuWbOpen; rerenderM5()" title="Pizarra"
                        class="w-6 h-6 rounded border ${st.stuWbOpen ? 'bg-emerald-50 border-emerald-400 text-emerald-700' : 'border-slate-200 text-slate-600'} flex items-center justify-center cursor-pointer"><i class="fa-solid fa-pen text-[9px]"></i></button>
                <button type="button" onclick="m5IsolatedState.stuRefOpen=!m5IsolatedState.stuRefOpen; rerenderM5()" title="Material de referencia"
                        class="w-6 h-6 rounded border ${st.stuRefOpen ? 'bg-emerald-50 border-emerald-400 text-emerald-700' : 'border-slate-200 text-slate-600'} flex items-center justify-center cursor-pointer"><i class="fa-solid fa-puzzle-piece text-[9px]"></i></button>
              </div>
            </div>
            <div class="flex-1 min-w-0 flex overflow-hidden">
              <div class="w-40 border-r border-slate-200 bg-white p-2.5 overflow-y-auto custom-scroll shrink-0 text-[10px] space-y-2">
                <div class="text-[9px] text-slate-400">‹ Lista de clases: 2 / 2</div>
                <span class="px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 font-bold text-[9px]">En público</span>
                <div class="font-extrabold text-slate-900 leading-snug">${lObj.title}</div>
                <div class="pt-1 border-t border-slate-100 space-y-1">
                  <div class="font-bold text-slate-700">Repaso y anticipación</div>
                  <div class="px-2 py-1 rounded bg-emerald-50 text-slate-900 font-semibold">01:37 · Detectives de información</div>
                  <div class="font-bold text-slate-700 pt-1">Comprensión</div>
                  <div class="px-2 py-0.5 text-slate-500">00:00 · ¡Entendamos las tablas! (1)</div>
                  <div class="px-2 py-0.5 text-slate-500">00:00 · ¡Entendamos las tablas! (2)</div>
                </div>
              </div>
              <div id="m5StuRightScroll" class="flex-1 min-w-0 overflow-y-auto custom-scroll p-3 space-y-2.5">
                ${slideContent}
                <div class="pt-1 flex justify-end">
                  <button type="button" onclick="m5IsolatedState.stuShowRes['${sKey}']=true; rerenderM5()"
                          class="px-3 py-1 rounded-lg bg-[#0F172A] hover:bg-[#2563EB] text-white text-[10.5px] font-bold cursor-pointer">Ver resultados</button>
                </div>
              </div>
            </div>
          </div>
        `;
      } else if (st.stuView === 'tareas') {
        // Captura 154759.png: Lista de tareas del estudiante con la tarea asignada con fecha
        const assignedCard = st.aiPersonalizedSent ? `
          <div onclick="m5HandleStuClickAssignedTask()"
               class="p-3.5 rounded-2xl bg-white border-2 border-[#EC4899] hover:bg-pink-50/40 cursor-pointer space-y-2 shadow-sm transition">
            <div class="flex items-center gap-2">
              <span class="w-7 h-7 rounded-lg bg-[#EC4899] text-white flex items-center justify-center text-xs"><i class="fa-solid fa-file-lines"></i></span>
              <span class="w-7 h-7 rounded-full font-mono text-[9.5px] font-extrabold border-2 border-slate-200 text-slate-400 flex items-center justify-center">0%</span>
            </div>
            <div class="text-xs font-extrabold text-slate-900">${st.aiTaskTitle}</div>
            <div class="flex items-center gap-2 text-[10px] text-slate-500 flex-wrap">
              <span><i class="fa-regular fa-calendar mr-1 text-slate-400"></i>${st.aiStartDate} a ${st.aiNoEndDate ? 'Sin fecha de fin' : st.aiEndDate}</span>
              <span class="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold">En curso</span>
            </div>
          </div>
        ` : '';
        stuMainArea = `
          <div id="m5StuRightScroll" class="flex-1 min-w-0 overflow-y-auto custom-scroll p-4 space-y-3 bg-white text-xs">
            <h4 class="text-base font-extrabold text-slate-900">Lista de tareas</h4>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              ${assignedCard}
              <div class="p-3.5 rounded-2xl border border-slate-200 bg-white space-y-2">
                <div class="flex items-center gap-2">
                  <span class="w-7 h-7 rounded-lg bg-[#EC4899] text-white flex items-center justify-center text-xs"><i class="fa-solid fa-file-lines"></i></span>
                  <span class="w-7 h-7 rounded-full font-mono text-[9.5px] font-extrabold border-2 border-slate-200 text-slate-400 flex items-center justify-center">0%</span>
                </div>
                <div class="font-bold text-slate-900">[Tarea] Aprendizaje recomendado</div>
                <div class="text-[10px] text-slate-400 flex items-center gap-2">
                  <span><i class="fa-regular fa-calendar mr-1"></i>2024-04-01 a 2024-04-29</span>
                  <span class="px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 font-bold">En curso</span>
                </div>
              </div>
              <div class="p-3.5 rounded-2xl border border-slate-200 bg-white space-y-2">
                <div class="flex items-center gap-2">
                  <span class="w-7 h-7 rounded-lg bg-[#EC4899] text-white flex items-center justify-center text-xs"><i class="fa-solid fa-file-lines"></i></span>
                  <span class="w-7 h-7 rounded-full font-mono text-[9.5px] font-extrabold border-2 border-orange-300 text-orange-600 flex items-center justify-center">50%</span>
                </div>
                <div class="font-bold text-slate-900">[Tarea] Aprendizaje recomendado</div>
                <div class="text-[10px] text-slate-400 flex items-center gap-2">
                  <span><i class="fa-regular fa-calendar mr-1"></i>2024-04-01 a 2024-04-29</span>
                  <span class="px-1.5 py-0.5 rounded bg-slate-100 text-slate-500 font-bold">Finalizada</span>
                </div>
              </div>
            </div>
          </div>
        `;
      } else {
        // Capturas 153020 & 154712: Lista de clases regulares del estudiante
        stuMainArea = `
          <div id="m5StuRightScroll" class="flex-1 min-w-0 overflow-y-auto custom-scroll p-3.5 space-y-2.5 bg-[#FBFBFD] text-xs">
            <div class="flex items-center justify-between">
              <div>
                <span class="px-2 py-0.5 rounded bg-blue-50 text-[#2563EB] text-[9.5px] font-bold">Clase</span>
                <h4 class="text-base font-extrabold text-slate-900 mt-1">${stuClassTitle}</h4>
                <div class="text-[10px] text-slate-400">Sin introducción de la clase</div>
              </div>
            </div>
            <div class="rounded-xl border border-slate-200 bg-white p-3 space-y-2">
              <div class="text-[10px] text-slate-400 font-semibold">📖 01 · Repaso</div>
              <div class="divide-y divide-slate-100">
                ${stuLessonsList.map(ls => `
                  <div onclick="m5HandleStuSelectLesson(${ls.n})"
                       class="py-2.5 px-2 hover:bg-blue-50/60 flex items-center justify-between gap-2 cursor-pointer transition rounded-lg">
                    <div class="min-w-0">
                      <span class="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[9.5px] font-bold">En público</span>
                      <div class="font-bold text-slate-900 truncate text-xs mt-1">${ls.title}</div>
                    </div>
                    <span class="text-[10px] text-slate-400 font-mono shrink-0">0%</span>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        `;
      }

      const showStuSidebar = st.stuView !== 'aprender';
      const stuBreadcrumb = {
        lista_clases: 'Lista de clases regulares',
        progreso: 'Mi progreso',
        tareas: 'Lista de tareas',
        autonomo: 'Lista de Aprendizaje autónomo',
        fallos: 'Libreta de fallos'
      }[st.stuView] || 'Lista de clases regulares';

      stuBodyHTML = `
        <div class="flex flex-col flex-1 overflow-hidden">
          <div class="px-3 py-1.5 bg-white border-b border-slate-200 flex items-center justify-between text-[10.5px] shrink-0 relative">
            <div class="flex items-center gap-1.5 min-w-0">
              <span class="px-2 py-0.5 rounded bg-emerald-50 text-[#059669] font-bold shrink-0">Estudiante</span>
              <span class="text-slate-400">Espacio de clase</span>
              <span class="text-slate-700 font-semibold truncate">${st.stuView === 'aprender' ? 'Aprender' : stuBreadcrumb}</span>
            </div>
            <button type="button" onclick="m5IsolatedState.stuProfileOpen=!m5IsolatedState.stuProfileOpen; rerenderM5()"
                    class="w-6 h-6 rounded-full bg-[#F97316] text-white font-bold text-[10px] flex items-center justify-center cursor-pointer shrink-0">CH</button>
            ${st.stuProfileOpen ? `
              <div onclick="event.stopPropagation()" style="background-color:#FFFFFF;" class="absolute right-3 top-9 z-40 w-44 bg-white rounded-xl border border-slate-200 shadow-xl p-2 text-xs space-y-1.5">
                <div>
                  <div class="font-bold text-slate-900 truncate">Carlos Hernández</div>
                  <div class="text-[9.5px] text-slate-400 truncate">student1@demo.aidt</div>
                </div>
                <button type="button" onclick="m5HandleStuLogout()" class="w-full py-1 px-2 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-left flex items-center gap-1.5 cursor-pointer">
                  <i class="fa-solid fa-right-from-bracket text-[10px]"></i>
                  <span>Cerrar sesión</span>
                </button>
              </div>
            ` : ''}
          </div>

          <div class="flex flex-1 overflow-hidden">
            ${showStuSidebar ? `
              <div class="w-36 bg-[#F8F9FA] border-r border-slate-200 p-2 flex flex-col justify-between shrink-0 select-none text-[10px]">
                <div class="space-y-2">
                  <div class="font-extrabold text-slate-900 px-1.5 truncate">${stuClassTitle}</div>
                  <div class="space-y-0.5">
                    ${stuNavItems.map(it => `
                      <button type="button" onclick="m5IsolatedState.stuView='${it.k}'; rerenderM5()"
                              class="w-full px-2 py-1.5 rounded-lg text-left flex items-center gap-1.5 transition cursor-pointer ${st.stuView === it.k ? 'bg-slate-200/80 text-slate-900 font-bold' : 'text-slate-600 hover:bg-slate-200/50'}">
                        <i class="fa-solid ${it.ic} text-[9.5px] w-3.5 text-center shrink-0"></i>
                        <span class="truncate">${it.lbl}</span>
                      </button>
                    `).join('')}
                  </div>
                </div>
                <button type="button" onclick="m5IsolatedState.stuAuthStep=3; rerenderM5()"
                        class="w-full py-1.5 px-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-[10px] font-bold text-slate-700 text-center cursor-pointer">
                  <i class="fa-solid fa-house mr-1"></i>Ir a Lista de Aulas
                </button>
              </div>
            ` : ''}
            ${stuMainArea}
          </div>
        </div>
      `;
    }

    return `${stuBrowserHeader}${stuBodyHTML}`;
  };

  // ===============================================================================================
  // PANTALLA PRINCIPAL SEGÚN EL ESTADO DE M5
  // ===============================================================================================
  let viewportHTML = '';
  if (st.step === 1) {
    viewportHTML = renderSharedAidtLoginScreen(
      'm5IsolatedState.step=2; clearSimMistakeToast(); rerenderM5()',
      'Haz clic en "Iniciar sesión con Google".'
    );
  } else if (st.step === 2) {
    viewportHTML = renderSharedGoogleAccountChooser(
      'm5IsolatedState.step=3; clearSimMistakeToast(); rerenderM5()',
      'Elige tu cuenta institucional para acceder a la plataforma.'
    );
  } else if (st.step === 3) {
    const allowedTarget = isPracticeAt100('M5') ? 'ANY_6A' : '6A-lang';
    viewportHTML = renderSharedListaDeAulas(
      allowedTarget,
      "m5IsolatedState.activeClassId=window.__lastPickedClassId||'6A-lang'; m5IsolatedState.step=4; m5IsolatedState.activeNav='hoy'; rerenderM5()",
      'Ingresa al aula "6A Clase de Lenguaje".'
    );
  } else if (st.inClassMode && st.docBrowserTab === 'modo_clase') {
    // CAPTURAS 152050..153316: MODO CLASE IDÉNTICO A M4
    const slidesList = [
      { num: 1, stage: 'Repaso y anticipación', title: 'Detectives de información', count: '6 / 10' },
      { num: 2, stage: 'Comprensión', title: '¡Entendamos las tablas! (1)', count: '6 / 10' },
      { num: 3, stage: 'Comprensión', title: '¡Entendamos las tablas! (2)', count: '6 / 10' },
      { num: 4, stage: 'Ejercitación modelada y guiada', title: 'La tabla del recreo', count: '6 / 10' }
    ];
    const curSlide = slidesList.find(s => s.num === st.selectedSlide) || slidesList[0];
    const docSlideHTML = isMathDoc
      ? renderMathCapacitySlideHTML(2, st.selectedSlide, false, 'A', false, '')
      : renderSharedLanguageSlideHTML(2, st.selectedSlide, false, '', false, '');

    const docModePaneContent = `
      <!-- Barra oscura superior exacta (Captura 152050.png) -->
      <div class="bg-[#181C24] text-white px-3 py-2 flex items-center justify-between gap-2 border-b border-slate-800 shrink-0 text-[10.5px]">
        <span class="font-extrabold text-slate-100 truncate">${isMathDoc ? 'Clase de Matemática' : 'Clase de Lenguaje'}</span>
        <div class="flex items-center gap-2 shrink-0">
          <button type="button" onclick="m5HandleToggleLock()"
                  class="px-2 py-1 rounded-md flex items-center gap-1 cursor-pointer ${st.lockOn ? 'bg-white text-slate-900 font-bold' : 'text-slate-200 hover:bg-white/10'}">
            <i class="fa-solid fa-lock text-[10px]"></i>
            ${!st.detailPanelOpen ? `<span>Bloqueo de pantalla:${st.lockOn ? 'ON' : 'OFF'}</span>` : ''}
          </button>
          <button type="button" onclick="m5HandleToggleSync()"
                  class="px-2 py-1 rounded-md flex items-center gap-1 cursor-pointer ${st.syncOn ? 'bg-white text-slate-900 font-bold' : 'text-slate-200 hover:bg-white/10'}">
            <i class="fa-solid fa-rotate text-[10px]"></i>
            <span>Sincronización:${st.syncOn ? 'ON' : 'OFF'}</span>
          </button>
          <button type="button" onclick="m5IsolatedState.wbOn=!m5IsolatedState.wbOn; rerenderM5()"
                  class="px-2 py-1 rounded-md flex items-center gap-1 cursor-pointer ${st.wbOn ? 'bg-white text-slate-900 font-bold' : 'text-slate-200 hover:bg-white/10'}">
            <i class="fa-solid fa-pen text-[10px]"></i>
            <span>Pizarra:${st.wbOn ? 'ON' : 'OFF'}</span>
          </button>
          <button type="button" title="Material de referencia" class="w-6 h-6 rounded-md text-slate-200 hover:bg-white/10 flex items-center justify-center cursor-pointer">
            <i class="fa-solid fa-puzzle-piece text-[10px]"></i>
          </button>
          <button type="button" title="Pantalla completa" class="w-6 h-6 rounded-md text-slate-200 hover:bg-white/10 flex items-center justify-center cursor-pointer">
            <i class="fa-solid fa-expand text-[10px]"></i>
          </button>
          <span class="text-slate-200 font-mono text-[10px] px-1"><i class="fa-solid fa-magnifying-glass mr-0.5"></i>100%</span>
          <button type="button" class="px-2.5 py-1 rounded-md bg-[#2563EB] text-white font-bold text-[10px] flex items-center gap-1 cursor-pointer">
            <i class="fa-regular fa-id-card"></i>
            <span>Pasar lista</span>
          </button>
          <button type="button" onclick="m5HandleOpenDetailTool()" title="Detalle por estudiante (6/10)"
                  class="px-2 py-1 rounded-md font-bold flex items-center gap-1 cursor-pointer ${st.detailPanelOpen ? 'bg-white text-slate-900 ring-2 ring-[#10B981]' : 'bg-white/15 hover:bg-white/25 text-white'}">
            <i class="fa-solid fa-user-group text-[10px]"></i>
            <span class="font-mono text-[10px]">6/10</span>
          </button>
        </div>
      </div>

      <div class="flex-1 min-w-0 flex overflow-hidden bg-white">
        <!-- Panel oscuro izquierdo con miniaturas visuales reales (visible en Captura 152050; oculto al abrir Detalle por estudiante en Captura 152304) -->
        ${!st.detailPanelOpen ? `
          <div class="w-[165px] bg-[#1E232D] text-white p-2.5 flex flex-col overflow-y-auto custom-scroll shrink-0 text-[10px] space-y-2 border-r border-slate-700">
            <div>
              <div class="text-[9.5px] text-slate-400">Clase de Lenguaje 6° grado</div>
              <div class="text-[10.5px] font-bold leading-snug">(2) Las tablas de doble entrada</div>
            </div>
            <div class="space-y-1.5 pt-1">
              ${slidesList.map(sl => `
                <div class="space-y-1">
                  ${sl.num === 1 ? '<div class="text-[9.5px] text-emerald-400 font-bold">● Repaso y anticipación</div>' : ''}
                  ${sl.num === 2 ? '<div class="text-[9.5px] text-emerald-400 font-bold pt-1">● Comprensión</div>' : ''}
                  ${sl.num === 4 ? '<div class="text-[9.5px] text-emerald-400 font-bold pt-1">● Ejercitación modelada y guiada</div>' : ''}
                  <div onclick="m5IsolatedState.selectedSlide=${sl.num}; rerenderM5()"
                       class="p-1.5 rounded-lg border-2 transition cursor-pointer ${st.selectedSlide === sl.num ? 'border-[#3B82F6] bg-white text-slate-900 shadow-sm' : 'border-slate-700 bg-white/95 text-slate-700 opacity-85 hover:opacity-100'}">
                    <div class="flex items-center justify-between text-[8.5px] font-bold mb-1">
                      <span>${sl.num}</span>
                      <span class="px-1 py-0.2 rounded bg-blue-50 text-[#2563EB] font-mono">👥 6/10</span>
                    </div>
                    ${renderM5SlideMiniThumbHTML(sl.num)}
                    <div class="text-[9px] font-extrabold mt-1 truncate">${sl.title}</div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <!-- Área central de la actividad -->
        <div class="flex-1 min-w-0 bg-white p-3.5 flex flex-col overflow-y-auto custom-scroll">
          <div class="text-xs font-extrabold text-slate-700 mb-1">${curSlide.title}</div>
          ${docSlideHTML}
          <div class="pt-3 flex justify-center">
            <span class="px-5 py-1.5 rounded-lg bg-slate-200 text-slate-500 text-xs font-bold">Ver resultados</span>
          </div>
        </div>

        <!-- Panel derecho: Detalle por estudiante 10 (Capturas 152304..153316) -->
        ${st.detailPanelOpen ? `
          <div class="w-56 bg-white border-l border-slate-200 p-2.5 flex flex-col overflow-hidden shrink-0">
            <div class="flex items-center justify-between pb-1.5 shrink-0">
              <span class="text-xs font-extrabold text-slate-900">Detalle por estudiante <span class="text-[#10B981]">10</span></span>
              <span class="text-slate-400 text-xs">×</span>
            </div>
            <div class="grid grid-cols-2 gap-1.5 py-1.5 border-b border-slate-100 shrink-0">
              <div>
                <div class="text-[8.5px] text-slate-500 leading-tight">Tasa de finalización de entrega</div>
                <div class="text-sm font-extrabold text-slate-900 mt-0.5">60<span class="text-[9px]">%</span></div>
              </div>
              <div>
                <div class="text-[8.5px] text-slate-500 leading-tight">Tasa de respuesta correcta</div>
                <div class="text-sm font-extrabold text-slate-900 mt-0.5">83<span class="text-[9px]">%</span></div>
              </div>
            </div>
            <div class="text-[9px] text-slate-400 font-semibold py-1 flex justify-between shrink-0">
              <span>Nombre</span>
              <span>Estado · Tiempo</span>
            </div>
            <div class="flex-1 overflow-y-auto custom-scroll divide-y divide-slate-100 text-[10px]">
              <div class="py-1.5 px-2 rounded bg-[#ECFDF5] font-bold text-slate-900 mb-1 flex items-center justify-between">
                <span># Pantalla del profesor</span>
                <i class="fa-solid fa-desktop text-[#10B981]"></i>
              </div>
              ${students10.map(s => `
                <div title="${s.dotLabel}" class="py-1.5 px-1 flex items-center justify-between gap-1 ${s.num === 1 ? 'bg-slate-50/80' : ''}">
                  <div class="flex items-center gap-1.5 min-w-0">
                    <span class="font-mono text-[9px] text-slate-400 shrink-0">${s.num}</span>
                    <span class="w-2 h-2 rounded-full ${s.dot} shrink-0"></span>
                    <span class="truncate ${s.num === 1 ? 'font-bold text-slate-900' : 'text-slate-700'}">${s.short}</span>
                  </div>
                  <div class="flex items-center gap-1 shrink-0">
                    ${s.stateHTML}
                    <span class="font-mono text-[9px] text-slate-400">${s.time}</span>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    `;

    if (st.detailPanelOpen) {
      const leftSplitHTML = `
        ${renderDualPaneBrowserAddressBarHTML('global-aidt-base.vercel.app/#/classroom/c-04/class-mode/lang-1-2', false)}
        ${docModePaneContent}
      `;
      viewportHTML = window.AIDT_SCENES.splitViewport(leftSplitHTML, renderM5StudentPaneInner());
    } else {
      viewportHTML = `<div class="flex-1 h-full flex flex-col overflow-hidden bg-white">${docModePaneContent}</div>`;
    }
  } else {
    // VISTA DE DOCENTE EN PORTAL AIDT (Capturas 151816, 151950, 152024, 153427..154935)
    const curNav = st.activeNav || 'hoy';
    const isSplitNow = !!st.splitAfterAiSend;
    let docCenterHTML = '';

    if (curNav === 'hoy') {
      docCenterHTML = renderSharedClaseDeHoyHTML('M5');
    } else if (curNav === 'realtime') {
      // Capturas 151950, 153427, 154333, 154355: 3 columnas reales + Matriz de Resumen de aprendizaje
      const renderCell = (c) => {
        if (c === 'ok') return '<span class="inline-block w-2.5 h-2.5 rounded-full border-[1.8px] border-[#2563EB]"></span>';
        if (c === 'chk') return '<i class="fa-solid fa-check text-[#16A34A] text-[10px]"></i>';
        if (c === 'err') return '<i class="fa-solid fa-xmark text-[#EF4444] text-[10px]"></i>';
        if (c === 'prog') return '<span class="inline-block w-2.5 h-2.5 rounded-full border-[1.8px] border-dashed border-[#22C55E]"></span>';
        return '<span class="inline-block w-2.5 h-2.5 rounded-full border-[1.6px] border-dashed border-slate-300"></span>';
      };

      const isResumen = st.subView === 'resumen';
      docCenterHTML = `
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-3 h-full">
          <!-- Columna izquierda interna de lección (< ≡ Lista de clases: 2 / 4 > ×) -->
          <div class="lg:col-span-3 rounded-2xl bg-white border border-slate-200 p-3 space-y-2.5 text-xs">
            <div class="flex items-center justify-between text-[10.5px] text-slate-500 border-b border-slate-100 pb-2">
              <span>‹ &nbsp;≡ Lista de clases: 2 / 4 &nbsp;›</span>
              <span>×</span>
            </div>
            <div>
              <span class="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold">En público</span>
              <h5 class="text-sm font-extrabold text-slate-900 mt-1">(2) Las tablas de doble entrada</h5>
              <div class="text-[10.5px] text-slate-400">Repaso</div>
            </div>
            <div class="space-y-1.5 pt-1">
              <div class="p-2 rounded-xl border border-slate-200 bg-slate-50/70">
                <div class="text-[9.5px] text-slate-400">Calificación individual</div>
                <div class="font-bold text-slate-900">Repaso y anticipación</div>
                <div class="mt-1 px-2 py-1 rounded-lg bg-emerald-50 text-slate-900 font-semibold text-[11px]">6/10 Detectives de información</div>
              </div>
              <div class="p-2 rounded-xl border border-slate-100">
                <div class="text-[9.5px] text-slate-400">Calificación individual</div>
                <div class="font-bold text-slate-800">Comprensión</div>
                <div class="text-[10.5px] text-slate-500 mt-1">6/10 ¡Entendamos las tablas! (1)</div>
                <div class="text-[10.5px] text-slate-500">6/10 ¡Entendamos las tablas! (2)</div>
              </div>
              <div class="p-2 rounded-xl border border-slate-100">
                <div class="text-[9.5px] text-slate-400">Calificación individual</div>
                <div class="font-bold text-slate-800">Ejercitación modelada y guiada</div>
                <div class="text-[10.5px] text-slate-500 mt-1">6/10 La tabla del recreo</div>
              </div>
            </div>
          </div>

          <!-- Columna central (expande a 9 cols cuando Resumen de aprendizaje está abierto, igual que Capturas 154333 & 154355) -->
          <div class="${isResumen ? 'lg:col-span-9' : 'lg:col-span-6'} rounded-2xl bg-white border border-slate-200 p-3.5 space-y-3 flex flex-col">
            <div class="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
              <div class="relative flex items-center gap-2">
                <button type="button" onclick="m5IsolatedState.profDropdownOpen=!m5IsolatedState.profDropdownOpen; rerenderM5()"
                        class="px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-800 flex items-center gap-2 cursor-pointer">
                  <span class="w-5 h-5 rounded bg-emerald-100 text-emerald-700 flex items-center justify-center text-[10px]"><i class="fa-solid fa-table-cells"></i></span>
                  <span>${st.valeriaSelectedInResumen && isResumen ? 'Escobar Mejí...' : 'Profesor'}</span>
                  <span class="text-[10px] text-slate-400 ml-1">◀ ▶</span>
                </button>
                ${st.profDropdownOpen ? `
                  <div onclick="event.stopPropagation()" style="background-color:#FFFFFF;" class="absolute left-0 top-10 z-40 w-56 bg-white rounded-2xl border border-slate-200 shadow-2xl py-1.5 text-xs">
                    <button type="button" onclick="m5IsolatedState.subView='resumen'; m5IsolatedState.profDropdownOpen=false; clearSimMistakeToast(); rerenderM5()"
                            class="w-full px-3.5 py-2 text-left hover:bg-emerald-50 font-extrabold text-[#059669] flex items-center gap-2 cursor-pointer">
                      <i class="fa-solid fa-table-cells"></i>
                      <span>Resumen de aprendizaje</span>
                    </button>
                    <div class="border-t border-slate-100 my-1"></div>
                    ${students10.map(s => `<div class="px-3.5 py-1 text-slate-600 text-[11px] truncate">${s.name}</div>`).join('')}
                  </div>
                ` : ''}
              </div>
              <div class="flex items-center gap-2">
                ${!isResumen ? `
                  <button type="button" onclick="m5HandleOpenModeClassModal()"
                          class="px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-900 hover:text-white text-slate-800 text-xs font-bold flex items-center gap-1.5 transition cursor-pointer">
                    <i class="fa-solid fa-display text-[10px]"></i>
                    <span>Modo Clase</span>
                  </button>
                ` : `
                  <span class="w-7 h-7 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 text-xs"><i class="fa-solid fa-user-group"></i></span>
                `}
              </div>
            </div>

            ${isResumen ? `
              <!-- Matriz exacta de Resumen de aprendizaje (Capturas 154333 & 154355) -->
              <div class="overflow-x-auto rounded-xl border border-slate-200">
                <table class="w-full text-[11px] border-collapse">
                  <thead>
                    <tr class="bg-[#F8FAFC] text-slate-600 font-bold border-b border-slate-200">
                      <th rowspan="2" class="p-2.5 border-r border-slate-200 text-left w-44"></th>
                      <th class="p-1.5 border-r border-slate-200 text-center">1</th>
                      <th colspan="2" class="p-1.5 border-r border-slate-200 text-center">2</th>
                      <th colspan="7" class="p-1.5 border-r border-slate-200 text-center">3</th>
                      <th colspan="4" class="p-1.5 text-center">4</th>
                    </tr>
                    <tr class="bg-[#F8FAFC] text-slate-500 font-semibold border-b border-slate-200 text-[10px]">
                      ${['-','2-1','2-2','3-1','3-2','3-3','3-4','3-5','3-6','3-7','4-1','4-2','4-3','4-4'].map(h => `<th class="py-1 px-1.5 border-r border-slate-200 text-center font-mono ${h==='3-5'?'bg-[#FFF3E8]':''}">${h}</th>`).join('')}
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-200">
                    ${students10.map(s => {
                      const isVal = s.id === 'escobar';
                      return `
                        <tr class="transition ${isVal && st.valeriaSelectedInResumen ? 'bg-[#ECFDF5]' : 'hover:bg-slate-50'}">
                          <td class="px-2.5 py-2 border-r border-slate-200">
                            <button type="button" onclick="m5HandleSelectResumenStudent('${s.id}')"
                                    class="w-full text-left flex items-center justify-between gap-2 hover:text-[#2563EB] cursor-pointer ${isVal ? 'font-extrabold text-slate-900' : 'font-semibold text-slate-700'}">
                              <span>${s.name}</span>
                              <i class="fa-regular fa-paper-plane text-slate-400 text-[10px]"></i>
                            </button>
                          </td>
                          ${s.matrix.map((c, ci) => `<td class="py-2 px-1.5 border-r border-slate-100 text-center ${ci===7?'bg-[#FFF3E8]/70':''}">${renderCell(c)}</td>`).join('')}
                        </tr>
                      `;
                    }).join('')}
                  </tbody>
                </table>
              </div>
            ` : `
              <div class="text-[10.5px] text-slate-400 flex items-center gap-1.5">
                <span class="text-[#059669] font-bold">Grupo</span>
                <span>Repaso y anticipación</span>
                <span>/</span>
                <span class="text-slate-700 font-bold">Detectives de información</span>
              </div>
              ${renderSharedLanguageSlideHTML(2, st.selectedSlide, false, 'C', false, '')}
            `}
          </div>

          <!-- Columna derecha Detalle por estudiante 10 × (cuando no está en Resumen expandido) -->
          ${!isResumen ? `
            <div class="lg:col-span-3 rounded-2xl bg-white border border-slate-200 p-3 flex flex-col justify-between text-xs">
              <div class="space-y-2">
                <div class="flex items-center justify-between">
                  <span class="font-extrabold text-slate-900">Detalle por estudiante <span class="text-[#10B981]">10</span></span>
                  <span class="text-slate-400">×</span>
                </div>
                <div class="grid grid-cols-2 gap-2 py-1.5 border-b border-slate-100">
                  <div>
                    <div class="text-[9px] text-slate-400">Tasa de finalización</div>
                    <div class="text-base font-extrabold text-slate-900">60<span class="text-[10px]">%</span></div>
                  </div>
                  <div>
                    <div class="text-[9px] text-slate-400">Tasa de respuesta</div>
                    <div class="text-base font-extrabold text-slate-900">83<span class="text-[10px]">%</span></div>
                  </div>
                </div>
                <div class="divide-y divide-slate-100 text-[10.5px]">
                  <div class="py-1.5 px-2 rounded bg-[#ECFDF5] font-bold text-slate-900 mb-1 flex items-center justify-between">
                    <span># Pantalla del profesor</span>
                    <i class="fa-solid fa-desktop text-[#10B981]"></i>
                  </div>
                  ${students10.map(s => `
                    <div class="py-1.5 px-1 flex items-center justify-between gap-1">
                      <div class="flex items-center gap-1.5 min-w-0">
                        <span class="font-mono text-[9.5px] text-slate-400">${s.num}</span>
                        <span class="w-2 h-2 rounded-full ${s.dot} shrink-0"></span>
                        <span class="truncate text-slate-700">${s.short}</span>
                      </div>
                      <div class="flex items-center gap-1 shrink-0">
                        ${s.stateHTML}
                        <span class="font-mono text-[9.5px] text-slate-400">${s.time}</span>
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>
          ` : ''}
        </div>
      `;
    } else if (curNav === 'progreso') {
      // CAPTURAS 154452..154935: Mi progreso (Tablero de Clase de Lenguaje + Estado por unidad + Panel individual Valeria Sofía)
      const isValeriaPanel = st.progressStudentFilter === 'Escobar Mejía, Valeria Sofía';
      docCenterHTML = `
        <div class="max-w-5xl mx-auto space-y-4 pb-8">
          <div class="flex items-center justify-between flex-wrap gap-2">
            <div class="flex items-center gap-2.5 min-w-0">
              <div class="w-8 h-8 rounded-xl bg-[#65A30D] text-white flex items-center justify-center text-[9.5px] font-mono font-extrabold shrink-0">○=<br>×≡</div>
              <h4 class="text-base sm:text-lg font-extrabold text-slate-900 truncate">Tablero de ${isMathDoc ? 'Clase de Matemática' : 'Clase de Lenguaje'}</h4>
              <select onchange="m5HandleSelectProgressStudent(this.value)"
                      class="px-3 py-1.5 rounded-xl border border-[#2563EB] bg-white text-xs font-bold text-[#1D4ED8] cursor-pointer">
                <option value="Toda la clase" ${!isValeriaPanel ? 'selected' : ''}>Toda la clase</option>
                ${students10.map(s => `<option value="${s.name}" ${st.progressStudentFilter === s.name ? 'selected' : ''}>${s.name}</option>`).join('')}
              </select>
            </div>
          </div>

          ${isValeriaPanel ? `
            <!-- Captura 154935.png: Panel individual exacto de Escobar Mejía, Valeria Sofía -->
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div class="lg:col-span-4 p-5 rounded-2xl bg-white border border-slate-200 flex flex-col items-center justify-between text-center space-y-3">
                <div class="pt-2 space-y-2">
                  <div class="w-16 h-16 rounded-full bg-[#1D4ED8] text-white font-extrabold text-sm flex items-center justify-center mx-auto">Valeria</div>
                  <h5 class="text-base font-extrabold text-slate-900">Escobar Mejía, Valeria Sofía</h5>
                </div>
                <div class="w-full text-left space-y-1">
                  <div class="text-[10.5px] font-bold text-slate-600">Aprendizaje reciente</div>
                  <div class="p-3 rounded-xl border border-slate-200 bg-slate-50/70">
                    <div class="text-[9.5px] text-slate-400">Unidad 2. El mundo de la novela</div>
                    <div class="text-xs font-extrabold text-slate-900">Repaso y anticipación</div>
                  </div>
                </div>
              </div>

              <div class="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div class="p-4 rounded-2xl bg-white border border-slate-200 space-y-2">
                  <div class="text-xs font-extrabold text-slate-900">Clases completadas</div>
                  <div class="text-[10px] text-slate-400">49 de 87 actividades de aprendizaje completadas</div>
                  <div class="text-2xl font-extrabold text-slate-900 pt-2">56.3<span class="text-xs">%</span></div>
                  <div class="text-[10px] text-slate-500 space-y-0.5">
                    <div>■ Problemas - completados 33 en total</div>
                    <div>■ Actividades - completadas 16 en total</div>
                  </div>
                </div>

                <div class="p-4 rounded-2xl bg-white border border-slate-200 space-y-2">
                  <div class="flex items-center justify-between">
                    <span class="text-xs font-extrabold text-slate-900">Promedio de tasa de respuestas correctas</span>
                    <span class="text-xl font-extrabold text-slate-900">57<span class="text-xs">%</span></span>
                  </div>
                  <div class="text-[10px] text-slate-400">Tasa promedio de respuestas correctas de 7 unidades de lección estudiadas</div>
                  <div class="w-full h-3 rounded bg-slate-100 overflow-hidden flex">
                    <div class="bg-emerald-300 h-full" style="width:60%"></div>
                    <div class="bg-rose-300 h-full" style="width:40%"></div>
                  </div>
                  <div class="text-[10px] text-slate-500">■ Correctas 20 &nbsp; ■ Incorrectas 13</div>
                </div>

                <div class="p-4 rounded-2xl bg-white border border-slate-200 flex items-center justify-between">
                  <div>
                    <div class="text-xs font-extrabold text-slate-900">Tasa de finalización de preguntas</div>
                    <div class="text-[10px] text-slate-400">33 de 57 problemas completados</div>
                  </div>
                  <span class="text-xl font-extrabold text-slate-900">58<span class="text-xs">%</span></span>
                </div>

                <div class="p-4 rounded-2xl bg-white border border-slate-200 flex items-center justify-between">
                  <div>
                    <div class="text-xs font-extrabold text-slate-900">Tasa de finalización de actividades</div>
                    <div class="text-[10px] text-slate-400">16 completadas de un total de 30 actividades</div>
                  </div>
                  <span class="text-xl font-extrabold text-slate-900">53<span class="text-xs">%</span></span>
                </div>
              </div>

              <!-- Estado de logro de conocimiento (Captura 154935.png) -->
              <div class="lg:col-span-12 space-y-3">
                <h5 class="text-base font-extrabold text-slate-900">Estado de logro de conocimiento</h5>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div class="p-4 rounded-2xl bg-white border border-slate-200 space-y-1">
                    <div class="text-xs font-extrabold text-slate-900">Tasa de adquisición</div>
                    <div class="text-[10px] text-slate-400">De un total de 4 conocimientos, 1 adquiridos</div>
                    <div class="text-2xl font-extrabold text-slate-900 pt-2">25<span class="text-xs">%</span></div>
                  </div>
                  <div class="p-4 rounded-2xl bg-white border border-slate-200 space-y-2">
                    <div class="text-xs font-extrabold text-slate-900">Lista de conocimientos</div>
                    <div class="px-3 py-1.5 rounded-full bg-[#16A34A] text-white text-[10.5px] font-bold flex items-center justify-between">
                      <span class="truncate">Construcción - Producto: Un texto...</span>
                      <span>2026-09-21</span>
                    </div>
                  </div>
                  <div class="p-4 rounded-2xl bg-white border border-slate-200 space-y-1.5 text-[10.5px]">
                    <div class="text-xs font-extrabold text-slate-900">Lista por Fecha de aprendizaje</div>
                    <div class="px-2.5 py-1 rounded-full bg-rose-500 text-white font-bold flex justify-between"><span>Lectura - Personajes y ambiente</span><span>2026-10-02</span></div>
                    <div class="px-2.5 py-1 rounded-full bg-rose-500 text-white font-bold flex justify-between"><span>Las tablas de doble entrada</span><span>2026-09-28</span></div>
                    <div class="px-2.5 py-1 rounded-full bg-[#16A34A] text-white font-bold flex justify-between"><span>Construcción - Producto: Un te...</span><span>2026-09-21</span></div>
                  </div>
                </div>
              </div>
            </div>
          ` : `
            <!-- Capturas 154452..154829: Tablero Toda la clase -->
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div class="lg:col-span-4 space-y-3">
                <div class="grid grid-cols-2 gap-3">
                  <div class="p-4 rounded-2xl bg-white border border-slate-200">
                    <div class="text-[11px] font-bold text-slate-600">No. de estudiantes</div>
                    <div class="text-2xl font-extrabold text-slate-900 mt-3">10<span class="text-[11px] font-normal text-slate-500 ml-1">Estudiante(s)</span></div>
                  </div>
                  <div class="p-4 rounded-2xl bg-white border border-slate-200">
                    <div class="text-[11px] font-bold text-slate-600">Aciertos promedio de la clase</div>
                    <div class="text-2xl font-extrabold text-slate-900 mt-1">76.8<span class="text-xs">%</span></div>
                  </div>
                </div>
                <div class="p-4 rounded-2xl bg-white border border-slate-200">
                  <div class="text-[11px] font-bold text-slate-600">Tasa de progreso de la clase</div>
                  <div class="text-2xl font-extrabold text-slate-900 mt-1">50<span class="text-xs">%</span></div>
                  <div class="text-[10px] text-slate-400">Total 4 clases, 2 clases completadas</div>
                </div>
              </div>

              <div class="lg:col-span-8 p-4 rounded-2xl bg-white border border-slate-200 space-y-2">
                <div class="text-xs font-extrabold text-slate-900">Progreso de los estudiantes</div>
                <div class="relative h-52 border border-slate-200 ml-7 bg-white">
                  <span class="absolute -left-7 top-0 text-[9px] text-slate-400">100%</span>
                  <span class="absolute -left-6 top-1/2 text-[9px] text-slate-400">50%</span>
                  <span class="absolute -left-5 bottom-0 text-[9px] text-slate-400">0%</span>
                  ${students10.map(s => `
                    <div onclick="m5HandleSelectProgressStudent('${s.name}')" title="${s.name} (Aciertos: ${s.acc})"
                         class="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-10 hover:z-30" style="left:${s.x}%; top:${s.y}%;">
                      <div class="w-4 h-4 rounded-full transition ${s.id === 'escobar' ? 'bg-rose-400/50 border-2 border-rose-500' : 'bg-amber-300/40 border-2 border-amber-400'} group-hover:scale-125"></div>
                      <div style="background-color:#FFFFFF;" class="hidden group-hover:block absolute left-4 top-0 z-40 w-52 p-2.5 rounded-xl bg-white border border-slate-200 shadow-lg text-[10px]">
                        <div class="font-bold text-slate-900">${s.name}</div>
                        <div class="text-slate-500 mt-0.5">Aciertos <strong>${s.acc}</strong> · Clases completadas <strong>${s.fin}</strong></div>
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>

            <!-- Estado de aprendizaje por unidad (Capturas 154520 & 154654) -->
            <div class="space-y-3">
              <h4 class="text-base font-extrabold text-slate-900">Estado de aprendizaje por unidad</h4>
              <div class="rounded-2xl bg-white border border-slate-200 overflow-hidden">
                <div onclick="m5IsolatedState.lesson2Open=!m5IsolatedState.lesson2Open; rerenderM5()"
                     class="px-4 py-3.5 flex items-center justify-between cursor-pointer hover:bg-slate-50">
                  <div class="flex items-center gap-2 text-xs font-extrabold text-slate-900">
                    <i class="fa-solid fa-chevron-${st.lesson2Open ? 'down' : 'right'} text-[10px] text-slate-400"></i>
                    <span class="text-purple-500"><i class="fa-solid fa-cube"></i></span>
                    <span>(2) Las tablas de doble entrada</span>
                  </div>
                  <span class="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10.5px] font-bold">En público</span>
                </div>
                ${st.lesson2Open ? `
                  <div class="p-4 border-t border-slate-100 space-y-3 bg-[#FBFBFD]">
                    <div class="flex items-center justify-between flex-wrap gap-2">
                      <div class="text-xs font-extrabold text-slate-900"><i class="fa-solid fa-layer-group text-slate-500 mr-1.5"></i>Repaso y anticipación</div>
                      <div class="flex items-center gap-2 text-[10.5px]">
                        <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold">Tasa de finalización 72.2%</span>
                        <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold">Tasa promedio de respuestas correctas 75.7%</span>
                      </div>
                    </div>
                    <div class="grid grid-cols-3 gap-3 bg-white rounded-xl border border-slate-200 p-3 text-xs">
                      <div>
                        <div class="text-[10px] text-slate-400">Composición de la unidad de clase</div>
                        <div class="text-lg font-extrabold text-slate-900 mt-1">18 <span class="text-[11px] font-normal text-slate-500">Aprendizajes</span></div>
                      </div>
                      <div>
                        <div class="text-[10px] text-slate-400">Tasa de finalización de clase</div>
                        <div class="text-lg font-extrabold text-slate-900 mt-1">72.2<span class="text-xs">%</span></div>
                      </div>
                      <div>
                        <div class="text-[10px] text-slate-400">Aciertos promedio de la clase</div>
                        <div class="text-lg font-extrabold text-slate-900 mt-1">75.7<span class="text-xs">%</span></div>
                      </div>
                    </div>
                    <div class="space-y-1.5">
                      <div class="text-xs font-extrabold text-slate-900">Comentarios del profesor asistente de IA</div>
                      <div class="p-4 rounded-xl bg-white border border-[#C084FC] flex items-start gap-3 text-xs text-slate-800 leading-relaxed">
                        <span class="w-9 h-9 rounded-full bg-gradient-to-br from-[#A855F7] to-[#3B82F6] text-white flex items-center justify-center text-sm shrink-0 mt-0.5"><i class="fa-solid fa-wand-magic-sparkles"></i></span>
                        <div class="space-y-2.5">
                          <p>De 10 estudiantes en total, 3 han completado la tarea. Según la tasa de aciertos, se clasificaron en tres grupos: 6 en el grupo avanzado, 4 en el intermedio y 0 en el inicial. Según el desempeño de cada estudiante, se puede enviar contenido de aprendizaje personalizado.</p>
                          <button type="button" onclick="m5IsolatedState.aiModalOpen=true; rerenderM5()"
                                  class="px-3.5 py-2 rounded-lg bg-[#3B82F6] hover:bg-blue-600 text-white font-bold text-xs inline-flex items-center gap-1.5 shadow-2xs cursor-pointer">
                            <span class="px-1 py-0.2 rounded bg-white/20 text-[9.5px] font-extrabold">AI</span>
                            <span>Enviar aprendizaje personalizado</span>
                            <i class="fa-regular fa-paper-plane text-[10px]"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ` : ''}
              </div>
            </div>

            <!-- Ver el estado de aprendizaje en detalle (Captura 154654.png) -->
            <div class="space-y-3">
              <h4 class="text-base font-extrabold text-slate-900">Ver el estado de aprendizaje en detalle</h4>
              <div class="p-4 rounded-2xl bg-white border border-slate-200 space-y-2">
                <div class="text-xs font-extrabold text-slate-900">Registro de aprendizaje por estudiante</div>
                <table class="w-full text-left text-[11px]">
                  <thead>
                    <tr class="border-b border-slate-200 text-slate-400 text-[10px]">
                      <th class="py-1.5">#</th>
                      <th class="py-1.5">Nombre</th>
                      <th class="py-1.5 text-right">Tasa de finalización</th>
                      <th class="py-1.5 text-right">Tasa de aciertos</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100">
                    ${students10.map((s, i) => `
                      <tr onclick="m5HandleSelectProgressStudent('${s.name}')" class="hover:bg-slate-50 cursor-pointer">
                        <td class="py-1.5 font-mono text-slate-400">${i + 1}</td>
                        <td class="py-1.5 font-semibold text-slate-900">${s.name}</td>
                        <td class="py-1.5 text-right font-mono">${s.fin}</td>
                        <td class="py-1.5 text-right font-mono font-bold ${s.id === 'escobar' ? 'text-rose-600' : 'text-slate-800'}">${s.acc}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          `}
        </div>
      `;
    } else {
      docCenterHTML = renderM2SecondarySubViewHTML(curNav);
    }

    const aiModalHTML = st.aiModalOpen ? `
      <div onclick="m5IsolatedState.aiModalOpen=false; rerenderM5()" class="absolute inset-0 bg-slate-950/55 z-50 flex items-center justify-center p-4">
        <div onclick="event.stopPropagation()" style="background-color:#FFFFFF;" class="w-full max-w-xl mx-auto bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[86vh]">
          <div class="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between">
            <h4 class="text-sm sm:text-base font-extrabold text-slate-900">Enviar aprendizaje personalizado con IA</h4>
            <button type="button" onclick="m5IsolatedState.aiModalOpen=false; rerenderM5()" class="text-slate-400 hover:text-slate-700 text-base cursor-pointer">×</button>
          </div>
          <div class="p-5 overflow-y-auto custom-scroll space-y-3.5 text-xs">
            <div class="rounded-xl border border-slate-200/90 bg-white overflow-hidden">
              <div class="px-4 py-2.5 bg-[#F8F9FA] border-b border-slate-200/80 font-bold text-slate-800">
                <i class="fa-solid fa-users text-slate-500 mr-2"></i>Objetivo de aprendizaje · Grupo Intermedio / Básico
              </div>
              <div class="divide-y divide-slate-100">
                <div class="px-4 py-2 flex items-center justify-between">
                  <span class="font-semibold text-slate-900">Escobar Mejía, Valeria Sofía</span>
                  <span class="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-medium">Repaso (56.3%)</span>
                </div>
                <div class="px-4 py-2 flex items-center justify-between">
                  <span class="font-semibold text-slate-900">Hernández Aguilar, Carlos</span>
                  <span class="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-medium">Repaso (61.5%)</span>
                </div>
              </div>
            </div>

            <div class="rounded-xl border border-slate-200/90 bg-white overflow-hidden">
              <div class="px-4 py-2.5 bg-[#F8F9FA] border-b border-slate-200/80 font-bold text-slate-800">
                <i class="fa-solid fa-gear text-slate-500 mr-2"></i>Configuración detallada
              </div>
              <div class="p-4 space-y-3">
                <div class="space-y-1">
                  <label class="block font-bold text-slate-900">Título de la tarea</label>
                  <input type="text" value="${st.aiTaskTitle}" oninput="m5IsolatedState.aiTaskTitle=this.value" class="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-slate-800 font-medium">
                </div>
                <div class="space-y-1">
                  <label class="block font-bold text-slate-900">Período (Elige la fecha)</label>
                  <div class="flex items-center gap-2.5 flex-wrap">
                    <input type="date" value="${st.aiStartDate}" onchange="m5IsolatedState.aiStartDate=this.value" class="px-3 py-1.5 rounded-xl border border-slate-200 text-slate-800 font-mono">
                    <span class="text-slate-400">~</span>
                    <input type="date" value="${st.aiEndDate}" ${st.aiNoEndDate ? 'disabled' : ''} onchange="m5IsolatedState.aiEndDate=this.value" class="px-3 py-1.5 rounded-xl border border-slate-200 text-slate-800 font-mono disabled:bg-slate-100">
                    <label class="flex items-center gap-1.5 cursor-pointer text-slate-700 font-medium">
                      <input type="checkbox" ${st.aiNoEndDate ? 'checked' : ''} onchange="m5IsolatedState.aiNoEndDate=this.checked; rerenderM5()" class="accent-[#2563EB]">
                      <span>Sin fecha de finalización</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="px-5 py-3 border-t border-slate-100 bg-white flex items-center justify-end gap-2">
            <button type="button" onclick="m5IsolatedState.aiModalOpen=false; rerenderM5()" class="px-4 py-1.5 rounded-xl border border-slate-200 text-slate-700 font-semibold text-xs hover:bg-slate-50 cursor-pointer">Cancelar</button>
            <button type="button" onclick="event.stopPropagation(); m5HandleSubmitAiPersonalized()"
                    class="px-4 py-1.5 rounded-xl bg-[#3B82F6] hover:bg-blue-600 text-white font-bold text-xs flex items-center gap-1.5 shadow-2xs cursor-pointer">
              <span class="px-1 py-0.2 rounded bg-white/20 text-[9.5px] font-extrabold">AI</span>
              <span>Enviar aprendizaje personalizado</span>
              <i class="fa-regular fa-paper-plane text-[10px]"></i>
            </button>
          </div>
        </div>
      </div>
    ` : '';

    const confirmModeModalHTML = st.confirmModalOpen ? `
      <div class="absolute inset-0 bg-slate-950/55 z-40 flex items-center justify-center p-4">
        <div style="background-color:#FFFFFF;" class="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
          <div class="flex items-center justify-between">
            <h4 class="text-base font-extrabold text-slate-900">¿Deseas activar el Modo Clase?</h4>
            <button type="button" onclick="m5IsolatedState.confirmModalOpen=false; rerenderM5()" class="text-slate-400 hover:text-slate-700 text-base cursor-pointer">×</button>
          </div>
          <p class="text-xs text-slate-600 leading-relaxed">Activa el Modo Clase al iniciar una sesión en tiempo real con tus estudiantes para registrar tu asistencia y la ejecución de la clase. Si continúas sin activarlo, la sesión no será registrada como impartida.</p>
          <div class="flex justify-end gap-2 pt-2">
            <button type="button" onclick="m5IsolatedState.confirmModalOpen=false; rerenderM5()" class="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-600 cursor-pointer">Cancelar</button>
            <button type="button" onclick="m5HandleConfirmOpenModeClass()" class="px-5 py-2 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-bold shadow-sm cursor-pointer">Activar Modo Clase</button>
          </div>
        </div>
      </div>
    ` : '';

    const docNavItems = [
      { key: 'hoy', icon: 'fa-bullhorn', label: 'Clase de hoy', group: 'Espacio de clase' },
      { key: 'realtime', icon: 'fa-chalkboard', label: 'Clase regular en tiempo real', group: 'Espacio de clase' },
      { key: 'progreso', icon: 'fa-chart-line', label: 'Mi progreso', group: 'Espacio de clase' },
      { key: 'lista_clases', icon: 'fa-pen-to-square', label: 'Lista de clases regulares', group: 'Gestión de clases' },
      { key: 'lista_tareas', icon: 'fa-file-lines', label: 'Lista de tareas', group: 'Gestión de clases' },
      { key: 'info_aula', icon: 'fa-gear', label: 'Información del aula', group: 'Gestión de clases' },
      { key: 'asistencia', icon: 'fa-id-card', label: 'Control de asistencia', group: 'Gestión de clases' }
    ];

    const compactSidebar = isSplitNow || st.sidebarCollapsed;
    const breadcrumbLabel = {
      hoy: 'Clase de hoy',
      realtime: 'Clase regular en tiempo real',
      progreso: 'Mi progreso',
      lista_clases: 'Lista de clases regulares',
      lista_tareas: 'Lista de tareas',
      info_aula: 'Información del aula',
      asistencia: 'Control de asistencia'
    }[curNav] || 'Clase de hoy';

    const teacherShellHTML = `
      <div class="flex flex-1 h-full overflow-hidden bg-white relative">
        <div class="${compactSidebar ? 'w-11' : 'w-48'} h-full bg-[#F8F9FA] border-r border-slate-200 flex flex-col justify-between shrink-0 select-none z-20">
          <div class="p-2 space-y-2.5 overflow-y-auto custom-scroll">
            <div class="flex items-center justify-between px-1 py-0.5 relative">
              ${!compactSidebar ? `
                <button type="button" onclick="m5IsolatedState.classDropdownOpen=!m5IsolatedState.classDropdownOpen; rerenderM5()"
                        class="flex items-center gap-1 text-xs font-extrabold text-slate-900 truncate cursor-pointer">
                  <span class="truncate">${docShortTitle}</span>
                  <i class="fa-solid fa-chevron-down text-[9px] text-slate-400"></i>
                </button>
              ` : ''}
              <button type="button" onclick="m5IsolatedState.sidebarCollapsed=!m5IsolatedState.sidebarCollapsed; rerenderM5()"
                      class="w-6 h-6 rounded hover:bg-slate-200/70 text-slate-500 flex items-center justify-center text-xs cursor-pointer mx-auto">
                <i class="fa-solid ${compactSidebar ? 'fa-angles-right' : 'fa-angles-left'} text-[10px]"></i>
              </button>
              ${st.classDropdownOpen && !compactSidebar ? `
                <div style="background-color:#FFFFFF;" class="absolute left-0 top-8 z-40 w-48 bg-white rounded-xl border border-slate-200 shadow-xl py-1 text-xs">
                  <button type="button" onclick="m5HandleSwitchDocClass('6A-lang')" class="w-full px-3 py-1.5 text-left hover:bg-slate-50 font-semibold cursor-pointer">6A Clase de Lenguaje</button>
                  <button type="button" onclick="m5HandleSwitchDocClass('6A-math')" class="w-full px-3 py-1.5 text-left hover:bg-slate-50 font-semibold cursor-pointer">6A Clase de Matemática</button>
                </div>
              ` : ''}
            </div>
            <div class="space-y-1">
              ${!compactSidebar ? '<div class="px-2 text-[9.5px] font-semibold text-slate-400">Espacio de clase</div>' : ''}
              ${docNavItems.filter(x => x.group === 'Espacio de clase').map(it => `
                <button type="button" onclick="m5HandleSidebarNav('${it.key}')" title="${it.label}"
                        class="w-full ${compactSidebar ? 'px-1.5 justify-center' : 'px-2.5'} py-2 rounded-lg text-left text-[11px] flex items-center gap-2 transition cursor-pointer ${curNav === it.key ? 'bg-slate-200/90 text-slate-900 font-bold' : 'text-slate-600 hover:bg-slate-200/50 font-medium'}">
                  <i class="fa-solid ${it.icon} text-xs w-4 text-center shrink-0"></i>
                  ${!compactSidebar ? `<span class="truncate">${it.label}</span>` : ''}
                </button>
              `).join('')}
              ${!compactSidebar ? '<div class="px-2 pt-2 text-[9.5px] font-semibold text-slate-400">Gestión de clases</div>' : ''}
              ${docNavItems.filter(x => x.group === 'Gestión de clases').map(it => `
                <button type="button" onclick="m5HandleSidebarNav('${it.key}')" title="${it.label}"
                        class="w-full ${compactSidebar ? 'px-1.5 justify-center' : 'px-2.5'} py-2 rounded-lg text-left text-[11px] flex items-center gap-2 transition cursor-pointer ${curNav === it.key ? 'bg-slate-200/90 text-slate-900 font-bold' : 'text-slate-600 hover:bg-slate-200/50 font-medium'}">
                  <i class="fa-solid ${it.icon} text-xs w-4 text-center shrink-0"></i>
                  ${!compactSidebar ? `<span class="truncate">${it.label}</span>` : ''}
                </button>
              `).join('')}
            </div>
          </div>
          <div class="p-2 border-t border-slate-200">
            <button type="button" onclick="m5IsolatedState.step=3; rerenderM5()" title="Ir a Lista de Aulas"
                    class="w-full py-1.5 px-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-[10.5px] font-bold text-slate-700 flex items-center justify-center gap-1.5 cursor-pointer">
              <i class="fa-solid fa-house text-[10px]"></i>
              ${!compactSidebar ? '<span>Ir a Lista de Aulas</span>' : ''}
            </button>
          </div>
        </div>

        <div id="m5DocRightScroll" class="flex-1 min-w-0 h-full overflow-y-auto custom-scroll p-3.5 sm:p-4 bg-[#FBFBFD] space-y-3">
          <div class="flex items-center justify-between gap-2 text-xs border-b border-slate-200/80 pb-2">
            <div class="flex items-center gap-2 min-w-0">
              <span class="px-2 py-0.5 rounded bg-blue-50 text-[#1A64FF] font-bold text-[10px] shrink-0">Profesor</span>
              <span class="text-slate-400 shrink-0">Espacio de clase</span>
              <span class="text-slate-800 font-bold truncate">${breadcrumbLabel}</span>
            </div>
            <div class="flex items-center gap-2 shrink-0">
              ${curNav === 'realtime' ? '<span class="px-3 py-1 rounded-lg bg-[#6366F1] text-white text-[10.5px] font-bold">Pasar lista</span>' : ''}
              <span class="w-6 h-6 rounded-full bg-[#3B5BDB] text-white font-bold text-[10px] flex items-center justify-center">ML</span>
            </div>
          </div>
          ${docCenterHTML}
        </div>
        ${aiModalHTML}
        ${confirmModeModalHTML}
      </div>
    `;

    if (isSplitNow) {
      const docLeftInner = `
        ${renderDualPaneBrowserAddressBarHTML('global-aidt-base.vercel.app/#/classroom/c-04/dashboard', false)}
        ${teacherShellHTML}
      `;
      viewportHTML = window.AIDT_SCENES.splitViewport(docLeftInner, renderM5StudentPaneInner());
    } else {
      viewportHTML = teacherShellHTML;
    }
  }

  if (container) {
    if (st.step >= 4) {
      container.classList.remove('overflow-y-scroll');
      container.classList.add('overflow-hidden');
    } else {
      container.classList.remove('overflow-hidden');
      container.classList.add('overflow-y-scroll');
    }
  }

  container.innerHTML = renderSimulatorShell(mod, pct, topBrowserUrl, viewportHTML);
  const dScroll = document.getElementById('m5DocRightScroll');
  if (dScroll && prevDocScroll > 0) dScroll.scrollTop = prevDocScroll;
  const sScroll = document.getElementById('m5StuRightScroll');
  if (sScroll && prevStuScroll > 0) sScroll.scrollTop = prevStuScroll;
}

// =================================================================================================
// MANEJADORES EXCLUSIVOS DE LA PRÁCTICA 5 (M5)
// =================================================================================================
function m5HandleSwitchDocClass(classId) {
  const st = ensureM5IsolatedState();
  if (!isPracticeAt100('M5') && classId !== '6A-lang') {
    showSimMistakeToast('Ingresa al aula "6A Clase de Lenguaje".');
    st.classDropdownOpen = false;
    rerenderM5();
    return;
  }
  st.activeClassId = classId;
  st.classDropdownOpen = false;
  rerenderM5();
}

function m5HandleStartTodayClass() {
  const st = ensureM5IsolatedState();
  clearSimMistakeToast();
  st.activeNav = 'realtime';
  st.subView = 'actividad';
  if (st.step === 4) st.step = 5;
  rerenderM5();
}

function m5HandleOpenModeClassModal() {
  const st = ensureM5IsolatedState();
  clearSimMistakeToast();
  st.confirmModalOpen = true;
  rerenderM5();
}

function m5HandleConfirmOpenModeClass() {
  const st = ensureM5IsolatedState();
  clearSimMistakeToast();
  st.confirmModalOpen = false;
  st.step = 6;
  st.inClassMode = true;
  st.docBrowserTab = 'modo_clase';
  st.detailPanelOpen = false;
  st.stuAuthStep = 1;
  st.stuBrowserTab = 'aidt';
  st.stuHasNewTab = false;
  rerenderM5();
}

function m5HandleSwitchDocBrowserTab(tabKey) {
  const st = ensureM5IsolatedState();
  if (!isPracticeAt100('M5') && tabKey === 'portal' && getM5ActiveStageIndex() < 11) {
    showSimMistakeToast(getM5WrongActionToast());
    return;
  }
  clearSimMistakeToast();
  st.docBrowserTab = tabKey;
  if (tabKey === 'portal') {
    st.inClassMode = false;
    st.activeNav = 'realtime';
  }
  rerenderM5();
}

function m5HandleToggleLock() {
  const st = ensureM5IsolatedState();
  if (!isPracticeAt100('M5')) {
    showSimMistakeToast(getM5WrongActionToast());
    return;
  }
  st.lockOn = !st.lockOn;
  rerenderM5();
}

function m5HandleToggleSync() {
  const st = ensureM5IsolatedState();
  if (!isPracticeAt100('M5')) {
    showSimMistakeToast(getM5WrongActionToast());
    return;
  }
  st.syncOn = !st.syncOn;
  rerenderM5();
}

function m5HandleOpenDetailTool() {
  const st = ensureM5IsolatedState();
  if (!isPracticeAt100('M5') && getM5ActiveStageIndex() !== 6) {
    showSimMistakeToast(getM5WrongActionToast());
    return;
  }
  clearSimMistakeToast();
  st.detailPanelOpen = true;
  rerenderM5();
}

function m5HandleStuLoginGoogle() {
  const st = ensureM5IsolatedState();
  if (!isPracticeAt100('M5') && getM5ActiveStageIndex() !== 7) {
    showSimMistakeToast(getM5WrongActionToast());
    return;
  }
  clearSimMistakeToast();
  st.stuAuthStep = 2;
  rerenderM5();
}

function m5HandleStuPickAccount(isInstitutional) {
  const st = ensureM5IsolatedState();
  if (!isInstitutional) {
    showSimMistakeToast('Selecciona tu cuenta institucional registrada para continuar.');
    return;
  }
  clearSimMistakeToast();
  st.stuAuthStep = 3;
  rerenderM5();
}

function m5HandleStuEnterClass(classId) {
  const st = ensureM5IsolatedState();
  if (!isPracticeAt100('M5') && (st.stuYear !== '2026' || classId !== '6A-lang')) {
    showSimMistakeToast('Asegúrate de tener seleccionado el año 2026 e ingresa únicamente al aula "6A Clase de Lenguaje".');
    return;
  }
  clearSimMistakeToast();
  st.stuClassId = classId;
  st.stuAuthStep = 4;
  st.stuView = 'lista_clases';
  rerenderM5();
}

function m5HandleStuSelectLesson(lessonNum) {
  const st = ensureM5IsolatedState();
  clearSimMistakeToast();
  st.stuLessonNum = lessonNum;
  st.stuSlideIdx = 1;
  st.stuView = 'aprender';
  if (st.stuClassId === '6A-lang' && lessonNum === 2) {
    st.stuEnteredClass2Active = true;
  }
  rerenderM5();
}

function m5HandleStuSelectAnswer(val) {
  const st = ensureM5IsolatedState();
  const sKey = `${st.stuClassId}_L${st.stuLessonNum}_S${st.stuSlideIdx}`;
  st.stuSelectedAns[sKey] = val;
  rerenderM5();
}

function m5HandleStuOpenNewTab() {
  const st = ensureM5IsolatedState();
  if (!isPracticeAt100('M5') && getM5ActiveStageIndex() !== 8) {
    showSimMistakeToast(getM5WrongActionToast());
    return;
  }
  clearSimMistakeToast();
  st.stuHasNewTab = true;
  st.stuBrowserTab = 'new_tab';
  st.stuOpenedNewTabOrange = true;
  rerenderM5();
}

function m5HandleStuSwitchTab(tabKey) {
  const st = ensureM5IsolatedState();
  if (!isPracticeAt100('M5') && tabKey === 'aidt' && getM5ActiveStageIndex() === 9) {
    clearSimMistakeToast();
    st.stuBrowserTab = 'aidt';
    st.stuReturnedPlatformGreen = true;
    rerenderM5();
    return;
  }
  if (!isPracticeAt100('M5') && getM5ActiveStageIndex() !== 8 && getM5ActiveStageIndex() !== 9) {
    showSimMistakeToast(getM5WrongActionToast());
    return;
  }
  clearSimMistakeToast();
  st.stuBrowserTab = tabKey;
  if (tabKey === 'aidt' && st.stuOpenedNewTabOrange) {
    st.stuReturnedPlatformGreen = true;
  }
  rerenderM5();
}

function m5HandleStuCloseNewTab() {
  const st = ensureM5IsolatedState();
  clearSimMistakeToast();
  st.stuHasNewTab = false;
  st.stuBrowserTab = 'aidt';
  if (st.stuOpenedNewTabOrange) {
    st.stuReturnedPlatformGreen = true;
  }
  rerenderM5();
}

function m5HandleStuLogout() {
  const st = ensureM5IsolatedState();
  if (!isPracticeAt100('M5') && getM5ActiveStageIndex() !== 10) {
    showSimMistakeToast(getM5WrongActionToast());
    return;
  }
  clearSimMistakeToast();
  st.stuAuthStep = 1;
  st.stuBrowserTab = 'aidt';
  st.stuHasNewTab = false;
  st.stuProfileOpen = false;
  st.stuLoggedOutRed = true;
  rerenderM5();
}

function m5HandleSelectResumenStudent(stuId) {
  const st = ensureM5IsolatedState();
  if (!isPracticeAt100('M5') && stuId !== 'escobar') {
    showSimMistakeToast('Observa las respuestas incorrectas en el resumen de aprendizaje');
    return;
  }
  clearSimMistakeToast();
  st.valeriaSelectedInResumen = true;
  rerenderM5();
}

function m5HandleSidebarNav(key) {
  const st = ensureM5IsolatedState();
  if (!isPracticeAt100('M5')) {
    if (st.step === 4 && key !== 'realtime') {
      showSimMistakeToast('En "Clase de hoy", haz clic en el botón "Iniciar clase".');
      return;
    }
    if (key === 'progreso' && !st.valeriaSelectedInResumen) {
      showSimMistakeToast('Antes de ir a «Mi progreso», abre «Resumen de aprendizaje» y haz clic en el estudiante con más respuestas incorrectas');
      return;
    }
  }
  clearSimMistakeToast();
  st.activeNav = key;
  if (key === 'realtime' && st.step === 4) st.step = 5;
  rerenderM5();
}

function m5HandleSubmitAiPersonalized() {
  const st = ensureM5IsolatedState();
  clearSimMistakeToast();
  st.aiModalOpen = false;
  st.aiPersonalizedSent = true;
  st.splitAfterAiSend = true;
  st.stuAuthStep = 4;
  st.stuClassId = st.activeClassId;
  st.stuView = 'lista_clases';
  rerenderM5();
}

function m5HandleStuClickAssignedTask() {
  const st = ensureM5IsolatedState();
  clearSimMistakeToast();
  st.stuClickedAssignedTask = true;
  st.splitAfterAiSend = false;
  st.activeNav = 'progreso';
  st.progressStudentFilter = 'Toda la clase';
  rerenderM5();
}

function m5HandleSelectProgressStudent(stuName) {
  const st = ensureM5IsolatedState();
  if (!isPracticeAt100('M5') && stuName !== 'Escobar Mejía, Valeria Sofía' && stuName !== 'Toda la clase') {
    showSimMistakeToast('Abre el panel de Escobar Mejía, Valeria Sofía desde cualquiera de las vistas disponibles en el tablero de la clase.');
    return;
  }
  clearSimMistakeToast();
  st.progressStudentFilter = stuName;
  if (stuName === 'Escobar Mejía, Valeria Sofía') {
    st.valeriaDashboardOpened = true;
  }
  rerenderM5();
}

window.__aidtModuleRenderers['M5'] = renderM5MonitoringMetricsSimulator;
window.__aidtModuleHooks['M5'] = {
  enableClassModeBtn: true,
  keepTopBrowserTabs: () => ensureM5IsolatedState().step >= 6 && ensureM5IsolatedState().inClassMode,
  isDualPaneActive: () => m5IsDualPaneNow(),
  onHoyStartClass: () => m5HandleStartTodayClass(),
  onEnterClassMode: () => m5HandleOpenModeClassModal()
};
