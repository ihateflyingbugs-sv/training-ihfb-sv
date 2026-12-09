// =================================================================================================
// CONFIGURACIÓN EDITABLE DE ADMINISTRADOR — PRÁCTICA 7 (M7)
// Plan (34) · Supervisión y seguimiento · 100% Aislada (`m7Store`)
// =================================================================================================
window.__aidtPracticeConfigs = window.__aidtPracticeConfigs || {};
window.__aidtPracticeConfigs.M7 = {
  id: 'M7',
  title: 'Supervisión y seguimiento',
  steps: [
    { id: 1, role: 'docente', instruccion: 'Inicia sesión en el portal de supervisor.', revisionDefault: 'Utiliza el método de inicio de sesión recomendado.', isDone: () => m7IsolatedState.step > 1 },
    { id: 2, role: 'docente', instruccion: 'Elige la cuenta institucional.', revisionDefault: 'Selecciona tu cuenta institucional registrada para continuar.', isDone: () => m7IsolatedState.step > 2 },
    { id: 3, role: 'docente', instruccion: 'En «Gestión diaria», revisa los indicadores generales de la fecha en las pestañas «Escuelas en operación» y «Estado de aprendizaje».', revisionDefault: 'En «Gestión diaria», revisa primero las pestañas «Escuelas en operación» y «Estado de aprendizaje».', isDone: () => m7IsolatedState.step >= 3 && m7IsolatedState.visitedAprendizajeTab },
    { id: 4, role: 'docente', instruccion: 'Selecciona «Gestión de implementación» en el menú lateral izquierdo para consultar las estadísticas acumuladas.', revisionDefault: 'Selecciona «Gestión de implementación» en el menú lateral izquierdo.', isDone: () => m7IsolatedState.step >= 3 && m7IsolatedState.visitedImpl },
    { id: 5, role: 'docente', instruccion: 'Regresa a «Gestión diaria», busca el centro educativo «CEIP Rosalía de Castro» (código «10011») en «Detalle por escuela» e ingresa a él.', revisionDefault: 'Busca y selecciona únicamente el centro educativo «CEIP Rosalía de Castro» (código «10011»).', isDone: () => m7IsolatedState.step >= 3 && m7IsolatedState.selectedSchool === '10011' },
    { id: 6, role: 'docente', instruccion: 'Revisa el «Estado de la escuela» y busca el grupo «3A Clase de Lenguaje» en el buscador «Buscar clase».', revisionDefault: 'En el buscador «Buscar clase», escribe «3A Clase de Lenguaje».', isDone: () => m7IsolatedState.step >= 3 && m7IsolatedState.searchedGroup3A },
    { id: 7, role: 'docente', instruccion: 'Ingresa al grupo «3A Clase de Lenguaje» para verificar los datos de docentes y estudiantes y haz clic sobre el nombre «Gil Torres, Elena».', revisionDefault: 'Ingresa únicamente al grupo «3A Clase de Lenguaje» y haz clic sobre «Gil Torres, Elena».', isDone: () => m7IsolatedState.step >= 3 && m7IsolatedState.selectedGroup === '3A' && m7IsolatedState.clickedElenaInList },
    { id: 8, role: 'docente', instruccion: 'Haz clic en «Panel» en el menú lateral izquierdo para ingresar al tablero del grupo.', revisionDefault: 'Haz clic en «Panel» en el menú lateral izquierdo para ingresar al tablero del grupo.', isDone: () => m7IsolatedState.step >= 3 && m7IsolatedState.inGroupPanel },
    { id: 9, role: 'docente', instruccion: 'Despliega el menú superior «Toda la clase» y selecciona a «Gil Torres, Elena» para visualizar su desempeño individual.', revisionDefault: 'Despliega el menú «Toda la clase» y selecciona a «Gil Torres, Elena».', isDone: () => m7IsolatedState.step >= 3 && m7IsolatedState.inspectedElena },
    { id: 10, role: 'cierre', instruccion: 'Haz clic en «Finalizar práctica».', revisionDefault: 'Haz clic en el botón «Finalizar práctica» para registrar tu avance.', isDone: () => isPracticeAt100('M7') }
  ]
};

function createInitialM7IsolatedState() {
  return {
    step: 1,
    navTab: 'diaria',
    diariaSubTab: 'escuelas',
    visitedAprendizajeTab: false,
    visitedImpl: false,
    searchQuery: '',
    selectedSchool: null,
    classSearch: '',
    searchedGroup3A: false,
    selectedGroup: null,
    clickedElenaInList: false,
    inGroupPanel: false,
    panelStudent: 'Toda la clase',
    inspectedElena: false
  };
}

const m7Store = (window.AIDT_SCENES && window.AIDT_SCENES.createIsolatedPracticeStore)
  ? window.AIDT_SCENES.createIsolatedPracticeStore('M7', createInitialM7IsolatedState)
  : { get: () => (window.__m7FallbackState = window.__m7FallbackState || createInitialM7IsolatedState()), reset: () => (window.__m7FallbackState = createInitialM7IsolatedState()) };

let m7IsolatedState = m7Store.get();

function ensureM7IsolatedState() {
  m7IsolatedState = m7Store.get();
  return m7IsolatedState;
}

function getM7ActiveStageIndex() {
  const st = ensureM7IsolatedState();
  if (st.step === 1) return 1;
  if (st.step === 2) return 2;
  if (!st.visitedAprendizajeTab) return 3;
  if (!st.visitedImpl) return 4;
  if (st.selectedSchool !== '10011') return 5;
  if (!st.searchedGroup3A) return 6;
  if (!(st.selectedGroup === '3A' && st.clickedElenaInList)) return 7;
  if (!st.inGroupPanel) return 8;
  if (!st.inspectedElena) return 9;
  return 10;
}

function getM7WrongActionToast() {
  if (isPracticeAt100('M7')) return '';
  const st = ensureM7IsolatedState();
  const stg = getM7ActiveStageIndex();
  if (stg === 1) return 'Utiliza el método de inicio de sesión recomendado.';
  if (stg === 2) return 'Selecciona tu cuenta institucional registrada para continuar.';
  if (stg === 3) return 'En «Gestión diaria», revisa primero las pestañas «Escuelas en operación» y «Estado de aprendizaje».';
  if (stg === 4) return 'Selecciona «Gestión de implementación» en el menú lateral izquierdo.';
  if (stg === 5) return 'Busca y selecciona únicamente el centro educativo «CEIP Rosalía de Castro» (código «10011»).';
  if (stg === 6) return 'En el buscador «Buscar clase», escribe «3A Clase de Lenguaje».';
  if (stg === 7) return st.selectedGroup === '3A' ? 'En «Lista de estudiantes», haz clic sobre «Gil Torres, Elena».' : 'Ingresa únicamente al grupo «3A Clase de Lenguaje».';
  if (stg === 8) return 'Haz clic en «Panel» en el menú lateral izquierdo para ingresar al tablero del grupo.';
  if (stg === 9) return 'Despliega el menú «Toda la clase» y selecciona a «Gil Torres, Elena».';
  return 'Haz clic en el botón «Finalizar práctica» para registrar tu avance.';
}

function rerenderM7() {
  const vp = document.getElementById('practiceStudioViewport');
  if (vp) renderM7SupervisorSimulator(vp);
}

function renderM7SupervisorSimulator(container) {
  const st = ensureM7IsolatedState();
  const mod = ALL_MODULES_MASTER.find(m => m.id === 'M7');

  const completedCount = [
    st.step > 1,
    st.step > 2,
    st.visitedAprendizajeTab,
    st.visitedImpl,
    st.selectedSchool === '10011',
    st.searchedGroup3A,
    st.selectedGroup === '3A' && st.clickedElenaInList,
    st.inGroupPanel,
    st.inspectedElena
  ].filter(Boolean).length;
  const pct = isPracticeAt100('M7') ? 100 : Math.min(100, Math.round((completedCount / 9) * 100));

  const urlMap = {
    1: 'https://aidt.app',
    2: 'https://accounts.google.com/v3/signin/accountchooser',
    3: 'https://aidt.app/supervisor'
  };

  const schoolsList = [
    { code: '10002', name: 'CEIP Miguel de Cervantes', region: 'Madrid', cat: 'B1', status: 'En implementación', classes: 23, teachers: 30, students: 241, att: '84%', usage: '39%', dev: '20%' },
    { code: '10005', name: 'CEIP Federico García Lorca', region: 'Granada', cat: 'C2', status: 'Automatizada', classes: 42, teachers: 54, students: 449, att: '86%', usage: '75%', dev: '14%' },
    { code: '10011', name: 'CEIP Rosalía de Castro', region: 'A Coruña', cat: 'A1', status: 'Nueva', classes: 64, teachers: 86, students: 633, att: '86%', usage: '22%', dev: '19%' },
    { code: '10013', name: 'Colegio San José', region: 'Valladolid', cat: 'C1', status: 'Nueva', classes: 73, teachers: 91, students: 710, att: '81%', usage: '28%', dev: '15%' }
  ];

  let viewportHTML = '';
  if (st.step === 1) {
    viewportHTML = renderSharedAidtLoginScreen(
      'm7IsolatedState.step=2; clearSimMistakeToast(); rerenderM7()',
      'Utiliza el método de inicio de sesión recomendado.'
    );
  } else if (st.step === 2) {
    viewportHTML = renderSharedGoogleAccountChooser(
      'm7IsolatedState.step=3; clearSimMistakeToast(); rerenderM7()',
      'Selecciona tu cuenta institucional registrada para continuar.'
    );
  } else {
    const filteredSchools = schoolsList.filter(s =>
      !st.searchQuery.trim()
      || s.name.toLowerCase().includes(st.searchQuery.toLowerCase())
      || s.code.includes(st.searchQuery.trim())
    );

    let rightBodyHTML = '';
    if (st.inGroupPanel) {
      const isElena = st.panelStudent === 'Gil Torres, Elena';
      rightBodyHTML = `
        <div class="space-y-4">
          <div class="text-[11px] text-slate-400">Gestión diaria / Gestión de clases / CEIP Rosalía de Castro / <strong class="text-slate-800">3A Clase de Lenguaje</strong></div>
          <div class="flex items-center justify-between flex-wrap gap-2">
            <div class="flex items-center gap-3">
              <span class="w-9 h-9 rounded-xl bg-[#10B981] text-white flex items-center justify-center text-sm font-extrabold shadow-2xs"><i class="fa-solid fa-table-list"></i></span>
              <h4 class="text-lg font-extrabold text-slate-900">Tablero de Clase de Lenguaje</h4>
              <select onchange="m7HandleSelectPanelStudent(this.value)"
                      class="px-3.5 py-1.5 rounded-xl border-2 border-[#2563EB] bg-white text-xs font-bold text-[#1D4ED8] cursor-pointer">
                <option value="Toda la clase" ${!isElena ? 'selected' : ''}>Toda la clase</option>
                <option value="Hernández Aguilar, Carlos" ${st.panelStudent==='Hernández Aguilar, Carlos' ? 'selected' : ''}>Hernández Aguilar, Carlos</option>
                <option value="Gil Torres, Elena" ${isElena ? 'selected' : ''}>Gil Torres, Elena</option>
                <option value="Bonilla Castro, María Fernanda" ${st.panelStudent==='Bonilla Castro, María Fernanda' ? 'selected' : ''}>Bonilla Castro, María Fernanda</option>
                <option value="Escobar Mejía, Valeria Sofía" ${st.panelStudent==='Escobar Mejía, Valeria Sofía' ? 'selected' : ''}>Escobar Mejía, Valeria Sofía</option>
              </select>
            </div>
          </div>

          ${!isElena ? `
            <div class="grid grid-cols-1 md:grid-cols-12 gap-4 text-xs">
              <div class="md:col-span-5 space-y-3">
                <div class="grid grid-cols-2 gap-3">
                  <div class="p-4 rounded-2xl bg-white border border-slate-200"><div class="text-slate-500">No. de estudiantes</div><div class="text-2xl font-extrabold mt-1">10 <span class="text-xs font-semibold text-slate-500">Estudiante(s)</span></div></div>
                  <div class="p-4 rounded-2xl bg-white border border-slate-200"><div class="text-slate-500">Aciertos promedio</div><div class="text-2xl font-extrabold text-slate-900 mt-1">76.8<span class="text-sm">%</span></div></div>
                </div>
                <div class="p-4 rounded-2xl bg-white border border-slate-200"><div class="text-slate-500">Tasa de progreso de la clase</div><div class="text-2xl font-extrabold text-amber-500 mt-1">50%</div></div>
              </div>
              <div class="md:col-span-7 p-4 rounded-2xl bg-white border border-slate-200 flex flex-col justify-center">
                <div class="text-xs font-extrabold text-slate-900 mb-2">Progreso de los estudiantes</div>
                <div class="p-3 rounded-xl bg-blue-50/70 border border-blue-200 text-xs text-slate-700">
                  Despliega el menú superior <strong>Toda la clase</strong> y selecciona a <strong>Gil Torres, Elena</strong> para visualizar su desempeño individual.
                </div>
              </div>
            </div>
          ` : `
            <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch text-xs">
              <div class="md:col-span-4 p-5 rounded-2xl bg-white border border-slate-200 flex flex-col items-center justify-center text-center space-y-2">
                <div class="w-14 h-14 rounded-full bg-[#2563EB] text-white font-extrabold text-sm flex items-center justify-center shadow-2xs">Elena</div>
                <div class="text-base font-extrabold text-slate-900">Gil Torres, Elena</div>
                <div class="w-full pt-2 border-t border-slate-100 text-left">
                  <div class="text-[10.5px] text-slate-400">Aprendizaje reciente</div>
                  <div class="mt-1 p-2.5 rounded-xl bg-slate-50 border border-slate-200/80">
                    <div class="text-[10px] text-slate-400">Repaso / (2) Las tablas de doble entrada</div>
                    <div class="font-bold text-slate-800">Repaso y anticipación</div>
                  </div>
                </div>
              </div>
              <div class="md:col-span-8 grid grid-cols-2 gap-3">
                <div class="p-4 rounded-2xl bg-white border border-slate-200 space-y-1">
                  <div class="font-bold text-slate-800">Clases completadas</div>
                  <div class="text-[11px] text-slate-400">17 de 82 actividades de aprendizaje completadas</div>
                  <div class="text-2xl font-extrabold text-slate-900 pt-2">20.7<span class="text-sm">%</span></div>
                </div>
                <div class="p-4 rounded-2xl bg-white border border-slate-200 space-y-1">
                  <div class="font-bold text-slate-800">Promedio de tasa de respuestas correctas</div>
                  <div class="text-[11px] text-slate-400">Tasa promedio de respuestas correctas de 3 unidades estudiadas</div>
                  <div class="text-2xl font-extrabold text-slate-900 pt-2">54<span class="text-sm">%</span></div>
                </div>
                <div class="p-4 rounded-2xl bg-white border border-slate-200 space-y-1">
                  <div class="font-bold text-slate-800">Tasa de finalización de preguntas</div>
                  <div class="text-[11px] text-slate-400">12 de 52 problemas completados</div>
                  <div class="text-2xl font-extrabold text-slate-900 pt-2">23<span class="text-sm">%</span></div>
                </div>
                <div class="p-4 rounded-2xl bg-white border border-slate-200 space-y-1">
                  <div class="font-bold text-slate-800">Tasa de finalización de actividades</div>
                  <div class="text-[11px] text-slate-400">5 completadas de un total de 30 actividades</div>
                  <div class="text-2xl font-extrabold text-slate-900 pt-2">17<span class="text-sm">%</span></div>
                </div>
              </div>
            </div>
            <div class="p-4 rounded-2xl bg-white border border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div>
                <div class="font-bold text-slate-800">Tasa de adquisición</div>
                <div class="text-[11px] text-slate-400">De un total de 4 conocimientos, 0 adquiridos</div>
                <div class="text-2xl font-extrabold text-slate-900 pt-2">0<span class="text-sm">%</span></div>
              </div>
              <div>
                <div class="font-bold text-slate-800">Lista de conocimientos</div>
                <div class="text-[11px] text-slate-400">Adquisición completada 0 en total</div>
              </div>
              <div>
                <div class="font-bold text-slate-800">Lista por Fecha de aprendizaje</div>
                <div class="mt-2 inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-700 font-bold text-[10.5px]">
                  <span>Lectura - Narrador y punto de vista</span>
                  <span class="px-1.5 py-0.2 rounded bg-rose-600 text-white">2026-09-30</span>
                </div>
              </div>
            </div>
          `}
        </div>
      `;
    } else if (st.selectedGroup === '3A') {
      const groupStudents = [
        { id: 'diaz', name: 'Díaz García, Julia', code: '10110668@aidt.app', att: '○', usage: '×', dev: '○' },
        { id: 'dominguez', name: 'Domínguez Navarro, Mateo', code: '11089384@aidt.app', att: '○', usage: '×', dev: '×' },
        { id: 'fernandez_e', name: 'Fernández Pérez, Elena', code: '10446574@aidt.app', att: '×', usage: '×', dev: '×' },
        { id: 'gil', name: 'Gil Torres, Elena', code: '10425514@aidt.app', att: '○', usage: '○', dev: '×' },
        { id: 'gomez', name: 'Gómez Sánchez, Carmen', code: '10681634@aidt.app', att: '○', usage: '×', dev: '×' }
      ];
      rightBodyHTML = `
        <div class="space-y-4 text-xs">
          <div class="flex items-center justify-between flex-wrap gap-2">
            <div>
              <button type="button" onclick="m7IsolatedState.selectedGroup=null; rerenderM7()" class="text-slate-500 hover:text-slate-900 font-bold cursor-pointer">‹ Volver a CEIP Rosalía de Castro</button>
              <div class="text-[11px] text-slate-400 mt-0.5">Gestión diaria / Gestión de clases / CEIP Rosalía de Castro / <strong class="text-slate-800">3A Clase de Lenguaje</strong></div>
            </div>
            <button type="button" onclick="m7HandleOpenGroupPanel()"
                    class="px-3.5 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-blue-50 text-slate-800 hover:text-[#2563EB] font-bold shadow-2xs flex items-center gap-1.5 cursor-pointer">
              <i class="fa-solid fa-chart-column"></i>
              <span>Panel</span>
            </button>
          </div>

          <div class="p-4 rounded-2xl bg-white border border-slate-200 space-y-2">
            <div class="font-extrabold text-slate-900">Lista de docentes</div>
            <div class="grid grid-cols-12 py-2 border-t border-slate-100 items-center">
              <div class="col-span-5 font-bold text-slate-800">López Vázquez, Paula</div>
              <div class="col-span-4 text-slate-500 font-mono">paula.lopez@aidt.app</div>
              <div class="col-span-3 text-right">Uso: <strong class="text-[#2563EB]">○</strong> · Asistencia: <strong class="text-[#2563EB]">○</strong></div>
            </div>
          </div>

          <div class="rounded-2xl bg-white border border-slate-200 overflow-hidden">
            <div class="px-4 py-2.5 bg-slate-50 border-b border-slate-200 font-extrabold text-slate-800">Lista de estudiantes (19)</div>
            <div class="divide-y divide-slate-100">
              ${groupStudents.map(gs => `
                <div onclick="m7HandleClickStudentInList('${gs.id}')"
                     class="px-4 py-2.5 flex items-center justify-between cursor-pointer transition ${st.clickedElenaInList && gs.id === 'gil' ? 'bg-blue-50/80 font-bold text-[#1D4ED8]' : 'hover:bg-slate-50'}">
                  <div>
                    <div class="font-bold text-slate-900">${gs.name}</div>
                    <div class="text-[10.5px] text-slate-400 font-mono">${gs.code}</div>
                  </div>
                  <div class="flex items-center gap-6 font-mono">
                    <span>Asistencia: <strong class="${gs.att==='○'?'text-[#2563EB]':'text-rose-500'}">${gs.att}</strong></span>
                    <span>Uso: <strong class="${gs.usage==='○'?'text-[#2563EB]':'text-rose-500'}">${gs.usage}</strong></span>
                    <span>Dispositivo: <strong class="${gs.dev==='○'?'text-[#2563EB]':'text-rose-500'}">${gs.dev}</strong></span>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    } else if (st.selectedSchool === '10011') {
      const groups = [
        { id: '1B', name: '1B Clase de Lenguaje', meta: '1° / B / Lenguaje / Clase regular / Mañana / Moreno Torres, Carmen', students: 18, att: '100%', usage: '22%', dev: '17%' },
        { id: '2A', name: '2A Clase de Lenguaje', meta: '2° / A / Lenguaje / Clase regular / Tarde / Sánchez González, Lucía', students: 22, att: '100%', usage: '23%', dev: '18%' },
        { id: '3A', name: '3A Clase de Lenguaje', meta: '3° / A / Lenguaje / Clase regular / Mañana / López Vázquez, Paula', students: 19, att: '63%', usage: '21%', dev: '16%' },
        { id: '3A-M', name: '3A Clase de Matemática', meta: '3° / A / Matemática / Clase regular / Mañana / Gómez Díaz, Álvaro', students: 31, att: '90%', usage: '16%', dev: '6.5%' }
      ].filter(g => !st.classSearch.trim() || g.name.toLowerCase().includes(st.classSearch.toLowerCase()));

      rightBodyHTML = `
        <div class="space-y-4 text-xs">
          <div class="flex items-center justify-between flex-wrap gap-2">
            <div>
              <button type="button" onclick="m7IsolatedState.selectedSchool=null; rerenderM7()" class="text-slate-500 hover:text-slate-900 font-bold cursor-pointer">‹ Volver a Gestión diaria</button>
              <div class="text-[11px] text-slate-400 mt-0.5">Gestión diaria / Gestión de clases / <strong class="text-slate-800">CEIP Rosalía de Castro</strong></div>
            </div>
            <span class="px-2.5 py-1 rounded-full bg-rose-50 text-rose-600 border border-rose-200 font-bold">Nueva · Código 10011</span>
          </div>

          <div class="p-4 rounded-2xl bg-white border border-slate-200 space-y-2">
            <div class="font-extrabold text-slate-900">Estado de la escuela</div>
            <div class="grid grid-cols-4 gap-3 pt-1">
              <div class="p-2.5 rounded-xl bg-slate-50"><div class="text-[10px] text-slate-400">Docentes</div><div class="font-extrabold text-sm">86</div></div>
              <div class="p-2.5 rounded-xl bg-slate-50"><div class="text-[10px] text-slate-400">Estudiantes</div><div class="font-extrabold text-sm">633</div></div>
              <div class="p-2.5 rounded-xl bg-slate-50"><div class="text-[10px] text-slate-400">Asistencia</div><div class="font-extrabold text-sm text-[#2563EB]">86%</div></div>
              <div class="p-2.5 rounded-xl bg-slate-50"><div class="text-[10px] text-slate-400">Uso plataforma</div><div class="font-extrabold text-sm">22%</div></div>
            </div>
          </div>

          <div class="p-4 rounded-2xl bg-white border border-slate-200 space-y-3">
            <div class="flex items-center justify-between gap-3 flex-wrap">
              <div class="font-extrabold text-slate-900">Clases <span class="text-slate-400 font-semibold ml-1">${groups.length} clases</span></div>
              <input type="text" value="${st.classSearch}" oninput="m7HandleSearchClass(this.value)"
                     placeholder="Buscar clase..." class="px-3 py-1.5 rounded-xl border border-slate-300 text-xs w-64">
            </div>
            <div class="divide-y divide-slate-100">
              ${groups.map(g => `
                <div onclick="m7HandleSelectGroup('${g.id}')"
                     class="py-3 px-2 hover:bg-blue-50/60 flex items-center justify-between cursor-pointer transition">
                  <div>
                    <div class="font-extrabold text-slate-900">${g.name}</div>
                    <div class="text-[10.5px] text-slate-400">${g.meta}</div>
                  </div>
                  <div class="flex items-center gap-4 font-mono">
                    <span>Estudiantes: <strong>${g.students}</strong></span>
                    <span>Asistencia: <strong>${g.att}</strong></span>
                    <span>Uso: <strong>${g.usage}</strong></span>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    } else if (st.navTab === 'implementacion') {
      rightBodyHTML = `
        <div class="space-y-4 text-xs">
          <h4 class="text-base font-extrabold text-slate-900">Gestión de implementación</h4>
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div class="p-4 rounded-2xl bg-white border border-slate-200"><div class="text-slate-500">Total de clases</div><div class="text-2xl font-extrabold mt-1">1,608</div></div>
            <div class="p-4 rounded-2xl bg-white border border-slate-200"><div class="text-slate-500">Uso de plataforma (docentes)</div><div class="text-2xl font-extrabold text-[#2563EB] mt-1">53%</div></div>
            <div class="p-4 rounded-2xl bg-white border border-slate-200"><div class="text-slate-500">Uso del Modo Clase (docentes)</div><div class="text-2xl font-extrabold text-emerald-600 mt-1">38%</div></div>
            <div class="p-4 rounded-2xl bg-white border border-slate-200"><div class="text-slate-500">Total de estudiantes</div><div class="text-2xl font-extrabold mt-1">16,406</div></div>
            <div class="p-4 rounded-2xl bg-white border border-slate-200"><div class="text-slate-500">Uso de plataforma (estudiantes)</div><div class="text-2xl font-extrabold text-[#2563EB] mt-1">58%</div></div>
            <div class="p-4 rounded-2xl bg-white border border-slate-200"><div class="text-slate-500">Tasa de intentos de aprendizaje</div><div class="text-2xl font-extrabold text-slate-900 mt-1">51%</div></div>
          </div>
          <div class="p-4 rounded-2xl bg-white border border-slate-200 space-y-2">
            <div class="font-extrabold text-slate-900">Implementación por escuela</div>
            <div class="divide-y divide-slate-100">
              ${schoolsList.map(sc => `
                <div class="py-2.5 flex items-center justify-between">
                  <div><span class="font-mono text-slate-400 mr-2">${sc.code}</span><strong class="text-slate-900">${sc.name}</strong></div>
                  <div class="font-mono text-slate-600">Clases: ${sc.classes} · Uso: ${sc.usage}</div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    } else {
      rightBodyHTML = `
        <div class="space-y-4 text-xs">
          <div class="flex items-center justify-between flex-wrap gap-2">
            <div class="flex items-center gap-4 border-b border-slate-200 font-bold">
              <button type="button" onclick="m7IsolatedState.diariaSubTab='escuelas'; rerenderM7()"
                      class="pb-2 border-b-2 cursor-pointer ${st.diariaSubTab==='escuelas' ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-400 hover:text-slate-700'}">Escuelas en operación</button>
              <button type="button" onclick="m7HandleClickAprendizajeTab()"
                      class="pb-2 border-b-2 cursor-pointer ${st.diariaSubTab==='aprendizaje' ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-400 hover:text-slate-700'}">Estado de aprendizaje</button>
            </div>
            <span class="font-mono text-slate-500">25 nov 2026</span>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div class="p-3.5 rounded-2xl bg-white border border-slate-200"><div class="text-slate-400 text-[10.5px]">Total de escuelas</div><div class="text-xl font-extrabold mt-0.5">42</div></div>
            <div class="p-3.5 rounded-2xl bg-white border border-slate-200"><div class="text-slate-400 text-[10.5px]">Total de clases</div><div class="text-xl font-extrabold mt-0.5">1,608</div></div>
            <div class="p-3.5 rounded-2xl bg-white border border-slate-200"><div class="text-slate-400 text-[10.5px]">Total de docentes</div><div class="text-xl font-extrabold mt-0.5">2,104</div></div>
            <div class="p-3.5 rounded-2xl bg-white border border-slate-200"><div class="text-slate-400 text-[10.5px]">Total de estudiantes</div><div class="text-xl font-extrabold mt-0.5">16,406</div></div>
          </div>

          <div class="p-4 rounded-2xl bg-white border border-slate-200 space-y-3">
            <div class="flex items-center justify-between gap-3 flex-wrap">
              <div class="font-extrabold text-slate-900">Detalle por escuela</div>
              <input type="text" value="${st.searchQuery}" oninput="m7IsolatedState.searchQuery=this.value; rerenderM7()"
                     placeholder="Buscar por código o nombre de esc..." class="px-3 py-1.5 rounded-xl border border-slate-300 text-xs w-64">
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-left">
                <thead class="bg-slate-50 text-slate-500 border-b border-slate-200 text-[11px]">
                  <tr>
                    <th class="px-3 py-2">Estado</th>
                    <th class="px-3 py-2">Región</th>
                    <th class="px-3 py-2">Código</th>
                    <th class="px-3 py-2">Escuela</th>
                    <th class="px-3 py-2">Clases</th>
                    <th class="px-3 py-2">Asistencia</th>
                    <th class="px-3 py-2">Uso plataforma</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  ${filteredSchools.map(sc => `
                    <tr onclick="m7HandleSelectSchool('${sc.code}')" class="hover:bg-blue-50/70 cursor-pointer transition">
                      <td class="px-3 py-2.5"><span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${sc.status==='Automatizada'?'bg-emerald-50 text-emerald-700':(sc.status==='Nueva'?'bg-rose-50 text-rose-600':'bg-amber-50 text-amber-800')}">${sc.status}</span></td>
                      <td class="px-3 py-2.5 text-slate-600">${sc.region}</td>
                      <td class="px-3 py-2.5 font-mono font-bold text-[#1A64FF]">${sc.code}</td>
                      <td class="px-3 py-2.5 font-extrabold text-slate-900">${sc.name}</td>
                      <td class="px-3 py-2.5 font-mono">${sc.classes}</td>
                      <td class="px-3 py-2.5 font-mono">${sc.att}</td>
                      <td class="px-3 py-2.5 font-mono">${sc.usage}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `;
    }

    viewportHTML = `
      <div class="flex flex-1 min-h-full bg-white">
        <div class="w-56 bg-[#F8F9FA] border-r border-slate-200 p-3.5 space-y-2 shrink-0">
          <div class="px-2 py-1 text-xs font-extrabold text-slate-900 flex items-center gap-2">
            <span class="px-1.5 py-0.5 rounded bg-slate-900 text-white text-[9px]">SUP</span>
            <span>supervisor</span>
          </div>
          ${st.selectedSchool ? `
            <button type="button" onclick="m7IsolatedState.inGroupPanel=false; rerenderM7()"
                    class="w-full px-3 py-2 rounded-xl text-left text-xs font-bold flex items-center gap-2 cursor-pointer ${!st.inGroupPanel ? 'bg-slate-200/80 text-slate-900' : 'text-slate-600 hover:bg-slate-200/40'}">
              <i class="fa-solid fa-chalkboard-user text-[#1A64FF]"></i>
              <span>Gestión de clases</span>
            </button>
            ${st.selectedGroup === '3A' ? `
              <button type="button" onclick="m7HandleOpenGroupPanel()"
                      class="w-full px-3 py-2 rounded-xl text-left text-xs font-bold flex items-center gap-2 cursor-pointer ${st.inGroupPanel ? 'bg-slate-200/80 text-slate-900' : 'text-slate-600 hover:bg-slate-200/40'}">
                <i class="fa-solid fa-chart-column text-[#10B981]"></i>
                <span>Panel</span>
              </button>
            ` : ''}
          ` : `
            <button type="button" onclick="clearSimMistakeToast(); m7IsolatedState.navTab='diaria'; rerenderM7()"
                    class="w-full px-3 py-2 rounded-xl text-left text-xs font-bold flex items-center gap-2 cursor-pointer ${st.navTab==='diaria' ? 'bg-slate-200/80 text-slate-900' : 'text-slate-600 hover:bg-slate-200/40'}">
              <i class="fa-solid fa-graduation-cap text-[#1A64FF]"></i>
              <span>Gestión diaria</span>
            </button>
            <button type="button" onclick="m7HandleOpenImplementacion()"
                    class="w-full px-3 py-2 rounded-xl text-left text-xs font-bold flex items-center gap-2 cursor-pointer ${st.navTab==='implementacion' ? 'bg-slate-200/80 text-slate-900' : 'text-slate-600 hover:bg-slate-200/40'}">
              <i class="fa-solid fa-chart-area text-[#10B981]"></i>
              <span>Gestión de implementación</span>
            </button>
          `}
        </div>

        <div class="flex-1 p-5 sm:p-6 bg-[#FBFBFD] overflow-y-auto custom-scroll">
          ${rightBodyHTML}
        </div>
      </div>
    `;
  }

  container.innerHTML = renderSimulatorShell(mod, pct, urlMap[st.step], viewportHTML);
}

// =================================================================================================
// MANEJADORES EXCLUSIVOS DE M7
// =================================================================================================
function m7HandleClickAprendizajeTab() {
  const st = ensureM7IsolatedState();
  clearSimMistakeToast();
  st.diariaSubTab = 'aprendizaje';
  st.visitedAprendizajeTab = true;
  rerenderM7();
}

function m7HandleOpenImplementacion() {
  const st = ensureM7IsolatedState();
  if (!isPracticeAt100('M7') && getM7ActiveStageIndex() < 4) {
    showSimMistakeToast(getM7WrongActionToast());
    return;
  }
  clearSimMistakeToast();
  st.navTab = 'implementacion';
  st.visitedImpl = true;
  rerenderM7();
}

function m7HandleSelectSchool(code) {
  const st = ensureM7IsolatedState();
  if (!isPracticeAt100('M7')) {
    if (getM7ActiveStageIndex() !== 5 || code !== '10011') {
      showSimMistakeToast(getM7WrongActionToast());
      return;
    }
  }
  clearSimMistakeToast();
  st.selectedSchool = code;
  rerenderM7();
}

function m7HandleSearchClass(val) {
  const st = ensureM7IsolatedState();
  st.classSearch = val;
  if (val.toLowerCase().includes('3a')) {
    clearSimMistakeToast();
    st.searchedGroup3A = true;
  }
  rerenderM7();
}

function m7HandleSelectGroup(groupId) {
  const st = ensureM7IsolatedState();
  if (!isPracticeAt100('M7')) {
    if (groupId !== '3A') {
      showSimMistakeToast('Ingresa únicamente al grupo «3A Clase de Lenguaje».');
      return;
    }
    st.searchedGroup3A = true;
  }
  clearSimMistakeToast();
  st.selectedGroup = groupId;
  rerenderM7();
}

function m7HandleClickStudentInList(stuId) {
  const st = ensureM7IsolatedState();
  if (!isPracticeAt100('M7')) {
    if (stuId !== 'gil') {
      showSimMistakeToast('En «Lista de estudiantes», haz clic sobre «Gil Torres, Elena».');
      return;
    }
  }
  clearSimMistakeToast();
  st.clickedElenaInList = true;
  rerenderM7();
}

function m7HandleOpenGroupPanel() {
  const st = ensureM7IsolatedState();
  if (!isPracticeAt100('M7') && getM7ActiveStageIndex() < 8) {
    showSimMistakeToast(getM7WrongActionToast());
    return;
  }
  clearSimMistakeToast();
  st.inGroupPanel = true;
  rerenderM7();
}

function m7HandleSelectPanelStudent(val) {
  const st = ensureM7IsolatedState();
  st.panelStudent = val;
  if (!isPracticeAt100('M7')) {
    if (val !== 'Gil Torres, Elena') {
      showSimMistakeToast('Despliega el menú «Toda la clase» y selecciona a «Gil Torres, Elena».');
      rerenderM7();
      return;
    }
  }
  clearSimMistakeToast();
  if (val === 'Gil Torres, Elena') st.inspectedElena = true;
  rerenderM7();
}

window.__aidtModuleRenderers['M7'] = renderM7SupervisorSimulator;
