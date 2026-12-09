// =================================================================================================
// CONFIGURACIÓN EDITABLE DE ADMINISTRADOR — PRÁCTICA 6 (M6)
// Plan (31) · Flujo de la clase · 100% Aislada (`m6Store`)
// =================================================================================================
window.__aidtPracticeConfigs = window.__aidtPracticeConfigs || {};
window.__aidtPracticeConfigs.M6 = {
  id: 'M6',
  title: 'Flujo de la clase',
  steps: [
    { id: 1, role: 'docente', instruccion: 'Inicia sesión en la plataforma.', revisionDefault: 'Utiliza el método de inicio de sesión recomendado.', isDone: () => m6IsolatedState.step > 1 },
    { id: 2, role: 'docente', instruccion: 'Elige la cuenta institucional.', revisionDefault: 'Selecciona tu cuenta institucional registrada para continuar.', isDone: () => m6IsolatedState.step > 2 },
    { id: 3, role: 'docente', instruccion: 'Ingresa al aula «6A Clase de Matemática».', revisionDefault: 'Asegúrate de tener seleccionado el año 2026 e ingresa únicamente al aula «6A Clase de Matemática».', isDone: () => m6IsolatedState.step > 3 },
    { id: 4, role: 'docente', instruccion: 'Dirígete a «Lista de clases regulares».', revisionDefault: 'Dirígete primero a la sección «Lista de clases regulares» en el menú lateral.', isDone: () => m6IsolatedState.step >= 4 && m6IsolatedState.visitedListaClases },
    { id: 5, role: 'docente', instruccion: 'Cambia la visibilidad de la clase «(1) Comparemos la capacidad de recipientes» a «En público».', revisionDefault: 'Cambia únicamente la visibilidad de la clase «(1) Comparemos la capacidad de recipientes» a «En público».', isDone: () => m6IsolatedState.step >= 4 && m6IsolatedState.lesson1Public },
    { id: 6, role: 'docente', instruccion: 'Dirígete a «Clase regular en tiempo real».', revisionDefault: 'Selecciona la clase «(1) Comparemos la capacidad de recipientes».', isDone: () => m6IsolatedState.step >= 4 && m6IsolatedState.enteredLesson1Realtime },
    { id: 7, role: 'docente', instruccion: 'Abre la herramienta «Pasar lista».', revisionDefault: 'Haz clic en el botón superior «Pasar lista» para abrir el registro de asistencia.', isDone: () => m6IsolatedState.step >= 4 && m6IsolatedState.rollCallOpened },
    { id: 8, role: 'docente', instruccion: 'Registra la asistencia de forma automática.', revisionDefault: 'Enciende el botón para registrar la asistencia de forma automática.', isDone: () => m6IsolatedState.step >= 4 && m6IsolatedState.rollCallTurnedOn },
    { id: 9, role: 'docente', instruccion: 'Registra como «Ausente» a los estudiantes que aparecen como «Comprobar».', revisionDefault: 'Registra como «Ausente» a los estudiantes que aparecen como «Comprobar» en la «Lista de asistencia».', isDone: () => m6IsolatedState.step >= 4 && m6IsolatedState.comprobarMarkedAusente },
    { id: 10, role: 'docente', instruccion: 'Cierra la ventana «Lista de asistencia».', revisionDefault: 'Apaga el botón de pasar lista y cierra la ventana.', isDone: () => m6IsolatedState.step >= 4 && m6IsolatedState.rollCallOffAndClosed },
    { id: 11, role: 'docente', instruccion: 'Activa «Modo Clase».', revisionDefault: 'Haz clic en el botón «Modo Clase» y confirma su activación.', isDone: () => m6IsolatedState.step >= 6 },
    { id: 12, role: 'docente', instruccion: 'Activa «Sincronización: ON» y selecciona la Actividad 2.', revisionDefault: 'Activa «Sincronización: ON» y selecciona la Actividad 2.', isDone: () => m6IsolatedState.step >= 6 && m6IsolatedState.slide2Synced },
    { id: 13, role: 'docente', instruccion: 'Desactiva la sincronización y activa «Bloqueo de pantalla: ON».', revisionDefault: 'Desactiva «Sincronización: OFF» antes de activar el bloqueo de pantalla.', isDone: () => m6IsolatedState.step >= 6 && m6IsolatedState.syncOffAndLockOn },
    { id: 14, role: 'docente', instruccion: 'Desactiva el bloqueo de pantalla y abre «Detalle por estudiante».', revisionDefault: 'Desactiva primero «Bloqueo de pantalla: OFF».', isDone: () => m6IsolatedState.step >= 6 && m6IsolatedState.lockOffAndDetailOpen },
    { id: 15, role: 'docente', instruccion: 'En «Detalle por estudiante», haz clic sobre el nombre del estudiante con mayor «Tiempo de aprendizaje».', revisionDefault: 'Observa la columna «Tiempo de aprendizaje» y haz clic sobre el estudiante con mayor tiempo.', isDone: () => m6IsolatedState.step >= 6 && m6IsolatedState.topTimeStudentClicked },
    { id: 16, role: 'docente', instruccion: 'Regresa a «Clase regular en tiempo real».', revisionDefault: 'Regresa a «Clase regular en tiempo real».', isDone: () => m6IsolatedState.step >= 6 && m6IsolatedState.returnedToRealtimeTab },
    { id: 17, role: 'docente', instruccion: 'Revisa «Resumen de aprendizaje» de la etapa Repaso y anticipación y haz clic sobre el nombre de los estudiantes que respondieron correctamente a todos los ejercicios.', revisionDefault: 'Observa los resultados en la tabla: identifica quién respondió correctamente a todos los ejercicios.', isDone: () => m6IsolatedState.step >= 6 && m6IsolatedState.garciaSelectedInResumen && m6IsolatedState.alvaradoSelectedInResumen && m6IsolatedState.juarezSelectedInResumen },
    { id: 18, role: 'cierre', instruccion: 'Haz clic en «Finalizar práctica».', revisionDefault: 'Haz clic en el botón «Finalizar práctica» para registrar tu avance.', isDone: () => isPracticeAt100('M6') }
  ]
};

// =================================================================================================
// ALMACÉN AISLADO DE PROGRESIÓN DE M6 (`m6Store`)
// =================================================================================================
function createInitialM6IsolatedState() {
  return {
    step: 1,
    activeNav: 'hoy',
    sidebarCollapsed: false,
    confirmModalOpen: false,
    docBrowserTab: 'portal',
    inClassMode: false,
    detailPanelOpen: false,
    selectedDetailStudentId: null,
    selectedSlide: 1,
    syncOn: false,
    lockOn: false,
    wbOn: false,
    refDrawerOpen: false,
    fullscreenOn: false,
    zoomLevel: 100,
    // Banderas secuenciales de Plan (31)
    visitedListaClases: false,
    lesson1Public: false,
    enteredLesson1Realtime: false,
    rollCallOpened: false,
    rollCallTurnedOn: false,
    comprobarMarkedAusente: false,
    rollCallTurnedOffAfterAusente: false,
    rollCallOffAndClosed: false,
    slide2Synced: false,
    syncOffAndLockOn: false,
    lockOffAndDetailOpen: false,
    topTimeStudentClicked: false,
    returnedToRealtimeTab: false,
    garciaSelectedInResumen: false,
    alvaradoSelectedInResumen: false,
    juarezSelectedInResumen: false
  };
}

const m6Store = (window.AIDT_SCENES && window.AIDT_SCENES.createIsolatedPracticeStore)
  ? window.AIDT_SCENES.createIsolatedPracticeStore('M6', createInitialM6IsolatedState)
  : { get: () => (window.__m6FallbackState = window.__m6FallbackState || createInitialM6IsolatedState()), reset: () => (window.__m6FallbackState = createInitialM6IsolatedState()) };

let m6IsolatedState = m6Store.get();

function ensureM6IsolatedState() {
  m6IsolatedState = m6Store.get();
  return m6IsolatedState;
}

const M6_COMPROBAR_IDS = ['flores', 'iraheta'];

function getM6ActiveStageIndex() {
  const st = ensureM6IsolatedState();
  if (st.step === 1) return 1;
  if (st.step === 2) return 2;
  if (st.step === 3) return 3;
  if (!st.visitedListaClases) return 4;
  if (!st.lesson1Public) return 5;
  if (!st.enteredLesson1Realtime) return 6;
  if (!st.rollCallOpened) return 7;
  if (!st.rollCallTurnedOn) return 8;
  if (!st.comprobarMarkedAusente) return 9;
  if (!st.rollCallOffAndClosed) return 10;
  if (st.step < 6) return 11;
  if (!st.slide2Synced) return 12;
  if (!st.syncOffAndLockOn) return 13;
  if (!st.lockOffAndDetailOpen) return 14;
  if (!st.topTimeStudentClicked) return 15;
  if (!st.returnedToRealtimeTab) return 16;
  if (!(st.garciaSelectedInResumen && st.alvaradoSelectedInResumen && st.juarezSelectedInResumen)) return 17;
  return 18;
}

function getM6WrongActionToast() {
  if (isPracticeAt100('M6')) return '';
  const st = ensureM6IsolatedState();
  const stg = getM6ActiveStageIndex();
  if (stg === 1) return 'Utiliza el método de inicio de sesión recomendado.';
  if (stg === 2) return 'Selecciona tu cuenta institucional registrada para continuar.';
  if (stg === 3) return 'Asegúrate de tener seleccionado el año 2026 e ingresa únicamente al aula «6A Clase de Matemática».';
  if (stg === 4) return 'Dirígete primero a la sección «Lista de clases regulares» en el menú lateral.';
  if (stg === 5) return 'Cambia únicamente la visibilidad de la clase «(1) Comparemos la capacidad de recipientes» a «En público».';
  if (stg === 6) return 'Selecciona la clase «(1) Comparemos la capacidad de recipientes».';
  if (stg === 7) return 'Haz clic en el botón superior «Pasar lista» para abrir el registro de asistencia.';
  if (stg === 8) return 'Enciende el botón para registrar la asistencia de forma automática.';
  if (stg === 9) return 'Registra como «Ausente» a los estudiantes que aparecen como «Comprobar» en la «Lista de asistencia».';
  if (stg === 10) return 'Apaga el botón de pasar lista y cierra la ventana.';
  if (stg === 11) return 'Haz clic en el botón «Modo Clase» y confirma su activación.';
  if (stg === 12) return st.syncOn ? 'Selecciona la Actividad 2 en el menú izquierdo.' : 'Activa «Sincronización: ON» y selecciona la Actividad 2.';
  if (stg === 13) return st.syncOn ? 'Desactiva «Sincronización: OFF» antes de activar el bloqueo de pantalla.' : 'Activa «Bloqueo de pantalla: ON» para observar el cambio en la vista del estudiante.';
  if (stg === 14) return st.lockOn ? 'Desactiva primero «Bloqueo de pantalla: OFF».' : 'Haz clic en el botón «Detalle por estudiante» (6/10) en la esquina superior derecha.';
  if (stg === 15) return 'Observa la columna «Tiempo de aprendizaje» y haz clic sobre el estudiante con mayor tiempo.';
  if (stg === 16) return 'Regresa a «Clase regular en tiempo real».';
  if (stg === 17) return 'Observa los resultados en la tabla: identifica quién respondió correctamente a todos los ejercicios.';
  return 'Haz clic en el botón «Finalizar práctica» para registrar tu avance.';
}

function rerenderM6() {
  const vp = document.getElementById('practiceStudioViewport');
  if (vp) renderM6ClassFlowSimulator(vp);
}

function m6IsDualPaneNow() {
  const st = ensureM6IsolatedState();
  return Boolean(st.step >= 6 && st.inClassMode && st.docBrowserTab === 'modo_clase' && !st.fullscreenOn && (st.syncOn || st.lockOn));
}

function renderM6MathMiniThumb(slNum) {
  const cards = {
    1: { q: 'Elige el objeto con mayor capacidad', left: '9 huacales', right: '11 huacales', cL: 'bg-blue-50 border-blue-200 text-blue-700', cR: 'bg-cyan-50 border-cyan-300 text-cyan-800', ans: 'B' },
    2: { q: 'Elige el objeto con mayor capacidad', left: '14 vasos', right: '9 vasos', cL: 'bg-amber-50 border-amber-300 text-amber-800', cR: 'bg-slate-100 border-slate-300 text-slate-700', ans: 'A' },
    3: { q: 'Escribe la capacidad en barriles', left: '24 barriles', right: '17 barriles', cL: 'bg-sky-50 border-sky-300 text-sky-800', cR: 'bg-teal-50 border-teal-300 text-teal-800', ans: 'A' },
    4: { q: 'Compara las jarras graduadas', left: '3 litros', right: '5 litros', cL: 'bg-indigo-50 border-indigo-200 text-indigo-700', cR: 'bg-emerald-50 border-emerald-300 text-emerald-800', ans: 'B' },
    5: { q: 'Suma las capacidades de botellas', left: '2 L + 1 L', right: '3 litros', cL: 'bg-purple-50 border-purple-200 text-purple-700', cR: 'bg-amber-50 border-amber-200 text-amber-800', ans: '3 L' },
    6: { q: 'Consolidación de capacidad', left: '6 vasos', right: '8 vasos', cL: 'bg-rose-50 border-rose-200 text-rose-700', cR: 'bg-emerald-50 border-emerald-200 text-emerald-800', ans: 'B' }
  };
  const c = cards[slNum] || cards[1];
  return `
    <div class="h-14 rounded bg-white border border-slate-200 p-1.5 flex flex-col justify-between overflow-hidden">
      <div class="text-[5.5px] font-bold text-slate-700 truncate">${c.q}</div>
      <div class="grid grid-cols-2 gap-1 items-center">
        <div class="rounded border ${c.cL} px-1 py-0.5 text-center">
          <div class="text-[5px] font-extrabold truncate">${c.left}</div>
          <span class="inline-block px-1 rounded bg-[#2639D8] text-white text-[4.5px] font-bold">A</span>
        </div>
        <div class="rounded border ${c.cR} px-1 py-0.5 text-center">
          <div class="text-[5px] font-extrabold truncate">${c.right}</div>
          <span class="inline-block px-1 rounded bg-[#2639D8] text-white text-[4.5px] font-bold">B</span>
        </div>
      </div>
      <div class="h-1.5 rounded bg-emerald-50 border border-emerald-200 flex items-center justify-center text-[4.5px] font-bold text-emerald-700">Respuesta: ${c.ans}</div>
    </div>
  `;
}

// =================================================================================================
// RENDERIZADOR PRINCIPAL DE M6 (6A CLASE DE MATEMÁTICA)
// =================================================================================================
function renderM6ClassFlowSimulator(container) {
  const st = ensureM6IsolatedState();
  const prevRightScroll = (document.getElementById('m2RightScrollArea') || {}).scrollTop || 0;

  const mod = ALL_MODULES_MASTER.find(m => m.id === 'M6');
  const completedCount = [
    st.step > 1,
    st.step > 2,
    st.step > 3,
    st.visitedListaClases,
    st.lesson1Public,
    st.enteredLesson1Realtime,
    st.rollCallOpened,
    st.rollCallTurnedOn,
    st.comprobarMarkedAusente,
    st.rollCallOffAndClosed,
    st.step >= 6,
    st.slide2Synced,
    st.syncOffAndLockOn,
    st.lockOffAndDetailOpen,
    st.topTimeStudentClicked,
    st.returnedToRealtimeTab,
    (st.garciaSelectedInResumen && st.alvaradoSelectedInResumen && st.juarezSelectedInResumen)
  ].filter(Boolean).length;
  const pct = isPracticeAt100('M6') ? 100 : Math.min(100, Math.round((completedCount / 17) * 100));

  const curClassId = (typeof m2SimState !== 'undefined' && m2SimState.activeClassId) || '6A-math';
  const isDualNow = m6IsDualPaneNow();

  const navUrlMap = {
    hoy: `https://aidt.app/class-room/${curClassId}/today`,
    realtime: `https://aidt.app/class-room/${curClassId}/real-time`,
    progreso: `https://aidt.app/class-room/${curClassId}/progress`,
    lista_clases: `https://aidt.app/class-room/${curClassId}/regular-classes`,
    lista_tareas: `https://aidt.app/class-room/${curClassId}/tasks`,
    info_aula: `https://aidt.app/class-room/${curClassId}/info`,
    asistencia: `https://aidt.app/class-room/${curClassId}/attendance`
  };
  const topBrowserUrl = st.step === 1
    ? 'https://aidt.app'
    : (st.step === 2
      ? 'https://accounts.google.com/v3/signin/accountchooser'
      : (st.step === 3
        ? `https://aidt.app/class-room?year=${(m2SimState && m2SimState.classroomYear) || '2026'}`
        : (st.inClassMode && st.docBrowserTab === 'modo_clase'
          ? `https://aidt.app/class-room/${curClassId}/live-mode`
          : (navUrlMap[st.activeNav || 'hoy'] || navUrlMap.hoy))));

  const tabsTopBar = document.getElementById('studioBrowserTabsTopBar');
  if (tabsTopBar) {
    if (st.step >= 6 && st.inClassMode && !st.fullscreenOn && !isDualNow) {
      tabsTopBar.classList.remove('hidden');
      tabsTopBar.innerHTML = `
        <button type="button" onclick="m6HandleSwitchDocBrowserTab('portal')"
                class="px-3.5 py-1.5 rounded-t-lg flex items-center gap-2 max-w-[195px] transition cursor-pointer ${st.docBrowserTab === 'portal' ? 'bg-[#E8EAED] text-slate-900 font-bold shadow-2xs' : 'bg-transparent hover:bg-white/40 text-slate-600 font-medium'}">
          <span class="w-3.5 h-3.5 rounded bg-[#0B0F17] text-white flex items-center justify-center text-[8px] shrink-0">✦</span>
          <span class="truncate">Global AIDT</span>
          <span class="text-slate-400 text-[10px] ml-1">×</span>
        </button>
        <button type="button" onclick="m6HandleSwitchDocBrowserTab('modo_clase')"
                class="px-3.5 py-1.5 rounded-t-lg flex items-center gap-2 max-w-[235px] transition cursor-pointer ${st.docBrowserTab === 'modo_clase' ? 'bg-[#E8EAED] text-slate-900 font-bold shadow-2xs' : 'bg-transparent hover:bg-white/40 text-slate-600 font-medium'}">
          <span class="w-3.5 h-3.5 rounded bg-[#181C24] text-white flex items-center justify-center text-[8px] shrink-0"><i class="fa-solid fa-chalkboard"></i></span>
          <span class="truncate">Modo Clase - (1) Comparemos...</span>
          <span class="text-slate-400 text-[10px] ml-1">×</span>
        </button>
      `;
    } else {
      tabsTopBar.classList.add('hidden');
    }
  }

  let viewportHTML = '';
  if (st.step === 1) {
    viewportHTML = renderSharedAidtLoginScreen(
      'm6IsolatedState.step=2; clearSimMistakeToast(); rerenderM6()',
      'Utiliza el método de inicio de sesión recomendado.'
    );
  } else if (st.step === 2) {
    viewportHTML = renderSharedGoogleAccountChooser(
      'm6IsolatedState.step=3; clearSimMistakeToast(); rerenderM6()',
      'Selecciona tu cuenta institucional registrada para continuar.'
    );
  } else if (st.step === 3) {
    const allowedTarget = isPracticeAt100('M6') ? 'ANY_6A' : '6A-math';
    viewportHTML = renderSharedListaDeAulas(
      allowedTarget,
      "m2SimState.activeClassId=window.__lastPickedClassId||'6A-math'; m2SimState.rtStudentDetailOpen=true; m6IsolatedState.step=4; m6IsolatedState.activeNav='hoy'; rerenderM6()",
      'Asegúrate de tener seleccionado el año 2026 e ingresa únicamente al aula «6A Clase de Matemática».'
    );
  } else if (st.inClassMode && st.docBrowserTab === 'modo_clase') {
    const showSplitStudent = !st.fullscreenOn && (st.syncOn || st.lockOn);
    const sIdx = st.selectedSlide || 1;

    const slidesCatalog = [
      { num: 1, stage: 'Repaso y anticipación', title: 'T1 · Comparemos recipientes', score: '6 / 10' },
      { num: 2, stage: 'Repaso y anticipación', title: 'T2 · El litro como unidad', score: '6 / 10' },
      { num: 3, stage: 'Repaso y anticipación', title: 'T3 · Medimos líquidos', score: '6 / 10' },
      { num: 4, stage: 'Comprensión', title: 'T4 · Capacidad de botellas', score: '5 / 10' },
      { num: 5, stage: 'Comprensión', title: 'T5 · Problemas de capacidad', score: '4 / 10' },
      { num: 6, stage: 'Comprensión', title: 'T6 · Consolidación', score: '4 / 10' }
    ];
    const curSlideMeta = slidesCatalog.find(x => x.num === sIdx) || slidesCatalog[0];
    const slideContentHTML = renderMathCapacitySlideHTML(1, Math.min(6, sIdx), false, 'A', false, '');

    const m6StudentRows = [
      { id: 'hernandez', n: 1, name: 'Hernández A...', fullName: 'Hernández Aguilar, Carlos', dot: 'bg-[#F97316]', status: 'En curso', time: '00:03:35' },
      { id: 'alvarado', n: 2, name: 'Alvarado Gu...', fullName: 'Alvarado Guerrero, Jake Santiago', dot: 'bg-emerald-500', status: '○ B', time: '00:01:45' },
      { id: 'bonilla', n: 3, name: 'Bonilla Castr...', fullName: 'Bonilla Castro, María Fernanda', dot: 'bg-slate-300', status: '', time: '00:00:00' },
      { id: 'cruz', n: 4, name: 'Cruz Hernán...', fullName: 'Cruz Hernández, Diego Alejandro', dot: 'bg-emerald-500', status: '○ B', time: '00:01:15' },
      { id: 'escobar', n: 5, name: 'Escobar Mejí...', fullName: 'Escobar Mejía, Valeria Sofía', dot: 'bg-rose-500', status: '× A', time: '00:01:16' },
      { id: 'flores', n: 6, name: 'Flores Ramír...', fullName: 'Flores Ramírez, José Daniel', dot: 'bg-slate-300', status: '', time: '00:00:00' },
      { id: 'garcia', n: 7, name: 'García López...', fullName: 'García López, Camila Andrea', dot: 'bg-emerald-500', status: '○ B', time: '00:01:17' },
      { id: 'henriquez', n: 8, name: 'Henríquez Po...', fullName: 'Henríquez Portillo, Luis Fernando', dot: 'bg-emerald-500', status: '○ B', time: '00:01:00' },
      { id: 'iraheta', n: 9, name: 'Iraheta Molin...', fullName: 'Iraheta Molina, Ana Gabriela', dot: 'bg-slate-300', status: '', time: '00:00:00' },
      { id: 'juarez', n: 10, name: 'Juárez Rivas,...', fullName: 'Juárez Rivas, Carlos Eduardo', dot: 'bg-emerald-500', status: '○ B', time: '00:01:10' }
    ];

    const teacherLiveWindowHTML = `
      <div class="flex flex-col flex-1 h-full bg-white select-none overflow-hidden relative">
        ${st.fullscreenOn ? `
          <button type="button" onclick="m6IsolatedState.fullscreenOn=false; rerenderM6()" title="Salir de pantalla completa (Esc)"
                  class="absolute top-3 right-6 z-50 w-10 h-10 rounded-full bg-slate-900/85 hover:bg-slate-800 text-white border border-white/25 flex items-center justify-center text-lg shadow-2xl cursor-pointer">×</button>
        ` : `
          <div class="px-3 py-2 bg-[#181C24] text-white flex flex-nowrap items-center justify-between gap-1.5 text-[11px] shrink-0 overflow-x-auto">
            <div class="flex items-center gap-2 min-w-0 shrink">
              <span class="font-extrabold text-slate-100 truncate">Clase de Matemática</span>
            </div>
            <div class="flex flex-nowrap items-center gap-1.5 shrink-0">
              <button type="button" onclick="m6HandleToggleLock()" title="Bloqueo de pantalla:${st.lockOn ? 'ON' : 'OFF'}"
                      class="${showSplitStudent ? 'w-8 h-8 justify-center' : 'px-3 py-1.5 gap-1.5'} rounded-lg font-bold flex items-center transition cursor-pointer ${st.lockOn ? 'bg-white text-slate-900 ring-2 ring-[#10B981]' : 'bg-white/10 hover:bg-white/20 text-slate-200'}">
                <i class="fa-solid fa-lock text-xs"></i>
                <span class="${showSplitStudent ? 'hidden' : ''}">Bloqueo de pantalla:${st.lockOn ? 'ON' : 'OFF'}</span>
              </button>

              <button type="button" onclick="m6HandleToggleSync()" title="Sincronización:${st.syncOn ? 'ON' : 'OFF'}"
                      class="${showSplitStudent ? 'w-8 h-8 justify-center' : 'px-3 py-1.5 gap-1.5'} rounded-lg font-bold flex items-center transition cursor-pointer ${st.syncOn ? 'bg-white text-slate-900 ring-2 ring-[#10B981]' : 'bg-white/10 hover:bg-white/20 text-slate-200'}">
                <i class="fa-solid fa-rotate text-xs"></i>
                <span class="${showSplitStudent ? 'hidden' : ''}">Sincronización:${st.syncOn ? 'ON' : 'OFF'}</span>
              </button>

              <button type="button" onclick="m6HandleOtherTool()" title="Pizarra:OFF"
                      class="${showSplitStudent ? 'w-8 h-8 justify-center' : 'px-3 py-1.5 gap-1.5'} rounded-lg font-bold flex items-center transition cursor-pointer bg-white/10 hover:bg-white/20 text-slate-200">
                <i class="fa-solid fa-pen text-xs"></i>
                <span class="${showSplitStudent ? 'hidden' : ''}">Pizarra:OFF</span>
              </button>

              <button type="button" onclick="m6HandleOtherTool()" title="Material de referencia"
                      class="w-8 h-8 rounded-lg flex items-center justify-center transition cursor-pointer bg-white/10 hover:bg-white/20 text-slate-200">
                <i class="fa-solid fa-puzzle-piece text-xs"></i>
              </button>

              <div class="h-4 w-px bg-slate-700 mx-0.5"></div>

              <button type="button" onclick="m6HandleOtherTool()" title="Pantalla completa"
                      class="w-8 h-8 rounded-lg flex items-center justify-center transition cursor-pointer bg-white/10 hover:bg-white/20 text-slate-200">
                <i class="fa-solid fa-expand text-xs"></i>
              </button>

              <button type="button" onclick="m6HandleOtherTool()" title="Zoom (100%)"
                      class="${showSplitStudent ? 'w-8 h-8 justify-center' : 'px-2.5 py-1.5 gap-1'} rounded-lg font-mono font-bold flex items-center transition cursor-pointer bg-white/10 hover:bg-white/20 text-slate-200">
                <i class="fa-solid fa-magnifying-glass-plus text-xs"></i>
                <span class="${showSplitStudent ? 'hidden' : ''}">100%</span>
              </button>

              <button type="button" onclick="m6HandleOtherTool()" title="Pasar lista"
                      class="${showSplitStudent ? 'w-8 h-8 justify-center' : 'px-3 py-1.5 gap-1.5'} rounded-lg bg-[#2563EB] hover:bg-blue-600 text-white font-bold flex items-center cursor-pointer">
                <i class="fa-regular fa-id-card text-xs"></i>
                <span class="${showSplitStudent ? 'hidden' : ''}">Pasar lista</span>
              </button>

              <button type="button" onclick="m6HandleToggleDetailPanel()" title="Detalle por estudiante (6/10)"
                      class="${showSplitStudent ? 'w-8 h-8 justify-center' : 'px-2.5 py-1.5 gap-1'} rounded-lg font-bold flex items-center transition cursor-pointer ${st.detailPanelOpen ? 'bg-white text-slate-900 ring-2 ring-[#10B981]' : 'bg-white/10 hover:bg-white/20 text-slate-200'}">
                <i class="fa-solid fa-user-group text-xs"></i>
                <span class="${showSplitStudent ? 'hidden' : ''}">6/10</span>
              </button>
            </div>
          </div>
        `}

        <div class="flex-1 flex relative overflow-hidden" style="${showSplitStudent ? 'zoom: 0.78;' : ''}">
          <div class="w-[170px] shrink-0 bg-[#1E232D] text-white p-2 space-y-2 border-r border-slate-700 overflow-y-auto custom-scroll">
            <div class="text-[9.5px] text-slate-400">Clase de Matemática 6° grado</div>
            <div class="text-[10.5px] font-bold leading-snug">(1) Comparemos la capacidad de recipientes</div>
            <div class="space-y-1.5 pt-1">
              ${slidesCatalog.map((sl, idx) => {
                const prevStage = idx > 0 ? slidesCatalog[idx - 1].stage : '';
                return `
                  <div class="space-y-1">
                    ${sl.stage !== prevStage ? `<div class="text-[9.5px] text-emerald-400 font-bold pt-1">● ${sl.stage}</div>` : ''}
                    <div onclick="m6HandleSelectSlide(${sl.num})"
                         class="p-1.5 rounded-lg border-2 transition cursor-pointer ${sIdx === sl.num ? 'border-[#3B82F6] bg-white text-slate-900 shadow-sm' : 'border-slate-700 bg-white/95 text-slate-700 opacity-85 hover:opacity-100'}">
                      <div class="flex items-center justify-between text-[8.5px] font-bold mb-1">
                        <span>${sl.num}</span>
                        <span class="px-1 py-0.2 rounded bg-blue-50 text-[#2563EB] font-mono">👥 ${sl.score}</span>
                      </div>
                      ${renderM6MathMiniThumb(sl.num)}
                      <div class="text-[9px] font-extrabold mt-1 truncate">${sl.title}</div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          <div class="flex-1 min-w-0 p-4 sm:p-5 bg-white relative flex flex-col justify-between overflow-y-auto custom-scroll">
            <div class="max-w-[780px] w-full mx-auto flex-1 flex flex-col justify-between space-y-3">
              <div class="space-y-3">
                <div class="flex items-center justify-between text-xs text-slate-400">
                  <span class="font-bold text-slate-500">${curSlideMeta.title}</span>
                </div>
                ${slideContentHTML}
              </div>
              <div class="pt-4 flex items-center justify-between text-[11px] text-slate-400 shrink-0">
                <span>🏷️ (1) Comparemos la capacidad de recipientes</span>
                <span class="px-4 py-1.5 rounded-xl bg-slate-200 text-slate-500 font-bold">Ver resultados</span>
              </div>
            </div>
          </div>

          ${!st.fullscreenOn && st.detailPanelOpen ? `
            <div class="w-[245px] shrink-0 bg-white border-l border-slate-200 p-3 flex flex-col overflow-hidden">
              <div class="space-y-2 shrink-0">
                <div class="flex items-center justify-between">
                  <span class="text-xs font-extrabold text-slate-900">Detalle por estudiante <span class="text-[#10B981]">10</span></span>
                  <button type="button" onclick="m6IsolatedState.detailPanelOpen=false; rerenderM6()" class="text-slate-400 hover:text-slate-700 text-xs cursor-pointer">×</button>
                </div>
                <div class="grid grid-cols-2 gap-2 pt-0.5">
                  <div>
                    <div class="text-[9.5px] font-bold text-slate-600 leading-tight">Tasa de finalización</div>
                    <div class="text-base font-extrabold text-slate-900 mt-0.5">60<span class="text-[10px] font-bold">%</span></div>
                  </div>
                  <div>
                    <div class="text-[9.5px] font-bold text-slate-600 leading-tight">Respuestas correctas</div>
                    <div class="text-base font-extrabold text-slate-900 mt-0.5">83<span class="text-[10px] font-bold">%</span></div>
                  </div>
                </div>
                <div class="grid grid-cols-12 items-center px-1.5 pt-1 text-[9.5px] font-bold text-slate-500 border-t border-slate-100">
                  <div class="col-span-6 pl-4">Nombre</div>
                  <div class="col-span-3 text-center">Estado</div>
                  <div class="col-span-3 text-right leading-tight">Tiempo de aprendizaje</div>
                </div>
                <div onclick="m6IsolatedState.selectedDetailStudentId=null; rerenderM6()"
                     class="px-2.5 py-1.5 rounded-xl border transition cursor-pointer flex items-center justify-between text-[11px] font-bold ${!st.selectedDetailStudentId ? 'bg-[#ECFDF5] border-[#A7F3D0] text-slate-900' : 'bg-slate-50 border-slate-200/70 text-slate-600'}">
                  <div class="flex items-center gap-2">
                    <span class="text-slate-400 font-mono">#</span>
                    <span>Pantalla del profesor</span>
                  </div>
                  <i class="fa-solid fa-desktop text-[#059669]"></i>
                </div>
              </div>
              <div class="divide-y divide-slate-100 text-[10.5px] flex-1 overflow-y-auto custom-scroll mt-1.5 pr-0.5">
                ${m6StudentRows.map(sr => `
                  <div onclick="m6HandleSelectDetailStudent('${sr.id}')" title="${sr.fullName}"
                       class="py-1.5 px-1.5 grid grid-cols-12 items-center rounded-lg cursor-pointer transition ${st.selectedDetailStudentId === sr.id ? 'bg-blue-50 ring-1 ring-blue-300 font-bold' : 'hover:bg-slate-50'}">
                    <div class="col-span-6 flex items-center gap-1 min-w-0">
                      <span class="text-slate-400 font-mono w-3.5 text-[10px] shrink-0">${sr.n}</span>
                      <span class="w-2 h-2 rounded-full ${sr.dot} shrink-0"></span>
                      <span class="truncate text-slate-800">${sr.name}</span>
                    </div>
                    <div class="col-span-3 text-center font-mono text-[9px] font-bold truncate ${sr.status.includes('×') ? 'text-rose-500' : 'text-[#2563EB]'}">${sr.status}</div>
                    <div class="col-span-3 text-right font-mono text-[9px] text-slate-500">${sr.time}</div>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}
        </div>
      </div>
    `;

    if (showSplitStudent) {
      m3SimState.stuLoggedOut = false;
      m3SimState.stuAuthStep = 0;
      m3SimState.stuInListaAulas = false;
      m3SimState.stuYear = '2026';
      m3SimState.stuClassId = '6A-math';
      m3SimState.stuLessonNum = 1;
      m3SimState.stuView = 'aprender';
      m3SimState.stuSlideIdx = sIdx;
      m3SimState.stuActiveAutoId = null;
      m3SimState.stuActiveFalloId = null;

      viewportHTML = `
        <div class="grid grid-cols-1 xl:grid-cols-12 gap-2.5 bg-slate-200/80 p-2 flex-1 h-full overflow-hidden">
          <div class="xl:col-span-6 min-w-0 flex flex-col h-full overflow-hidden rounded-xl border border-slate-300 shadow-sm bg-white">
            <div class="px-3 py-1.5 bg-[#0B0F17] text-white text-[10.5px] font-bold flex items-center justify-between shrink-0 h-[28px]">
              <span><i class="fa-solid fa-chalkboard-user text-[#60A5FA] mr-1.5"></i>Vista de docente</span>
              <span class="text-slate-400 font-mono">Profesor Oficial</span>
            </div>
            ${renderDualPaneBrowserAddressBarHTML(`https://aidt.app/class-room/${curClassId}/live-mode`, false)}
            ${teacherLiveWindowHTML}
          </div>
          <div class="xl:col-span-6 min-w-0 flex flex-col h-full overflow-hidden rounded-xl border border-slate-300 shadow-sm bg-white relative">
            <div class="px-3 py-1.5 bg-[#064E3B] text-white text-[10.5px] font-bold flex items-center justify-between shrink-0 h-[28px]">
              <span><i class="fa-solid fa-user-graduate text-[#34D399] mr-1.5"></i>Vista de estudiante</span>
              <span class="text-emerald-200 font-mono">Carlos Hernández (CH)</span>
            </div>
            ${renderDualPaneBrowserAddressBarHTML(`https://aidt.app/student/6A-math/learn`, true)}
            ${st.syncOn ? `
              <div class="py-1 px-3 bg-[#16A34A] text-white text-[10.5px] font-bold text-center flex items-center justify-center gap-1.5 shrink-0">
                <i class="fa-solid fa-rotate text-[9px]"></i>
                <span>Modo de clase sincronizada</span>
              </div>
            ` : ''}
            <div class="flex-1 flex flex-col overflow-hidden">
              ${renderSharedStudentRightPaneHTML()}
            </div>
            ${st.lockOn ? `
              <div class="absolute inset-0 bg-slate-950/75 backdrop-blur-[2px] text-white flex flex-col items-center justify-center p-6 text-center space-y-2.5 z-30 select-none">
                <i class="fa-solid fa-lock text-2xl"></i>
                <div class="text-sm font-extrabold">Pantalla bloqueada. Presta atención a la pantalla del profesor.</div>
              </div>
            ` : ''}
          </div>
        </div>
      `;
    } else {
      viewportHTML = teacherLiveWindowHTML;
    }
  } else {
    const curNav = st.activeNav || 'hoy';
    let bodyHTML = '';
    if (curNav === 'hoy') {
      bodyHTML = renderSharedClaseDeHoyHTML('M6');
    } else if (curNav === 'realtime') {
      bodyHTML = renderM2RealtimeClassroomWorkspace();
    } else {
      bodyHTML = renderM2SecondarySubViewHTML(curNav);
    }

    const confirmModalHTML = st.confirmModalOpen ? `
      <div class="absolute inset-0 bg-slate-950/55 backdrop-blur-[1.5px] z-30 flex items-center justify-center p-4">
        <div style="background-color:#FFFFFF;" class="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
          <div class="flex items-center justify-between">
            <h4 class="text-base font-extrabold text-slate-900">¿Deseas activar el Modo Clase?</h4>
            <button type="button" onclick="m6IsolatedState.confirmModalOpen=false; rerenderM6()" class="text-slate-400 hover:text-slate-700 text-lg leading-none cursor-pointer">×</button>
          </div>
          <p class="text-xs text-slate-600 leading-relaxed">
            Activa el Modo Clase al iniciar una sesión en tiempo real con tus estudiantes para registrar tu asistencia y la ejecución de la clase. Si continúas sin activarlo, la sesión no será registrada como impartida.
          </p>
          <div class="flex justify-end gap-2.5 pt-2">
            <button type="button" onclick="m6IsolatedState.confirmModalOpen=false; rerenderM6()" class="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer">Cancelar</button>
            <button type="button" onclick="m6HandleConfirmOpenModeClass()" class="px-5 py-2 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-bold shadow-sm cursor-pointer">Activar Modo Clase</button>
          </div>
        </div>
      </div>
    ` : '';

    viewportHTML = renderClonedAidtClassroomFrame({
      classId: curClassId,
      activeNav: curNav,
      sidebarCollapsed: st.sidebarCollapsed,
      onNavFn: 'onM6SidebarNav',
      onToggleCollapseJs: "m6IsolatedState.sidebarCollapsed=!m6IsolatedState.sidebarCollapsed; rerenderM6()",
      onBackToClassesJs: "m6IsolatedState.step=3; rerenderM6()",
      onLogoutJs: "m2SimState.profileMenuOpen=false; m6IsolatedState.step=1; m6IsolatedState.activeNav='hoy'; rerenderM6()",
      topRightExtraHTML: curNav === 'realtime' ? `<button type="button" onclick="m6HandleOpenRollCallModal()" style="background:linear-gradient(90deg,#A855F7 0%,#3B82F6 100%);" class="px-3.5 py-1.5 rounded-full text-white text-xs font-bold shadow-2xs cursor-pointer">Pasar lista</button>` : '',
      bodyHTML,
      overlayHTML: confirmModalHTML
    });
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
  const nRight = document.getElementById('m2RightScrollArea');
  if (nRight && prevRightScroll > 0) nRight.scrollTop = prevRightScroll;
}

// =================================================================================================
// MANEJADORES Y HOOKS EXCLUSIVOS DE LA PRÁCTICA 6 (M6)
// =================================================================================================
function onM6SidebarNav(key) {
  const st = ensureM6IsolatedState();
  const stg = getM6ActiveStageIndex();
  if (key === 'realtime' && !isPracticeAt100('M6') && !st.lesson1Public) {
    showSimMistakeToast('Cambia primero la visibilidad de la clase «(1) Comparemos la capacidad de recipientes» a «En público».');
    return;
  }
  clearSimMistakeToast();
  if (key === 'lista_clases' && stg === 4) {
    st.visitedListaClases = true;
  }
  if (key === 'realtime') {
    if (stg === 6) st.enteredLesson1Realtime = true;
    m2SimState.realtimeLessonNum = 1;
    m2SimState.realtimeSlideIdx = 1;
  }
  st.activeNav = key;
  m2SimState.activeNav = key;
  rerenderM6();
}

function m6HandleOpenRollCallModal() {
  const st = ensureM6IsolatedState();
  clearSimMistakeToast();
  if (getM6ActiveStageIndex() === 7) {
    st.rollCallOpened = true;
  }
  m2SimState.rtRollCallModalOpen = true;
  rerenderM6();
}

function m6HandleOpenModeClassModal() {
  const st = ensureM6IsolatedState();
  clearSimMistakeToast();
  st.confirmModalOpen = true;
  rerenderM6();
}

function m6HandleConfirmOpenModeClass() {
  const st = ensureM6IsolatedState();
  clearSimMistakeToast();
  st.confirmModalOpen = false;
  st.step = 6;
  st.inClassMode = true;
  st.docBrowserTab = 'modo_clase';
  st.selectedSlide = 1;
  st.detailPanelOpen = false;
  rerenderM6();
}

function m6HandleToggleSync() {
  const st = ensureM6IsolatedState();
  const stg = getM6ActiveStageIndex();
  if (!isPracticeAt100('M6') && stg === 13 && !st.syncOn) {
    showSimMistakeToast(getM6WrongActionToast());
    return;
  }
  clearSimMistakeToast();
  st.syncOn = !st.syncOn;
  rerenderM6();
}

function m6HandleSelectSlide(slNum) {
  const st = ensureM6IsolatedState();
  const stg = getM6ActiveStageIndex();
  st.selectedSlide = Number(slNum);
  if (!isPracticeAt100('M6') && stg === 12 && st.syncOn) {
    if (Number(slNum) === 2) {
      clearSimMistakeToast();
      st.slide2Synced = true;
    } else {
      showSimMistakeToast('Selecciona la Actividad 2 en el menú izquierdo.');
    }
    rerenderM6();
    return;
  }
  clearSimMistakeToast();
  rerenderM6();
}

function m6HandleToggleLock() {
  const st = ensureM6IsolatedState();
  const stg = getM6ActiveStageIndex();
  if (!isPracticeAt100('M6')) {
    if (stg === 13 && st.syncOn && !st.lockOn) {
      showSimMistakeToast('Desactiva «Sincronización: OFF» antes de activar el bloqueo de pantalla.');
      return;
    }
    if (stg === 13 && !st.syncOn && !st.lockOn) {
      clearSimMistakeToast();
      st.lockOn = true;
      st.syncOffAndLockOn = true;
      rerenderM6();
      return;
    }
    if (stg === 14 && st.lockOn) {
      clearSimMistakeToast();
      st.lockOn = false;
      rerenderM6();
      return;
    }
  }
  clearSimMistakeToast();
  st.lockOn = !st.lockOn;
  rerenderM6();
}

function m6HandleToggleDetailPanel() {
  const st = ensureM6IsolatedState();
  const stg = getM6ActiveStageIndex();
  if (!isPracticeAt100('M6') && stg === 14 && st.lockOn && !st.detailPanelOpen) {
    showSimMistakeToast('Desactiva primero «Bloqueo de pantalla: OFF».');
    return;
  }
  clearSimMistakeToast();
  st.detailPanelOpen = !st.detailPanelOpen;
  if (stg === 14 && !st.lockOn && st.detailPanelOpen) {
    st.lockOffAndDetailOpen = true;
  }
  rerenderM6();
}

function m6HandleSelectDetailStudent(stuId) {
  const st = ensureM6IsolatedState();
  if (!isPracticeAt100('M6') && getM6ActiveStageIndex() === 15 && stuId !== 'hernandez') {
    showSimMistakeToast(getM6WrongActionToast());
    return;
  }
  clearSimMistakeToast();
  st.selectedDetailStudentId = stuId;
  if (stuId === 'hernandez' && getM6ActiveStageIndex() === 15) {
    st.topTimeStudentClicked = true;
  }
  rerenderM6();
}

function m6HandleSwitchDocBrowserTab(tabKey) {
  const st = ensureM6IsolatedState();
  clearSimMistakeToast();
  st.docBrowserTab = tabKey;
  if (tabKey === 'portal') {
    st.inClassMode = false;
    st.activeNav = 'realtime';
    m2SimState.activeNav = 'realtime';
    m2SimState.realtimeLessonNum = 1;
    m2SimState.realtimeSlideIdx = 1;
    m2SimState.rtStage1Open = true;
    m2SimState.rtStage2Open = true;
    if (getM6ActiveStageIndex() === 16) {
      st.returnedToRealtimeTab = true;
    }
  } else if (tabKey === 'modo_clase') {
    st.inClassMode = true;
  }
  rerenderM6();
}

function m6HandleOtherTool() {
  if (!isPracticeAt100('M6')) {
    showSimMistakeToast(getM6WrongActionToast());
  }
}

window.__aidtModuleRenderers['M6'] = renderM6ClassFlowSimulator;
window.__aidtModuleHooks['M6'] = {
  enableClassModeBtn: true,
  keepTopBrowserTabs: () => {
    const st = ensureM6IsolatedState();
    return st.step >= 6 && st.inClassMode && !st.fullscreenOn && !m6IsDualPaneNow();
  },
  isDualPaneActive: () => m6IsDualPaneNow(),
  onHoyStartClass: () => {
    if (!isPracticeAt100('M6')) {
      showSimMistakeToast(getM6WrongActionToast());
    }
  },
  onSetLessonVisibility: (lessonKey, visVal) => {
    const st = ensureM6IsolatedState();
    if (!isPracticeAt100('M6')) {
      if (getM6ActiveStageIndex() !== 5 || lessonKey !== 'u1l1' || visVal !== 'En público') {
        showSimMistakeToast(getM6WrongActionToast());
        return false;
      }
      clearSimMistakeToast();
      st.lesson1Public = true;
      return true;
    }
    return true;
  },
  onBulkSetVisibility: () => {
    if (!isPracticeAt100('M6')) {
      showSimMistakeToast(getM6WrongActionToast());
      return false;
    }
    return true;
  },
  onOpenRealtimeLesson: (lessonNum) => {
    const st = ensureM6IsolatedState();
    if (!isPracticeAt100('M6')) {
      if (getM6ActiveStageIndex() !== 6 || Number(lessonNum) !== 1) {
        showSimMistakeToast(getM6WrongActionToast());
        return false;
      }
      clearSimMistakeToast();
      st.enteredLesson1Realtime = true;
      st.activeNav = 'realtime';
      m2SimState.activeNav = 'realtime';
      m2SimState.realtimeLessonNum = 1;
      m2SimState.realtimeSlideIdx = 1;
      return true;
    }
    return true;
  },
  onToggleRollCallSwitch: (nextActive) => {
    const st = ensureM6IsolatedState();
    const stg = getM6ActiveStageIndex();
    if (!isPracticeAt100('M6')) {
      if (stg === 8 && nextActive) {
        clearSimMistakeToast();
        st.rollCallTurnedOn = true;
        // 8 asistencia, 2 comprobar (Flores, Iraheta), 0 ausente
        const recs = getM2AttendanceRecords(m2SimState.attendanceDate || '2026-11-29');
        recs.forEach(r => {
          r.status = M6_COMPROBAR_IDS.includes(r.id) ? 'Comprobar' : 'Asistencia';
        });
        return true;
      }
      if (!nextActive && st.comprobarMarkedAusente) {
        clearSimMistakeToast();
        st.rollCallTurnedOffAfterAusente = true;
        return true;
      }
      if (stg < 8) {
        showSimMistakeToast(getM6WrongActionToast());
        return false;
      }
    }
    clearSimMistakeToast();
    return true;
  },
  onSetStudentAttendanceStatus: (studentId, newStatus) => {
    const st = ensureM6IsolatedState();
    if (!isPracticeAt100('M6') && getM6ActiveStageIndex() === 9) {
      if (!M6_COMPROBAR_IDS.includes(studentId)) {
        showSimMistakeToast('Solo registra como «Ausente» a los estudiantes que aparecen como «Comprobar».');
        return false;
      }
      if (newStatus !== 'Ausente') {
        showSimMistakeToast('Registra como «Ausente» a los estudiantes que aparecen como «Comprobar» en la «Lista de asistencia».');
        return false;
      }
      const recs = getM2AttendanceRecords(m2SimState.attendanceDate || '2026-11-29');
      const row = recs.find(r => r.id === studentId);
      if (row) row.status = 'Ausente';
      const remainingComprobar = recs.filter(r => r.status === 'Comprobar').length;
      if (remainingComprobar === 0) {
        st.comprobarMarkedAusente = true;
      }
      clearSimMistakeToast();
      return true;
    }
    clearSimMistakeToast();
    return true;
  },
  onCloseRollCallModal: () => {
    const st = ensureM6IsolatedState();
    if (!isPracticeAt100('M6') && getM6ActiveStageIndex() === 10) {
      if (st.rollCallTurnedOffAfterAusente) {
        clearSimMistakeToast();
        st.rollCallOffAndClosed = true;
        return true;
      }
      showSimMistakeToast(getM6WrongActionToast());
      return false;
    }
    clearSimMistakeToast();
    return true;
  },
  onEnterClassMode: () => m6HandleOpenModeClassModal(),
  onResumenStudentClick: (stuId, stageKey) => {
    const st = ensureM6IsolatedState();
    const validTop3 = ['garcia', 'alvarado', 'juarez'];
    if (!isPracticeAt100('M6') && getM6ActiveStageIndex() === 17) {
      if (stageKey && stageKey !== 's1') {
        showSimMistakeToast('Abre «Resumen de aprendizaje» de la etapa Repaso y anticipación.');
        return false;
      }
      if (!validTop3.includes(stuId)) {
        showSimMistakeToast('Observa los resultados en la tabla: identifica quién respondió correctamente a todos los ejercicios.');
        return false;
      }
      clearSimMistakeToast();
      if (stuId === 'garcia') st.garciaSelectedInResumen = true;
      if (stuId === 'alvarado') st.alvaradoSelectedInResumen = true;
      if (stuId === 'juarez') st.juarezSelectedInResumen = true;
      return true;
    }
    clearSimMistakeToast();
    return true;
  }
};
