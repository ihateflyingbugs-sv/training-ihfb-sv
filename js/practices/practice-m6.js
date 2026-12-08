// =================================================================================================
// CONFIGURACIÓN EDITABLE DE ADMINISTRADOR — PRÁCTICA 6 (M6)
// Plan (29) · Flujo de la clase · 100% Aislada (`m6Store`)
// =================================================================================================
window.__aidtPracticeConfigs = window.__aidtPracticeConfigs || {};
window.__aidtPracticeConfigs.M6 = {
  id: 'M6',
  title: 'Flujo de la clase',
  steps: [
    { id: 1, role: 'docente', instruccion: 'Inicia sesión en la plataforma.', revisionDefault: 'Haz clic en el botón «Iniciar sesión con Google».', isDone: () => m6IsolatedState.step > 1 },
    { id: 2, role: 'docente', instruccion: 'En la ventana de selección, elige la cuenta institucional para acceder a la plataforma.', revisionDefault: 'Selecciona tu cuenta institucional registrada para acceder a la plataforma.', isDone: () => m6IsolatedState.step > 2 },
    { id: 3, role: 'docente', instruccion: 'Ingresa al aula «6A Clase de Lenguaje».', revisionDefault: 'Asegúrate de tener seleccionado el año 2026 e ingresa únicamente al aula «6A Clase de Lenguaje».', isDone: () => m6IsolatedState.step > 3 },
    { id: 4, role: 'docente', instruccion: 'Dirígete a «Lista de clases regulares».', revisionDefault: 'Dirígete primero a la sección «Lista de clases regulares» en el menú lateral.', isDone: () => m6IsolatedState.step >= 4 && m6IsolatedState.visitedListaClases },
    { id: 5, role: 'docente', instruccion: 'Cambia la visibilidad de la clase «(1) Construcción - Producto: Un texto instructivo» a «En público».', revisionDefault: 'Cambia únicamente la visibilidad de la clase «(1) Construcción - Producto: Un texto instructivo» a «En público».', isDone: () => m6IsolatedState.step >= 4 && m6IsolatedState.lesson1Public },
    { id: 6, role: 'docente', instruccion: 'Selecciona el nombre de la clase «(1) Construcción - Producto: Un texto instructivo» para ir a «Clase regular en tiempo real».', revisionDefault: 'Selecciona el nombre de la clase «(1) Construcción - Producto: Un texto instructivo».', isDone: () => m6IsolatedState.step >= 4 && m6IsolatedState.enteredLesson1Realtime },
    { id: 7, role: 'docente', instruccion: 'Abre la herramienta «Pasar lista».', revisionDefault: 'Haz clic en el botón superior «Pasar lista» para abrir el registro de asistencia.', isDone: () => m6IsolatedState.step >= 4 && m6IsolatedState.rollCallOpened },
    { id: 8, role: 'docente', instruccion: 'Enciende el botón «Pasar lista: APAGADO» para registrar la asistencia de forma automática.', revisionDefault: 'Enciende el botón «Pasar lista: APAGADO» para registrar la asistencia de forma automática.', isDone: () => m6IsolatedState.step >= 4 && m6IsolatedState.rollCallTurnedOn },
    { id: 9, role: 'docente', instruccion: 'Cierra la ventana «Lista de asistencia».', revisionDefault: 'Haz clic en el botón «Cerrar» para salir de la ventana de asistencia.', isDone: () => m6IsolatedState.step >= 4 && m6IsolatedState.rollCallClosedAfterOn },
    { id: 10, role: 'docente', instruccion: 'Activa el «Modo Clase» y confirma su ingreso.', revisionDefault: 'Haz clic en el botón «Modo Clase» y confirma su activación.', isDone: () => m6IsolatedState.step >= 6 },
    { id: 11, role: 'docente', instruccion: 'En el Modo Clase, activa «Sincronización: ON» y selecciona la Actividad 3.', revisionDefault: 'Activa «Sincronización: ON» y selecciona la Actividad 3.', isDone: () => m6IsolatedState.step >= 6 && m6IsolatedState.slide3Synced },
    { id: 12, role: 'docente', instruccion: 'Desactiva la sincronización y activa «Bloqueo de pantalla: ON».', revisionDefault: 'Desactiva «Sincronización: OFF» antes de activar el bloqueo de pantalla.', isDone: () => m6IsolatedState.step >= 6 && m6IsolatedState.syncOffAndLockOn },
    { id: 13, role: 'docente', instruccion: 'Desactiva el bloqueo de pantalla y abre «Detalle por estudiante».', revisionDefault: 'Desactiva primero «Bloqueo de pantalla: OFF».', isDone: () => m6IsolatedState.step >= 6 && m6IsolatedState.lockOffAndDetailOpen },
    { id: 14, role: 'docente', instruccion: 'En «Detalle por estudiante», haz clic sobre el nombre del estudiante con mayor «Tiempo de aprendizaje».', revisionDefault: 'Observa la columna «Tiempo de aprendizaje» y haz clic sobre el estudiante con mayor tiempo (Hernández Aguilar, Carlos).', isDone: () => m6IsolatedState.step >= 6 && m6IsolatedState.topTimeStudentClicked },
    { id: 15, role: 'docente', instruccion: 'Regresa a «Clase regular en tiempo real».', revisionDefault: 'Haz clic en la primera pestaña del navegador llamada «Global AIDT» para regresar a «Clase regular en tiempo real».', isDone: () => m6IsolatedState.step >= 6 && m6IsolatedState.returnedToRealtimeTab },
    { id: 16, role: 'docente', instruccion: 'Revisa «Resumen de aprendizaje» y haz clic sobre el nombre del estudiante que respondió correctamente a todos los ejercicios.', revisionDefault: 'Abre «Resumen de aprendizaje» en el menú izquierdo de la clase y haz clic sobre el nombre «García López, Camila Andrea».', isDone: () => m6IsolatedState.step >= 6 && m6IsolatedState.camilaSelectedInResumen },
    { id: 17, role: 'cierre', instruccion: 'Haz clic en «Finalizar práctica».', revisionDefault: 'Haz clic en el botón «Finalizar práctica» para registrar tu avance.', isDone: () => isPracticeAt100('M6') }
  ]
};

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
    visitedListaClases: false,
    lesson1Public: false,
    enteredLesson1Realtime: false,
    rollCallOpened: false,
    rollCallTurnedOn: false,
    rollCallClosedAfterOn: false,
    slide3Synced: false,
    syncOffAndLockOn: false,
    lockOffAndDetailOpen: false,
    topTimeStudentClicked: false,
    returnedToRealtimeTab: false,
    camilaSelectedInResumen: false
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
  if (!st.rollCallClosedAfterOn) return 9;
  if (st.step < 6) return 10;
  if (!st.slide3Synced) return 11;
  if (!st.syncOffAndLockOn) return 12;
  if (!st.lockOffAndDetailOpen) return 13;
  if (!st.topTimeStudentClicked) return 14;
  if (!st.returnedToRealtimeTab) return 15;
  if (!st.camilaSelectedInResumen) return 16;
  return 17;
}

function getM6WrongActionToast() {
  if (isPracticeAt100('M6')) return '';
  const st = ensureM6IsolatedState();
  const stg = getM6ActiveStageIndex();
  if (stg === 1) return 'Haz clic en el botón «Iniciar sesión con Google».';
  if (stg === 2) return 'Selecciona tu cuenta institucional registrada para acceder a la plataforma.';
  if (stg === 3) return 'Asegúrate de tener seleccionado el año 2026 e ingresa únicamente al aula «6A Clase de Lenguaje».';
  if (stg === 4) return 'Dirígete primero a la sección «Lista de clases regulares» en el menú lateral.';
  if (stg === 5) return 'Cambia únicamente la visibilidad de la clase «(1) Construcción - Producto: Un texto instructivo» a «En público».';
  if (stg === 6) return 'Selecciona el nombre de la clase «(1) Construcción - Producto: Un texto instructivo».';
  if (stg === 7) return 'Haz clic en el botón superior «Pasar lista» para abrir el registro de asistencia.';
  if (stg === 8) return 'Enciende el botón «Pasar lista: APAGADO» para registrar la asistencia de forma automática.';
  if (stg === 9) return 'Haz clic en el botón «Cerrar» para salir de la ventana de asistencia.';
  if (stg === 10) return 'Haz clic en el botón «Modo Clase» y confirma su activación.';
  if (stg === 11) return st.syncOn ? 'Selecciona la Actividad 3 en el menú izquierdo.' : 'Activa «Sincronización: ON» y selecciona la Actividad 3.';
  if (stg === 12) return st.syncOn ? 'Desactiva «Sincronización: OFF» antes de activar el bloqueo de pantalla.' : 'Activa «Bloqueo de pantalla: ON» para observar el cambio en la vista del estudiante.';
  if (stg === 13) return st.lockOn ? 'Desactiva primero «Bloqueo de pantalla: OFF».' : 'Haz clic en el botón «Detalle por estudiante» (6/10) en la esquina superior derecha.';
  if (stg === 14) return 'Observa la columna «Tiempo de aprendizaje» y haz clic sobre el estudiante con mayor tiempo (Hernández Aguilar, Carlos).';
  if (stg === 15) return 'Haz clic en la primera pestaña del navegador llamada «Global AIDT» para regresar a «Clase regular en tiempo real».';
  if (stg === 16) return 'Abre «Resumen de aprendizaje» en el menú izquierdo de la clase y haz clic sobre el nombre «García López, Camila Andrea».';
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

function renderM6MiniThumb(slNum, isMathDoc) {
  if (isMathDoc) {
    return `
      <div class="h-14 rounded bg-white border border-slate-200 p-1.5 flex flex-col justify-between overflow-hidden">
        <div class="text-[5.5px] font-extrabold text-[#2563EB] truncate">Actividad ${slNum} · Capacidad</div>
        <div class="flex items-center justify-around text-[7px] text-slate-700 font-bold"><span>🫙 1 L</span><span>🥛 500 ml</span></div>
      </div>
    `;
  }
  if (slNum === 1) {
    return `
      <div class="h-14 rounded bg-white border border-slate-200 p-1.5 flex flex-col justify-between overflow-hidden">
        <div class="text-[5.5px] font-bold text-slate-700 truncate">Observemos las imágenes.</div>
        <div class="grid grid-cols-3 gap-1 flex-1 pt-0.5">
          <div class="rounded-xs bg-pink-50 border border-pink-200 flex items-center justify-center"><span class="px-1 bg-[#2639D8] text-white text-[5px] font-bold">A</span></div>
          <div class="rounded-xs bg-amber-100 border border-amber-300 flex items-center justify-center"><span class="px-1 bg-[#2639D8] text-white text-[5px] font-bold">B</span></div>
          <div class="rounded-xs bg-amber-50 border border-yellow-400 flex items-center justify-center"><span class="px-1 bg-[#2639D8] text-white text-[5px] font-bold">C</span></div>
        </div>
      </div>
    `;
  }
  if (slNum === 2 || slNum === 3) {
    return `
      <div class="h-14 rounded bg-white border border-slate-200 p-1.5 flex flex-col items-center justify-center overflow-hidden">
        <div class="w-4/5 rounded border-2 border-amber-500 bg-amber-50 p-1 text-center">
          <div class="text-[5.5px] font-extrabold text-amber-700 leading-none">${slNum === 2 ? 'Horario de Actividades' : 'Horario de deportes'}</div>
          <div class="grid grid-cols-3 gap-0.5 mt-0.5 text-[4.5px]">
            <span class="bg-slate-200"></span><span class="bg-[#78B13F] text-white">Sáb</span><span class="bg-[#78B13F] text-white">Dom</span>
          </div>
        </div>
      </div>
    `;
  }
  return `
    <div class="h-14 rounded bg-white border border-slate-200 p-1.5 flex flex-col justify-between overflow-hidden">
      <div class="text-[5.5px] font-extrabold text-[#2563EB] truncate">Actividad ${slNum}</div>
      <div class="text-[5px] text-slate-500 truncate">Tabla de doble entrada</div>
    </div>
  `;
}

function renderM6ClassFlowSimulator(container) {
  const st = ensureM6IsolatedState();
  const prevRightScroll = (document.getElementById('m2RightScrollArea') || {}).scrollTop || 0;

  if (st.rollCallOpened && st.rollCallTurnedOn && typeof m2SimState !== 'undefined' && !m2SimState.rtRollCallModalOpen) {
    st.rollCallClosedAfterOn = true;
  }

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
    st.rollCallClosedAfterOn,
    st.step >= 6,
    st.slide3Synced,
    st.syncOffAndLockOn,
    st.lockOffAndDetailOpen,
    st.topTimeStudentClicked,
    st.returnedToRealtimeTab,
    st.camilaSelectedInResumen
  ].filter(Boolean).length;
  const pct = isPracticeAt100('M6') ? 100 : Math.min(100, Math.round((completedCount / 16) * 100));

  const curClassId = (typeof m2SimState !== 'undefined' && m2SimState.activeClassId) || '6A-lang';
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
                class="px-3.5 py-1.5 rounded-t-lg flex items-center gap-2 max-w-[215px] transition cursor-pointer ${st.docBrowserTab === 'modo_clase' ? 'bg-[#E8EAED] text-slate-900 font-bold shadow-2xs' : 'bg-transparent hover:bg-white/40 text-slate-600 font-medium'}">
          <span class="w-3.5 h-3.5 rounded bg-[#181C24] text-white flex items-center justify-center text-[8px] shrink-0"><i class="fa-solid fa-chalkboard"></i></span>
          <span class="truncate">Modo Clase - (1) Construcción...</span>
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
      'Haz clic en el botón «Iniciar sesión con Google».'
    );
  } else if (st.step === 2) {
    viewportHTML = renderSharedGoogleAccountChooser(
      'm6IsolatedState.step=3; clearSimMistakeToast(); rerenderM6()',
      'Selecciona tu cuenta institucional registrada para acceder a la plataforma.'
    );
  } else if (st.step === 3) {
    const allowedTarget = isPracticeAt100('M6') ? 'ANY_6A' : '6A-lang';
    viewportHTML = renderSharedListaDeAulas(
      allowedTarget,
      "m2SimState.activeClassId=window.__lastPickedClassId||'6A-lang'; m2SimState.rtStudentDetailOpen=true; m6IsolatedState.step=4; m6IsolatedState.activeNav='hoy'; rerenderM6()",
      'Asegúrate de tener seleccionado el año 2026 e ingresa únicamente al aula «6A Clase de Lenguaje».'
    );
  } else if (st.inClassMode && st.docBrowserTab === 'modo_clase') {
    const showSplitStudent = !st.fullscreenOn && (st.syncOn || st.lockOn);
    const sIdx = st.selectedSlide || 1;
    const isMathDoc = curClassId.includes('math');

    const slidesCatalog = [
      { num: 1, stage: 'Repaso y anticipación', title: 'Detectives de información', score: '6 / 10' },
      { num: 2, stage: 'Comprensión', title: '¡Entendamos las tablas! (1)', score: '6 / 10' },
      { num: 3, stage: 'Comprensión', title: '¡Entendamos las tablas! (2)', score: '6 / 10' },
      { num: 4, stage: 'Ejercitación modelada y guiada', title: 'La tabla del recreo', score: '6 / 10' },
      { num: 5, stage: 'Ejercitación modelada y guiada', title: 'P1', score: '6 / 10' },
      { num: 6, stage: 'Ejercitación modelada y guiada', title: 'P2', score: '6 / 10' },
      { num: 7, stage: 'Ejercitación modelada y guiada', title: 'P3', score: '6 / 10' },
      { num: 8, stage: 'Refuerzo posterior', title: 'Descubre el mensaje', score: '5 / 10' }
    ];
    const curSlideMeta = slidesCatalog.find(x => x.num === sIdx) || slidesCatalog[0];
    const slideContentHTML = isMathDoc
      ? renderMathCapacitySlideHTML(1, Math.min(4, sIdx), false, 'A', false, '')
      : renderSharedLanguageSlideHTML(1, Math.min(3, sIdx), false, sIdx === 1 ? 'C' : '', false, '');

    const m6StudentRows = [
      { id: 'hernandez', n: 1, name: 'Hernández A...', fullName: 'Hernández Aguilar, Carlos', dot: 'bg-[#F97316]', status: 'En curso', time: '00:03:35' },
      { id: 'alvarado', n: 2, name: 'Alvarado Gu...', fullName: 'Alvarado Guerrero, Jake Santiago', dot: 'bg-emerald-500', status: '○ C', time: '00:01:45' },
      { id: 'bonilla', n: 3, name: 'Bonilla Castr...', fullName: 'Bonilla Castro, María Fernanda', dot: 'bg-slate-300', status: '', time: '00:00:00' },
      { id: 'cruz', n: 4, name: 'Cruz Hernán...', fullName: 'Cruz Hernández, Diego Alejandro', dot: 'bg-emerald-500', status: '○ C', time: '00:01:15' },
      { id: 'escobar', n: 5, name: 'Escobar Mejí...', fullName: 'Escobar Mejía, Valeria Sofía', dot: 'bg-rose-500', status: '× B', time: '00:01:16' },
      { id: 'flores', n: 6, name: 'Flores Ramír...', fullName: 'Flores Ramírez, José Daniel', dot: 'bg-slate-300', status: '', time: '00:00:00' },
      { id: 'garcia', n: 7, name: 'García López...', fullName: 'García López, Camila Andrea', dot: 'bg-emerald-500', status: '○ C', time: '00:01:17' },
      { id: 'henriquez', n: 8, name: 'Henríquez Po...', fullName: 'Henríquez Portillo, Luis Fernando', dot: 'bg-emerald-500', status: '○ C', time: '00:01:00' },
      { id: 'iraheta', n: 9, name: 'Iraheta Molin...', fullName: 'Iraheta Molina, Ana Gabriela', dot: 'bg-slate-300', status: '', time: '00:00:00' },
      { id: 'juarez', n: 10, name: 'Juárez Rivas,...', fullName: 'Juárez Rivas, Carlos Eduardo', dot: 'bg-emerald-500', status: '○ C', time: '00:01:10' }
    ];

    const teacherLiveWindowHTML = `
      <div class="flex flex-col flex-1 h-full bg-white select-none overflow-hidden relative">
        ${st.fullscreenOn ? `
          <button type="button" onclick="m6IsolatedState.fullscreenOn=false; rerenderM6()" title="Salir de pantalla completa (Esc)"
                  class="absolute top-3 right-6 z-50 w-10 h-10 rounded-full bg-slate-900/85 hover:bg-slate-800 text-white border border-white/25 flex items-center justify-center text-lg shadow-2xl cursor-pointer">×</button>
        ` : `
          <div class="px-3 py-2 bg-[#181C24] text-white flex flex-nowrap items-center justify-between gap-1.5 text-[11px] shrink-0 overflow-x-auto">
            <div class="flex items-center gap-2 min-w-0 shrink">
              <span class="font-extrabold text-slate-100 truncate">${isMathDoc ? 'Clase de Matemática' : 'Clase de Lenguaje'}</span>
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
            <div class="text-[9.5px] text-slate-400">Clase de Lenguaje 6° grado</div>
            <div class="text-[10.5px] font-bold leading-snug">(1) Construcción - Producto: Un texto instructivo</div>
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
                      ${renderM6MiniThumb(sl.num, isMathDoc)}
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
                <span>🏷️ (1) Construcción - Producto: Un texto instructivo</span>
                <span class="px-4 py-1.5 rounded-xl bg-slate-200 text-slate-500 font-bold">Ver resultados</span>
              </div>
            </div>
          </div>

          ${!st.fullscreenOn && st.detailPanelOpen ? `
            <div class="w-[240px] shrink-0 bg-white border-l border-slate-200 p-3 flex flex-col overflow-hidden">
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
                    <div class="col-span-3 text-right font-mono text-[9px] ${sr.id === 'hernandez' ? 'font-extrabold text-slate-900' : 'text-slate-500'}">${sr.time}</div>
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
      m3SimState.stuClassId = curClassId;
      m3SimState.stuLessonNum = 1;
      m3SimState.stuView = 'aprender';
      m3SimState.stuSlideIdx = sIdx;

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
            ${renderDualPaneBrowserAddressBarHTML(`https://aidt.app/student/${curClassId}/learn`, true)}
            ${st.syncOn ? `
              <div class="py-1 px-3 bg-[#16A34A] text-white text-[10.5px] font-bold text-center flex items-center justify-center gap-1.5 shrink-0">
                <i class="fa-solid fa-rotate text-[9px]"></i>
                <span>Modo de clase sincronizada</span>
              </div>
            ` : ''}
            <div class="flex-1 flex flex-col overflow-hidden" style="zoom: 0.80;">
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

function onM6SidebarNav(key) {
  const st = ensureM6IsolatedState();
  if (!isPracticeAt100('M6')) {
    const stg = getM6ActiveStageIndex();
    if (stg === 4 && key === 'lista_clases') {
      clearSimMistakeToast();
      st.visitedListaClases = true;
      st.activeNav = 'lista_clases';
      m2SimState.activeNav = 'lista_clases';
      rerenderM6();
      return;
    }
    if (stg === 6 && key === 'realtime' && st.lesson1Public) {
      clearSimMistakeToast();
      st.enteredLesson1Realtime = true;
      st.activeNav = 'realtime';
      m2SimState.activeNav = 'realtime';
      m2SimState.realtimeLessonNum = 1;
      m2SimState.realtimeSlideIdx = 1;
      rerenderM6();
      return;
    }
    showSimMistakeToast(getM6WrongActionToast());
    return;
  }
  clearSimMistakeToast();
  st.activeNav = key;
  m2SimState.activeNav = key;
  rerenderM6();
}

function m6HandleOpenRollCallModal() {
  const st = ensureM6IsolatedState();
  if (!isPracticeAt100('M6') && getM6ActiveStageIndex() !== 7) {
    showSimMistakeToast(getM6WrongActionToast());
    return;
  }
  clearSimMistakeToast();
  st.rollCallOpened = true;
  m2SimState.rtRollCallModalOpen = true;
  rerenderM6();
}

function m6HandleOpenModeClassModal() {
  const st = ensureM6IsolatedState();
  if (!isPracticeAt100('M6') && getM6ActiveStageIndex() !== 10) {
    showSimMistakeToast(getM6WrongActionToast());
    return;
  }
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
  if (!isPracticeAt100('M6')) {
    if (stg === 11 && !st.syncOn) {
      clearSimMistakeToast();
      st.syncOn = true;
      rerenderM6();
      return;
    }
    if (stg === 12 && st.syncOn) {
      clearSimMistakeToast();
      st.syncOn = false;
      rerenderM6();
      return;
    }
    showSimMistakeToast(getM6WrongActionToast());
    return;
  }
  st.syncOn = !st.syncOn;
  rerenderM6();
}

function m6HandleSelectSlide(slNum) {
  const st = ensureM6IsolatedState();
  const stg = getM6ActiveStageIndex();
  if (!isPracticeAt100('M6')) {
    if (stg === 11 && st.syncOn && Number(slNum) === 3) {
      clearSimMistakeToast();
      st.selectedSlide = 3;
      st.slide3Synced = true;
      rerenderM6();
      return;
    }
    showSimMistakeToast(getM6WrongActionToast());
    return;
  }
  st.selectedSlide = slNum;
  rerenderM6();
}

function m6HandleToggleLock() {
  const st = ensureM6IsolatedState();
  const stg = getM6ActiveStageIndex();
  if (!isPracticeAt100('M6')) {
    if (stg === 12 && !st.syncOn && !st.lockOn) {
      clearSimMistakeToast();
      st.lockOn = true;
      st.syncOffAndLockOn = true;
      rerenderM6();
      return;
    }
    if (stg === 13 && st.lockOn) {
      clearSimMistakeToast();
      st.lockOn = false;
      rerenderM6();
      return;
    }
    showSimMistakeToast(getM6WrongActionToast());
    return;
  }
  st.lockOn = !st.lockOn;
  rerenderM6();
}

function m6HandleToggleDetailPanel() {
  const st = ensureM6IsolatedState();
  const stg = getM6ActiveStageIndex();
  if (!isPracticeAt100('M6')) {
    if (stg === 13 && !st.lockOn && !st.detailPanelOpen) {
      clearSimMistakeToast();
      st.detailPanelOpen = true;
      st.lockOffAndDetailOpen = true;
      rerenderM6();
      return;
    }
    showSimMistakeToast(getM6WrongActionToast());
    return;
  }
  st.detailPanelOpen = !st.detailPanelOpen;
  rerenderM6();
}

function m6HandleSelectDetailStudent(stuId) {
  const st = ensureM6IsolatedState();
  if (!isPracticeAt100('M6')) {
    if (getM6ActiveStageIndex() !== 14 || stuId !== 'hernandez') {
      showSimMistakeToast(getM6WrongActionToast());
      return;
    }
    clearSimMistakeToast();
    st.selectedDetailStudentId = 'hernandez';
    st.topTimeStudentClicked = true;
    rerenderM6();
    return;
  }
  st.selectedDetailStudentId = stuId;
  rerenderM6();
}

function m6HandleSwitchDocBrowserTab(tabKey) {
  const st = ensureM6IsolatedState();
  if (!isPracticeAt100('M6')) {
    if (tabKey === 'portal' && getM6ActiveStageIndex() === 15) {
      clearSimMistakeToast();
      st.docBrowserTab = 'portal';
      st.inClassMode = false;
      st.activeNav = 'realtime';
      m2SimState.activeNav = 'realtime';
      m2SimState.realtimeLessonNum = 1;
      m2SimState.realtimeSlideIdx = 1;
      st.returnedToRealtimeTab = true;
      rerenderM6();
      return;
    }
    showSimMistakeToast(getM6WrongActionToast());
    return;
  }
  st.docBrowserTab = tabKey;
  if (tabKey === 'portal') {
    st.inClassMode = false;
    st.activeNav = 'realtime';
    m2SimState.activeNav = 'realtime';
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
  onToggleRollCallSwitch: () => {
    const st = ensureM6IsolatedState();
    if (!isPracticeAt100('M6')) {
      if (getM6ActiveStageIndex() !== 8) {
        showSimMistakeToast(getM6WrongActionToast());
        return false;
      }
      clearSimMistakeToast();
      st.rollCallTurnedOn = true;
      return true;
    }
    return true;
  },
  onEnterClassMode: () => m6HandleOpenModeClassModal(),
  onResumenStudentClick: (stuId) => {
    const st = ensureM6IsolatedState();
    if (!isPracticeAt100('M6')) {
      if (getM6ActiveStageIndex() !== 16 || stuId !== 'garcia') {
        showSimMistakeToast(getM6WrongActionToast());
        return false;
      }
      clearSimMistakeToast();
      st.camilaSelectedInResumen = true;
      return true;
    }
    return true;
  }
};
