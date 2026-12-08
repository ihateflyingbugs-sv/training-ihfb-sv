// =================================================================================================
// CONFIGURACIÓN EDITABLE DE ADMINISTRADOR — PRÁCTICA 5 (M5)
// Plan (24) · Ensamblada 100% sobre la Plataforma Real AIDT (`aidt-ui-kit.js`) y Aislada (`m5Store`)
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
// ALMACÉN AISLADO DE PROGRESIÓN DE M5 (`m5Store`)
// =================================================================================================
function createInitialM5IsolatedState() {
  return {
    step: 1,
    activeNav: 'hoy',
    sidebarCollapsed: false,
    confirmModalOpen: false,
    docBrowserTab: 'portal', // 'portal' | 'modo_clase'
    inClassMode: false,
    detailPanelOpen: false,
    selectedSlide: 1,
    lockOn: false,
    syncOn: false,
    wbOn: false,
    refDrawerOpen: false,
    fullscreenOn: false,
    zoomLevel: 100,
    stuEnteredClass2Active: false,
    stuOpenedNewTabOrange: false,
    stuReturnedPlatformGreen: false,
    stuLoggedOutRed: false,
    valeriaSelectedInResumen: false,
    aiPersonalizedSent: false,
    splitAfterAiSend: false,
    stuClickedAssignedTask: false,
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
  return Boolean((st.step >= 6 && st.inClassMode && st.docBrowserTab === 'modo_clase' && !st.fullscreenOn && st.detailPanelOpen) || st.splitAfterAiSend);
}

function renderM5MiniThumb(slNum) {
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

// =================================================================================================
// RENDERIZADOR PRINCIPAL DE M5 (ENSAMBLADO 100% SOBRE LA PLATAFORMA REAL AIDT)
// =================================================================================================
function renderM5MonitoringMetricsSimulator(container) {
  const st = ensureM5IsolatedState();
  const prevRightScroll = (document.getElementById('m2RightScrollArea') || {}).scrollTop || 0;
  const prevStuScroll = (document.getElementById('m3StudentRightScrollArea') || {}).scrollTop || 0;

  if (st.step >= 6 && typeof m3SimState !== 'undefined' && m3SimState) {
    if (!m3SimState.stuLoggedOut && !m3SimState.stuInListaAulas && m3SimState.stuClassId === '6A-lang' && m3SimState.stuView === 'aprender' && Number(m3SimState.stuLessonNum) === 2) {
      st.stuEnteredClass2Active = true;
    }
    if (st.stuEnteredClass2Active && m3SimState.stuBrowserTab === 'new_tab') {
      st.stuOpenedNewTabOrange = true;
    }
    if (st.stuOpenedNewTabOrange && m3SimState.stuBrowserTab === 'aidt' && !m3SimState.stuLoggedOut) {
      st.stuReturnedPlatformGreen = true;
    }
    if (st.stuReturnedPlatformGreen && m3SimState.stuLoggedOut) {
      st.stuLoggedOutRed = true;
    }
    if (st.aiPersonalizedSent && st.splitAfterAiSend && m3SimState.stuView === 'aprender' && !m3SimState.stuInListaAulas && !m3SimState.stuLoggedOut) {
      st.stuClickedAssignedTask = true;
      st.splitAfterAiSend = false;
      m2SimState.activeNav = 'progreso';
      st.activeNav = 'progreso';
      m2SimState.progressStudentFilter = 'Toda la clase';
    }
  }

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

  const curClassId = (typeof m2SimState !== 'undefined' && m2SimState.activeClassId) || '6A-lang';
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
    if (st.step >= 6 && st.inClassMode && !st.fullscreenOn) {
      tabsTopBar.classList.remove('hidden');
      tabsTopBar.innerHTML = `
        <button type="button" onclick="m5HandleSwitchDocBrowserTab('portal')"
                class="px-3.5 py-1.5 rounded-t-lg flex items-center gap-2 max-w-[195px] transition cursor-pointer ${st.docBrowserTab === 'portal' ? 'bg-[#E8EAED] text-slate-900 font-bold shadow-2xs' : 'bg-transparent hover:bg-white/40 text-slate-600 font-medium'}">
          <span class="w-3.5 h-3.5 rounded bg-[#0B0F17] text-white flex items-center justify-center text-[8px] shrink-0">✦</span>
          <span class="truncate">Global AIDT</span>
          <span class="text-slate-400 text-[10px] ml-1">×</span>
        </button>
        <button type="button" onclick="m5HandleSwitchDocBrowserTab('modo_clase')"
                class="px-3.5 py-1.5 rounded-t-lg flex items-center gap-2 max-w-[205px] transition cursor-pointer ${st.docBrowserTab === 'modo_clase' ? 'bg-[#E8EAED] text-slate-900 font-bold shadow-2xs' : 'bg-transparent hover:bg-white/40 text-slate-600 font-medium'}">
          <span class="w-3.5 h-3.5 rounded bg-[#181C24] text-white flex items-center justify-center text-[8px] shrink-0"><i class="fa-solid fa-chalkboard"></i></span>
          <span class="truncate">Modo Clase</span>
          <span class="text-slate-400 text-[10px] ml-1">×</span>
        </button>
      `;
    } else {
      tabsTopBar.classList.add('hidden');
    }
  }

  const renderM5GenuineStudentWindow = () => {
    const stuTabs = [
      { id: 'aidt', label: 'Global AIDT', icon: '✦', iconBg: 'bg-[#0B0F17]', closable: false }
    ];
    if (m3SimState.stuHasNewTab) {
      stuTabs.push({ id: 'new_tab', label: 'Nueva pestaña', icon: 'G', iconBg: 'bg-[#2563EB]', closable: true });
    }
    const stuTabsBarHTML = `
      <div class="bg-[#DFE1E5] px-2 pt-1.5 flex items-end gap-1 border-b border-slate-300 shrink-0 text-[10.5px] select-none">
        ${stuTabs.map(t => `
          <div onclick="m5HandleStuSwitchTab('${t.id}')"
               class="px-3 py-1 rounded-t-lg flex items-center gap-1.5 max-w-[175px] transition cursor-pointer ${(m3SimState.stuBrowserTab || 'aidt') === t.id ? 'bg-white text-slate-900 font-bold shadow-2xs' : 'bg-[#CFD3D9] hover:bg-white/70 text-slate-700 font-medium'}">
            <span class="w-3.5 h-3.5 rounded ${t.iconBg} text-white text-[8px] flex items-center justify-center shrink-0">${t.icon}</span>
            <span class="truncate">${t.label}</span>
            ${t.closable ? `<button type="button" onclick="event.stopPropagation(); m5HandleStuCloseNewTab()" class="text-slate-400 hover:text-slate-800 text-xs leading-none ml-0.5 cursor-pointer">×</button>` : ''}
          </div>
        `).join('')}
        <button type="button" onclick="m5HandleStuOpenNewTab()" title="Nueva pestaña (+)"
                class="w-6 h-6 mb-0.5 rounded-full hover:bg-slate-300/80 text-slate-700 font-bold text-sm flex items-center justify-center transition cursor-pointer shrink-0">+</button>
      </div>
    `;

    return `
      <div class="xl:col-span-6 min-w-0 flex flex-col h-full overflow-hidden rounded-xl border border-slate-300 shadow-sm bg-white relative">
        <div class="px-3 py-1.5 bg-[#064E3B] text-white text-[10.5px] font-bold flex items-center justify-between shrink-0">
          <span><i class="fa-solid fa-user-graduate text-[#34D399] mr-1.5"></i>Vista de estudiante</span>
          <span class="text-emerald-200 font-mono">Carlos Hernández (CH)</span>
        </div>
        ${stuTabsBarHTML}
        ${renderDualPaneBrowserAddressBarHTML(getStudentIndependentBrowserUrl(), true)}
        ${st.syncOn ? `
          <div class="py-1 px-3 bg-[#16A34A] text-white text-[10.5px] font-bold text-center flex items-center justify-center gap-1.5 shrink-0">
            <i class="fa-solid fa-rotate text-[9px]"></i>
            <span>Modo de clase sincronizada</span>
          </div>
        ` : ''}
        <div class="flex-1 flex flex-col overflow-hidden" style="zoom: 0.78;">
          ${renderSharedStudentRightPaneHTML()}
        </div>
        ${st.lockOn ? `
          <div class="absolute inset-0 bg-slate-950/75 backdrop-blur-[2px] text-white flex flex-col items-center justify-center p-6 text-center space-y-2.5 z-30 select-none">
            <i class="fa-solid fa-lock text-2xl"></i>
            <div class="text-sm font-extrabold">Pantalla bloqueada. Presta atención a la pantalla del profesor.</div>
          </div>
        ` : ''}
      </div>
    `;
  };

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
      "m2SimState.activeClassId=window.__lastPickedClassId||'6A-lang'; m2SimState.rtStudentDetailOpen=true; m5IsolatedState.step=4; m5IsolatedState.activeNav='hoy'; rerenderM5()",
      'Ingresa al aula "6A Clase de Lenguaje".'
    );
  } else if (st.inClassMode && st.docBrowserTab === 'modo_clase') {
    const showSplitStudent = !st.fullscreenOn && st.detailPanelOpen;
    const sIdx = st.selectedSlide || 1;
    const isMathDoc = curClassId.includes('math');
    const slidesCatalog = isMathDoc
      ? [
          { num: 1, stage: 'Repaso y anticipación', title: 'Comparemos recipientes', score: '6 / 10' },
          { num: 2, stage: 'Comprensión', title: 'El litro como unidad', score: '6 / 10' },
          { num: 3, stage: 'Ejercitación modelada y guiada', title: 'Medimos líquidos', score: '6 / 10' },
          { num: 4, stage: 'Ejercitación modelada y guiada', title: 'P1', score: '6 / 10' }
        ]
      : [
          { num: 1, stage: 'Repaso y anticipación', title: 'Detectives de información', score: '6 / 10' },
          { num: 2, stage: 'Comprensión', title: '¡Entendamos las tablas! (1)', score: '6 / 10' },
          { num: 3, stage: 'Comprensión', title: '¡Entendamos las tablas! (2)', score: '6 / 10' },
          { num: 4, stage: 'Ejercitación modelada y guiada', title: 'La tabla del recreo', score: '6 / 10' }
        ];
    const curSlideMeta = slidesCatalog.find(x => x.num === sIdx) || slidesCatalog[0];
    const slideContentHTML = isMathDoc
      ? renderMathCapacitySlideHTML(2, sIdx, false, 'A', false, '')
      : renderSharedLanguageSlideHTML(2, sIdx, false, sIdx === 1 ? 'C' : '', false, '');

    const stu1Green = st.stuEnteredClass2Active && !m3SimState.stuLoggedOut && m3SimState.stuBrowserTab !== 'new_tab';
    const stu1Orange = st.stuEnteredClass2Active && !m3SimState.stuLoggedOut && m3SimState.stuBrowserTab === 'new_tab';
    const stu1Dot = stu1Orange ? 'bg-amber-400' : (stu1Green ? 'bg-emerald-500' : 'bg-rose-500');
    const stu1State = stu1Green ? 'En curso' : (stu1Orange ? 'En curso' : '');
    const stu1Time = stu1Green ? '00:01:37' : (stu1Orange ? '00:01:06' : '00:00:00');

    const m5StudentRows = [
      { id: 'hernandez', n: 1, name: 'Hernández A...', fullName: 'Hernández Aguilar, Carlos', dot: stu1Dot, status: stu1State, time: stu1Time },
      { id: 'alvarado', n: 2, name: 'Alvarado Gu...', fullName: 'Alvarado Guerrero, Jake Santiago', dot: 'bg-emerald-500', status: '○ C', time: '00:01:29' },
      { id: 'bonilla', n: 3, name: 'Bonilla Castr...', fullName: 'Bonilla Castro, María Fernanda', dot: 'bg-slate-300', status: '', time: '00:00:00' },
      { id: 'cruz', n: 4, name: 'Cruz Hernán...', fullName: 'Cruz Hernández, Diego Alejandro', dot: 'bg-emerald-500', status: '○ C', time: '00:01:16' },
      { id: 'escobar', n: 5, name: 'Escobar Mejí...', fullName: 'Escobar Mejía, Valeria Sofía', dot: 'bg-rose-500', status: '× B', time: '00:01:13' },
      { id: 'flores', n: 6, name: 'Flores Ramír...', fullName: 'Flores Ramírez, José Daniel', dot: 'bg-slate-300', status: '', time: '00:00:00' },
      { id: 'garcia', n: 7, name: 'García López...', fullName: 'García López, Camila Andrea', dot: 'bg-emerald-500', status: '○ C', time: '00:01:00' },
      { id: 'henriquez', n: 8, name: 'Henríquez Po...', fullName: 'Henríquez Portillo, Luis Fernando', dot: 'bg-emerald-500', status: '○ C', time: '00:01:38' },
      { id: 'iraheta', n: 9, name: 'Iraheta Molin...', fullName: 'Iraheta Molina, Ana Gabriela', dot: 'bg-slate-300', status: '', time: '00:00:00' },
      { id: 'juarez', n: 10, name: 'Juárez Rivas,...', fullName: 'Juárez Rivas, Carlos Eduardo', dot: 'bg-emerald-500', status: '○ C', time: '00:00:40' }
    ];

    const teacherLiveWindowHTML = `
      <div class="flex flex-col flex-1 h-full bg-white select-none overflow-hidden relative">
        ${st.fullscreenOn ? `
          <button type="button" onclick="m5IsolatedState.fullscreenOn=false; rerenderM5()" title="Salir de pantalla completa (Esc)"
                  class="absolute top-3 right-6 z-50 w-10 h-10 rounded-full bg-slate-900/85 hover:bg-slate-800 text-white border border-white/25 flex items-center justify-center text-lg shadow-2xl cursor-pointer">×</button>
        ` : `
          <div class="px-3 py-2 bg-[#181C24] text-white flex flex-nowrap items-center justify-between gap-1.5 text-[11px] shrink-0 overflow-x-auto">
            <div class="flex items-center gap-2 min-w-0 shrink">
              <span class="font-extrabold text-slate-100 truncate">${isMathDoc ? 'Clase de Matemática' : 'Clase de Lenguaje'}</span>
            </div>
            <div class="flex flex-nowrap items-center gap-1.5 shrink-0">
              <button type="button" onclick="m5HandleToggleLock()" title="Bloqueo de pantalla:${st.lockOn ? 'ON' : 'OFF'}"
                      class="${showSplitStudent ? 'w-8 h-8 justify-center' : 'px-3 py-1.5 gap-1.5'} rounded-lg font-bold flex items-center transition cursor-pointer ${st.lockOn ? 'bg-white text-slate-900 ring-2 ring-[#10B981]' : 'bg-white/10 hover:bg-white/20 text-slate-200'}">
                <i class="fa-solid fa-lock text-xs"></i>
                <span class="${showSplitStudent ? 'hidden' : ''}">Bloqueo de pantalla:${st.lockOn ? 'ON' : 'OFF'}</span>
              </button>

              <button type="button" onclick="m5HandleToggleSync()" title="Sincronización:${st.syncOn ? 'ON' : 'OFF'}"
                      class="${showSplitStudent ? 'w-8 h-8 justify-center' : 'px-3 py-1.5 gap-1.5'} rounded-lg font-bold flex items-center transition cursor-pointer ${st.syncOn ? 'bg-white text-slate-900 ring-2 ring-[#10B981]' : 'bg-white/10 hover:bg-white/20 text-slate-200'}">
                <i class="fa-solid fa-rotate text-xs"></i>
                <span class="${showSplitStudent ? 'hidden' : ''}">Sincronización:${st.syncOn ? 'ON' : 'OFF'}</span>
              </button>

              <button type="button" onclick="m5HandleToggleWb()" title="Pizarra:${st.wbOn ? 'ON' : 'OFF'}"
                      class="${showSplitStudent ? 'w-8 h-8 justify-center' : 'px-3 py-1.5 gap-1.5'} rounded-lg font-bold flex items-center transition cursor-pointer ${st.wbOn ? 'bg-white text-slate-900 ring-2 ring-[#10B981]' : 'bg-white/10 hover:bg-white/20 text-slate-200'}">
                <i class="fa-solid fa-pen text-xs"></i>
                <span class="${showSplitStudent ? 'hidden' : ''}">Pizarra:${st.wbOn ? 'ON' : 'OFF'}</span>
              </button>

              <button type="button" onclick="m5IsolatedState.refDrawerOpen=!m5IsolatedState.refDrawerOpen; rerenderM5()" title="Material de referencia"
                      class="w-8 h-8 rounded-lg flex items-center justify-center transition cursor-pointer ${st.refDrawerOpen ? 'bg-white text-slate-900 ring-2 ring-[#10B981]' : 'bg-white/10 hover:bg-white/20 text-slate-200'}">
                <i class="fa-solid fa-puzzle-piece text-xs"></i>
              </button>

              <div class="h-4 w-px bg-slate-700 mx-0.5"></div>

              <button type="button" onclick="m5IsolatedState.fullscreenOn=!m5IsolatedState.fullscreenOn; rerenderM5()" title="Pantalla completa"
                      class="w-8 h-8 rounded-lg flex items-center justify-center transition cursor-pointer bg-white/10 hover:bg-white/20 text-slate-200">
                <i class="fa-solid fa-expand text-xs"></i>
              </button>

              <button type="button" onclick="m5IsolatedState.zoomLevel=(m5IsolatedState.zoomLevel===100?125:100); rerenderM5()" title="Zoom (${st.zoomLevel}%)"
                      class="${showSplitStudent ? 'w-8 h-8 justify-center' : 'px-2.5 py-1.5 gap-1'} rounded-lg font-mono font-bold flex items-center transition cursor-pointer bg-white/10 hover:bg-white/20 text-slate-200">
                <i class="fa-solid fa-magnifying-glass-plus text-xs"></i>
                <span class="${showSplitStudent ? 'hidden' : ''}">${st.zoomLevel}%</span>
              </button>

              <button type="button" onclick="m2SimState.rtRollCallModalOpen=true; rerenderM5()" title="Pasar lista"
                      class="${showSplitStudent ? 'w-8 h-8 justify-center' : 'px-3 py-1.5 gap-1.5'} rounded-lg bg-[#2563EB] hover:bg-blue-600 text-white font-bold flex items-center cursor-pointer">
                <i class="fa-regular fa-id-card text-xs"></i>
                <span class="${showSplitStudent ? 'hidden' : ''}">Pasar lista</span>
              </button>

              <button type="button" onclick="m5HandleOpenDetailTool()" title="Detalle por estudiante (6/10)"
                      class="${showSplitStudent ? 'w-8 h-8 justify-center' : 'px-2.5 py-1.5 gap-1'} rounded-lg font-bold flex items-center transition cursor-pointer ${st.detailPanelOpen ? 'bg-white text-slate-900 ring-2 ring-[#10B981]' : 'bg-white/10 hover:bg-white/20 text-slate-200'}">
                <i class="fa-solid fa-user-group text-xs"></i>
                <span class="${showSplitStudent ? 'hidden' : ''}">6/10</span>
              </button>
            </div>
          </div>
        `}

        <div class="flex-1 flex relative overflow-hidden" style="${showSplitStudent ? 'zoom: 0.75;' : ''}">
          ${!st.fullscreenOn && !st.detailPanelOpen && !st.refDrawerOpen ? `
            <div class="w-[165px] shrink-0 bg-[#1E232D] text-white p-2 space-y-2 border-r border-slate-700 overflow-y-auto custom-scroll">
              <div class="text-[9.5px] text-slate-400">${isMathDoc ? 'Clase de Matemática 6° grado' : 'Clase de Lenguaje 6° grado'}</div>
              <div class="text-[10.5px] font-bold leading-snug">${isMathDoc ? '(2) 2.8.2.2 Conozcamos el litro...' : '(2) Las tablas de doble entrada'}</div>
              <div class="space-y-1.5 pt-1">
                ${slidesCatalog.map(sl => `
                  <div class="space-y-1">
                    ${sl.num === 1 ? '<div class="text-[9.5px] text-emerald-400 font-bold">● Repaso y anticipación</div>' : ''}
                    ${sl.num === 2 ? '<div class="text-[9.5px] text-emerald-400 font-bold pt-1">● Comprensión</div>' : ''}
                    ${sl.num === 4 ? '<div class="text-[9.5px] text-emerald-400 font-bold pt-1">● Ejercitación modelada y guiada</div>' : ''}
                    <div onclick="m5IsolatedState.selectedSlide=${sl.num}; rerenderM5()"
                         class="p-1.5 rounded-lg border-2 transition cursor-pointer ${sIdx === sl.num ? 'border-[#3B82F6] bg-white text-slate-900 shadow-sm' : 'border-slate-700 bg-white/95 text-slate-700 opacity-85 hover:opacity-100'}">
                      <div class="flex items-center justify-between text-[8.5px] font-bold mb-1">
                        <span>${sl.num}</span>
                        <span class="px-1 py-0.2 rounded bg-blue-50 text-[#2563EB] font-mono">👥 6/10</span>
                      </div>
                      ${renderM5MiniThumb(sl.num)}
                      <div class="text-[9px] font-extrabold mt-1 truncate">${sl.title}</div>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}

          <div class="flex-1 min-w-0 p-4 sm:p-5 bg-white relative flex flex-col justify-between overflow-y-auto custom-scroll">
            <div class="max-w-[780px] w-full mx-auto flex-1 flex flex-col justify-between space-y-3">
              <div class="space-y-3" style="transform: scale(${st.zoomLevel === 125 ? 1.06 : 1}); transform-origin: top;">
                <div class="flex items-center justify-between text-xs text-slate-400">
                  <span class="font-bold text-slate-500">${curSlideMeta.title}</span>
                </div>
                ${slideContentHTML}
              </div>
              <div class="pt-4 flex items-center justify-between text-[11px] text-slate-400 shrink-0">
                <span>🏷️ ${isMathDoc ? '(2) 2.8.2.2 Conozcamos el litro...' : '(2) Las tablas de doble entrada'}</span>
                <span class="px-4 py-1.5 rounded-xl bg-slate-200 text-slate-500 font-bold">Ver resultados</span>
              </div>
            </div>
          </div>

          ${!st.fullscreenOn && st.refDrawerOpen ? `
            <div class="w-[240px] shrink-0 bg-white border-l border-slate-200 p-3 flex flex-col justify-between overflow-hidden">
              <div class="flex items-center justify-between border-b border-slate-200 pb-1.5">
                <span class="text-xs font-extrabold text-[#2563EB]">Mi material</span>
                <button type="button" onclick="m5IsolatedState.refDrawerOpen=false; rerenderM5()" class="text-slate-400 hover:text-slate-800 cursor-pointer">×</button>
              </div>
              <div class="my-auto text-center text-[11px] text-slate-400">No hay materiales registrados en esta actividad.</div>
              <span></span>
            </div>
          ` : ''}

          ${!st.fullscreenOn && !st.refDrawerOpen && st.detailPanelOpen ? `
            <div class="w-[240px] shrink-0 bg-white border-l border-slate-200 p-3 flex flex-col overflow-hidden">
              <div class="space-y-2 shrink-0">
                <div class="flex items-center justify-between">
                  <span class="text-xs font-extrabold text-slate-900">Detalle por estudiante <span class="text-[#10B981]">10</span></span>
                  <button type="button" onclick="m5IsolatedState.detailPanelOpen=false; rerenderM5()" class="text-slate-400 hover:text-slate-700 text-xs cursor-pointer">×</button>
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
                <div class="px-2.5 py-1.5 rounded-xl border bg-[#ECFDF5] border-[#A7F3D0] text-slate-900 flex items-center justify-between text-[11px] font-bold">
                  <div class="flex items-center gap-2">
                    <span class="text-slate-400 font-mono">#</span>
                    <span>Pantalla del profesor</span>
                  </div>
                  <i class="fa-solid fa-desktop text-[#059669]"></i>
                </div>
              </div>
              <div class="divide-y divide-slate-100 text-[10.5px] flex-1 overflow-y-auto custom-scroll mt-1.5 pr-0.5">
                ${m5StudentRows.map(sr => `
                  <div title="${sr.fullName}" class="py-1.5 px-1 grid grid-cols-12 items-center rounded-lg ${sr.n === 1 ? 'bg-slate-50/90' : ''}">
                    <div class="col-span-6 flex items-center gap-1 min-w-0">
                      <span class="text-slate-400 font-mono w-3.5 text-[10px] shrink-0">${sr.n}</span>
                      <span class="w-2 h-2 rounded-full ${sr.dot} shrink-0"></span>
                      <span class="truncate text-slate-800 ${sr.n === 1 ? 'font-bold' : ''}">${sr.name}</span>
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
      viewportHTML = `
        <div class="grid grid-cols-1 xl:grid-cols-12 gap-2.5 bg-slate-200/80 p-2 flex-1 h-full overflow-hidden">
          <div class="xl:col-span-6 flex flex-col h-full overflow-hidden rounded-xl border border-slate-300 shadow-sm bg-white">
            <div class="px-3 py-1.5 bg-[#0B0F17] text-white text-[10.5px] font-bold flex items-center justify-between shrink-0">
              <span><i class="fa-solid fa-chalkboard-user text-[#60A5FA] mr-1.5"></i>Vista de docente</span>
              <span class="text-slate-400 font-mono">Profesor Oficial</span>
            </div>
            ${renderDualPaneBrowserAddressBarHTML(`https://aidt.app/class-room/${curClassId}/live-mode`, false)}
            ${teacherLiveWindowHTML}
          </div>
          ${renderM5GenuineStudentWindow()}
        </div>
      `;
    } else {
      viewportHTML = teacherLiveWindowHTML;
    }
  } else {
    const curNav = st.activeNav || 'hoy';
    let bodyHTML = '';
    if (curNav === 'hoy') {
      bodyHTML = renderSharedClaseDeHoyHTML('M5');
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
            <button type="button" onclick="m5IsolatedState.confirmModalOpen=false; rerenderM5()" class="text-slate-400 hover:text-slate-700 text-lg leading-none cursor-pointer">×</button>
          </div>
          <p class="text-xs text-slate-600 leading-relaxed">
            Activa el Modo Clase al iniciar una sesión en tiempo real con tus estudiantes para registrar tu asistencia y la ejecución de la clase. Si continúas sin activarlo, la sesión no será registrada como impartida.
          </p>
          <div class="flex justify-end gap-2.5 pt-2">
            <button type="button" onclick="m5IsolatedState.confirmModalOpen=false; rerenderM5()" class="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer">Cancelar</button>
            <button type="button" onclick="m5HandleConfirmOpenModeClass()" class="px-5 py-2 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-bold shadow-sm cursor-pointer">Activar Modo Clase</button>
          </div>
        </div>
      </div>
    ` : '';

    const teacherPortalFrame = renderClonedAidtClassroomFrame({
      classId: curClassId,
      activeNav: curNav,
      sidebarCollapsed: st.splitAfterAiSend ? true : st.sidebarCollapsed,
      onNavFn: 'onM5SidebarNav',
      onToggleCollapseJs: "m5IsolatedState.sidebarCollapsed=!m5IsolatedState.sidebarCollapsed; rerenderM5()",
      onBackToClassesJs: "m5IsolatedState.step=3; rerenderM5()",
      onLogoutJs: "m2SimState.profileMenuOpen=false; m5IsolatedState.step=1; m5IsolatedState.activeNav='hoy'; rerenderM5()",
      topRightExtraHTML: curNav === 'realtime' ? `<button type="button" onclick="m2SimState.rtRollCallModalOpen=true; rerenderM5()" style="background:linear-gradient(90deg,#A855F7 0%,#3B82F6 100%);" class="px-3.5 py-1.5 rounded-full text-white text-xs font-bold shadow-2xs cursor-pointer">Pasar lista</button>` : '',
      bodyHTML,
      overlayHTML: confirmModalHTML + renderM2AiPersonalizedModal()
    });

    if (st.splitAfterAiSend) {
      viewportHTML = `
        <div class="grid grid-cols-1 xl:grid-cols-12 gap-2.5 bg-slate-200/80 p-2 flex-1 h-full overflow-hidden">
          <div class="xl:col-span-6 flex flex-col h-full overflow-hidden rounded-xl border border-slate-300 shadow-sm bg-white">
            <div class="px-3 py-1.5 bg-[#0B0F17] text-white text-[10.5px] font-bold flex items-center justify-between shrink-0">
              <span><i class="fa-solid fa-chalkboard-user text-[#60A5FA] mr-1.5"></i>Vista de docente</span>
              <span class="text-slate-400 font-mono">Profesor Oficial</span>
            </div>
            ${renderDualPaneBrowserAddressBarHTML(`https://aidt.app/class-room/${curClassId}/progress`, false)}
            <div class="flex-1 flex flex-col overflow-hidden" style="zoom: 0.78;">
              ${teacherPortalFrame}
            </div>
          </div>
          ${renderM5GenuineStudentWindow()}
        </div>
      `;
    } else {
      viewportHTML = teacherPortalFrame;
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
  const nRight = document.getElementById('m2RightScrollArea');
  if (nRight && prevRightScroll > 0) nRight.scrollTop = prevRightScroll;
  const nStu = document.getElementById('m3StudentRightScrollArea');
  if (nStu && prevStuScroll > 0) nStu.scrollTop = prevStuScroll;
}

// =================================================================================================
// MANEJADORES Y HOOKS DE LA PRÁCTICA 5 (M5)
// =================================================================================================
function m5HandleStartTodayClass() {
  const st = ensureM5IsolatedState();
  clearSimMistakeToast();
  m2SimState.realtimeLessonNum = 2;
  m2SimState.realtimeSlideIdx = 1;
  m2SimState.activeNav = 'realtime';
  st.activeNav = 'realtime';
  if (st.step === 4) st.step = 5;
  rerenderM5();
}

function m5HandleOpenModeClassModal() {
  const st = ensureM5IsolatedState();
  if (!isPracticeAt100('M5') && m2SimState.realtimeLessonNum !== 2) {
    showSimMistakeToast('Selecciona en lista de clases la del día (2) Las tablas de doble entrada.');
    return;
  }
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
  st.selectedSlide = 1;
  m3SimState.stuLoggedOut = true;
  m3SimState.stuAuthStep = 1;
  m3SimState.stuBrowserTab = 'aidt';
  m3SimState.stuHasNewTab = false;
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
    m2SimState.activeNav = 'realtime';
  }
  rerenderM5();
}

function m5HandleOpenDetailTool() {
  const st = ensureM5IsolatedState();
  if (!isPracticeAt100('M5') && getM5ActiveStageIndex() !== 6) {
    showSimMistakeToast(getM5WrongActionToast());
    return;
  }
  clearSimMistakeToast();
  st.detailPanelOpen = !st.detailPanelOpen;
  if (st.detailPanelOpen) st.refDrawerOpen = false;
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

function m5HandleToggleWb() {
  const st = ensureM5IsolatedState();
  if (!isPracticeAt100('M5')) {
    showSimMistakeToast(getM5WrongActionToast());
    return;
  }
  st.wbOn = !st.wbOn;
  rerenderM5();
}

function m5HandleStuOpenNewTab() {
  if (!isPracticeAt100('M5') && getM5ActiveStageIndex() !== 8) {
    showSimMistakeToast(getM5WrongActionToast());
    return;
  }
  clearSimMistakeToast();
  m3SimState.stuHasNewTab = true;
  m3SimState.stuBrowserTab = 'new_tab';
  rerenderM5();
}

function m5HandleStuSwitchTab(tabKey) {
  if (!isPracticeAt100('M5') && tabKey === 'aidt' && getM5ActiveStageIndex() === 9) {
    clearSimMistakeToast();
    m3SimState.stuBrowserTab = 'aidt';
    rerenderM5();
    return;
  }
  if (!isPracticeAt100('M5') && getM5ActiveStageIndex() !== 8 && getM5ActiveStageIndex() !== 9) {
    showSimMistakeToast(getM5WrongActionToast());
    return;
  }
  clearSimMistakeToast();
  m3SimState.stuBrowserTab = tabKey;
  rerenderM5();
}

function m5HandleStuCloseNewTab() {
  clearSimMistakeToast();
  m3SimState.stuHasNewTab = false;
  m3SimState.stuBrowserTab = 'aidt';
  rerenderM5();
}

function onM5SidebarNav(key) {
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
  m2SimState.activeNav = key;
  if (key === 'realtime') {
    m2SimState.realtimeLessonNum = 2;
    if (st.step === 4) st.step = 5;
  }
  rerenderM5();
}

window.__aidtModuleRenderers['M5'] = renderM5MonitoringMetricsSimulator;
window.__aidtModuleHooks['M5'] = {
  enableClassModeBtn: true,
  keepTopBrowserTabs: () => ensureM5IsolatedState().step >= 6 && ensureM5IsolatedState().inClassMode && !ensureM5IsolatedState().fullscreenOn,
  isDualPaneActive: () => m5IsDualPaneNow(),
  onHoyStartClass: () => m5HandleStartTodayClass(),
  onEnterClassMode: () => m5HandleOpenModeClassModal(),
  onResumenStudentClick: (stuId) => {
    const st = ensureM5IsolatedState();
    if (!isPracticeAt100('M5') && stuId !== 'escobar') {
      showSimMistakeToast('Observa las respuestas incorrectas en el resumen de aprendizaje');
      return;
    }
    clearSimMistakeToast();
    st.valeriaSelectedInResumen = true;
  },
  onAiTaskSubmitted: () => {
    const st = ensureM5IsolatedState();
    clearSimMistakeToast();
    st.aiPersonalizedSent = true;
    st.splitAfterAiSend = true;
    m3SimState.stuLoggedOut = false;
    m3SimState.stuAuthStep = 0;
    m3SimState.stuInListaAulas = false;
    m3SimState.stuClassId = m2SimState.activeClassId || '6A-lang';
    m3SimState.stuView = 'tareas';
  },
  onOpenStudentDashboard: (studentName) => {
    const st = ensureM5IsolatedState();
    if (!isPracticeAt100('M5') && studentName !== 'Escobar Mejía, Valeria Sofía') {
      showSimMistakeToast('Abre el panel de Escobar Mejía, Valeria Sofía desde cualquiera de las vistas disponibles en el tablero de la clase.');
      return false;
    }
    clearSimMistakeToast();
    if (studentName === 'Escobar Mejía, Valeria Sofía') {
      st.valeriaDashboardOpened = true;
    }
    return true;
  }
};
