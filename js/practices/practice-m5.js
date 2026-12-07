// =================================================================================================
// CONFIGURACIÓN EDITABLE DE ADMINISTRADOR — PRÁCTICA 5 (M5)
// Plan (23) + Capturas Oficiales M5 · 100% Independiente (m5IsolatedState)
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
// ESTADO 100% AISLADO DE M5 (CERO CÓDIGO COMPARTIDO CON M1–M4)
// =================================================================================================
let m5IsolatedState = null;

function createInitialM5IsolatedState() {
  return {
    step: 1,
    activeClassId: '6A-lang',
    classroomYear: '2026',
    activeNav: 'hoy',
    sidebarCollapsed: false,
    classDropdownOpen: false,
    profileMenuOpen: false,
    confirmModalOpen: false,
    docBrowserTab: 'portal', // 'portal' | 'modo_clase'
    inClassMode: false,
    detailPanelOpen: false,
    profDropdownOpen: false,
    subView: 'actividad', // 'actividad' | 'resumen'
    selectedSlide: 1,
    lockOn: false,
    syncOn: false,
    wbOn: false,
    wbColor: '#0F172A',
    wbStrokesBySlide: {},
    zoomLevel: 100,
    // Student independent browser & platform state
    stuAuthStep: 1, // 1: AIDT login, 2: Google chooser, 3: Lista de Aula, 4: Inside classroom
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
    // Step progression flags (Plan 23)
    stuEnteredClass2Active: false,
    stuOpenedNewTabOrange: false,
    stuReturnedPlatformGreen: false,
    stuLoggedOutRed: false,
    valeriaSelectedInResumen: false,
    // Mi progreso & AI Personalized Learning
    progressUnit: 'Repaso',
    lesson1Open: false,
    lesson2Open: true,
    aiModalOpen: false,
    aiConfigDetailsOpen: true,
    aiTaskTitle: '[Refuerzo] Aprendizaje personalizado',
    aiStartDate: '2026-12-07',
    aiEndDate: '2026-12-14',
    aiNoEndDate: false,
    aiPersonalizedSent: false,
    splitAfterAiSend: false,
    stuClickedAssignedTask: false,
    progressStudentFilter: 'Toda la clase',
    valeriaDashboardOpened: false,
    stuResultsTab: 'etapa',
    stuChartMetric: 'Clases completadas',
    // Teacher secondary views isolated state
    classroomTheme: 'basico',
    attendanceDate: '2026-11-27',
    attendanceTab: 'todo',
    extraTasks: []
  };
}

function ensureM5IsolatedState() {
  if (!m5IsolatedState) m5IsolatedState = createInitialM5IsolatedState();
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
  if (st.step === 4) return 'Inicia la clase "(2) Las tablas de doble entrada" en Clase de hoy.';
  if (st.step === 5) return 'Haz clic en el botón "Modo Clase" y confirma para abrir la vista de monitoreo.';
  const stg = getM5ActiveStageIndex();
  if (stg === 6) return 'Abre la herramienta "Detalle por estudiante" (ícono 👥 6/10) en la vista del docente.';
  if (stg === 7) return 'Inicia sesión en la Vista de estudiante para comprobar que el estado de Carlos Aguilar aparece activo (Verde).';
  if (stg === 8) return 'Abre una nueva pestaña (+) en el navegador del estudiante para comprobar que su estado cambia a Anaranjado.';
  if (stg === 9) return 'Regresa a la pestaña de la plataforma en el navegador del estudiante para verificar que su estado vuelve a Verde.';
  if (stg === 10) return 'Cierra la sesión en la Vista de estudiante para comprobar que su indicador cambia a Rojo (Desconectado).';
  if (stg === 11) return 'Antes de ir a «Mi progreso», abre «Resumen de aprendizaje» y haz clic en el estudiante con más respuestas incorrectas.';
  if (stg === 12) return 'En "Mi progreso", ve a "Estado de aprendizaje por unidad" → Clase (2) "Repaso y anticipación" y presiona "Enviar aprendizaje personalizado".';
  if (stg === 13) return 'Revisa la lista de tareas en la vista de estudiante y haz clic en la tarea con fecha asignada.';
  if (stg === 14) return 'Abre el panel de Escobar Mejía, Valeria Sofía desde cualquiera de las vistas disponibles en el tablero de la clase.';
  return 'Haz clic en el botón "Finalizar práctica" para registrar tu avance.';
}

function rerenderM5() {
  const vp = document.getElementById('practiceStudioViewport');
  if (vp) renderM5MonitoringMetricsSimulator(vp);
}

// =================================================================================================
// RENDERIZADOR PRINCIPAL DE M5 (FIEL A CAPTURAS REALES — SIN BOTONES INVENTADOS)
// =================================================================================================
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
    hoy: `https://aidt.app/class-room/${st.activeClassId}/today`,
    realtime: `https://aidt.app/class-room/${st.activeClassId}/real-time`,
    progreso: `https://aidt.app/class-room/${st.activeClassId}/progress`,
    lista_clases: `https://aidt.app/class-room/${st.activeClassId}/regular-classes`,
    lista_tareas: `https://aidt.app/class-room/${st.activeClassId}/tasks`,
    info_aula: `https://aidt.app/class-room/${st.activeClassId}/info`,
    asistencia: `https://aidt.app/class-room/${st.activeClassId}/attendance`
  };
  const topBrowserUrl = st.step === 1
    ? 'https://aidt.app/#/'
    : (st.step === 2
      ? 'https://accounts.google.com/v3/signin/accountchooser'
      : (st.step === 3
        ? `https://aidt.app/class-room?year=${st.classroomYear}`
        : (st.inClassMode && st.docBrowserTab === 'modo_clase'
          ? `https://aidt.app/class-room/${st.activeClassId}/live-mode`
          : (navUrlMap[st.activeNav] || navUrlMap.hoy))));

  // Barra superior de pestañas del navegador del docente cuando existe la pestaña de Modo Clase (Capturas 152050..153316)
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
                class="px-3.5 py-1.5 rounded-t-lg flex items-center gap-2 max-w-[195px] transition cursor-pointer ${st.docBrowserTab === 'modo_clase' ? 'bg-[#E8EAED] text-slate-900 font-bold shadow-2xs' : 'bg-transparent hover:bg-white/40 text-slate-600 font-medium'}">
          <span class="w-3.5 h-3.5 rounded bg-[#181C24] text-white flex items-center justify-center text-[8px] shrink-0"><i class="fa-solid fa-chalkboard"></i></span>
          <span class="truncate">Modo Clase</span>
          <span class="text-slate-400 text-[10px] ml-1">×</span>
        </button>
        <span class="px-2 py-1 text-slate-500 text-xs">+</span>
      `;
    } else {
      tabsTopBar.classList.add('hidden');
    }
  }

  // Estados de los 10 estudiantes de 6A (idénticos a tus capturas 152157..153241)
  const stu1Green = st.stuEnteredClass2Active && st.stuAuthStep >= 3 && st.stuBrowserTab === 'aidt';
  const stu1Orange = st.stuEnteredClass2Active && st.stuAuthStep >= 3 && st.stuBrowserTab === 'new_tab';
  const stu1DotCls = stu1Orange ? 'bg-amber-400' : (stu1Green ? 'bg-emerald-500' : 'bg-rose-500');
  const stu1DotTitle = stu1Orange
    ? 'Activo pero en otras pestañas (Anaranjado)'
    : (stu1Green ? 'Activo en clase (Verde)' : 'Desconectado (Rojo)');
  const stu1StateBadge = stu1Green
    ? '<span class="px-1.5 py-0.5 rounded bg-blue-50 text-[#2563EB] font-bold text-[9.5px]">En curso</span>'
    : (stu1Orange ? '<span class="px-1.5 py-0.5 rounded bg-amber-50 text-amber-700 font-bold text-[9.5px]">En curso</span>' : '');
  const stu1Time = stu1Green ? '00:01:37' : (stu1Orange ? '00:01:06' : '00:00:00');

  const students10 = [
    { id: 'hernandez', num: 1, name: 'Hernández Aguilar, Carlos', short: 'Hernández A...', email: 'student1@demo.aidt', dot: stu1DotCls, dotLabel: stu1DotTitle, stateHTML: stu1StateBadge, time: stu1Time, fin: '47.2%', acc: '61.5%', x: 23, y: 74, matrix: ['ok','chk','prog','empty','empty','empty','empty','empty','empty','empty'] },
    { id: 'alvarado', num: 2, name: 'Alvarado Guerrero, Jake Santiago', short: 'Alvarado Gu...', email: '10620191@aidt.app', dot: 'bg-emerald-500', dotLabel: 'Activo en clase', stateHTML: '<span class="font-mono font-bold text-[#2563EB]">○ C</span>', time: '00:01:29', fin: '58.0%', acc: '70.0%', x: 25, y: 40, matrix: ['ok','chk','ok','chk','err','ok','ok','ok','ok','ok'] },
    { id: 'bonilla', num: 3, name: 'Bonilla Castro, María Fernanda', short: 'Bonilla Castr...', email: '10620228@aidt.app', dot: 'bg-slate-300', dotLabel: 'Inactivo', stateHTML: '', time: '00:00:00', fin: '62.5%', acc: '71.4%', x: 30, y: 18, matrix: ['empty','empty','empty','empty','empty','empty','empty','empty','empty','empty'] },
    { id: 'cruz', num: 4, name: 'Cruz Hernández, Diego Alejandro', short: 'Cruz Hernán...', email: '10620265@aidt.app', dot: 'bg-emerald-500', dotLabel: 'Activo en clase', stateHTML: '<span class="font-mono font-bold text-[#2563EB]">○ C</span>', time: '00:01:16', fin: '65.0%', acc: '71.4%', x: 31, y: 25, matrix: ['ok','chk','ok','chk','ok','ok','err','ok','ok','ok'] },
    { id: 'escobar', num: 5, name: 'Escobar Mejía, Valeria Sofía', short: 'Escobar Mejí...', email: '10620302@aidt.app', dot: 'bg-rose-500', dotLabel: '7 errores en Repaso y anticipación', stateHTML: '<span class="font-mono font-bold text-rose-500">× B</span>', time: '00:01:13', fin: '40.0%', acc: '42.0%', x: 22, y: 84, matrix: ['err','chk','err','chk','err','err','err','err','ok','err'] },
    { id: 'flores', num: 6, name: 'Flores Ramírez, José Daniel', short: 'Flores Ramír...', email: '10620339@aidt.app', dot: 'bg-slate-300', dotLabel: 'Inactivo', stateHTML: '', time: '00:00:00', fin: '72.0%', acc: '88.9%', x: 45, y: 18, matrix: ['empty','empty','empty','empty','empty','empty','empty','empty','empty','empty'] },
    { id: 'garcia', num: 7, name: 'García López, Camila Andrea', short: 'García López...', email: '10620376@aidt.app', dot: 'bg-emerald-500', dotLabel: 'Activo en clase', stateHTML: '<span class="font-mono font-bold text-[#2563EB]">○ C</span>', time: '00:01:00', fin: '85.0%', acc: '100%', x: 68, y: 12, matrix: ['ok','chk','ok','chk','ok','ok','ok','ok','ok','ok'] },
    { id: 'henriquez', num: 8, name: 'Henríquez Portillo, Luis Fernando', short: 'Henríquez Po...', email: '10620413@aidt.app', dot: 'bg-emerald-500', dotLabel: 'Activo en clase', stateHTML: '<span class="font-mono font-bold text-[#2563EB]">○ C</span>', time: '00:01:38', fin: '80.0%', acc: '80.0%', x: 58, y: 24, matrix: ['ok','chk','ok','chk','ok','ok','ok','ok','err','ok'] },
    { id: 'iraheta', num: 9, name: 'Iraheta Molina, Ana Gabriela', short: 'Iraheta Molin...', email: '10620450@aidt.app', dot: 'bg-slate-300', dotLabel: 'Inactivo', stateHTML: '', time: '00:00:00', fin: '82.0%', acc: '92.0%', x: 64, y: 16, matrix: ['empty','empty','empty','empty','empty','empty','empty','empty','empty','empty'] },
    { id: 'juarez', num: 10, name: 'Juárez Rivas, Carlos Eduardo', short: 'Juárez Rivas,...', email: '10620487@aidt.app', dot: 'bg-emerald-500', dotLabel: 'Activo en clase', stateHTML: '<span class="font-mono font-bold text-[#2563EB]">○ C</span>', time: '00:00:40', fin: '76.0%', acc: '75.9%', x: 52, y: 28, matrix: ['ok','chk','ok','chk','ok','err','ok','ok','ok','ok'] }
  ];

  // ===============================================================================================
  // HELPER: VENTANA INDEPENDIENTE DEL ESTUDIANTE (FIEL A CAPTURAS 152304..153241 Y 154654..154759)
  // ===============================================================================================
  const renderM5IndependentStudentPane = () => {
    const stuIsMath = st.stuClassId === '6A-math';
    const stuClassTitle = stuIsMath ? '6A Clase de Matemática' : '6A Clase de Lenguaje';
    const stuShortTitle = stuIsMath ? '6A Clase de M...' : '6A Clase de Le...';
    const stuUrl = st.stuBrowserTab === 'new_tab'
      ? 'chrome://newtab'
      : (st.stuAuthStep === 1
        ? 'https://aidt.app/#/'
        : (st.stuAuthStep === 2
          ? 'https://accounts.google.com/v3/signin/accountchooser'
          : (st.stuAuthStep === 3
            ? `https://aidt.app/student?year=${st.stuYear}`
            : `https://aidt.app/student/${st.stuClassId}/${st.stuView}`)));

    const stuBrowserTabsHTML = `
      <div class="bg-[#DFE1E5] px-2 pt-1.5 flex items-end gap-1 border-b border-slate-300 shrink-0 text-[10.5px] select-none">
        <div onclick="m5HandleStuSwitchTab('aidt')"
             class="px-3 py-1.5 rounded-t-lg flex items-center gap-2 max-w-[205px] transition cursor-pointer ${st.stuBrowserTab === 'aidt' ? 'bg-white text-slate-900 font-bold shadow-2xs' : 'bg-[#CFD3D9] hover:bg-white/70 text-slate-700 font-medium'}">
          <span class="w-3.5 h-3.5 rounded bg-[#0B0F17] text-white text-[8px] flex items-center justify-center shrink-0">✦</span>
          <span class="truncate">Global AIDT</span>
          <span class="text-slate-400 text-xs leading-none ml-1">×</span>
        </div>
        ${st.stuHasNewTab ? `
          <div onclick="m5HandleStuSwitchTab('new_tab')"
               class="px-3 py-1.5 rounded-t-lg flex items-center gap-2 max-w-[160px] transition cursor-pointer ${st.stuBrowserTab === 'new_tab' ? 'bg-white text-slate-900 font-bold shadow-2xs' : 'bg-[#CFD3D9] hover:bg-white/70 text-slate-700 font-medium'}">
            <i class="fa-brands fa-google text-[#2563EB] text-[10px] shrink-0"></i>
            <span class="truncate">Nueva pestaña</span>
            <button type="button" onclick="event.stopPropagation(); m5HandleStuCloseNewTab()" class="text-slate-400 hover:text-slate-800 text-xs leading-none ml-1 cursor-pointer">×</button>
          </div>
        ` : ''}
        <button type="button" onclick="m5HandleStuOpenNewTab()" title="Nueva pestaña (+)"
                class="w-6 h-6 mb-0.5 rounded-full hover:bg-slate-300/80 text-slate-700 font-bold text-sm flex items-center justify-center transition cursor-pointer shrink-0">+</button>
      </div>
      <div class="bg-white px-2.5 py-1.5 border-b border-slate-200 flex items-center gap-2 text-[10.5px] shrink-0">
        <div class="flex items-center gap-1.5 text-slate-400 shrink-0">
          <i class="fa-solid fa-arrow-left text-[9.5px]"></i>
          <i class="fa-solid fa-arrow-right text-[9.5px]"></i>
          <i class="fa-solid fa-rotate-right text-[9.5px]"></i>
        </div>
        <div class="flex-1 px-2.5 py-1 rounded-full bg-[#F1F3F4] text-slate-700 font-mono text-[10px] flex items-center justify-between gap-2 truncate">
          <div class="flex items-center gap-1.5 truncate">
            <i class="fa-solid ${st.stuBrowserTab === 'new_tab' ? 'fa-magnifying-glass text-slate-400' : 'fa-lock text-emerald-600'} text-[9px]"></i>
            <span class="truncate">${stuUrl}</span>
          </div>
          <i class="fa-regular fa-star text-slate-400 text-[9.5px] shrink-0"></i>
        </div>
      </div>
    `;

    let stuInnerHTML = '';
    if (st.stuBrowserTab === 'new_tab') {
      stuInnerHTML = `
        <div class="flex-1 bg-[#F8FAFC] flex flex-col items-center justify-center p-6 text-center space-y-4">
          <div class="text-3xl font-extrabold tracking-tight text-slate-800">
            <span class="text-[#4285F4]">G</span><span class="text-[#EA4335]">o</span><span class="text-[#FBBC05]">o</span><span class="text-[#4285F4]">g</span><span class="text-[#34A853]">l</span><span class="text-[#EA4335]">e</span>
          </div>
          <div class="w-full max-w-sm px-4 py-2 rounded-full bg-white border border-slate-300 shadow-2xs flex items-center gap-2 text-xs text-slate-400">
            <i class="fa-solid fa-magnifying-glass"></i>
            <span>Buscar en Google o escribir una URL</span>
          </div>
        </div>
      `;
    } else if (st.stuAuthStep === 1) {
      stuInnerHTML = renderSharedAidtLoginScreen(
        'm5HandleStuLoginGoogle()',
        'Haz clic en «Iniciar sesión con Google» en la Vista de estudiante.'
      );
    } else if (st.stuAuthStep === 2) {
      stuInnerHTML = `
        <div class="bg-[#F0F4F9] p-4 sm:p-6 flex-1 min-h-full flex items-center justify-center">
          <div class="bg-white rounded-2xl border border-slate-200 shadow-sm max-w-md w-full p-5 space-y-4">
            <div class="flex items-center gap-2 text-xs font-semibold text-slate-600 border-b border-slate-100 pb-2.5">
              <span class="w-4 h-4 rounded-full bg-[#4285F4] text-white text-[9px] font-extrabold flex items-center justify-center">G</span>
              <span>Acceder con Google</span>
            </div>
            <div>
              <h4 class="text-base font-extrabold text-slate-900">Elige una cuenta institucional</h4>
              <p class="text-[11px] text-slate-500">Ir a <span class="text-[#1A64FF] font-semibold">schoolpt.info</span></p>
            </div>
            <div class="divide-y divide-slate-200 border-y border-slate-200">
              <button type="button" onclick="m5HandleStuPickAccount(true)"
                      class="w-full py-3 px-2 hover:bg-slate-50 flex items-center gap-3 text-left transition cursor-pointer">
                <span class="w-8 h-8 rounded-full bg-[#F97316] text-white font-bold text-xs flex items-center justify-center shrink-0">CH</span>
                <div class="min-w-0">
                  <div class="text-xs font-bold text-slate-900 truncate">Carlos Hernández Aguilar</div>
                  <div class="text-[11px] text-slate-500 truncate">student1@demo.aidt</div>
                </div>
              </button>
              <button type="button" onclick="m5HandleStuPickAccount(false)"
                      class="w-full py-3 px-2 hover:bg-slate-50 flex items-center gap-3 text-left transition cursor-pointer">
                <span class="w-8 h-8 rounded-full bg-slate-500 text-white font-bold text-xs flex items-center justify-center shrink-0">C</span>
                <div class="min-w-0">
                  <div class="text-xs font-bold text-slate-900 truncate">Carlos Hernández (Personal)</div>
                  <div class="text-[11px] text-slate-500 truncate">carlos.hernandez@gmail.com</div>
                </div>
              </button>
            </div>
          </div>
        </div>
      `;
    } else if (st.stuAuthStep === 3) {
      const stuClasses = st.stuYear === '2025'
        ? [
            { id: '5A-math', title: '5A Clase de Matemática', meta: '5 / - / - / A / Matemática / Clase', color: 'bg-[#F43F5E]' },
            { id: '5A-lang', title: '5A Clase de Lenguaje', meta: '5 / - / - / A / Lenguaje / Clase', color: 'bg-[#2563EB]' }
          ]
        : [
            { id: '6A-math', title: '6A Clase de Matemática', meta: '6 / - / - / A / Matemática / Clase', color: 'bg-[#F43F5E]' },
            { id: '6A-lang', title: '6A Clase de Lenguaje', meta: '6 / - / - / A / Lenguaje / Clase', color: 'bg-[#2563EB]' }
          ];
      stuInnerHTML = `
        <div class="flex-1 bg-white overflow-y-auto custom-scroll flex flex-col">
          <div class="px-4 py-2.5 border-b border-slate-200 flex items-center justify-between text-xs sticky top-0 bg-white z-20 relative">
            <div class="flex items-center gap-2">
              <span class="w-5 h-5 rounded bg-[#0B0F17] text-white flex items-center justify-center text-[9px]">✦</span>
              <span class="font-extrabold text-slate-900">Lista de Aula</span>
            </div>
            <button type="button" onclick="m5IsolatedState.stuProfileOpen=!m5IsolatedState.stuProfileOpen; rerenderM5()"
                    class="w-7 h-7 rounded-full bg-[#F97316] text-white font-bold text-[10px] flex items-center justify-center cursor-pointer">CH</button>
            ${st.stuProfileOpen ? `
              <div onclick="event.stopPropagation()" style="background-color:#FFFFFF;" class="absolute right-3 top-10 z-40 w-48 bg-white rounded-xl border border-slate-200 shadow-xl p-2.5 text-xs space-y-2">
                <div>
                  <div class="font-bold text-slate-900">Carlos Hernández Aguilar</div>
                  <div class="text-[10px] text-slate-400">student1@demo.aidt</div>
                </div>
                <button type="button" onclick="m5HandleStuLogout()" class="w-full py-1.5 px-2 rounded-lg bg-rose-50 text-rose-700 font-bold text-left cursor-pointer">Cerrar sesión</button>
              </div>
            ` : ''}
          </div>
          <div class="p-4 space-y-3">
            <div class="flex items-center gap-2">
              <select onchange="m5IsolatedState.stuYear=this.value; rerenderM5()" class="px-2.5 py-1 rounded-lg border border-slate-300 text-xs font-bold bg-white cursor-pointer">
                <option value="2026" ${st.stuYear === '2026' ? 'selected' : ''}>2026</option>
                <option value="2025" ${st.stuYear === '2025' ? 'selected' : ''}>2025</option>
              </select>
            </div>
            <div class="space-y-2.5">
              ${stuClasses.map(c => `
                <div class="p-3.5 rounded-2xl border border-slate-200 bg-white flex items-center justify-between gap-3">
                  <div class="flex items-center gap-3 min-w-0">
                    <div class="w-10 h-10 rounded-xl ${c.color} text-white flex items-center justify-center text-[10px] font-mono font-extrabold shrink-0">○=<br>×≡</div>
                    <div class="min-w-0">
                      <div class="text-xs font-extrabold text-slate-900 truncate">${c.title}</div>
                      <div class="text-[10px] text-slate-400">${c.meta}</div>
                    </div>
                  </div>
                  <button type="button" onclick="m5HandleStuEnterClass('${c.id}')"
                          class="px-3 py-1.5 rounded-xl border border-slate-300 hover:bg-slate-900 hover:text-white text-slate-800 text-[11px] font-bold shrink-0 cursor-pointer">
                    Ir al aula ›
                  </button>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    } else {
      // Student Inside Classroom (`stuAuthStep === 4`) — Full platform parity (6A-lang & 6A-math, all menu options)
      const stuNavItems = [
        { k: 'lista_clases', ic: 'fa-pen-to-square', lbl: 'Lista de clases regulares' },
        { k: 'progreso', ic: 'fa-chart-line', lbl: 'Mi progreso' },
        { k: 'tareas', ic: 'fa-file-lines', lbl: 'Lista de tareas' },
        { k: 'autonomo', ic: 'fa-graduation-cap', lbl: 'Aprendizaje autónomo' },
        { k: 'fallos', ic: 'fa-list-check', lbl: 'Libreta de fallos' }
      ];
      const stuLessonsList = stuIsMath
        ? [
            { n: 1, title: '(1) 2.8.2.1 Comparemos la capacidad de recipientes', unit: 'Repaso' },
            { n: 2, title: '(2) 2.8.2.2 Conozcamos el litro como unidad de medida', unit: 'Repaso' },
            { n: 3, title: '(3) 2.9.1.1 El tiempo', unit: 'Repaso' }
          ]
        : [
            { n: 1, title: '(1) Construcción - Producto: Un texto instructivo', unit: 'Repaso' },
            { n: 2, title: '(2) Las tablas de doble entrada', unit: 'Repaso' },
            { n: 3, title: '(1) Lectura - Personajes y ambiente', unit: 'Unidad 2. El mundo de la novela' }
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
          <div class="flex-1 flex flex-col bg-white overflow-hidden">
            <div class="px-3 py-2 bg-[#F8FAFC] border-b border-slate-200 flex items-center justify-between text-[10.5px] shrink-0">
              <div class="flex items-center gap-2 min-w-0">
                <button type="button" onclick="m5IsolatedState.stuView='lista_clases'; rerenderM5()"
                        class="px-2 py-0.5 rounded bg-slate-200/80 hover:bg-slate-300 text-slate-800 font-bold cursor-pointer shrink-0">‹ Lista de clases regulares</button>
                <span class="font-extrabold text-slate-900 truncate">Aprender · ${stuClassTitle}</span>
              </div>
              <div class="flex items-center gap-1.5 shrink-0">
                <button type="button" onclick="m5IsolatedState.stuWbOpen=!m5IsolatedState.stuWbOpen; rerenderM5()" title="Pizarra"
                        class="w-6 h-6 rounded border ${st.stuWbOpen ? 'bg-emerald-50 border-emerald-400 text-emerald-700' : 'border-slate-200 text-slate-600'} flex items-center justify-center cursor-pointer"><i class="fa-solid fa-pen text-[10px]"></i></button>
                <button type="button" onclick="m5IsolatedState.stuRefOpen=!m5IsolatedState.stuRefOpen; rerenderM5()" title="Material de referencia"
                        class="w-6 h-6 rounded border ${st.stuRefOpen ? 'bg-emerald-50 border-emerald-400 text-emerald-700' : 'border-slate-200 text-slate-600'} flex items-center justify-center cursor-pointer"><i class="fa-solid fa-puzzle-piece text-[10px]"></i></button>
              </div>
            </div>
            <div id="m5StuRightScroll" class="flex-1 overflow-y-auto custom-scroll p-3.5 space-y-3">
              <div class="flex items-center justify-between text-[10px] text-slate-500">
                <span>${lObj.unit} · Actividad ${st.stuSlideIdx} / 4</span>
                <div class="flex items-center gap-1">
                  ${[1, 2, 3, 4].map(n => `
                    <button type="button" onclick="m5IsolatedState.stuSlideIdx=${n}; rerenderM5()"
                            class="w-5 h-5 rounded font-mono font-bold text-[10px] cursor-pointer ${st.stuSlideIdx === n ? 'bg-[#2563EB] text-white' : 'bg-slate-100 text-slate-600'}">${n}</button>
                  `).join('')}
                </div>
              </div>
              ${slideContent}
              <div class="pt-2 flex justify-end">
                <button type="button" onclick="m5IsolatedState.stuShowRes['${sKey}']=true; rerenderM5()"
                        class="px-3.5 py-1.5 rounded-lg bg-[#0F172A] hover:bg-[#2563EB] text-white text-[11px] font-bold cursor-pointer">Ver resultados</button>
              </div>
            </div>
          </div>
        `;
      } else if (st.stuView === 'tareas') {
        const assignedCard = st.aiPersonalizedSent ? `
          <div onclick="m5HandleStuClickAssignedTask()"
               class="p-4 rounded-2xl bg-white border-2 border-[#EC4899] hover:bg-pink-50/40 cursor-pointer space-y-2.5 shadow-sm transition">
            <div class="flex items-center gap-2.5">
              <span class="w-8 h-8 rounded-xl bg-[#EC4899] text-white flex items-center justify-center text-xs"><i class="fa-solid fa-file-lines"></i></span>
              <span class="w-8 h-8 rounded-full font-mono text-[10px] font-extrabold border-2 border-slate-200 text-slate-400 flex items-center justify-center">0%</span>
            </div>
            <div class="text-xs sm:text-sm font-extrabold text-slate-900">${st.aiTaskTitle}</div>
            <div class="flex items-center gap-2 text-[10.5px] text-slate-500 flex-wrap">
              <span><i class="fa-regular fa-calendar mr-1 text-slate-400"></i>${st.aiStartDate} ~ ${st.aiNoEndDate ? 'Sin fecha de fin' : st.aiEndDate}</span>
              <span class="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold">En curso</span>
            </div>
          </div>
        ` : '';
        stuMainArea = `
          <div id="m5StuRightScroll" class="flex-1 overflow-y-auto custom-scroll p-4 space-y-3 bg-white text-xs">
            <h4 class="text-sm font-extrabold text-slate-900">Lista de tareas</h4>
            <div class="grid grid-cols-1 gap-3">
              ${assignedCard}
              <div class="p-4 rounded-2xl border border-slate-200 bg-white space-y-2">
                <div class="flex items-center gap-2.5">
                  <span class="w-8 h-8 rounded-xl bg-[#EC4899] text-white flex items-center justify-center text-xs"><i class="fa-solid fa-file-lines"></i></span>
                  <span class="w-8 h-8 rounded-full font-mono text-[10px] font-extrabold border-2 border-slate-200 text-slate-400 flex items-center justify-center">0%</span>
                </div>
                <div class="font-bold text-slate-900">[Tarea] Aprendizaje recomendado</div>
                <div class="text-[10.5px] text-slate-400"><i class="fa-regular fa-calendar mr-1"></i>2024-04-01 a 2024-04-29</div>
              </div>
            </div>
          </div>
        `;
      } else if (st.stuView === 'progreso') {
        stuMainArea = `
          <div id="m5StuRightScroll" class="flex-1 overflow-y-auto custom-scroll p-4 space-y-3 bg-white text-xs">
            <h4 class="text-sm font-extrabold text-slate-900">Mi progreso · ${stuClassTitle}</h4>
            <div class="grid grid-cols-2 gap-2.5">
              <div class="p-3 rounded-xl border border-slate-200 bg-slate-50">
                <div class="text-[10px] text-slate-500">Clases completadas</div>
                <div class="text-lg font-extrabold text-slate-900 mt-0.5">47.2%</div>
              </div>
              <div class="p-3 rounded-xl border border-slate-200 bg-slate-50">
                <div class="text-[10px] text-slate-500">Tasa de aciertos</div>
                <div class="text-lg font-extrabold text-[#2563EB] mt-0.5">61.5%</div>
              </div>
            </div>
          </div>
        `;
      } else if (st.stuView === 'autonomo' || st.stuView === 'fallos') {
        stuMainArea = `
          <div id="m5StuRightScroll" class="flex-1 overflow-y-auto custom-scroll p-4 space-y-3 bg-white text-xs">
            <h4 class="text-sm font-extrabold text-slate-900">${st.stuView === 'autonomo' ? 'Lista de Aprendizaje autónomo' : 'Libreta de fallos'} · ${stuClassTitle}</h4>
            <div class="p-3.5 rounded-xl border border-slate-200 bg-slate-50 space-y-1">
              <div class="font-bold text-slate-900">Repaso y anticipación · ${stuIsMath ? 'Capacidad y litro' : 'Las tablas de doble entrada'}</div>
              <div class="text-[11px] text-slate-500">Disponible para práctica individual del estudiante.</div>
            </div>
          </div>
        `;
      } else {
        stuMainArea = `
          <div id="m5StuRightScroll" class="flex-1 overflow-y-auto custom-scroll p-4 space-y-3 bg-[#FBFBFD] text-xs">
            <div>
              <span class="px-2 py-0.5 rounded bg-blue-50 text-[#2563EB] text-[10px] font-bold">Clase</span>
              <h4 class="text-base font-extrabold text-slate-900 mt-1">${stuClassTitle}</h4>
            </div>
            <div class="rounded-2xl border border-slate-200 bg-white divide-y divide-slate-100 overflow-hidden">
              ${stuLessonsList.map(ls => `
                <div onclick="m5HandleStuSelectLesson(${ls.n})"
                     class="p-3 hover:bg-blue-50/60 flex items-center justify-between gap-2 cursor-pointer transition">
                  <div class="min-w-0">
                    <div class="text-[10px] text-slate-400">${ls.unit}</div>
                    <div class="font-bold text-slate-900 truncate">${ls.title}</div>
                  </div>
                  <span class="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold shrink-0">En público</span>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      }

      stuInnerHTML = `
        <div class="flex flex-col flex-1 overflow-hidden">
          <div class="px-3 py-1.5 bg-white border-b border-slate-200 flex items-center justify-between text-[10.5px] shrink-0 relative">
            <div class="flex items-center gap-2 min-w-0">
              <span class="px-2 py-0.5 rounded bg-emerald-50 text-[#059669] font-bold shrink-0">Estudiante</span>
              <span class="text-slate-500 truncate">${stuClassTitle}</span>
            </div>
            <button type="button" onclick="m5IsolatedState.stuProfileOpen=!m5IsolatedState.stuProfileOpen; rerenderM5()"
                    class="w-6 h-6 rounded-full bg-[#F97316] text-white font-bold text-[10px] flex items-center justify-center cursor-pointer">CH</button>
            ${st.stuProfileOpen ? `
              <div onclick="event.stopPropagation()" style="background-color:#FFFFFF;" class="absolute right-3 top-9 z-40 w-48 bg-white rounded-xl border border-slate-200 shadow-xl p-2.5 text-xs space-y-2">
                <div>
                  <div class="font-bold text-slate-900">Carlos Hernández Aguilar</div>
                  <div class="text-[10px] text-slate-400">student1@demo.aidt</div>
                </div>
                <button type="button" onclick="m5HandleStuLogout()" class="w-full py-1.5 px-2 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-left flex items-center gap-1.5 cursor-pointer">
                  <i class="fa-solid fa-right-from-bracket text-[10px]"></i>
                  <span>Cerrar sesión</span>
                </button>
              </div>
            ` : ''}
          </div>

          <div class="flex flex-1 overflow-hidden">
            <div class="w-40 bg-[#F8F9FA] border-r border-slate-200 p-2 flex flex-col justify-between shrink-0 text-[10.5px] select-none">
              <div class="space-y-2">
                <div class="relative">
                  <button type="button" onclick="m5IsolatedState.stuClassDropdownOpen=!m5IsolatedState.stuClassDropdownOpen; rerenderM5()"
                          class="w-full px-2 py-1 rounded-lg hover:bg-slate-200/70 flex items-center justify-between font-extrabold text-slate-900 cursor-pointer">
                    <span class="truncate">${stuShortTitle}</span>
                    <i class="fa-solid fa-chevron-down text-[9px] text-slate-400"></i>
                  </button>
                  ${st.stuClassDropdownOpen ? `
                    <div style="background-color:#FFFFFF;" class="absolute left-0 top-8 z-40 w-44 bg-white rounded-xl border border-slate-200 shadow-xl py-1 text-xs">
                      <button type="button" onclick="m5IsolatedState.stuClassId='6A-lang'; m5IsolatedState.stuClassDropdownOpen=false; rerenderM5()" class="w-full px-3 py-1.5 text-left hover:bg-slate-50 font-semibold cursor-pointer">6A Clase de Lenguaje</button>
                      <button type="button" onclick="m5IsolatedState.stuClassId='6A-math'; m5IsolatedState.stuClassDropdownOpen=false; rerenderM5()" class="w-full px-3 py-1.5 text-left hover:bg-slate-50 font-semibold cursor-pointer">6A Clase de Matemática</button>
                    </div>
                  ` : ''}
                </div>
                <div class="space-y-0.5">
                  ${stuNavItems.map(it => `
                    <button type="button" onclick="m5IsolatedState.stuView='${it.k}'; rerenderM5()"
                            class="w-full px-2 py-1.5 rounded-lg text-left flex items-center gap-1.5 cursor-pointer ${st.stuView === it.k ? 'bg-slate-200/80 text-slate-900 font-bold' : 'text-slate-600 hover:bg-slate-200/40'}">
                      <i class="fa-solid ${it.ic} text-[9.5px] w-3.5 text-center"></i>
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
            ${stuMainArea}
          </div>
        </div>
      `;
    }

    return `
      <div class="xl:col-span-6 flex flex-col h-full overflow-hidden rounded-xl border border-slate-300 shadow-sm bg-white relative">
        <div class="px-3 py-1.5 bg-[#064E3B] text-white text-[10.5px] font-bold flex items-center justify-between shrink-0">
          <span><i class="fa-solid fa-user-graduate text-[#34D399] mr-1.5"></i>Vista de estudiante</span>
          <span class="text-emerald-200 font-mono">Carlos Hernández (CH)</span>
        </div>
        ${stuBrowserTabsHTML}
        ${stuInnerHTML}
      </div>
    `;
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
    // MODO CLASE (Capturas 152050..153241): Barra oscura exacta sin botones inventados
    const slidesList = isMathDoc
      ? [
          { num: 1, stage: 'Repaso y anticipación', title: 'Comparemos recipientes', count: '6 / 10' },
          { num: 2, stage: 'Comprensión', title: 'El litro como unidad', count: '6 / 10' },
          { num: 3, stage: 'Ejercitación', title: 'Medimos líquidos', count: '6 / 10' }
        ]
      : [
          { num: 1, stage: 'Repaso y anticipación', title: 'Detectives de información', count: '6 / 10' },
          { num: 2, stage: 'Comprensión', title: '¡Entendamos las tablas! (1)', count: '6 / 10' },
          { num: 3, stage: 'Comprensión', title: '¡Entendamos las tablas! (2)', count: '6 / 10' }
        ];
    const curSlide = slidesList.find(s => s.num === st.selectedSlide) || slidesList[0];
    const docSlideHTML = isMathDoc
      ? renderMathCapacitySlideHTML(2, st.selectedSlide, false, 'A', false, '')
      : renderSharedLanguageSlideHTML(2, st.selectedSlide, false, st.selectedSlide === 1 ? 'C' : '', false, '');

    const docModePaneHTML = `
      <div class="xl:col-span-6 flex flex-col h-full overflow-hidden rounded-xl border border-slate-300 shadow-sm bg-white">
        <div class="px-3 py-1.5 bg-[#0F172A] text-white text-[10.5px] font-bold flex items-center justify-between shrink-0">
          <span><i class="fa-solid fa-chalkboard-user text-[#38BDF8] mr-1.5"></i>Vista de docente</span>
          <span class="text-slate-400 font-mono">${docClassTitle}</span>
        </div>
        ${renderDualPaneBrowserAddressBarHTML(`https://aidt.app/class-room/${st.activeClassId}/live-mode`, false)}

        <!-- Barra superior oscura idéntica a Capturas 152050..153241 -->
        <div class="bg-[#181C24] text-white px-2.5 py-1.5 flex items-center justify-between gap-1.5 border-b border-slate-800 shrink-0 text-[10.5px]">
          <div class="flex items-center gap-1.5 min-w-0">
            <span class="font-extrabold text-slate-100 truncate">${isMathDoc ? 'Clase de Matemática' : 'Clase de Lenguaje'}</span>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <button type="button" onclick="m5HandleToggleLock()" title="Bloqueo de pantalla:${st.lockOn ? 'ON' : 'OFF'}"
                    class="w-7 h-7 rounded-lg flex items-center justify-center cursor-pointer ${st.lockOn ? 'bg-white text-slate-900' : 'bg-white/10 text-slate-200'}">
              <i class="fa-solid fa-lock text-[10px]"></i>
            </button>
            <button type="button" onclick="m5HandleToggleSync()" title="Sincronización:${st.syncOn ? 'ON' : 'OFF'}"
                    class="w-7 h-7 rounded-lg flex items-center justify-center cursor-pointer ${st.syncOn ? 'bg-white text-slate-900' : 'bg-white/10 text-slate-200'}">
              <i class="fa-solid fa-rotate text-[10px]"></i>
            </button>
            <button type="button" onclick="m5IsolatedState.wbOn=!m5IsolatedState.wbOn; rerenderM5()" title="Pizarra"
                    class="w-7 h-7 rounded-lg flex items-center justify-center cursor-pointer ${st.wbOn ? 'bg-white text-slate-900' : 'bg-white/10 text-slate-200'}">
              <i class="fa-solid fa-pen text-[10px]"></i>
            </button>
            <button type="button" title="Material de referencia" class="w-7 h-7 rounded-lg bg-white/10 text-slate-200 flex items-center justify-center cursor-pointer">
              <i class="fa-solid fa-puzzle-piece text-[10px]"></i>
            </button>
            <button type="button" title="Pantalla completa" class="w-7 h-7 rounded-lg bg-white/10 text-slate-200 flex items-center justify-center cursor-pointer">
              <i class="fa-solid fa-expand text-[10px]"></i>
            </button>
            <button type="button" title="Zoom" class="w-7 h-7 rounded-lg bg-white/10 text-slate-200 flex items-center justify-center cursor-pointer">
              <i class="fa-solid fa-magnifying-glass-plus text-[10px]"></i>
            </button>
            <button type="button" title="Pasar lista" class="w-7 h-7 rounded-lg bg-[#2563EB] text-white flex items-center justify-center cursor-pointer">
              <i class="fa-regular fa-id-card text-[10px]"></i>
            </button>
            <button type="button" onclick="m5HandleOpenDetailTool()" title="Detalle por estudiante (6/10)"
                    class="px-2 py-1 rounded-lg font-bold flex items-center gap-1 cursor-pointer ${st.detailPanelOpen ? 'bg-white text-slate-900 ring-2 ring-[#10B981]' : 'bg-white/10 hover:bg-white/20 text-slate-200'}">
              <i class="fa-solid fa-user-group text-[10px]"></i>
              <span class="font-mono text-[10px]">6/10</span>
            </button>
          </div>
        </div>

        <div class="flex-1 flex overflow-hidden bg-[#F5F7FA] p-2 gap-2">
          <!-- En Paso 6, al abrir Detalle por estudiante (👥 6/10) se oculta la vista lateral en miniatura -->
          ${!st.detailPanelOpen ? `
            <div class="w-40 bg-white rounded-xl border border-slate-200 p-2 flex flex-col justify-between overflow-y-auto custom-scroll shrink-0 text-[10px]">
              <div class="space-y-1.5">
                <div class="font-extrabold text-slate-900 leading-snug">${isMathDoc ? '(2) 2.8.2.2 Conozcamos el litro...' : '(2) Las tablas de doble entrada'}</div>
                <div class="text-[9px] text-slate-400">Repaso y anticipación</div>
                <div class="space-y-1 pt-1 border-t border-slate-100">
                  ${slidesList.map(sl => `
                    <button type="button" onclick="m5IsolatedState.selectedSlide=${sl.num}; rerenderM5()"
                            class="w-full px-2 py-1.5 rounded-lg text-left flex items-center gap-1.5 cursor-pointer ${st.selectedSlide === sl.num ? 'bg-[#ECFDF5] font-bold text-slate-900 border border-[#A7F3D0]' : 'text-slate-600 hover:bg-slate-50'}">
                      <span class="font-mono text-[9px] text-slate-400">${sl.count}</span>
                      <span class="truncate">${sl.title}</span>
                    </button>
                  `).join('')}
                </div>
              </div>
            </div>
          ` : ''}

          <!-- Área central de la actividad -->
          <div class="flex-1 bg-white rounded-xl border border-slate-200 p-3 flex flex-col overflow-y-auto custom-scroll">
            <div class="text-[10.5px] text-slate-500 flex items-center gap-1 pb-2 border-b border-slate-100 mb-2 shrink-0">
              <span>${curSlide.stage}</span>
              <span>/</span>
              <strong class="text-slate-900">${curSlide.title}</strong>
            </div>
            ${docSlideHTML}
          </div>

          <!-- Panel derecho: Detalle por estudiante 10 (idéntico a Capturas 152157..153241) -->
          ${st.detailPanelOpen ? `
            <div class="w-56 bg-white rounded-xl border border-slate-200 p-2.5 flex flex-col overflow-hidden shrink-0">
              <div class="flex items-center justify-between pb-1.5 border-b border-slate-100 shrink-0">
                <span class="text-[11px] font-extrabold text-slate-900">Detalle por estudiante <span class="text-[#10B981]">10</span></span>
              </div>
              <div class="grid grid-cols-2 gap-1.5 py-1.5 border-b border-slate-100 text-center shrink-0">
                <div class="p-1 rounded bg-slate-50">
                  <div class="text-[8.5px] text-slate-500">Entrega</div>
                  <div class="text-xs font-extrabold text-slate-900">60%</div>
                </div>
                <div class="p-1 rounded bg-slate-50">
                  <div class="text-[8.5px] text-slate-500">Aciertos</div>
                  <div class="text-xs font-extrabold text-slate-900">83%</div>
                </div>
              </div>
              <div class="text-[9px] text-slate-400 font-semibold py-1 flex justify-between shrink-0">
                <span>Estudiante</span>
                <span>Estado · Tiempo</span>
              </div>
              <div class="flex-1 overflow-y-auto custom-scroll divide-y divide-slate-100 text-[10px]">
                <div class="py-1.5 px-1.5 rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] flex items-center justify-between font-bold text-slate-900 mb-1">
                  <span># Pantalla del profesor</span>
                </div>
                ${students10.map(s => `
                  <div title="${s.dotLabel}" class="py-1.5 px-1 rounded-lg flex items-center justify-between gap-1 ${s.num === 1 ? 'bg-slate-50 ring-1 ring-slate-200' : ''}">
                    <div class="flex items-center gap-1.5 min-w-0">
                      <span class="font-mono text-[9px] text-slate-400">${s.num}</span>
                      <span class="w-2.5 h-2.5 rounded-full ${s.dot} shrink-0 shadow-2xs"></span>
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
      </div>
    `;

    viewportHTML = `
      <div class="flex-1 h-full grid grid-cols-1 xl:grid-cols-12 gap-2.5 p-2.5 bg-[#E2E8F0] overflow-hidden">
        ${docModePaneHTML}
        ${renderM5IndependentStudentPane()}
      </div>
    `;
  } else {
    // VISTA DE DOCENTE EN PORTAL AIDT (o dividida en Paso 13 tras enviar aprendizaje personalizado)
    const curNav = st.activeNav || 'hoy';
    let docCenterHTML = '';

    if (curNav === 'hoy') {
      docCenterHTML = `
        <div class="max-w-5xl mx-auto space-y-4">
          <div class="p-5 rounded-2xl bg-white border border-slate-200/90 flex flex-wrap items-center justify-between gap-4 shadow-2xs">
            <div class="space-y-1">
              <span class="px-2.5 py-0.5 rounded-full bg-blue-50 text-[#2563EB] text-[10.5px] font-bold">Sesión programada del día</span>
              <h4 class="text-base sm:text-lg font-extrabold text-slate-900">${isMathDoc ? '(2) 2.8.2.2 Conozcamos el litro como unidad de medida' : '(2) Las tablas de doble entrada'}</h4>
              <p class="text-xs text-slate-500">${docClassTitle} · Repaso y anticipación</p>
            </div>
            <button type="button" onclick="m5HandleStartTodayClass()"
                    class="px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-bold shadow-sm flex items-center gap-2 cursor-pointer">
              <span>Iniciar clase</span>
              <i class="fa-solid fa-chevron-right text-[10px]"></i>
            </button>
          </div>
          ${renderSharedClaseDeHoyHTML('M5')}
        </div>
      `;
    } else if (curNav === 'realtime') {
      // Clase regular en tiempo real (Capturas 151950, 153316, 153427)
      const activeLessonTitle = isMathDoc
        ? '(2) 2.8.2.2 Conozcamos el litro como unidad de medida'
        : '(2) Las tablas de doble entrada';
      const renderCell = (c) => {
        if (c === 'ok') return '<span class="inline-block w-2.5 h-2.5 rounded-full border-[1.8px] border-[#2563EB]"></span>';
        if (c === 'chk') return '<i class="fa-solid fa-check text-[#16A34A] text-[10px]"></i>';
        if (c === 'err') return '<i class="fa-solid fa-xmark text-[#EF4444] text-[10px]"></i>';
        if (c === 'prog') return '<span class="inline-block w-2.5 h-2.5 rounded-full border-[1.8px] border-dashed border-[#22C55E]"></span>';
        return '<span class="inline-block w-2.5 h-2.5 rounded-full border-[1.6px] border-dashed border-slate-300"></span>';
      };

      docCenterHTML = `
        <div class="space-y-3">
          <!-- Barra superior de Clase regular en tiempo real (Captura 151950) -->
          <div class="p-3 rounded-2xl bg-white border border-slate-200 flex flex-wrap items-center justify-between gap-2.5">
            <div class="flex items-center gap-2">
              <span class="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-[11px] font-bold">Lista de clases: 2 / 4 ▾</span>
              <span class="text-xs font-extrabold text-slate-900">${activeLessonTitle}</span>
            </div>
            <div class="flex items-center gap-2 relative">
              <button type="button" onclick="m5IsolatedState.profDropdownOpen=!m5IsolatedState.profDropdownOpen; rerenderM5()"
                      class="px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-800 flex items-center gap-1.5 cursor-pointer">
                <i class="fa-solid fa-chalkboard-user text-[#2563EB]"></i>
                <span>Profesor</span>
                <i class="fa-solid fa-chevron-down text-[9px] text-slate-400"></i>
              </button>
              ${st.profDropdownOpen ? `
                <div onclick="event.stopPropagation()" style="background-color:#FFFFFF;" class="absolute right-24 top-10 z-40 w-56 bg-white rounded-2xl border border-slate-200 shadow-2xl py-1.5 text-xs">
                  <button type="button" onclick="m5IsolatedState.subView='resumen'; m5IsolatedState.profDropdownOpen=false; clearSimMistakeToast(); rerenderM5()"
                          class="w-full px-3.5 py-2 text-left hover:bg-emerald-50 font-extrabold text-[#059669] flex items-center gap-2 cursor-pointer">
                    <i class="fa-solid fa-table-cells"></i>
                    <span>Resumen de aprendizaje</span>
                  </button>
                  <div class="border-t border-slate-100 my-1"></div>
                  ${students10.map(s => `
                    <div class="px-3.5 py-1.5 text-slate-600 flex items-center justify-between text-[11px]">
                      <span class="truncate">${s.name}</span>
                    </div>
                  `).join('')}
                </div>
              ` : ''}
              <button type="button" onclick="m5HandleOpenModeClassModal()"
                      class="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-[#2563EB] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer">
                <i class="fa-solid fa-display text-[10px]"></i>
                <span>Modo Clase</span>
              </button>
            </div>
          </div>

          <!-- Etapa Repaso y anticipación + acceso directo a Resumen de aprendizaje (Capturas 153316..153427) -->
          <div class="rounded-2xl bg-white border border-slate-200 p-4 space-y-3">
            <div class="flex items-center justify-between flex-wrap gap-2 border-b border-slate-100 pb-2.5">
              <div class="flex items-center gap-2">
                <span class="text-xs font-extrabold text-slate-900">Repaso y anticipación</span>
              </div>
              <button type="button" onclick="m5IsolatedState.subView='resumen'; clearSimMistakeToast(); rerenderM5()"
                      class="px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${st.subView === 'resumen' ? 'bg-[#10B981] text-white' : 'bg-blue-50 text-[#2563EB] hover:bg-blue-100'}">
                Resumen de aprendizaje
              </button>
            </div>

            ${st.subView === 'resumen' ? `
              <div class="overflow-x-auto rounded-xl border border-slate-200">
                <table class="w-full text-[11px] border-collapse">
                  <thead>
                    <tr class="bg-[#F8FAFC] text-slate-600 font-bold border-b border-slate-200">
                      <th class="p-2 border-r border-slate-200 text-left">Estudiante</th>
                      ${['1','2-1','2-2','3-1','3-2','3-3','3-4','3-5','3-6','3-7'].map(h => `<th class="p-1.5 border-r border-slate-200 text-center">${h}</th>`).join('')}
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-200">
                    ${students10.map(s => {
                      const errCnt = s.matrix.filter(x => x === 'err').length;
                      const isVal = s.id === 'escobar';
                      return `
                        <tr class="transition ${isVal && st.valeriaSelectedInResumen ? 'bg-[#ECFDF5] ring-1 ring-[#10B981]' : 'hover:bg-slate-50'}">
                          <td class="px-2.5 py-2 border-r border-slate-200">
                            <button type="button" onclick="m5HandleSelectResumenStudent('${s.id}')"
                                    class="w-full text-left flex items-center justify-between gap-2 hover:text-[#2563EB] hover:underline cursor-pointer ${isVal ? 'font-extrabold text-slate-900' : 'font-semibold text-slate-700'}">
                              <span>${s.name}</span>
                              ${errCnt > 0 ? `<span class="px-1.5 py-0.5 rounded bg-rose-50 text-rose-600 font-mono text-[9.5px] font-bold">${errCnt} ×</span>` : ''}
                            </button>
                          </td>
                          ${s.matrix.map(c => `<td class="py-2 px-1 border-r border-slate-100 text-center">${renderCell(c)}</td>`).join('')}
                        </tr>
                      `;
                    }).join('')}
                  </tbody>
                </table>
              </div>
            ` : `
              ${isMathDoc
                ? renderMathCapacitySlideHTML(2, st.selectedSlide, false, 'A', false, '')
                : renderSharedLanguageSlideHTML(2, st.selectedSlide, false, 'C', false, '')}
            `}
          </div>
        </div>
      `;
    } else if (curNav === 'progreso') {
      // Mi progreso (Capturas 154355..154935)
      const isValeriaPanel = st.progressStudentFilter === 'Escobar Mejía, Valeria Sofía';
      docCenterHTML = `
        <div class="max-w-5xl mx-auto space-y-5 pb-10">
          <div class="flex items-center justify-between flex-wrap gap-3">
            <div class="flex items-center gap-3">
              <div class="w-9 h-9 rounded-xl bg-[#65A30D] text-white flex items-center justify-center text-[10px] font-mono font-extrabold">○=<br>×≡</div>
              <h4 class="text-lg font-extrabold text-slate-900">Tablero de ${docClassTitle}</h4>
              <select onchange="m5HandleSelectProgressStudent(this.value)"
                      class="px-3.5 py-1.5 rounded-xl border border-slate-300 bg-white text-xs font-bold text-slate-900 cursor-pointer">
                <option value="Toda la clase" ${!isValeriaPanel ? 'selected' : ''}>Toda la clase</option>
                ${students10.map(s => `<option value="${s.name}" ${st.progressStudentFilter === s.name ? 'selected' : ''}>${s.name}</option>`).join('')}
              </select>
            </div>
            ${isValeriaPanel ? `
              <button type="button" onclick="m5IsolatedState.progressStudentFilter='Toda la clase'; rerenderM5()"
                      class="px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 cursor-pointer">← Volver a Toda la clase</button>
            ` : ''}
          </div>

          ${isValeriaPanel ? `
            <!-- Panel individual de Escobar Mejía, Valeria Sofía (Capturas 154859..154935) -->
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div class="lg:col-span-4 p-5 rounded-2xl bg-white border border-slate-200 flex flex-col items-center justify-center text-center space-y-2">
                <div class="w-14 h-14 rounded-full bg-[#2563EB] text-white font-extrabold text-sm flex items-center justify-center">Valeria</div>
                <h5 class="text-sm font-extrabold text-slate-900">Escobar Mejía, Valeria Sofía</h5>
                <div class="text-[11px] text-slate-400">Aprendizaje reciente: Repaso y anticipación</div>
              </div>
              <div class="lg:col-span-8 grid grid-cols-2 gap-3">
                <div class="p-4 rounded-2xl bg-white border border-slate-200">
                  <div class="text-[11px] font-bold text-slate-500">Clases completadas</div>
                  <div class="text-2xl font-extrabold text-slate-900 mt-1">56.3<span class="text-xs">%</span></div>
                  <div class="text-[10px] text-slate-400">49 de 87 actividades completadas</div>
                </div>
                <div class="p-4 rounded-2xl bg-white border border-slate-200">
                  <div class="text-[11px] font-bold text-slate-500">Promedio de tasa de respuestas correctas</div>
                  <div class="text-2xl font-extrabold text-rose-600 mt-1">57<span class="text-xs">%</span></div>
                  <div class="text-[10px] text-rose-600 font-semibold">7 respuestas incorrectas en Repaso y anticipación</div>
                </div>
                <div class="col-span-2 p-4 rounded-2xl bg-white border border-slate-200 space-y-2">
                  <div class="text-xs font-extrabold text-slate-900">Estado de logro de conocimiento (Tasa de adquisición: 25%)</div>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                    <div class="p-2 rounded-lg bg-emerald-50 border border-emerald-200 flex justify-between font-bold text-emerald-900"><span>✓ Construcción - Texto instructivo</span><span>Adquirido</span></div>
                    <div class="p-2 rounded-lg bg-rose-50 border border-rose-200 flex justify-between font-bold text-rose-800"><span>× Las tablas de doble entrada</span><span>Requiere refuerzo</span></div>
                  </div>
                </div>
              </div>
            </div>
          ` : `
            <!-- Gráfica de progreso de los estudiantes + Registro de aprendizaje por estudiante (3 vías para Paso 14) -->
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div class="lg:col-span-6 p-4 rounded-2xl bg-white border border-slate-200 space-y-2">
                <div class="text-xs font-extrabold text-slate-900">Progreso de los estudiantes</div>
                <div class="relative h-56 border border-slate-200 ml-7 bg-white">
                  <span class="absolute -left-7 top-0 text-[9px] text-slate-400">100%</span>
                  <span class="absolute -left-6 top-1/2 text-[9px] text-slate-400">50%</span>
                  <span class="absolute -left-5 bottom-0 text-[9px] text-slate-400">0%</span>
                  ${students10.map(s => `
                    <div onclick="m5HandleSelectProgressStudent('${s.name}')" title="${s.name} (Aciertos: ${s.acc})"
                         class="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-10 hover:z-30" style="left:${s.x}%; top:${s.y}%;">
                      <div class="w-4 h-4 rounded-full transition ${s.id === 'escobar' ? 'bg-rose-400/50 border-2 border-rose-500' : 'bg-amber-300/40 border-2 border-amber-400'} group-hover:scale-125"></div>
                      <div style="background-color:#FFFFFF;" class="hidden group-hover:block absolute left-4 top-0 z-40 w-48 p-2 rounded-xl bg-white border border-slate-200 shadow-lg text-[10px]">
                        <div class="font-bold text-slate-900">${s.name}</div>
                        <div class="text-slate-500">Tasa de aciertos: <strong>${s.acc}</strong></div>
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>

              <div class="lg:col-span-6 p-4 rounded-2xl bg-white border border-slate-200 space-y-2">
                <div class="text-xs font-extrabold text-slate-900">Registro de aprendizaje por estudiante</div>
                <table class="w-full text-left text-[11px]">
                  <thead>
                    <tr class="border-b border-slate-200 text-slate-400 text-[10px]">
                      <th class="py-1.5">#</th>
                      <th class="py-1.5">Nombre</th>
                      <th class="py-1.5 text-right">Finalización</th>
                      <th class="py-1.5 text-right">Aciertos</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100">
                    ${students10.map((s, i) => `
                      <tr onclick="m5HandleSelectProgressStudent('${s.name}')" class="hover:bg-slate-50 cursor-pointer">
                        <td class="py-2 font-mono text-slate-400">${i + 1}</td>
                        <td class="py-2 font-semibold text-slate-900">${s.name}</td>
                        <td class="py-2 text-right font-mono">${s.fin}</td>
                        <td class="py-2 text-right font-mono font-bold ${s.id === 'escobar' ? 'text-rose-600' : 'text-slate-800'}">${s.acc}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>

            <!-- Estado de aprendizaje por unidad (Capturas 154452..154654) -->
            <div class="space-y-3">
              <h4 class="text-base font-extrabold text-slate-900">Estado de aprendizaje por unidad</h4>
              <div class="rounded-2xl bg-white border border-slate-200 overflow-hidden">
                <div onclick="m5IsolatedState.lesson2Open=!m5IsolatedState.lesson2Open; rerenderM5()"
                     class="px-4 py-3.5 flex items-center justify-between cursor-pointer hover:bg-slate-50">
                  <div class="flex items-center gap-2 text-xs font-extrabold text-slate-900">
                    <i class="fa-solid fa-chevron-${st.lesson2Open ? 'down' : 'right'} text-[10px] text-slate-400"></i>
                    <span class="text-purple-500"><i class="fa-solid fa-cube"></i></span>
                    <span>${isMathDoc ? '(2) 2.8.2.2 Conozcamos el litro como unidad de medida' : '(2) Las tablas de doble entrada'}</span>
                  </div>
                  <span class="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10.5px] font-bold">En público</span>
                </div>
                ${st.lesson2Open ? `
                  <div class="p-4 border-t border-slate-100 space-y-3 bg-[#FBFBFD]">
                    <div class="flex items-center justify-between flex-wrap gap-2">
                      <div class="text-xs font-extrabold text-slate-900"><i class="fa-solid fa-layer-group text-slate-500 mr-1.5"></i>Repaso y anticipación</div>
                      <div class="text-[11px] text-slate-500">Tasa de finalización <strong>72.2%</strong> · Respuestas correctas <strong>75.7%</strong></div>
                    </div>
                    <div class="p-4 rounded-xl bg-white border border-[#C084FC] flex items-start gap-3.5 text-xs text-slate-800 leading-relaxed">
                      <span class="w-10 h-10 rounded-full bg-gradient-to-br from-[#A855F7] to-[#3B82F6] text-white flex items-center justify-center text-base shrink-0 shadow-2xs"><i class="fa-solid fa-wand-magic-sparkles"></i></span>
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
                ` : ''}
              </div>
            </div>
          `}
        </div>
      `;
    } else {
      docCenterHTML = renderM2SecondarySubViewHTML(curNav);
    }

    // Modal oficial de Enviar aprendizaje personalizado con IA (copiado de la arquitectura real de AIDT, 100% aislado en M5)
    const aiModalHTML = st.aiModalOpen ? `
      <div onclick="m5IsolatedState.aiModalOpen=false; rerenderM5()" class="absolute inset-0 bg-slate-950/55 z-50 flex items-center justify-center p-4">
        <div onclick="event.stopPropagation()" style="background-color:#FFFFFF;" class="w-full max-w-2xl mx-auto bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[86vh]">
          <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <h4 class="text-base font-extrabold text-slate-900">Enviar aprendizaje personalizado con IA</h4>
            <button type="button" onclick="m5IsolatedState.aiModalOpen=false; rerenderM5()" class="text-slate-400 hover:text-slate-700 text-base cursor-pointer">×</button>
          </div>
          <div class="p-6 overflow-y-auto custom-scroll space-y-4 text-xs">
            <div class="rounded-xl border border-slate-200/90 bg-white overflow-hidden">
              <div class="px-4 py-3 bg-[#F8F9FA] border-b border-slate-200/80 font-bold text-slate-800">
                <i class="fa-solid fa-users text-slate-500 mr-2"></i>Objetivo de aprendizaje · Grupo Básico / Intermedio
              </div>
              <div class="divide-y divide-slate-100">
                <div class="px-4 py-2.5 flex items-center justify-between">
                  <span class="font-semibold text-slate-900">Escobar Mejía, Valeria Sofía</span>
                  <span class="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10.5px] font-medium">Repaso (42.0%)</span>
                </div>
                <div class="px-4 py-2.5 flex items-center justify-between">
                  <span class="font-semibold text-slate-900">Hernández Aguilar, Carlos</span>
                  <span class="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10.5px] font-medium">Repaso (61.5%)</span>
                </div>
              </div>
            </div>

            <div class="rounded-xl border border-slate-200/90 bg-white overflow-hidden">
              <div class="px-4 py-3 bg-[#F8F9FA] border-b border-slate-200/80 font-bold text-slate-800">
                <i class="fa-solid fa-gear text-slate-500 mr-2"></i>Configuración detallada
              </div>
              <div class="p-4 space-y-3.5">
                <div class="space-y-1.5">
                  <label class="block font-bold text-slate-900">Título de la tarea</label>
                  <input type="text" value="${st.aiTaskTitle}" oninput="m5IsolatedState.aiTaskTitle=this.value" class="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-slate-800 font-medium">
                </div>
                <div class="space-y-1.5">
                  <label class="block font-bold text-slate-900">Período (Elige la fecha)</label>
                  <div class="flex items-center gap-3 flex-wrap">
                    <input type="date" value="${st.aiStartDate}" onchange="m5IsolatedState.aiStartDate=this.value" class="px-3 py-2 rounded-xl border border-slate-200 text-slate-800 font-mono">
                    <span class="text-slate-400">~</span>
                    <input type="date" value="${st.aiEndDate}" ${st.aiNoEndDate ? 'disabled' : ''} onchange="m5IsolatedState.aiEndDate=this.value" class="px-3 py-2 rounded-xl border border-slate-200 text-slate-800 font-mono disabled:bg-slate-100">
                    <label class="flex items-center gap-2 cursor-pointer text-slate-700 font-medium">
                      <input type="checkbox" ${st.aiNoEndDate ? 'checked' : ''} onchange="m5IsolatedState.aiNoEndDate=this.checked; rerenderM5()" class="accent-[#2563EB]">
                      <span>Sin fecha de finalización</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="px-6 py-3.5 border-t border-slate-100 bg-white flex items-center justify-end gap-2.5">
            <button type="button" onclick="m5IsolatedState.aiModalOpen=false; rerenderM5()" class="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 font-semibold text-xs hover:bg-slate-50 cursor-pointer">Cancelar</button>
            <button type="button" onclick="event.stopPropagation(); m5HandleSubmitAiPersonalized()"
                    class="px-4 py-2 rounded-xl bg-[#3B82F6] hover:bg-blue-600 text-white font-bold text-xs flex items-center gap-1.5 shadow-2xs cursor-pointer">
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
          <h4 class="text-base font-extrabold text-slate-900">¿Deseas activar el Modo Clase?</h4>
          <p class="text-xs text-slate-600 leading-relaxed">Activa el Modo Clase al iniciar una sesión en tiempo real con tus estudiantes para registrar tu asistencia y la ejecución de la clase.</p>
          <div class="flex justify-end gap-2 pt-2">
            <button type="button" onclick="m5IsolatedState.confirmModalOpen=false; rerenderM5()" class="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-600 cursor-pointer">Cancelar</button>
            <button type="button" onclick="m5HandleConfirmOpenModeClass()" class="px-5 py-2 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-bold shadow-sm cursor-pointer">Abrir Modo Clase</button>
          </div>
        </div>
      </div>
    ` : '';

    const docNavItems = [
      { key: 'hoy', icon: 'fa-bullhorn', label: 'Clase de hoy' },
      { key: 'realtime', icon: 'fa-chalkboard', label: 'Clase regular en tiempo real' },
      { key: 'progreso', icon: 'fa-chart-line', label: 'Mi progreso' },
      { key: 'lista_clases', icon: 'fa-pen-to-square', label: 'Lista de clases regulares' },
      { key: 'lista_tareas', icon: 'fa-file-lines', label: 'Lista de tareas' },
      { key: 'info_aula', icon: 'fa-gear', label: 'Información del aula' },
      { key: 'asistencia', icon: 'fa-id-card', label: 'Control de asistencia' }
    ];

    const teacherShellHTML = `
      <div class="flex flex-1 h-full overflow-hidden bg-white relative">
        <div class="${st.sidebarCollapsed ? 'w-14' : 'w-52'} h-full bg-[#F8F9FA] border-r border-slate-200 flex flex-col justify-between shrink-0 select-none z-20">
          <div class="p-2.5 space-y-3 overflow-y-auto custom-scroll">
            <div class="flex items-center justify-between px-1.5 py-1 relative">
              ${!st.sidebarCollapsed ? `
                <button type="button" onclick="m5IsolatedState.classDropdownOpen=!m5IsolatedState.classDropdownOpen; rerenderM5()"
                        class="flex items-center gap-1 text-xs font-extrabold text-slate-900 truncate cursor-pointer">
                  <span class="truncate">${docShortTitle}</span>
                  <i class="fa-solid fa-chevron-down text-[9px] text-slate-400"></i>
                </button>
              ` : ''}
              <button type="button" onclick="m5IsolatedState.sidebarCollapsed=!m5IsolatedState.sidebarCollapsed; rerenderM5()"
                      class="w-6 h-6 rounded hover:bg-slate-200/70 text-slate-500 flex items-center justify-center text-xs cursor-pointer">
                <i class="fa-solid ${st.sidebarCollapsed ? 'fa-angles-right' : 'fa-angles-left'} text-[10px]"></i>
              </button>
              ${st.classDropdownOpen && !st.sidebarCollapsed ? `
                <div style="background-color:#FFFFFF;" class="absolute left-0 top-9 z-40 w-48 bg-white rounded-xl border border-slate-200 shadow-xl py-1 text-xs">
                  <button type="button" onclick="m5HandleSwitchDocClass('6A-lang')" class="w-full px-3 py-1.5 text-left hover:bg-slate-50 font-semibold cursor-pointer">6A Clase de Lenguaje</button>
                  <button type="button" onclick="m5HandleSwitchDocClass('6A-math')" class="w-full px-3 py-1.5 text-left hover:bg-slate-50 font-semibold cursor-pointer">6A Clase de Matemática</button>
                </div>
              ` : ''}
            </div>
            <div class="space-y-1">
              ${docNavItems.map(it => `
                <button type="button" onclick="m5HandleSidebarNav('${it.key}')" title="${it.label}"
                        class="w-full px-2.5 py-2 rounded-lg text-left text-[11px] flex items-center gap-2 transition cursor-pointer ${curNav === it.key ? 'bg-slate-200/90 text-slate-900 font-bold' : 'text-slate-600 hover:bg-slate-200/50 font-medium'}">
                  <i class="fa-solid ${it.icon} text-xs w-4 text-center"></i>
                  ${!st.sidebarCollapsed ? `<span class="truncate">${it.label}</span>` : ''}
                </button>
              `).join('')}
            </div>
          </div>
          <div class="p-2.5 border-t border-slate-200">
            <button type="button" onclick="m5IsolatedState.step=3; rerenderM5()" title="Lista de Aulas"
                    class="w-full py-1.5 px-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-[10.5px] font-bold text-slate-700 flex items-center justify-center gap-1.5 cursor-pointer">
              <i class="fa-solid fa-house text-[10px]"></i>
              ${!st.sidebarCollapsed ? '<span>Lista de Aulas</span>' : ''}
            </button>
          </div>
        </div>

        <div id="m5DocRightScroll" class="flex-1 min-w-0 h-full overflow-y-auto custom-scroll p-4 bg-[#FBFBFD] space-y-3">
          <div class="flex items-center justify-between gap-2 text-xs border-b border-slate-200/80 pb-2">
            <div class="flex items-center gap-2">
              <span class="px-2 py-0.5 rounded bg-blue-50 text-[#1A64FF] font-bold text-[10.5px]">Profesor</span>
              <span class="text-slate-500 font-semibold">${docClassTitle}</span>
            </div>
            <span class="w-7 h-7 rounded-full bg-[#3B5BDB] text-white font-bold text-[10px] flex items-center justify-center">ML</span>
          </div>
          ${docCenterHTML}
        </div>
        ${aiModalHTML}
        ${confirmModeModalHTML}
      </div>
    `;

    if (st.splitAfterAiSend) {
      // Paso 13: Pantalla dividida (Vista de docente a la izquierda + Vista de estudiante con tarea asignada a la derecha)
      viewportHTML = `
        <div class="flex-1 h-full grid grid-cols-1 xl:grid-cols-12 gap-2.5 p-2.5 bg-[#E2E8F0] overflow-hidden">
          <div class="xl:col-span-6 flex flex-col h-full overflow-hidden rounded-xl border border-slate-300 shadow-sm bg-white">
            <div class="px-3 py-1.5 bg-[#0F172A] text-white text-[10.5px] font-bold flex items-center justify-between shrink-0">
              <span><i class="fa-solid fa-chalkboard-user text-[#38BDF8] mr-1.5"></i>Vista de docente</span>
              <span class="text-slate-400 font-mono">${docClassTitle}</span>
            </div>
            ${renderDualPaneBrowserAddressBarHTML(`https://aidt.app/class-room/${st.activeClassId}/progress`, false)}
            ${teacherShellHTML}
          </div>
          ${renderM5IndependentStudentPane()}
        </div>
      `;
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
      showSimMistakeToast('Inicia la clase "(2) Las tablas de doble entrada" en Clase de hoy.');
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
  st.stuView = 'tareas';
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
  onHoyStartClass: () => m5HandleStartTodayClass(),
  onEnterClassMode: () => m5HandleOpenModeClassModal()
};
