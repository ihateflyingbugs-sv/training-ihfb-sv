// =================================================================================================
// CONFIGURACIÓN EDITABLE DE ADMINISTRADOR — PRÁCTICA 5 (M5)
// Plan (25) · Plataforma Real AIDT + Vistas Alineadas + Todas las Herramientas y Clases
// =================================================================================================
window.__aidtPracticeConfigs = window.__aidtPracticeConfigs || {};
window.__aidtPracticeConfigs.M5 = {
  id: 'M5',
  title: 'Monitoreo y Métricas del Aula',
  steps: [
    { id: 1, role: 'docente', instruccion: 'Inicia sesión en la plataforma.', revisionDefault: 'Haz clic en «Iniciar sesión con Google».', isDone: () => m5IsolatedState.step > 1 },
    { id: 2, role: 'docente', instruccion: 'En la ventana de selección, elige la cuenta institucional para acceder a la plataforma.', revisionDefault: 'Elige tu cuenta institucional para acceder a la plataforma.', isDone: () => m5IsolatedState.step > 2 },
    { id: 3, role: 'docente', instruccion: 'Ingresa al aula «6A Clase de Lenguaje».', revisionDefault: 'Ingresa al aula «6A Clase de Lenguaje».', isDone: () => m5IsolatedState.step > 3 },
    { id: 4, role: 'docente', instruccion: 'Inicia la clase «(2) Las tablas de doble entrada».', revisionDefault: 'Inicia la clase «(2) Las tablas de doble entrada».', isDone: () => m5IsolatedState.step > 4 },
    { id: 5, role: 'docente', instruccion: 'Ingresa al «Modo Clase» y confirma su activación.', revisionDefault: 'Haz clic en el botón «Modo Clase» y confirma para abrir la vista de monitoreo.', isDone: () => m5IsolatedState.step >= 6 },
    { id: 6, role: 'docente', instruccion: 'Abrir la herramienta «Detalle por estudiante».', revisionDefault: 'Abre la herramienta «Detalle por estudiante» en la vista del docente.', isDone: () => m5IsolatedState.step >= 6 && m5IsolatedState.detailPanelOpen },
    { id: 7, role: 'estudiante', instruccion: 'En la vista de estudiante, inicia sesión e ingresa al aula «6A Clase de Lenguaje» y a la clase «(2) Las tablas de doble entrada» para comprobar su estado «activo».', revisionDefault: 'Inicia sesión en la Vista de estudiante para comprobar que el estado de Carlos Aguilar aparece activo (Verde).', isDone: () => m5IsolatedState.step >= 6 && m5IsolatedState.stuEnteredClass2Active },
    { id: 8, role: 'estudiante', instruccion: 'Abre una nueva pestaña (+) en el navegador de la Vista de estudiante para comprobar el cambio de estado «activo pero en otras pestañas».', revisionDefault: 'Abre una nueva pestaña (+) en el navegador del estudiante para comprobar que su estado cambia a Anaranjado.', isDone: () => m5IsolatedState.step >= 6 && m5IsolatedState.stuOpenedNewTabOrange },
    { id: 9, role: 'estudiante', instruccion: 'Regresa a la pestaña de la plataforma en el navegador del estudiante para comprobar que vuelve a Verde.', revisionDefault: 'Regresa a la pestaña de la plataforma en el navegador del estudiante para verificar que su estado vuelve a Verde.', isDone: () => m5IsolatedState.step >= 6 && m5IsolatedState.stuReturnedPlatformGreen },
    { id: 10, role: 'estudiante', instruccion: 'Cierra la sesión del estudiante desde su navegador para verificar que su estado cambia a Rojo.', revisionDefault: 'Cierra la sesión en la Vista de estudiante para comprobar que su indicador cambia a Rojo (Desconectado).', isDone: () => m5IsolatedState.step >= 6 && m5IsolatedState.stuLoggedOutRed },
    { id: 11, role: 'docente', instruccion: 'Dirígete a «Clase regular en tiempo real». Abre «Resumen de aprendizaje» en la etapa «Repaso y anticipación» y haz clic sobre el nombre del estudiante con más respuestas incorrectas (×).', revisionDefault: 'Antes de ir a «Mi progreso», abre «Resumen de aprendizaje» y haz clic en el estudiante con más respuestas incorrectas.', isDone: () => m5IsolatedState.step >= 6 && m5IsolatedState.valeriaSelectedInResumen },
    { id: 12, role: 'docente', instruccion: 'Dirígete a «Mi progreso», ubica la sección «Estado de aprendizaje por unidad» verifica la clase «(2) Las tablas de doble entrada», en la etapa de «Repaso y anticipación», selecciona la etapa "Repaso y anticipación", ingresa a "IA aprendizaje personalizado". Dirígete a "Configuración detallada", desmarca la opción "Sin fecha de finalización", selecciona una fecha y envía el aprendizaje personalizado.', revisionDefault: 'En «Mi progreso», ve a «Estado de aprendizaje por unidad» → Clase (2) «Repaso y anticipación» y presiona «Enviar aprendizaje personalizado».', isDone: () => m5IsolatedState.step >= 6 && m5IsolatedState.aiPersonalizedSent },
    { id: 13, role: 'estudiante', instruccion: 'Dirígete a la sección «Lista de tareas» y selecciona la actividad que asignaste como docente.', revisionDefault: 'Revisa la lista de tareas en la vista de estudiante y haz clic en la tarea con fecha asignada.', isDone: () => m5IsolatedState.step >= 6 && m5IsolatedState.stuClickedAssignedTask },
    { id: 14, role: 'docente', instruccion: 'Abre el panel de control individual de Escobar Mejía, Valeria Sofía.', revisionDefault: 'Abre el panel de Escobar Mejía, Valeria Sofía desde cualquiera de las vistas disponibles en el tablero de la clase.', isDone: () => m5IsolatedState.step >= 6 && m5IsolatedState.valeriaDashboardOpened },
    { id: 15, role: 'cierre', instruccion: 'Haz clic en «Finalizar práctica».', revisionDefault: 'Haz clic en el botón «Finalizar práctica» para registrar tu avance.', isDone: () => isPracticeAt100('M5') }
  ]
};

// =================================================================================================
// ALMACÉN AISLADO DE M5 (`m5Store`)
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
    wbTool: 'pencil',
    wbColor: '#0F172A',
    wbObjectsBySlide: {},
    refDrawerOpen: false,
    refItems: [],
    refTitleDraft: '',
    refBodyDraft: '',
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
  if (st.step === 1) return 'Haz clic en «Iniciar sesión con Google».';
  if (st.step === 2) return 'Elige tu cuenta institucional para acceder a la plataforma.';
  if (st.step === 3) return 'Ingresa al aula «6A Clase de Lenguaje».';
  if (st.step === 4) return 'Inicia la clase «(2) Las tablas de doble entrada».';
  if (st.step === 5) return 'Haz clic en el botón «Modo Clase» y confirma para abrir la vista de monitoreo.';
  const stg = getM5ActiveStageIndex();
  if (stg === 6) return 'Abre la herramienta «Detalle por estudiante» en la vista del docente.';
  if (stg === 7) return 'Inicia sesión en la Vista de estudiante para comprobar que el estado de Carlos Aguilar aparece activo (Verde).';
  if (stg === 8) return 'Abre una nueva pestaña (+) en el navegador del estudiante para comprobar que su estado cambia a Anaranjado.';
  if (stg === 9) return 'Regresa a la pestaña de la plataforma en el navegador del estudiante para verificar que su estado vuelve a Verde.';
  if (stg === 10) return 'Cierra la sesión en la Vista de estudiante para comprobar que su indicador cambia a Rojo (Desconectado).';
  if (stg === 11) return 'Antes de ir a «Mi progreso», abre «Resumen de aprendizaje» y haz clic en el estudiante con más respuestas incorrectas.';
  if (stg === 12) return 'En «Mi progreso», ve a «Estado de aprendizaje por unidad» → Clase (2) «Repaso y anticipación» y presiona «Enviar aprendizaje personalizado».';
  if (stg === 13) return 'Revisa la lista de tareas en la vista de estudiante y haz clic en la tarea con fecha asignada.';
  if (stg === 14) return 'Abre el panel de Escobar Mejía, Valeria Sofía desde cualquiera de las vistas disponibles en el tablero de la clase.';
  return 'Haz clic en el botón «Finalizar práctica» para registrar tu avance.';
}

function rerenderM5() {
  const vp = document.getElementById('practiceStudioViewport');
  if (vp) renderM5MonitoringMetricsSimulator(vp);
}

function m5IsDualPaneNow() {
  const st = ensureM5IsolatedState();
  return Boolean((st.step >= 6 && st.inClassMode && st.docBrowserTab === 'modo_clase' && !st.fullscreenOn && st.detailPanelOpen) || st.splitAfterAiSend);
}

function renderM5MiniThumb(slNum, isMathDoc) {
  if (isMathDoc) {
    const mathThumbTitles = {
      1: 'Comparemos recipientes',
      2: 'El litro como unidad (L)',
      3: 'Medimos líquidos',
      4: 'Capacidad total',
      5: 'Problemas de litro',
      6: 'Consolidación'
    };
    return `
      <div class="h-14 rounded bg-white border border-slate-200 p-1.5 flex flex-col justify-between overflow-hidden">
        <div class="text-[5.5px] font-extrabold text-[#2563EB] truncate">${mathThumbTitles[slNum] || 'Actividad Matemática'}</div>
        <div class="flex items-center justify-around text-[7px] text-slate-700 font-bold">
          <span>🫙 1 L</span><span>🥛 500 ml</span><span>🥤 250 ml</span>
        </div>
      </div>
    `;
  }
  if (slNum === 1) {
    return `
      <div class="h-14 rounded bg-white border border-slate-200 p-1.5 flex flex-col justify-between overflow-hidden">
        <div class="text-[5.5px] font-bold text-slate-700 truncate">Observemos las imágenes.</div>
        <div class="grid grid-cols-3 gap-1 flex-1 pt-0.5">
          <div class="rounded-xs bg-pink-50 border border-pink-200 flex flex-col items-center justify-center"><span class="px-1 bg-[#2639D8] text-white text-[5px] font-bold">A</span><span class="text-[5.5px] text-orange-500 font-bold">Invitados</span></div>
          <div class="rounded-xs bg-amber-100 border border-amber-300 flex flex-col items-center justify-center"><span class="px-1 bg-[#2639D8] text-white text-[5px] font-bold">B</span><span class="text-[5.5px] text-red-700 font-bold">Menú</span></div>
          <div class="rounded-xs bg-amber-50 border border-yellow-400 flex flex-col items-center justify-center"><span class="px-1 bg-[#2639D8] text-white text-[5px] font-bold">C</span><span class="text-[5.5px] text-amber-700 font-bold">Horario</span></div>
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
        <div class="text-[6px] font-extrabold text-slate-900 text-center leading-none">Horario de deportes</div>
        <div class="grid grid-cols-4 text-center text-[6px] leading-none"><span>⚾</span><span>🏐</span><span>🏀</span><span>⚽</span></div>
        <div class="grid grid-cols-4 gap-px bg-slate-600 border border-slate-600 text-[4.5px] text-center font-bold">
          <span class="bg-[#C7D2FE]">Hora</span><span class="bg-[#FED7AA]">Mié</span><span class="bg-[#FED7AA]">Vie</span><span class="bg-[#FED7AA]">(C)</span>
          <span class="bg-[#E0E7FF]">(A)</span><span class="bg-white">Fútbol</span><span class="bg-white">Básquet</span><span class="bg-white">Nat.</span>
        </div>
      </div>
    `;
  }
  if (slNum === 4) {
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
  const exactSlideThumbs = {
    5: { q: '¿Qué actividad realiza 1.° grado?', opts: ['Jugar fútbol', 'Juegos de mesa'] },
    6: { q: '¿En qué lugar juega 3.° grado?', opts: ['En la Cancha', 'En el Salón'] },
    7: { q: '¿Qué grado realiza juegos de mesa?', opts: ['1.° grado', '2.° grado'] },
    8: { q: '¿Qué actividad se hace en Cancha (2.°)?', opts: ['Baloncesto', 'Voleibol'] },
    9: { q: '¿En qué columna está el lugar?', opts: ['En las columnas', 'En las filas'] },
    10: { q: 'Conclusión: lectura de filas y columnas', opts: ['Cruce fila/col', 'Solo título'] },
    11: { q: 'Descubre el mensaje oculto', opts: ['[ Tabla de doble entrada ]', 'Pista 1'] },
    12: { q: 'Refuerzo P1 · Cruce de horario', opts: ['9:00 AM · Sáb', '1:00 PM · Dom'] },
    13: { q: 'Refuerzo P2 · Identifica el día', opts: ['Miércoles', 'Viernes'] },
    14: { q: 'Refuerzo P3 · Actividad final', opts: ['Completado', 'Verificar'] }
  };
  const info = exactSlideThumbs[slNum] || { q: `Actividad ${slNum}`, opts: ['Opción A', 'Opción B'] };
  return `
    <div class="h-14 rounded bg-white border border-slate-200 p-1.5 flex flex-col justify-between overflow-hidden text-left">
      <div class="text-[5.5px] font-extrabold text-slate-800 truncate">${info.q}</div>
      <div class="space-y-0.5 text-[4.8px] text-slate-600">
        <div class="flex items-center gap-1"><span class="w-2 h-2 rounded-full border border-slate-400 inline-flex items-center justify-center">A</span><span class="truncate">${info.opts[0]}</span></div>
        <div class="flex items-center gap-1"><span class="w-2 h-2 rounded-full border border-slate-400 inline-flex items-center justify-center">B</span><span class="truncate">${info.opts[1]}</span></div>
      </div>
    </div>
  `;
}

function renderM5ModeClassCenterActivityHTML(sIdx, isMathDoc) {
  if (isMathDoc) {
    return renderMathCapacitySlideHTML(2, Math.min(4, sIdx), false, 'A', false, '');
  }
  if (sIdx <= 3) {
    return renderSharedLanguageSlideHTML(2, sIdx, false, sIdx === 1 ? 'C' : '', false, '');
  }
  if (sIdx >= 4 && sIdx <= 10) {
    const pTitles = {
      4: 'Escuchemos el audio y observemos la tabla del recreo.',
      5: 'P1 · ¿Qué actividad realiza 1.° grado en el Salón de Clases?',
      6: 'P2 · ¿En qué lugar juega 3.° grado durante el recreo?',
      7: 'P3 · ¿Qué grado realiza juegos de mesa en el Salón de Clases?',
      8: 'P4 · ¿Qué actividad se realiza en la Cancha para 2.° grado?',
      9: 'P5 · ¿En qué columna ubicamos el lugar de juego?',
      10: 'P6 · Conclusión sobre la lectura de filas y columnas'
    };
    return `
      <div class="space-y-3 text-xs">
        <div class="text-sm font-extrabold text-slate-900">${pTitles[sIdx] || pTitles[4]}</div>
        <div class="rounded-2xl border border-amber-300 bg-[#FFFBEB] p-3.5 space-y-2">
          <div class="text-center font-extrabold text-[#1D4ED8] text-sm">¿Dónde jugamos en el recreo?</div>
          <div class="overflow-x-auto">
            <table class="w-full text-center border-collapse text-[11px] bg-white rounded-xl overflow-hidden">
              <thead>
                <tr class="bg-[#FDE68A] font-extrabold text-slate-900">
                  <th class="p-2 border border-amber-300">Grado</th>
                  <th class="p-2 border border-amber-300 bg-[#FED7AA]">Patio</th>
                  <th class="p-2 border border-amber-300 bg-[#FED7AA]">Cancha</th>
                  <th class="p-2 border border-amber-300 bg-[#FED7AA]">Salón de Clases</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td class="p-2 border border-amber-200 font-bold bg-amber-50">1.° grado</td>
                  <td class="p-2 border border-amber-200">Saltar la cuerda</td>
                  <td class="p-2 border border-amber-200">Jugar fútbol</td>
                  <td class="p-2 border border-amber-200 font-semibold text-[#1D4ED8]">Juegos de mesa</td>
                </tr>
                <tr>
                  <td class="p-2 border border-amber-200 font-bold bg-amber-50">2.° grado</td>
                  <td class="p-2 border border-amber-200">Jugar al escondite</td>
                  <td class="p-2 border border-amber-200">Jugar baloncesto</td>
                  <td class="p-2 border border-amber-200">Dibujar y colorear</td>
                </tr>
                <tr>
                  <td class="p-2 border border-amber-200 font-bold bg-amber-50">3.° grado</td>
                  <td class="p-2 border border-amber-200">Carreras de relevos</td>
                  <td class="p-2 border border-amber-200">Jugar voleibol</td>
                  <td class="p-2 border border-amber-200">Leer cuentos</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }
  const rTitle = sIdx === 11 ? 'Descubre el mensaje' : `Refuerzo posterior · P${sIdx - 11}`;
  return `
    <div class="space-y-3 text-xs">
      <div class="text-sm font-extrabold text-slate-900">${rTitle}</div>
      <div class="p-4 rounded-2xl border border-slate-200 bg-[#FAFAFA] space-y-2.5 text-slate-800">
        <p>Cruza la fila del horario con la columna del día para identificar la actividad correcta y completar el mensaje final.</p>
        <div class="p-3 rounded-xl bg-white border border-slate-200 flex items-center gap-2">
          <span class="text-slate-400 font-bold">[</span>
          <span class="px-3.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 font-extrabold text-emerald-800">Tabla de doble entrada completada</span>
          <span class="text-slate-400 font-bold">]</span>
        </div>
      </div>
    </div>
  `;
}

// =================================================================================================
// RENDERIZADOR PRINCIPAL DE M5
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
  const isDualNow = m5IsDualPaneNow();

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

  // Barra de pestañas + URL exactamente al mismo nivel vertical en Docente y Estudiante
  const renderAlignedBrowserChrome = (tabsArr, activeTabId, urlStr, isStudent, onSwitchFn, onCloseFn, onNewFn) => `
    <div class="bg-[#DFE1E5] px-2 pt-1.5 flex items-end gap-1 border-b border-slate-300 shrink-0 text-[10.5px] select-none h-[31px]">
      ${tabsArr.map(t => `
        <div onclick="${onSwitchFn}('${t.id}')"
             class="px-3 py-1 rounded-t-lg flex items-center gap-1.5 max-w-[180px] transition cursor-pointer ${activeTabId === t.id ? 'bg-[#E8EAED] text-slate-900 font-bold shadow-2xs' : 'bg-[#CFD3D9] hover:bg-white/70 text-slate-700 font-medium'}">
          <span class="w-3.5 h-3.5 rounded ${t.iconBg} text-white text-[8px] flex items-center justify-center shrink-0">${t.icon}</span>
          <span class="truncate">${t.label}</span>
          ${t.closable ? `<button type="button" onclick="event.stopPropagation(); ${onCloseFn}()" class="text-slate-400 hover:text-slate-800 text-xs leading-none ml-0.5 cursor-pointer">×</button>` : ''}
        </div>
      `).join('')}
      ${onNewFn ? `<button type="button" onclick="${onNewFn}()" title="Nueva pestaña (+)" class="w-6 h-6 mb-0.5 rounded-full hover:bg-slate-300/80 text-slate-700 font-bold text-sm flex items-center justify-center transition cursor-pointer shrink-0">+</button>` : ''}
    </div>
    ${renderDualPaneBrowserAddressBarHTML(urlStr, isStudent)}
  `;

  const renderM5GenuineStudentWindow = () => {
    const stuTabs = [
      { id: 'aidt', label: 'Global AIDT', icon: '✦', iconBg: 'bg-[#0B0F17]', closable: false }
    ];
    if (m3SimState.stuHasNewTab) {
      stuTabs.push({ id: 'new_tab', label: 'Nueva pestaña', icon: 'G', iconBg: 'bg-[#2563EB]', closable: true });
    }

    return `
      <div class="xl:col-span-6 min-w-0 flex flex-col h-full overflow-hidden rounded-xl border border-slate-300 shadow-sm bg-white relative">
        <div class="px-3 py-1.5 bg-[#064E3B] text-white text-[10.5px] font-bold flex items-center justify-between shrink-0 h-[28px]">
          <span><i class="fa-solid fa-user-graduate text-[#34D399] mr-1.5"></i>Vista de estudiante</span>
          <span class="text-emerald-200 font-mono">Carlos Hernández (CH)</span>
        </div>
        ${renderAlignedBrowserChrome(stuTabs, m3SimState.stuBrowserTab || 'aidt', getStudentIndependentBrowserUrl(), true, 'm5HandleStuSwitchTab', 'm5HandleStuCloseNewTab', 'm5HandleStuOpenNewTab')}
        ${st.syncOn ? `
          <div class="py-1 px-3 bg-[#16A34A] text-white text-[10.5px] font-bold text-center flex items-center justify-center gap-1.5 shrink-0">
            <i class="fa-solid fa-rotate text-[9px]"></i>
            <span>Modo de clase sincronizada</span>
          </div>
        ` : ''}
        <div class="flex-1 flex flex-col overflow-hidden" style="zoom: 0.74;">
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
          { num: 1, stage: 'Repaso y anticipación', title: 'T1 · Comparemos recipientes', score: '6 / 10' },
          { num: 2, stage: 'Repaso y anticipación', title: 'T2 · El litro como unidad', score: '6 / 10' },
          { num: 3, stage: 'Repaso y anticipación', title: 'T5 · Medimos líquidos', score: '6 / 10' },
          { num: 4, stage: 'Repaso y anticipación', title: 'T6 · Capacidad total', score: '5 / 10' },
          { num: 5, stage: 'Repaso y anticipación', title: 'T14 · Problemas de litro', score: '4 / 10' },
          { num: 6, stage: 'Repaso y anticipación', title: 'T15 · Consolidación', score: '4 / 10' }
        ]
      : [
          { num: 1, stage: 'Repaso y anticipación', title: 'Detectives de información', score: '6 / 10' },
          { num: 2, stage: 'Comprensión', title: '¡Entendamos las tablas! (1)', score: '6 / 10' },
          { num: 3, stage: 'Comprensión', title: '¡Entendamos las tablas! (2)', score: '6 / 10' },
          { num: 4, stage: 'Ejercitación modelada y guiada', title: 'La tabla del recreo', score: '6 / 10' },
          { num: 5, stage: 'Ejercitación modelada y guiada', title: 'P1', score: '6 / 10' },
          { num: 6, stage: 'Ejercitación modelada y guiada', title: 'P2', score: '6 / 10' },
          { num: 7, stage: 'Ejercitación modelada y guiada', title: 'P3', score: '6 / 10' },
          { num: 8, stage: 'Ejercitación modelada y guiada', title: 'P4', score: '6 / 10' },
          { num: 9, stage: 'Ejercitación modelada y guiada', title: 'P5', score: '6 / 10' },
          { num: 10, stage: 'Ejercitación modelada y guiada', title: 'P6', score: '5 / 10' },
          { num: 11, stage: 'Refuerzo posterior', title: 'Descubre el mensaje', score: '5 / 10' },
          { num: 12, stage: 'Refuerzo posterior', title: 'P1', score: '5 / 10' },
          { num: 13, stage: 'Refuerzo posterior', title: 'P2', score: '4 / 10' },
          { num: 14, stage: 'Refuerzo posterior', title: 'P3', score: '3 / 10' }
        ];
    const curSlideMeta = slidesCatalog.find(x => x.num === sIdx) || slidesCatalog[0];
    const slideContentHTML = renderM5ModeClassCenterActivityHTML(sIdx, isMathDoc);

    const stu1Green = st.stuEnteredClass2Active && !m3SimState.stuLoggedOut && m3SimState.stuBrowserTab !== 'new_tab';
    const stu1Orange = st.stuEnteredClass2Active && !m3SimState.stuLoggedOut && m3SimState.stuBrowserTab === 'new_tab';
    const stu1Dot = stu1Orange ? 'bg-[#F97316]' : (stu1Green ? 'bg-[#10B981]' : 'bg-[#EF4444]');
    const stu1State = (stu1Green || stu1Orange)
      ? '<span class="inline-flex items-center gap-1 text-[#2563EB] font-semibold text-[9.5px]"><span class="w-2 h-2 rounded-full border border-dashed border-[#10B981]"></span>En curso</span>'
      : '';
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

    const zoomScaleMap = { 100: 1, 125: 1.08, 150: 1.15, 75: 0.88 };
    const curZoomScale = zoomScaleMap[st.zoomLevel] || 1;
    const curWbStrokes = (st.wbObjectsBySlide && st.wbObjectsBySlide[String(sIdx)]) || [];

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

              <button type="button" onclick="m5HandleToggleRefDrawer()" title="Material de referencia"
                      class="w-8 h-8 rounded-lg flex items-center justify-center transition cursor-pointer ${st.refDrawerOpen ? 'bg-white text-slate-900 ring-2 ring-[#10B981]' : 'bg-white/10 hover:bg-white/20 text-slate-200'}">
                <i class="fa-solid fa-puzzle-piece text-xs"></i>
              </button>

              <div class="h-4 w-px bg-slate-700 mx-0.5"></div>

              <button type="button" onclick="m5HandleToggleFullscreen()" title="Pantalla completa"
                      class="w-8 h-8 rounded-lg flex items-center justify-center transition cursor-pointer bg-white/10 hover:bg-white/20 text-slate-200">
                <i class="fa-solid fa-expand text-xs"></i>
              </button>

              <button type="button" onclick="m5HandleCycleZoom()" title="Zoom (${st.zoomLevel}%)"
                      class="${showSplitStudent ? 'w-8 h-8 justify-center' : 'px-2.5 py-1.5 gap-1'} rounded-lg font-mono font-bold flex items-center transition cursor-pointer ${st.zoomLevel !== 100 ? 'bg-white text-slate-900 ring-2 ring-[#10B981]' : 'bg-white/10 hover:bg-white/20 text-slate-200'}">
                <i class="fa-solid fa-magnifying-glass-plus text-xs"></i>
                <span class="${showSplitStudent ? 'hidden' : ''}">${st.zoomLevel}%</span>
              </button>

              <button type="button" onclick="m5HandleOpenRollCall()" title="Pasar lista"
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

        <div class="flex-1 flex relative overflow-hidden" style="${showSplitStudent ? 'zoom: 0.84;' : ''}">
          ${!st.fullscreenOn && !st.detailPanelOpen && !st.refDrawerOpen ? `
            <div class="w-[175px] shrink-0 bg-[#1E232D] text-white p-2 space-y-2 border-r border-slate-700 overflow-y-auto custom-scroll">
              <div class="text-[9.5px] text-slate-400">${isMathDoc ? 'Clase de Matemática 6° grado' : 'Clase de Lenguaje 6° grado'}</div>
              <div class="text-[10.5px] font-bold leading-snug">${isMathDoc ? '(2) 2.8.2.2 Conozcamos el litro...' : '(2) Las tablas de doble entrada'}</div>
              <div class="space-y-1.5 pt-1">
                ${slidesCatalog.map((sl, idx) => {
                  const prevStage = idx > 0 ? slidesCatalog[idx - 1].stage : '';
                  return `
                    <div class="space-y-1">
                      ${sl.stage !== prevStage ? `<div class="text-[9.5px] text-emerald-400 font-bold pt-1">● ${sl.stage}</div>` : ''}
                      <div onclick="m5HandleSelectSlide(${sl.num})"
                           class="p-1.5 rounded-lg border-2 transition cursor-pointer ${sIdx === sl.num ? 'border-[#3B82F6] bg-white text-slate-900 shadow-sm' : 'border-slate-700 bg-white/95 text-slate-700 opacity-85 hover:opacity-100'}">
                        <div class="flex items-center justify-between text-[8.5px] font-bold mb-1">
                          <span>${sl.num}</span>
                          <span class="px-1 py-0.2 rounded bg-blue-50 text-[#2563EB] font-mono">👥 ${sl.score}</span>
                        </div>
                        ${renderM5MiniThumb(sl.num, isMathDoc)}
                        <div class="text-[9px] font-extrabold mt-1 truncate">${sl.title}</div>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          ` : ''}

          <div class="flex-1 min-w-0 p-4 sm:p-5 bg-white relative flex flex-col justify-between overflow-y-auto custom-scroll">
            <div class="max-w-[780px] w-full mx-auto flex-1 flex flex-col justify-between space-y-3">
              ${st.wbOn && !st.fullscreenOn ? `
                <div class="mx-auto mb-1 px-3 py-1.5 rounded-2xl bg-white border border-slate-200 shadow-lg flex flex-wrap items-center gap-1.5 z-20 text-xs">
                  <button type="button" onclick="m5IsolatedState.wbTool='pencil'; rerenderM5()" class="px-2 py-1 rounded-lg cursor-pointer ${st.wbTool==='pencil'?'bg-slate-900 text-white':'text-slate-600 hover:bg-slate-100'}"><i class="fa-solid fa-pencil"></i></button>
                  <button type="button" onclick="m5IsolatedState.wbTool='eraser'; rerenderM5()" class="px-2 py-1 rounded-lg cursor-pointer ${st.wbTool==='eraser'?'bg-slate-900 text-white':'text-slate-600 hover:bg-slate-100'}"><i class="fa-solid fa-eraser"></i></button>
                  <div class="h-4 w-px bg-slate-200"></div>
                  ${['#0F172A','#2563EB','#10B981','#FACC15','#EF4444'].map(col => `
                    <button type="button" onclick="m5IsolatedState.wbColor='${col}'; rerenderM5()"
                            class="w-4 h-4 rounded-full cursor-pointer ${st.wbColor===col?'ring-2 ring-offset-1 ring-slate-900':''}" style="background:${col};"></button>
                  `).join('')}
                  <button type="button" onclick="m5IsolatedState.wbObjectsBySlide['${sIdx}']=[]; rerenderM5()" class="px-2 py-0.5 rounded bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-600 font-bold text-[10px] cursor-pointer">Limpiar</button>
                </div>
              ` : ''}

              <div class="space-y-3 relative ${st.wbOn && !st.fullscreenOn ? 'rounded-2xl border-2 border-[#3B82F6] p-3' : ''}" style="transform: scale(${curZoomScale}); transform-origin: top;">
                <div class="flex items-center justify-between text-xs text-slate-400">
                  <span class="font-bold text-slate-500">${curSlideMeta.stage} / ${curSlideMeta.title}</span>
                </div>
                ${slideContentHTML}
                ${(st.wbOn || curWbStrokes.length > 0) ? `
                  <canvas id="m5TeacherWhiteboardCanvas" class="absolute inset-0 w-full h-full z-10 ${st.wbOn ? 'cursor-crosshair' : 'pointer-events-none'}"></canvas>
                ` : ''}
              </div>

              <div class="pt-4 flex items-center justify-between text-[11px] text-slate-400 shrink-0">
                <span>🏷️ ${isMathDoc ? '(2) 2.8.2.2 Conozcamos el litro...' : '(2) Las tablas de doble entrada'}</span>
                <span class="px-4 py-1.5 rounded-xl bg-slate-200 text-slate-500 font-bold">Ver resultados</span>
              </div>
            </div>
          </div>

          ${!st.fullscreenOn && st.refDrawerOpen ? `
            <div class="w-[235px] shrink-0 bg-white border-l border-slate-200 p-3 flex flex-col justify-between overflow-hidden text-xs">
              <div class="space-y-2 overflow-y-auto custom-scroll flex-1">
                <div class="flex items-center justify-between border-b border-slate-200 pb-1.5">
                  <span class="font-extrabold text-[#2563EB]">Mi material</span>
                  <button type="button" onclick="m5IsolatedState.refDrawerOpen=false; rerenderM5()" class="text-slate-400 hover:text-slate-800 cursor-pointer">×</button>
                </div>
                ${(st.refItems || []).length === 0 ? `
                  <div class="py-8 text-center text-[11px] text-slate-400">No hay materiales registrados en esta actividad.</div>
                ` : (st.refItems || []).map((it, i) => `
                  <div class="p-2.5 rounded-xl border border-slate-200 bg-slate-50 space-y-1">
                    <div class="flex items-center justify-between">
                      <span class="font-bold text-slate-900 truncate">${it.title}</span>
                      <button type="button" onclick="m5IsolatedState.refItems.splice(${i},1); rerenderM5()" class="text-rose-500 text-[10px] font-bold cursor-pointer">Eliminar</button>
                    </div>
                    <p class="text-[10.5px] text-slate-600">${it.body}</p>
                  </div>
                `).join('')}
              </div>
              <div class="pt-2 border-t border-slate-100 space-y-1.5 shrink-0">
                <input type="text" value="${st.refTitleDraft || ''}" oninput="m5IsolatedState.refTitleDraft=this.value" placeholder="Título del material..." class="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-[11px]">
                <input type="text" value="${st.refBodyDraft || ''}" oninput="m5IsolatedState.refBodyDraft=this.value" placeholder="Nota o enlace..." class="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-[11px]">
                <button type="button" onclick="if((m5IsolatedState.refTitleDraft||'').trim()){m5IsolatedState.refItems.push({title:m5IsolatedState.refTitleDraft.trim(), body:(m5IsolatedState.refBodyDraft||'Material de apoyo').trim()}); m5IsolatedState.refTitleDraft=''; m5IsolatedState.refBodyDraft=''; rerenderM5();}"
                        class="w-full py-1.5 rounded-lg bg-[#181C24] hover:bg-[#2563EB] text-white font-bold text-[11px] cursor-pointer">Guardar material</button>
              </div>
            </div>
          ` : ''}

          ${!st.fullscreenOn && !st.refDrawerOpen && st.detailPanelOpen ? `
            <div class="w-[235px] shrink-0 bg-white border-l border-slate-200 p-3 flex flex-col overflow-hidden">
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
                  <div title="${sr.fullName}" class="py-1.5 px-1.5 grid grid-cols-12 items-center rounded-lg transition ${sr.n === 1 ? (stu1Orange ? 'bg-orange-50' : (stu1Green ? 'bg-emerald-50/70' : 'bg-rose-50/70')) : 'hover:bg-slate-50'}">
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
      const docTabs = [
        { id: 'portal', label: 'Global AIDT', icon: '✦', iconBg: 'bg-[#0B0F17]', closable: false },
        { id: 'modo_clase', label: 'Modo Clase', icon: '▣', iconBg: 'bg-[#181C24]', closable: false }
      ];
      viewportHTML = `
        <div class="grid grid-cols-1 xl:grid-cols-12 gap-2.5 bg-slate-200/80 p-2 flex-1 h-full overflow-hidden">
          <div class="xl:col-span-6 min-w-0 flex flex-col h-full overflow-hidden rounded-xl border border-slate-300 shadow-sm bg-white">
            <div class="px-3 py-1.5 bg-[#0B0F17] text-white text-[10.5px] font-bold flex items-center justify-between shrink-0 h-[28px]">
              <span><i class="fa-solid fa-chalkboard-user text-[#60A5FA] mr-1.5"></i>Vista de docente</span>
              <span class="text-slate-400 font-mono">Profesor Oficial</span>
            </div>
            ${renderAlignedBrowserChrome(docTabs, 'modo_clase', `https://aidt.app/class-room/${curClassId}/live-mode`, false, 'm5HandleSwitchDocBrowserTab', '', '')}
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
      const docTabs = [
        { id: 'portal', label: 'Global AIDT', icon: '✦', iconBg: 'bg-[#0B0F17]', closable: false }
      ];
      viewportHTML = `
        <div class="grid grid-cols-1 xl:grid-cols-12 gap-2.5 bg-slate-200/80 p-2 flex-1 h-full overflow-hidden">
          <div class="xl:col-span-6 min-w-0 flex flex-col h-full overflow-hidden rounded-xl border border-slate-300 shadow-sm bg-white">
            <div class="px-3 py-1.5 bg-[#0B0F17] text-white text-[10.5px] font-bold flex items-center justify-between shrink-0 h-[28px]">
              <span><i class="fa-solid fa-chalkboard-user text-[#60A5FA] mr-1.5"></i>Vista de docente</span>
              <span class="text-slate-400 font-mono">Profesor Oficial</span>
            </div>
            ${renderAlignedBrowserChrome(docTabs, 'portal', `https://aidt.app/class-room/${curClassId}/progress`, false, 'm5HandleSwitchDocBrowserTab', '', '')}
            <div class="flex-1 flex flex-col overflow-hidden" style="zoom: 0.84;">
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
  requestAnimationFrame(() => {
    initM5TeacherWhiteboardCanvas();
    if (typeof m3SimState !== 'undefined' && m3SimState && m3SimState.stuWhiteboardOpen && typeof initM3StudentWhiteboardCanvas === 'function') {
      initM3StudentWhiteboardCanvas();
    }
  });
}

// =================================================================================================
// PIZARRA INTERACTIVA DE M5 (TRAZO LIBRE Y BORRADOR)
// =================================================================================================
function initM5TeacherWhiteboardCanvas() {
  const canvas = document.getElementById('m5TeacherWhiteboardCanvas');
  if (!canvas) return;
  const st = ensureM5IsolatedState();
  const sKey = String(st.selectedSlide || 1);
  if (!st.wbObjectsBySlide) st.wbObjectsBySlide = {};
  if (!Array.isArray(st.wbObjectsBySlide[sKey])) st.wbObjectsBySlide[sKey] = [];
  const strokes = st.wbObjectsBySlide[sKey];

  const rect = canvas.getBoundingClientRect();
  canvas.width = Math.max(10, Math.round(rect.width));
  canvas.height = Math.max(10, Math.round(rect.height));

  const redraw = () => {
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    strokes.forEach(obj => {
      if (!obj || !obj.points || obj.points.length === 0) return;
      ctx.beginPath();
      ctx.strokeStyle = obj.color || '#0F172A';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.moveTo(obj.points[0].x, obj.points[0].y);
      for (let i = 1; i < obj.points.length; i++) ctx.lineTo(obj.points[i].x, obj.points[i].y);
      ctx.stroke();
    });
  };
  redraw();

  if (!st.wbOn) return;
  let drawing = false;
  let curStroke = null;
  canvas.onpointerdown = (e) => {
    const r = canvas.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    if (st.wbTool === 'eraser') {
      strokes.pop();
      redraw();
      return;
    }
    drawing = true;
    curStroke = { color: st.wbColor || '#0F172A', points: [{ x, y }] };
    strokes.push(curStroke);
    redraw();
  };
  canvas.onpointermove = (e) => {
    if (!drawing || !curStroke) return;
    const r = canvas.getBoundingClientRect();
    curStroke.points.push({ x: e.clientX - r.left, y: e.clientY - r.top });
    redraw();
  };
  canvas.onpointerup = () => { drawing = false; curStroke = null; };
}

// =================================================================================================
// MANEJADORES Y HOOKS DE LA PRÁCTICA 5 (M5 — GUIADO + EXPLORACIÓN LIBRE AL 100%)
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
  } else {
    st.inClassMode = true;
  }
  rerenderM5();
}

function m5HandleSelectSlide(slNum) {
  const st = ensureM5IsolatedState();
  if (!isPracticeAt100('M5')) {
    showSimMistakeToast(getM5WrongActionToast());
    return;
  }
  st.selectedSlide = slNum;
  if (st.syncOn && typeof m3SimState !== 'undefined' && m3SimState) {
    m3SimState.stuSlideIdx = slNum;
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
  if (st.syncOn && typeof m3SimState !== 'undefined' && m3SimState) {
    m3SimState.stuView = 'aprender';
    m3SimState.stuSlideIdx = st.selectedSlide || 1;
  }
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

function m5HandleToggleRefDrawer() {
  const st = ensureM5IsolatedState();
  if (!isPracticeAt100('M5')) {
    showSimMistakeToast(getM5WrongActionToast());
    return;
  }
  st.refDrawerOpen = !st.refDrawerOpen;
  if (st.refDrawerOpen) st.detailPanelOpen = false;
  rerenderM5();
}

function m5HandleToggleFullscreen() {
  const st = ensureM5IsolatedState();
  if (!isPracticeAt100('M5')) {
    showSimMistakeToast(getM5WrongActionToast());
    return;
  }
  st.fullscreenOn = !st.fullscreenOn;
  rerenderM5();
}

function m5HandleCycleZoom() {
  const st = ensureM5IsolatedState();
  if (!isPracticeAt100('M5')) {
    showSimMistakeToast(getM5WrongActionToast());
    return;
  }
  const order = [100, 125, 150, 75];
  const next = order[(order.indexOf(st.zoomLevel || 100) + 1) % order.length];
  st.zoomLevel = next;
  rerenderM5();
}

function m5HandleOpenRollCall() {
  if (!isPracticeAt100('M5')) {
    showSimMistakeToast(getM5WrongActionToast());
    return;
  }
  m2SimState.rtRollCallModalOpen = true;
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
  m2SimState.aiToastVisible = false;
  if (!isPracticeAt100('M5')) {
    if (st.step <= 5) {
      if (st.step === 4 && key === 'realtime') {
        clearSimMistakeToast();
        st.activeNav = 'realtime';
        m2SimState.activeNav = 'realtime';
        m2SimState.realtimeLessonNum = 2;
        st.step = 5;
        rerenderM5();
        return;
      }
      if (st.step === 4 && key === 'lista_clases') {
        clearSimMistakeToast();
        st.activeNav = 'lista_clases';
        m2SimState.activeNav = 'lista_clases';
        rerenderM5();
        return;
      }
      showSimMistakeToast(getM5WrongActionToast());
      return;
    }
    const stg = getM5ActiveStageIndex();
    if (key === 'progreso' && stg !== 12) {
      showSimMistakeToast(getM5WrongActionToast());
      return;
    }
    if (key !== 'progreso' && key !== 'realtime') {
      showSimMistakeToast(getM5WrongActionToast());
      return;
    }
  }
  clearSimMistakeToast();
  st.activeNav = key;
  m2SimState.activeNav = key;
  if (key === 'realtime') {
    m2SimState.realtimeLessonNum = 2;
  }
  rerenderM5();
}

window.__aidtModuleRenderers['M5'] = renderM5MonitoringMetricsSimulator;
window.__aidtModuleHooks['M5'] = {
  enableClassModeBtn: true,
  keepTopBrowserTabs: () => {
    const st = ensureM5IsolatedState();
    return st.step >= 6 && st.inClassMode && !st.fullscreenOn && !m5IsDualPaneNow();
  },
  isDualPaneActive: () => m5IsDualPaneNow(),
  onHoyStartClass: () => m5HandleStartTodayClass(),
  onEnterClassMode: () => m5HandleOpenModeClassModal(),
  onOpenRealtimeLesson: (lessonNum) => {
    const st = ensureM5IsolatedState();
    if (!isPracticeAt100('M5') && st.step === 4) {
      if (Number(lessonNum) !== 2) {
        showSimMistakeToast('Selecciona la clase del día «(2) Las tablas de doble entrada».');
        return false;
      }
      clearSimMistakeToast();
      m2SimState.realtimeLessonNum = 2;
      m2SimState.realtimeSlideIdx = 1;
      st.activeNav = 'realtime';
      m2SimState.activeNav = 'realtime';
      st.step = 5;
      return true;
    }
    return true;
  },
  onResumenStudentClick: (stuId, stageKey) => {
    const st = ensureM5IsolatedState();
    if (!isPracticeAt100('M5')) {
      if (stageKey && stageKey !== 's1') {
        showSimMistakeToast('Ubica «Resumen de aprendizaje» en la etapa correspondiente.');
        return false;
      }
      if (stuId !== 'escobar') {
        showSimMistakeToast('Observa las respuestas incorrectas en el resumen de aprendizaje.');
        return false;
      }
    }
    clearSimMistakeToast();
    st.valeriaSelectedInResumen = true;
    return true;
  },
  onAiTaskSubmitted: () => {
    const st = ensureM5IsolatedState();
    clearSimMistakeToast();
    st.aiPersonalizedSent = true;
    st.splitAfterAiSend = true;
    m3SimState.stuLoggedOut = false;
    m3SimState.stuAuthStep = 0;
    m3SimState.stuInListaAulas = true;
    m3SimState.stuYear = '2026';
    m3SimState.stuBrowserTab = 'aidt';
    m3SimState.stuHasNewTab = false;
    m3SimState.stuView = 'lista_clases';
  },
  onStudentTaskClick: (isAssignedAiTask) => {
    const st = ensureM5IsolatedState();
    if (!isPracticeAt100('M5') && st.aiPersonalizedSent && !st.stuClickedAssignedTask) {
      if (!isAssignedAiTask) {
        showSimMistakeToast('Revisa la lista de tareas en la vista de estudiante y haz clic en la tarea con fecha asignada.');
        return false;
      }
      clearSimMistakeToast();
      st.stuClickedAssignedTask = true;
      st.splitAfterAiSend = false;
      m2SimState.activeNav = 'progreso';
      st.activeNav = 'progreso';
      m2SimState.progressStudentFilter = 'Toda la clase';
    }
    return true;
  },
  onStudentSelectLesson: (lessonNum) => {
    if (!isPracticeAt100('M5') && Number(lessonNum) !== 2) {
      showSimMistakeToast('Ingresa únicamente a la clase «(2) Las tablas de doble entrada».');
      return false;
    }
    clearSimMistakeToast();
    return true;
  },
  validateBeforeAiSubmit: () => {
    if (isPracticeAt100('M5')) return true;
    if (m2SimState.aiTaskNoEndDate) {
      showSimMistakeToast('Desmarca «Sin fecha de finalización» y elige una fecha para enviar el aprendizaje personalizado.');
      return false;
    }
    const isDefaultStart = (m2SimState.aiTaskStartDate === '2026-11-29' && !m2SimState.aiDateChangedByUser && !(m2SimState.aiTaskEndDate || '').trim());
    if (isDefaultStart) {
      showSimMistakeToast('Elige una nueva fecha antes de presionar «Enviar aprendizaje personalizado».');
      return false;
    }
    clearSimMistakeToast();
    return true;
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
