// =================================================================================================
// CONFIGURACIÓN EDITABLE DE ADMINISTRADOR — PRÁCTICA 7 (M7)
// Plan (38) · Supervisión y seguimiento · 100% Aislada (`m7Store`)
// =================================================================================================
window.__aidtPracticeConfigs = window.__aidtPracticeConfigs || {};
window.__aidtPracticeConfigs.M7 = {
  id: 'M7',
  title: 'Supervisión y seguimiento',
  steps: [
    { id: 1, role: 'supervisor', instruccion: 'Inicia sesión en el portal de supervisor.', revisionDefault: 'Utiliza el método de inicio de sesión recomendado.', isDone: () => m7IsolatedState.step > 1 },
    { id: 2, role: 'supervisor', instruccion: 'Elige la cuenta institucional.', revisionDefault: 'Selecciona tu cuenta institucional registrada para continuar.', isDone: () => m7IsolatedState.step > 2 },
    { id: 3, role: 'supervisor', instruccion: 'En «Gestión diaria», revisa los indicadores generales de la fecha en las pestañas «Escuelas en operación» y «Estado de aprendizaje».', revisionDefault: 'En «Gestión diaria», revisa primero las pestañas «Escuelas en operación» y «Estado de aprendizaje».', isDone: () => (m7IsolatedState.step >= 3 || m7IsolatedState.maxStepReached >= 3) && m7IsolatedState.visitedAprendizajeTab },
    { id: 4, role: 'supervisor', instruccion: 'Selecciona «Gestión de implementación» en el menú lateral izquierdo para consultar las estadísticas acumuladas.', revisionDefault: 'Selecciona «Gestión de implementación» en el menú lateral izquierdo.', isDone: () => (m7IsolatedState.step >= 3 || m7IsolatedState.maxStepReached >= 3) && m7IsolatedState.visitedImpl },
    { id: 5, role: 'supervisor', instruccion: 'Regresa a «Gestión diaria», busca el centro educativo «<span class="notranslate">CEIP Rosalía de Castro</span>» (código «10011») en «Detalle por escuela» e ingresa.', revisionDefault: 'Busca y selecciona únicamente el centro educativo «<span class="notranslate">CEIP Rosalía de Castro</span>» (código «10011»).', isDone: () => (m7IsolatedState.step >= 3 || m7IsolatedState.maxStepReached >= 3) && m7IsolatedState.selectedSchool === '10011' },
    { id: 6, role: 'supervisor', instruccion: 'Revisa el estado de la escuela y busca el grupo «3A Clase de Lenguaje» en el buscador.', revisionDefault: 'En el buscador «Buscar clase», escribe «3A Clase de Lenguaje».', isDone: () => (m7IsolatedState.step >= 3 || m7IsolatedState.maxStepReached >= 3) && m7IsolatedState.searchedGroup3A },
    { id: 7, role: 'supervisor', instruccion: 'Ingresa al grupo «3A Clase de Lenguaje» para verificar los datos de docentes y estudiantes y haz clic sobre el nombre «Gil Torres, Elena».', revisionDefault: 'Ingresa únicamente al grupo «3A Clase de Lenguaje» y haz clic sobre «Gil Torres, Elena».', isDone: () => (m7IsolatedState.step >= 3 || m7IsolatedState.maxStepReached >= 3) && m7IsolatedState.selectedGroup === '3A' && m7IsolatedState.clickedElenaInList },
    { id: 8, role: 'supervisor', instruccion: 'Ingresa al tablero del grupo.', revisionDefault: 'Haz clic en «Panel» en el menú lateral izquierdo para ingresar al tablero del grupo.', isDone: () => (m7IsolatedState.step >= 3 || m7IsolatedState.maxStepReached >= 3) && m7IsolatedState.inGroupPanel },
    { id: 9, role: 'supervisor', instruccion: 'Abre el Panel del grupo y selecciona a «Alvarado Guerrero, Jake Santiago» en el menú desplegable para visualizar su desempeño individual.', revisionDefault: 'Despliega el menú «Toda la clase» y selecciona a «Alvarado Guerrero, Jake Santiago».', isDone: () => (m7IsolatedState.step >= 3 || m7IsolatedState.maxStepReached >= 3) && m7IsolatedState.inspectedJake },
    { id: 10, role: 'cierre', instruccion: 'Haz clic en «Finalizar práctica».', revisionDefault: 'Haz clic en el botón «Finalizar práctica» para registrar tu avance.', isDone: () => isPracticeAt100('M7') }
  ]
};

function createInitialM7IsolatedState() {
  return {
    step: 1,
    maxStepReached: 1,
    sidebarCollapsed: false,
    profileMenuOpen: false,
    datePickerOpen: false,
    selectedYear: 2026,
    selectedMonth: 12,
    selectedDay: 9,
    catMenuOpen: false,
    selectedCategory: 'Todas',
    statusPillFilter: 'Todas',
    openRowStatusCode: null,
    rowStatusOverrides: {},
    pageSize: 10,
    pageSizeMenuOpen: false,
    currentPage: 1,
    cardListModal: null,
    navTab: 'diaria',
    diariaSubTab: 'escuelas',
    visitedAprendizajeTab: false,
    visitedImpl: false,
    searchQuery: '',
    selectedSchool: null,
    schoolSubTab: 'escuelas',
    schoolPage: 1,
    schoolPageSize: 10,
    schoolPageSizeOpen: false,
    classSearch: '',
    filterGrado: '',
    filterSeccion: '',
    filterAsignatura: '',
    filterTipo: 'Clase regular',
    filterTurno: '',
    openFilterMenu: null,
    searchedGroup3A: false,
    selectedGroup: null,
    clickedElenaInList: false,
    inGroupPanel: false,
    panelStudent: 'Toda la clase',
    panelUnit: 'Repaso',
    panelL1Open: true,
    panelL2Open: false,
    inspectedJake: false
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
  const effStep = Math.max(st.step, st.maxStepReached || 1);
  if (!st.visitedAprendizajeTab) return 3;
  if (!st.visitedImpl) return 4;
  if (st.selectedSchool !== '10011') return 5;
  if (!st.searchedGroup3A) return 6;
  if (!(st.selectedGroup === '3A' && st.clickedElenaInList)) return 7;
  if (!st.inGroupPanel) return 8;
  if (!st.inspectedJake) return 9;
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
  if (stg === 5) return 'Busca y selecciona únicamente el centro educativo «<span class="notranslate">CEIP Rosalía de Castro</span>» (código «10011»).';
  if (stg === 6) return 'En el buscador «Buscar clase», escribe «3A Clase de Lenguaje».';
  if (stg === 7) return st.selectedGroup === '3A' ? 'En «Lista de estudiantes», haz clic sobre «Gil Torres, Elena».' : 'Ingresa únicamente al grupo «3A Clase de Lenguaje».';
  if (stg === 8) return 'Haz clic en «Panel» en el menú lateral izquierdo para ingresar al tablero del grupo.';
  if (stg === 9) return 'Despliega el menú «Toda la clase» y selecciona a «Alvarado Guerrero, Jake Santiago».';
  return 'Haz clic en el botón «Finalizar práctica» para registrar tu avance.';
}

function rerenderM7() {
  const vp = document.getElementById('practiceStudioViewport');
  if (!vp) return;
  const prevMainScroll = (document.getElementById('m7MainScrollArea') || {}).scrollTop || 0;
  const activeEl = document.activeElement;
  const activeId = activeEl ? activeEl.id : null;
  const selStart = (activeEl && typeof activeEl.selectionStart === 'number') ? activeEl.selectionStart : null;
  const selEnd = (activeEl && typeof activeEl.selectionEnd === 'number') ? activeEl.selectionEnd : null;

  renderM7SupervisorSimulator(vp);

  const nextMainScrollEl = document.getElementById('m7MainScrollArea');
  if (nextMainScrollEl && prevMainScroll > 0) {
    nextMainScrollEl.scrollTop = prevMainScroll;
  }

  if (activeId) {
    const nextEl = document.getElementById(activeId);
    if (nextEl && typeof nextEl.focus === 'function') {
      nextEl.focus();
      if (selStart !== null && typeof nextEl.setSelectionRange === 'function') {
        try { nextEl.setSelectionRange(selStart, selEnd); } catch (e) {}
      }
    }
  }
}

// Catálogo exacto de las 42 escuelas reales
const M7_SCHOOLS_CATALOG = [
  { code: '10002', name: '<span class="notranslate">CEIP Miguel de Cervantes</span>', since: '25.05.04 (1 a 7 m desde el inicio)', region: 'Madrid', cat: 'B1', status: 'En implementación', classes: 23, teachers: 30, students: 241, att: '84%', attFrac: '202/241', usage: '39%', usageFrac: '94/241', dev: '18%', devFrac: '43/241', cal: 'Calendario Escolar 2026 - Centros Concertados', startDate: '2026-01-19' },
  { code: '10005', name: '<span class="notranslate">CEIP Federico García Lorca</span>', since: '25.05.04 (1 a 7 m desde el inicio)', region: 'Granada', cat: 'C2', status: 'Automatizada', classes: 42, teachers: 54, students: 449, att: '85%', attFrac: '381/449', usage: '76%', usageFrac: '340/449', dev: '13%', devFrac: '57/449', cal: 'Calendario Escolar Oficial 2026', startDate: '2026-02-02' },
  { code: '10009', name: '<span class="notranslate">IES Juan de la Cierva</span>', since: '26.08.03 (4 m desde el inicio)', region: 'Murcia', cat: 'A1', status: 'Nueva', classes: 36, teachers: 51, students: 469, att: '82%', attFrac: '383/469', usage: '25%', usageFrac: '116/469', dev: '18%', devFrac: '84/469', cal: 'Calendario Escolar Oficial 2026', startDate: '2026-02-02' },
  { code: '10011', name: '<span class="notranslate">CEIP Rosalía de Castro</span>', since: '26.05.26 (6 m desde el inicio)', region: 'A Coruña', cat: 'A1', status: 'Nueva', classes: 64, teachers: 86, students: 633, att: '84%', attFrac: '532/633', usage: '25%', usageFrac: '160/633', dev: '20%', devFrac: '126/633', cal: 'Calendario Escolar Oficial 2026', startDate: '2026-02-02' },
  { code: '10013', name: 'Colegio San José', since: '25.05.04 (1 a 7 m desde el inicio)', region: 'Valladolid', cat: 'C1', status: 'Nueva', classes: 73, teachers: 93, students: 654, att: '86%', attFrac: '563/654', usage: '25%', usageFrac: '163/654', dev: '19%', devFrac: '125/654', cal: 'Calendario Escolar 2026 - Centros Concertados', startDate: '2026-01-19' },
  { code: '10018', name: 'IES Severo Ochoa', since: '26.05.04 (7 m desde el inicio)', region: 'Madrid', cat: 'A2', status: 'Automatizada', classes: 42, teachers: 57, students: 469, att: '85%', attFrac: '400/469', usage: '78%', usageFrac: '365/469', dev: '13%', devFrac: '62/469', cal: 'Calendario Escolar Oficial 2026', startDate: '2026-02-02' },
  { code: '10021', name: 'CEIP Gloria Fuertes', since: '26.05.04 (7 m desde el inicio)', region: 'Zaragoza', cat: 'C2', status: 'Automatizada', classes: 42, teachers: 54, students: 405, att: '86%', attFrac: '347/405', usage: '75%', usageFrac: '303/405', dev: '15%', devFrac: '62/405', cal: 'Calendario Escolar Oficial 2026', startDate: '2026-02-02' },
  { code: '10022', name: 'CEIP Antonio Machado', since: '26.04.15 (7 m desde el inicio)', region: 'Sevilla', cat: 'C1', status: 'Nueva', classes: 45, teachers: 58, students: 379, att: '84%', attFrac: '320/379', usage: '26%', usageFrac: '99/379', dev: '17%', devFrac: '65/379', cal: 'Calendario Escolar Oficial 2026', startDate: '2026-02-02' },
  { code: '10025', name: 'IES Isaac Albéniz', since: '25.05.04 (1 a 7 m desde el inicio)', region: 'Málaga', cat: 'A1', status: 'Nueva', classes: 57, teachers: 74, students: 630, att: '84%', attFrac: '527/630', usage: '26%', usageFrac: '162/630', dev: '20%', devFrac: '124/630', cal: 'Calendario Escolar Oficial 2026', startDate: '2026-02-02' },
  { code: '10029', name: 'CEIP Joan Miró', since: '25.05.04 (1 a 7 m desde el inicio)', region: 'Barcelona', cat: 'A2', status: 'Nueva', classes: 46, teachers: 59, students: 487, att: '85%', attFrac: '414/487', usage: '25%', usageFrac: '122/487', dev: '21%', devFrac: '100/487', cal: 'Calendario Escolar Oficial 2026', startDate: '2026-02-02' },
  { code: '10031', name: 'Colegio Nuestra Señora del Pilar', since: '26.04.15 (7 m desde el inicio)', region: 'Zaragoza', cat: 'B2', status: 'Nueva', classes: 23, teachers: 28, students: 217, att: '86%', attFrac: '186/217', usage: '24%', usageFrac: '53/217', dev: '19%', devFrac: '42/217', cal: 'Calendario Escolar 2026 - Centros Concertados', startDate: '2026-01-19' },
  { code: '10036', name: 'IES Clara Campoamor', since: '26.04.15 (7 m desde el inicio)', region: 'Madrid', cat: 'C1', status: 'Nueva', classes: 23, teachers: 30, students: 239, att: '88%', attFrac: '210/239', usage: '23%', usageFrac: '56/239', dev: '18%', devFrac: '44/239', cal: 'Calendario Escolar Oficial 2026', startDate: '2026-02-02' },
  { code: '10039', name: 'CEIP Vicente Aleixandre', since: '26.04.15 (7 m desde el inicio)', region: 'Sevilla', cat: 'C1', status: 'Automatizada', classes: 19, teachers: 27, students: 258, att: '83%', attFrac: '213/258', usage: '74%', usageFrac: '192/258', dev: '14%', devFrac: '37/258', cal: 'Calendario Escolar Oficial 2026', startDate: '2026-02-02' },
  { code: '10040', name: 'CEIP Santa Teresa', since: '26.08.03 (4 m desde el inicio)', region: 'Ávila', cat: 'B1', status: 'En implementación', classes: 42, teachers: 56, students: 411, att: '87%', attFrac: '356/411', usage: '70%', usageFrac: '286/411', dev: '17%', devFrac: '68/411', cal: 'Calendario Escolar Oficial 2026', startDate: '2026-02-02' },
  { code: '10045', name: 'IES Luis Vives', since: '26.05.26 (6 m desde el inicio)', region: 'Valencia', cat: 'B2', status: 'Nueva', classes: 22, teachers: 29, students: 253, att: '85%', attFrac: '216/253', usage: '26%', usageFrac: '65/253', dev: '19%', devFrac: '47/253', cal: 'Calendario Escolar Oficial 2026', startDate: '2026-02-02' },
  { code: '10046', name: 'CEIP Mare Nostrum', since: '26.05.04 (7 m desde el inicio)', region: 'Alicante', cat: 'C2', status: 'Nueva', classes: 21, teachers: 28, students: 177, att: '85%', attFrac: '151/177', usage: '30%', usageFrac: '53/177', dev: '18%', devFrac: '31/177', cal: 'Calendario Escolar Oficial 2026', startDate: '2026-02-02' },
  { code: '10049', name: 'IES Jorge Juan', since: '26.05.26 (6 m desde el inicio)', region: 'Alicante', cat: 'B2', status: 'En implementación', classes: 21, teachers: 28, students: 213, att: '84%', attFrac: '179/213', usage: '52%', usageFrac: '111/213', dev: '16%', devFrac: '34/213', cal: 'Calendario Escolar Oficial 2026', startDate: '2026-02-02' },
  { code: '10054', name: 'CEIP Benito Pérez Galdós', since: '26.05.26 (6 m desde el inicio)', region: 'Las Palmas', cat: 'C2', status: 'Automatizada', classes: 26, teachers: 34, students: 241, att: '84%', attFrac: '202/241', usage: '72%', usageFrac: '173/241', dev: '13%', devFrac: '31/241', cal: 'Calendario Escolar Oficial 2026', startDate: '2026-02-02' },
  { code: '10056', name: 'Colegio La Salle', since: '25.05.04 (1 a 7 m desde el inicio)', region: 'Bizkaia', cat: 'B1', status: 'Automatizada', classes: 49, teachers: 65, students: 468, att: '84%', attFrac: '392/468', usage: '76%', usageFrac: '354/468', dev: '12%', devFrac: '58/468', cal: 'Calendario Escolar 2026 - Centros Concertados', startDate: '2026-01-19' },
  { code: '10058', name: 'CEIP Ramón y Cajal', since: '25.05.04 (1 a 7 m desde el inicio)', region: 'Huesca', cat: 'C1', status: 'Nueva', classes: 70, teachers: 89, students: 659, att: '82%', attFrac: '541/659', usage: '24%', usageFrac: '155/659', dev: '20%', devFrac: '133/659', cal: 'Calendario Escolar Oficial 2026', startDate: '2026-02-02' },
  { code: '10062', name: 'IES Fray Luis de León', since: '26.04.15 (7 m desde el inicio)', region: 'Salamanca', cat: 'B2', status: 'Automatizada', classes: 20, teachers: 27, students: 231, att: '85%', attFrac: '197/231', usage: '76%', usageFrac: '175/231', dev: '16%', devFrac: '36/231', cal: 'Calendario Escolar Oficial 2026', startDate: '2026-02-02' },
  { code: '10064', name: 'CEIP Concepción Arenal', since: '26.05.26 (6 m desde el inicio)', region: 'Pontevedra', cat: 'B2', status: 'Automatizada', classes: 23, teachers: 30, students: 214, att: '86%', attFrac: '183/214', usage: '76%', usageFrac: '162/214', dev: '14%', devFrac: '31/214', cal: 'Calendario Escolar Oficial 2026', startDate: '2026-02-02' },
  { code: '10068', name: 'IES Gaspar Melchor de Jovellanos', since: '26.05.26 (6 m desde el inicio)', region: 'Asturias', cat: 'B1', status: 'En implementación', classes: 38, teachers: 51, students: 409, att: '81%', attFrac: '333/409', usage: '49%', usageFrac: '201/409', dev: '17%', devFrac: '69/409', cal: 'Calendario Escolar Oficial 2026', startDate: '2026-02-02' },
  { code: '10071', name: 'CEIP El Olivar', since: '25.05.04 (1 a 7 m desde el inicio)', region: 'Córdoba', cat: 'B2', status: 'Nueva', classes: 47, teachers: 61, students: 477, att: '84%', attFrac: '400/477', usage: '26%', usageFrac: '125/477', dev: '21%', devFrac: '98/477', cal: 'Calendario Escolar Oficial 2026', startDate: '2026-02-02' },
  { code: '10074', name: 'CEIP Las Acacias', since: '26.05.04 (7 m desde el inicio)', region: 'Madrid', cat: 'C1', status: 'Nueva', classes: 23, teachers: 28, students: 229, att: '87%', attFrac: '200/229', usage: '20%', usageFrac: '45/229', dev: '20%', devFrac: '45/229', cal: 'Calendario Escolar Oficial 2026', startDate: '2026-02-02' },
  { code: '10076', name: 'IES Alfonso X el Sabio', since: '26.04.15 (7 m desde el inicio)', region: 'Toledo', cat: 'B1', status: 'Nueva', classes: 19, teachers: 28, students: 214, att: '85%', attFrac: '181/214', usage: '23%', usageFrac: '49/214', dev: '22%', devFrac: '47/214', cal: 'Calendario Escolar Oficial 2026', startDate: '2026-02-02' },
  { code: '10080', name: 'CEIP Virgen del Rocío', since: '26.04.15 (7 m desde el inicio)', region: 'Huelva', cat: 'B1', status: 'Automatizada', classes: 41, teachers: 54, students: 449, att: '86%', attFrac: '387/449', usage: '75%', usageFrac: '337/449', dev: '13%', devFrac: '60/449', cal: 'Calendario Escolar Oficial 2026', startDate: '2026-02-02' },
  { code: '10084', name: 'Colegio Sagrado Corazón', since: '26.08.03 (4 m desde el inicio)', region: 'Valencia', cat: 'C2', status: 'Nueva', classes: 24, teachers: 32, students: 243, att: '84%', attFrac: '205/243', usage: '22%', usageFrac: '54/243', dev: '22%', devFrac: '53/243', cal: 'Calendario Escolar 2026 - Centros Concertados', startDate: '2026-01-19' },
  { code: '10086', name: 'CEIP Pablo Picasso', since: '26.04.15 (7 m desde el inicio)', region: 'Málaga', cat: 'C2', status: 'Automatizada', classes: 70, teachers: 88, students: 609, att: '86%', attFrac: '523/609', usage: '77%', usageFrac: '468/609', dev: '14%', devFrac: '87/609', cal: 'Calendario Escolar 2026 - Centros Concertados', startDate: '2026-01-19' },
  { code: '10089', name: 'IES Emilia Pardo Bazán', since: '26.08.03 (4 m desde el inicio)', region: 'A Coruña', cat: 'B1', status: 'En implementación', classes: 42, teachers: 50, students: 424, att: '86%', attFrac: '363/424', usage: '50%', usageFrac: '212/424', dev: '19%', devFrac: '79/424', cal: 'Calendario Escolar Oficial 2026', startDate: '2026-02-02' },
  { code: '10091', name: 'CEIP La Paz', since: '26.08.03 (4 m desde el inicio)', region: 'Cádiz', cat: 'C1', status: 'Nueva', classes: 22, teachers: 29, students: 205, att: '84%', attFrac: '172/205', usage: '22%', usageFrac: '46/205', dev: '20%', devFrac: '40/205', cal: 'Calendario Escolar Oficial 2026', startDate: '2026-02-02' },
  { code: '10096', name: 'IES Miguel de Unamuno', since: '26.04.15 (7 m desde el inicio)', region: 'Bizkaia', cat: 'B2', status: 'Automatizada', classes: 20, teachers: 26, students: 215, att: '87%', attFrac: '186/215', usage: '77%', usageFrac: '166/215', dev: '14%', devFrac: '31/215', cal: 'Calendario Escolar Oficial 2026', startDate: '2026-02-02' },
  { code: '10097', name: 'CEIP Juan Ramón Jiménez', since: '26.08.03 (4 m desde el inicio)', region: 'Huelva', cat: 'C2', status: 'Automatizada', classes: 45, teachers: 60, students: 468, att: '82%', attFrac: '382/468', usage: '72%', usageFrac: '338/468', dev: '13%', devFrac: '61/468', cal: 'Calendario Escolar Oficial 2026', startDate: '2026-02-02' },
  { code: '10102', name: 'CEIP Mariana Pineda', since: '26.04.15 (7 m desde el inicio)', region: 'Granada', cat: 'B2', status: 'En implementación', classes: 45, teachers: 60, students: 468, att: '84%', attFrac: '395/468', usage: '42%', usageFrac: '197/468', dev: '19%', devFrac: '87/468', cal: 'Calendario Escolar Oficial 2026', startDate: '2026-02-02' },
  { code: '10103', name: 'IES Al-Ándalus', since: '26.08.03 (4 m desde el inicio)', region: 'Almería', cat: 'C1', status: 'En implementación', classes: 43, teachers: 54, students: 482, att: '86%', attFrac: '414/482', usage: '53%', usageFrac: '256/482', dev: '16%', devFrac: '76/482', cal: 'Calendario Escolar Oficial 2026', startDate: '2026-02-02' },
  { code: '10106', name: 'CEIP San Fernando', since: '26.08.03 (4 m desde el inicio)', region: 'Badajoz', cat: 'B1', status: 'Automatizada', classes: 66, teachers: 84, students: 663, att: '85%', attFrac: '562/663', usage: '77%', usageFrac: '510/663', dev: '13%', devFrac: '89/663', cal: 'Calendario Escolar Oficial 2026', startDate: '2026-02-02' },
  { code: '10111', name: 'CEIP Los Almendros', since: '26.05.04 (7 m desde el inicio)', region: 'Murcia', cat: 'C2', status: 'Automatizada', classes: 41, teachers: 56, students: 496, att: '85%', attFrac: '424/496', usage: '76%', usageFrac: '376/496', dev: '15%', devFrac: '72/496', cal: 'Calendario Escolar Oficial 2026', startDate: '2026-02-02' },
  { code: '10114', name: 'IES Cardenal Cisneros', since: '26.08.03 (4 m desde el inicio)', region: 'Madrid', cat: 'B2', status: 'Automatizada', classes: 25, teachers: 33, students: 221, att: '82%', attFrac: '182/221', usage: '73%', usageFrac: '161/221', dev: '12%', devFrac: '26/221', cal: 'Calendario Escolar Oficial 2026', startDate: '2026-02-02' },
  { code: '10115', name: 'CEIP Lope de Vega', since: '26.08.03 (4 m desde el inicio)', region: 'Cantabria', cat: 'A1', status: 'Nueva', classes: 44, teachers: 59, students: 446, att: '84%', attFrac: '375/446', usage: '26%', usageFrac: '117/446', dev: '21%', devFrac: '93/446', cal: 'Calendario Escolar Oficial 2026', startDate: '2026-02-02' },
  { code: '10120', name: 'CEIP Sant Jordi', since: '26.05.04 (7 m desde el inicio)', region: 'Barcelona', cat: 'A2', status: 'Nueva', classes: 60, teachers: 79, students: 636, att: '85%', attFrac: '540/636', usage: '25%', usageFrac: '161/636', dev: '19%', devFrac: '118/636', cal: 'Calendario Escolar Oficial 2026', startDate: '2026-02-02' },
  { code: '10121', name: 'IES Camilo José Cela', since: '26.05.26 (6 m desde el inicio)', region: 'Illes Balears', cat: 'B1', status: 'Nueva', classes: 22, teachers: 29, students: 212, att: '86%', attFrac: '182/212', usage: '25%', usageFrac: '54/212', dev: '16%', devFrac: '34/212', cal: 'Calendario Escolar Oficial 2026', startDate: '2026-02-02' },
  { code: '10125', name: 'CEIP Atalaya', since: '26.04.15 (7 m desde el inicio)', region: 'Navarra', cat: 'C1', status: 'Automatizada', classes: 42, teachers: 56, students: 443, att: '84%', attFrac: '374/443', usage: '77%', usageFrac: '342/443', dev: '15%', devFrac: '68/443', cal: 'Calendario Escolar Oficial 2026', startDate: '2026-02-02' }
];

// Snapshots exactos por fecha (`12 jun 2026`, `23 jul 2026`, `21 ago 2026`, `9 oct 2026`, `9 dic 2026`)
const M7_DATE_SNAPSHOTS = {
  '6-12': {
    usoBars: [
      { name: 'CEIP Mare Nostrum', pct: '22%', frac: '39/177', w: '22%' },
      { name: 'Colegio Nuestra Señora del Pilar', pct: '23%', frac: '50/217', w: '23%' },
      { name: 'CEIP El Olivar', pct: '23%', frac: '110/477', w: '23%' }
    ],
    devBars: [
      { name: 'IES Alfonso X el Sabio', pct: '24%', frac: '52/214', w: '24%' },
      { name: 'CEIP El Olivar', pct: '22%', frac: '105/477', w: '22%' },
      { name: 'CEIP Sant Jordi', pct: '22%', frac: '138/636', w: '22%' }
    ],
    rows: {
      '10002': { since: '25.05.04 (1 a 1 m desde el inicio)', att: '87%', attFrac: '209/241', usage: '39%', usageFrac: '93/241', dev: '16%', devFrac: '38/241' },
      '10005': { since: '25.05.04 (1 a 1 m desde el inicio)', att: '82%', attFrac: '369/449', usage: '73%', usageFrac: '326/449', dev: '14%', devFrac: '65/449' },
      '10009': { since: '26.08.03 (0 d desde el inicio)', att: '-', attFrac: '', usage: '-', usageFrac: '', dev: '-', devFrac: '' },
      '10011': { since: '26.05.26 (17 d desde el inicio)', att: '86%', attFrac: '544/633', usage: '25%', usageFrac: '157/633', dev: '21%', devFrac: '133/633' },
      '10013': { since: '25.05.04 (1 a 1 m desde el inicio)', att: '83%', attFrac: '541/654', usage: '25%', usageFrac: '164/654', dev: '20%', devFrac: '131/654' },
      '10018': { since: '26.05.04 (1 m desde el inicio)', att: '87%', attFrac: '406/469', usage: '78%', usageFrac: '367/469', dev: '15%', devFrac: '70/469' },
      '10021': { since: '26.05.04 (1 m desde el inicio)', att: '84%', attFrac: '342/405', usage: '77%', usageFrac: '310/405', dev: '13%', devFrac: '53/405' },
      '10022': { since: '26.04.15 (1 m desde el inicio)', att: '85%', attFrac: '322/379', usage: '25%', usageFrac: '94/379', dev: '19%', devFrac: '71/379' },
      '10025': { since: '25.05.04 (1 a 1 m desde el inicio)', att: '86%', attFrac: '543/630', usage: '25%', usageFrac: '160/630', dev: '19%', devFrac: '121/630' },
      '10029': { since: '25.05.04 (1 a 1 m desde el inicio)', att: '83%', attFrac: '402/487', usage: '26%', usageFrac: '127/487', dev: '17%', devFrac: '84/487' }
    }
  },
  '7-23': {
    usoBars: [
      { name: 'IES Camilo José Cela', pct: '21%', frac: '44/212', w: '21%' },
      { name: 'CEIP Las Acacias', pct: '22%', frac: '50/229', w: '22%' },
      { name: 'IES Isaac Albéniz', pct: '22%', frac: '140/630', w: '22%' }
    ],
    devBars: [
      { name: 'CEIP Antonio Machado', pct: '23%', frac: '89/379', w: '23%' },
      { name: 'IES Luis Vives', pct: '23%', frac: '59/253', w: '23%' },
      { name: 'IES Alfonso X el Sabio', pct: '21%', frac: '46/214', w: '21%' }
    ],
    rows: {
      '10002': { since: '25.05.04 (1 a 2 m desde el inicio)', att: '87%', attFrac: '210/241', usage: '41%', usageFrac: '98/241', dev: '19%', devFrac: '45/241' },
      '10005': { since: '25.05.04 (1 a 2 m desde el inicio)', att: '83%', attFrac: '373/449', usage: '73%', usageFrac: '329/449', dev: '14%', devFrac: '63/449' },
      '10009': { since: '26.08.03 (0 d desde el inicio)', att: '-', attFrac: '', usage: '-', usageFrac: '', dev: '-', devFrac: '' },
      '10011': { since: '26.05.26 (1 m desde el inicio)', att: '85%', attFrac: '538/633', usage: '26%', usageFrac: '163/633', dev: '18%', devFrac: '113/633' },
      '10013': { since: '25.05.04 (1 a 2 m desde el inicio)', att: '85%', attFrac: '557/654', usage: '24%', usageFrac: '157/654', dev: '20%', devFrac: '130/654' },
      '10018': { since: '26.05.04 (2 m desde el inicio)', att: '86%', attFrac: '404/469', usage: '73%', usageFrac: '344/469', dev: '14%', devFrac: '66/469' },
      '10021': { since: '26.05.04 (2 m desde el inicio)', att: '84%', attFrac: '340/405', usage: '75%', usageFrac: '302/405', dev: '14%', devFrac: '58/405' },
      '10022': { since: '26.04.15 (3 m desde el inicio)', att: '83%', attFrac: '316/379', usage: '26%', usageFrac: '97/379', dev: '23%', devFrac: '89/379' },
      '10025': { since: '25.05.04 (1 a 2 m desde el inicio)', att: '86%', attFrac: '539/630', usage: '22%', usageFrac: '140/630', dev: '17%', devFrac: '110/630' },
      '10029': { since: '25.05.04 (1 a 2 m desde el inicio)', att: '85%', attFrac: '413/487', usage: '24%', usageFrac: '118/487', dev: '19%', devFrac: '94/487' }
    }
  },
  '8-21': {
    usoBars: [
      { name: 'CEIP Joan Miró', pct: '22%', frac: '108/487', w: '22%' },
      { name: 'CEIP La Paz', pct: '22%', frac: '46/205', w: '22%' },
      { name: 'CEIP Sant Jordi', pct: '23%', frac: '144/636', w: '23%' }
    ],
    devBars: [
      { name: 'CEIP Antonio Machado', pct: '23%', frac: '86/379', w: '23%' },
      { name: 'Colegio Nuestra Señora del Pilar', pct: '22%', frac: '48/217', w: '22%' },
      { name: 'CEIP Las Acacias', pct: '22%', frac: '50/229', w: '22%' }
    ],
    rows: {
      '10002': { since: '25.05.04 (1 a 3 m desde el inicio)', att: '85%', attFrac: '205/241', usage: '41%', usageFrac: '99/241', dev: '20%', devFrac: '47/241' },
      '10005': { since: '25.05.04 (1 a 3 m desde el inicio)', att: '85%', attFrac: '382/449', usage: '75%', usageFrac: '337/449', dev: '13%', devFrac: '60/449' },
      '10009': { since: '26.08.03 (18 d desde el inicio)', att: '82%', attFrac: '386/469', usage: '24%', usageFrac: '111/469', dev: '18%', devFrac: '83/469' },
      '10011': { since: '26.05.26 (2 m desde el inicio)', att: '85%', attFrac: '537/633', usage: '25%', usageFrac: '156/633', dev: '19%', devFrac: '120/633' },
      '10013': { since: '25.05.04 (1 a 3 m desde el inicio)', att: '86%', attFrac: '561/654', usage: '24%', usageFrac: '154/654', dev: '21%', devFrac: '135/654' },
      '10018': { since: '26.05.04 (3 m desde el inicio)', att: '85%', attFrac: '397/469', usage: '75%', usageFrac: '351/469', dev: '15%', devFrac: '70/469' },
      '10021': { since: '26.05.04 (3 m desde el inicio)', att: '86%', attFrac: '348/405', usage: '76%', usageFrac: '308/405', dev: '13%', devFrac: '52/405' },
      '10022': { since: '26.04.15 (4 m desde el inicio)', att: '86%', attFrac: '327/379', usage: '23%', usageFrac: '89/379', dev: '23%', devFrac: '86/379' },
      '10025': { since: '25.05.04 (1 a 3 m desde el inicio)', att: '85%', attFrac: '533/630', usage: '24%', usageFrac: '153/630', dev: '20%', devFrac: '124/630' },
      '10029': { since: '25.05.04 (1 a 3 m desde el inicio)', att: '89%', attFrac: '434/487', usage: '22%', usageFrac: '108/487', dev: '18%', devFrac: '87/487' }
    }
  },
  '10-9': {
    usoBars: [
      { name: 'IES Camilo José Cela', pct: '19%', frac: '41/212', w: '19%' },
      { name: 'CEIP Lope de Vega', pct: '21%', frac: '94/446', w: '21%' },
      { name: 'IES Luis Vives', pct: '22%', frac: '56/253', w: '22%' }
    ],
    devBars: [
      { name: 'Colegio Sagrado Corazón', pct: '24%', frac: '58/243', w: '24%' },
      { name: 'Colegio San José', pct: '21%', frac: '139/654', w: '21%' },
      { name: 'CEIP La Paz', pct: '21%', frac: '43/205', w: '21%' }
    ],
    rows: {
      '10002': { since: '25.05.04 (1 a 5 m desde el inicio)', att: '90%', attFrac: '216/241', usage: '39%', usageFrac: '93/241', dev: '16%', devFrac: '39/241' },
      '10005': { since: '25.05.04 (1 a 5 m desde el inicio)', att: '86%', attFrac: '387/449', usage: '77%', usageFrac: '345/449', dev: '13%', devFrac: '57/449' },
      '10009': { since: '26.08.03 (2 m desde el inicio)', att: '83%', attFrac: '387/469', usage: '23%', usageFrac: '110/469', dev: '20%', devFrac: '95/469' },
      '10011': { since: '26.05.26 (4 m desde el inicio)', att: '86%', attFrac: '544/633', usage: '26%', usageFrac: '165/633', dev: '18%', devFrac: '111/633' },
      '10013': { since: '25.05.04 (1 a 5 m desde el inicio)', att: '85%', attFrac: '556/654', usage: '24%', usageFrac: '157/654', dev: '21%', devFrac: '139/654' },
      '10018': { since: '26.05.04 (5 m desde el inicio)', att: '82%', attFrac: '386/469', usage: '75%', usageFrac: '350/469', dev: '15%', devFrac: '71/469' },
      '10021': { since: '26.05.04 (5 m desde el inicio)', att: '85%', attFrac: '344/405', usage: '76%', usageFrac: '307/405', dev: '15%', devFrac: '62/405' },
      '10022': { since: '26.04.15 (5 m desde el inicio)', att: '85%', attFrac: '321/379', usage: '24%', usageFrac: '91/379', dev: '21%', devFrac: '78/379' },
      '10025': { since: '25.05.04 (1 a 5 m desde el inicio)', att: '86%', attFrac: '540/630', usage: '25%', usageFrac: '159/630', dev: '20%', devFrac: '126/630' },
      '10029': { since: '25.05.04 (1 a 5 m desde el inicio)', att: '86%', attFrac: '421/487', usage: '23%', usageFrac: '114/487', dev: '20%', devFrac: '99/487' }
    }
  }
};


function renderAidtCircleCross(val) {
  if (val === '○') {
    return `<span class="inline-flex items-center justify-center w-5 h-5" title="Sí / Activo"><svg class="w-3.5 h-3.5 text-[#3B82F6]" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="6.5" stroke="currentColor" stroke-width="2"/></svg></span>`;
  }
  return `<span class="inline-flex items-center justify-center w-5 h-5" title="No / Pendiente"><svg class="w-3.5 h-3.5 text-[#F43F5E]" viewBox="0 0 20 20" fill="none"><path d="M5.5 5.5L14.5 14.5M14.5 5.5L5.5 14.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></span>`;
}


function renderM7CalendarPopoverHTML(curYear, curMonth, curDay, monthNamesOnly) {
  const totalD = new Date(curYear, curMonth, 0).getDate();
  const firstW = new Date(curYear, curMonth - 1, 1).getDay();
  const prevTotal = new Date(curYear, curMonth - 1, 0).getDate();
  const cells = [];
  for (let k = firstW - 1; k >= 0; k--) cells.push({ d: prevTotal - k, muted: true });
  for (let d = 1; d <= totalD; d++) cells.push({ d, muted: false });
  let nxt = 1;
  while (cells.length < 42) cells.push({ d: nxt++, muted: true });
  const weeks = [];
  for (let w = 0; w < 42; w += 7) weeks.push(cells.slice(w, w + 7));
  return `
    <div onclick="event.stopPropagation()" style="background-color:#FFFFFF;" class="absolute left-0 top-9 z-50 w-68 bg-white rounded-2xl border border-slate-200 shadow-2xl p-3.5 space-y-2.5 text-[11px]">
      <div class="flex items-center justify-between gap-1.5 font-bold text-slate-800">
        <div class="flex items-center gap-1">
          <select onchange="m7IsolatedState.selectedMonth=Number(this.value); rerenderM7()" class="px-1.5 py-0.5 rounded border border-slate-200 bg-white text-[11px] font-bold text-slate-800 cursor-pointer">
            ${Object.entries(monthNamesOnly).map(([mVal, mLbl]) => `<option value="${mVal}" ${Number(mVal)===curMonth?'selected':''}>${mLbl}</option>`).join('')}
          </select>
          <select onchange="m7IsolatedState.selectedYear=Number(this.value); rerenderM7()" class="px-1.5 py-0.5 rounded border border-slate-200 bg-white text-[11px] font-bold text-slate-800 cursor-pointer">
            ${[2024, 2025, 2026, 2027, 2028].map(yVal => `<option value="${yVal}" ${yVal===curYear?'selected':''}>${yVal}</option>`).join('')}
          </select>
        </div>
        <div class="flex items-center gap-1 text-slate-500">
          <button type="button" onclick="m7ShiftMonth(-1)" class="hover:text-slate-900 cursor-pointer px-1">↑</button>
          <button type="button" onclick="m7ShiftMonth(1)" class="hover:text-slate-900 cursor-pointer px-1">↓</button>
        </div>
      </div>
      <div class="grid grid-cols-7 text-center text-[9.5px] font-bold text-slate-400">
        <span>DO</span><span>LU</span><span>MA</span><span>MI</span><span>JU</span><span>VI</span><span>SA</span>
      </div>
      <div class="space-y-1">
        ${weeks.map(wk => `
          <div class="grid grid-cols-7 text-center gap-0.5">
            ${wk.map(c => {
              const isSel = !c.muted && c.d === curDay;
              return `
                <button type="button" onclick="if(!${c.muted}){m7IsolatedState.selectedDay=${c.d}; m7IsolatedState.datePickerOpen=false; rerenderM7();}"
                        class="py-1 rounded-md cursor-pointer ${isSel ? 'bg-[#2563EB] text-white font-extrabold' : (c.muted ? 'text-slate-300' : 'text-slate-700 hover:bg-slate-100 font-medium')}">
                  ${c.d}
                </button>
              `;
            }).join('')}
          </div>
        `).join('')}
      </div>
      <div class="flex items-center justify-between pt-1.5 border-t border-slate-100 text-[10.5px] font-semibold text-[#2563EB]">
        <button type="button" onclick="m7IsolatedState.selectedYear=2026; m7IsolatedState.selectedMonth=12; m7IsolatedState.selectedDay=9; m7IsolatedState.datePickerOpen=false; rerenderM7()" class="cursor-pointer hover:underline">Borrar</button>
        <button type="button" onclick="m7IsolatedState.selectedYear=2026; m7IsolatedState.selectedMonth=12; m7IsolatedState.selectedDay=9; m7IsolatedState.datePickerOpen=false; rerenderM7()" class="cursor-pointer hover:underline">Hoy</button>
      </div>
    </div>
  `;
}

function renderM7SupervisorSimulator(container) {
  const st = ensureM7IsolatedState();
  const mod = ALL_MODULES_MASTER.find(m => m.id === 'M7');

  const effStep = Math.max(st.step, st.maxStepReached || 1);
  const completedCount = [
    effStep > 1,
    effStep > 2,
    st.visitedAprendizajeTab,
    st.visitedImpl,
    st.selectedSchool === '10011',
    st.searchedGroup3A,
    st.selectedGroup === '3A' && st.clickedElenaInList,
    st.inGroupPanel,
    st.inspectedJake
  ].filter(Boolean).length;
  const pct = isPracticeAt100('M7') ? 100 : Math.min(100, Math.round((completedCount / 9) * 100));

  let activeUrl = 'https://supervisor.aidt.app';
  if (st.step === 2) activeUrl = 'https://accounts.google.com/v3/signin/accountchooser';
  else if (st.step >= 3) {
    if (st.inGroupPanel) activeUrl = 'https://supervisor.aidt.app/#/supervisor/s/10011/c/10011-3A-language/dashboard';
    else if (st.selectedGroup === '3A') activeUrl = 'https://supervisor.aidt.app/#/supervisor/s/10011/c/10011-3A-language';
    else if (st.selectedSchool) activeUrl = `https://supervisor.aidt.app/#/supervisor/s/${st.selectedSchool}`;
    else activeUrl = 'https://supervisor.aidt.app/#/supervisor';
  }

  let viewportHTML = '';
  if (st.step === 1) {
    viewportHTML = renderSharedAidtLoginScreen(
      'm7IsolatedState.step=2; m7IsolatedState.maxStepReached=Math.max(m7IsolatedState.maxStepReached||1, 2); clearSimMistakeToast(); rerenderM7()',
      'Utiliza el método de inicio de sesión recomendado.'
    );
  } else if (st.step === 2) {
    viewportHTML = renderSharedGoogleAccountChooser(
      'm7IsolatedState.step=Math.max(3, m7IsolatedState.maxStepReached||3); m7IsolatedState.maxStepReached=Math.max(m7IsolatedState.maxStepReached||3, 3); clearSimMistakeToast(); rerenderM7()',
      'Selecciona tu cuenta institucional registrada para continuar.'
    );
  } else {
    const curYear = st.selectedYear || 2026;
    const curMonth = st.selectedMonth || 12;
    const curDay = st.selectedDay || 9;
    const snapKey = curYear === 2026 ? `${curMonth}-${curDay}` : '';
    const activeSnap = M7_DATE_SNAPSHOTS[snapKey] || null;
    const monthShortNames = { 1: 'ene', 2: 'feb', 3: 'mar', 4: 'abr', 5: 'may', 6: 'jun', 7: 'jul', 8: 'ago', 9: 'sep', 10: 'oct', 11: 'nov', 12: 'dic' };
    const monthNamesOnly = { 1: 'enero', 2: 'febrero', 3: 'marzo', 4: 'abril', 5: 'mayo', 6: 'junio', 7: 'julio', 8: 'agosto', 9: 'septiembre', 10: 'octubre', 11: 'noviembre', 12: 'diciembre' };
    const dateDisplayLabel = `${curDay} ${monthShortNames[curMonth] || 'dic'} ${curYear}`;

    const resolvedSchools = M7_SCHOOLS_CATALOG.map(s => {
      const snapRow = (activeSnap && activeSnap.rows && activeSnap.rows[s.code]) ? activeSnap.rows[s.code] : {};
      return {
        ...s,
        ...snapRow,
        status: (st.rowStatusOverrides && st.rowStatusOverrides[s.code]) ? st.rowStatusOverrides[s.code] : s.status
      };
    });

    const catFilteredSchools = resolvedSchools.filter(s => {
      if (st.selectedCategory !== 'Todas' && !s.cat.startsWith(st.selectedCategory.replace('Categoría ', ''))) return false;
      return true;
    });

    const countTodas = catFilteredSchools.length;
    const countNueva = catFilteredSchools.filter(s => s.status === 'Nueva').length;
    const countImpl = catFilteredSchools.filter(s => s.status === 'En implementación').length;
    const countAuto = catFilteredSchools.filter(s => s.status === 'Automatizada').length;

    const filteredSchools = catFilteredSchools.filter(s => {
      if (st.statusPillFilter !== 'Todas' && s.status !== st.statusPillFilter) return false;
      if (st.searchQuery.trim()) {
        const q = st.searchQuery.toLowerCase().trim();
        if (!s.name.toLowerCase().includes(q) && !s.code.includes(q)) return false;
      }
      return true;
    });

    const effectiveTotalCount = filteredSchools.length;
    const pSize = st.pageSize || 10;
    const totalPages = Math.max(1, Math.ceil(effectiveTotalCount / pSize));
    const curPage = Math.min(totalPages, Math.max(1, st.currentPage || 1));
    const pageRows = filteredSchools.slice((curPage - 1) * pSize, curPage * pSize);

    const all10GroupStudents = [
      {
        id: 'hernandez', name: 'Hernández Aguilar, Carlos', short: 'Carlos', fin: '47.2%', acc: '61.5%', x: 47.2, y: 38.5,
        recentUnit: 'Repaso / (1) Construcción - Producto: Un texto instructivo', recentLesson: 'Repaso y anticipación',
        classCompPct: '16.3', classCompSub: '13 de 80 actividades de aprendizaje completadas', classCompDetail: 'Problemas completados: 8 · Actividades completadas: 5',
        correctAvgPct: '61.5', correctAvgSub: 'Tasa promedio de respuestas correctas de 2 unidades de lección estudiadas', correctAvgDetail: 'Correctas 5 · Incorrectas 3',
        qRatePct: '16', qRateSub: '8 de 50 problemas completados', aRatePct: '16.7', aRateSub: '5 completadas de un total de 30 actividades',
        acqPct: '25', acqSub: 'De un total de 4 conocimientos, 1 adquiridos', acqCountSub: 'Adquisición completada 1 en total',
        acqList: [{ title: 'Construcción - Producto: Un texto...', date: '2026-10-05', ok: true }],
        dateRange: '28/09/2026 ~ 26-10-05 · 1 aprendidos',
        dateList: [{ title: 'Construcción - Producto: Un texto...', date: '2026-10-05', ok: true }]
      },
      {
        id: 'alvarado', name: 'Alvarado Guerrero, Jake Santiago', short: 'Jake', fin: '61.1%', acc: '72.2%', x: 61.1, y: 27.8,
        recentUnit: 'Repaso / (2) Las tablas de doble entrada', recentLesson: 'Repaso y anticipación',
        classCompPct: '21.3', classCompSub: '17 de 80 actividades de aprendizaje completadas', classCompDetail: 'Problemas completados: 11 · Actividades completadas: 6',
        correctAvgPct: '72', correctAvgSub: 'Tasa promedio de respuestas correctas de 3 unidades de lección estudiadas', correctAvgDetail: 'Correctas 7 · Incorrectas 4',
        qRatePct: '22', qRateSub: '11 de 50 problemas completados', aRatePct: '20', aRateSub: '6 completadas de un total de 30 actividades',
        acqPct: '25', acqSub: 'De un total de 4 conocimientos, 1 adquiridos', acqCountSub: 'Adquisición completada 1 en total',
        acqList: [{ title: 'Construcción - Producto: Un texto...', date: '<span class="notranslate">06/10/2026</span>', ok: true }],
        dateRange: '<span class="notranslate"><span class="notranslate">28/09/2026</span> - <span class="notranslate">06/10/2026</span></span> · 2 aprendidos',
        dateList: [
          { title: 'Construcción - Producto: Un texto...', date: '<span class="notranslate">06/10/2026</span>', ok: true },
          { title: 'Lectura - Narrador y punto de vista', date: '<span class="notranslate">28/09/2026</span>', ok: false }
        ]
      },
      {
        id: 'bonilla', name: 'Bonilla Castro, María Fernanda', short: 'María', fin: '50%', acc: '71.4%', x: 50, y: 28.6,
        recentUnit: 'Repaso / (2) Las tablas de doble entrada', recentLesson: 'Repaso y anticipación',
        classCompPct: '17.5', classCompSub: '14 de 80 actividades de aprendizaje completadas', classCompDetail: 'Problemas completados: 9 · Actividades completadas: 5',
        correctAvgPct: '71.4', correctAvgSub: 'Tasa promedio de respuestas correctas de 2 unidades de lección estudiadas', correctAvgDetail: 'Correctas 6 · Incorrectas 3',
        qRatePct: '18', qRateSub: '9 de 50 problemas completados', aRatePct: '16.7', aRateSub: '5 completadas de un total de 30 actividades',
        acqPct: '25', acqSub: 'De un total de 4 conocimientos, 1 adquiridos', acqCountSub: 'Adquisición completada 1 en total',
        acqList: [{ title: 'Las tablas de doble entrada', date: '<span class="notranslate">06/10/2026</span>', ok: true }],
        dateRange: '26-09-29 ~ 06/10/2026 · 1 aprendidos',
        dateList: [{ title: 'Las tablas de doble entrada', date: '<span class="notranslate">06/10/2026</span>', ok: true }]
      },
      {
        id: 'cruz', name: 'Cruz Hernández, Diego Alejandro', short: 'Diego', fin: '69.4%', acc: '71.4%', x: 69.4, y: 28.6,
        recentUnit: 'Repaso / (2) Las tablas de doble entrada', recentLesson: 'Repaso y anticipación',
        classCompPct: '25', classCompSub: '20 de 80 actividades de aprendizaje completadas', classCompDetail: 'Problemas completados: 13 · Actividades completadas: 7',
        correctAvgPct: '71.4', correctAvgSub: 'Tasa promedio de respuestas correctas de 3 unidades de lección estudiadas', correctAvgDetail: 'Correctas 9 · Incorrectas 4',
        qRatePct: '26', qRateSub: '13 de 50 problemas completados', aRatePct: '23.3', aRateSub: '7 completadas de un total de 30 actividades',
        acqPct: '50', acqSub: 'De un total de 4 conocimientos, 2 adquiridos', acqCountSub: 'Adquisición completada 2 en total',
        acqList: [
          { title: 'Construcción - Producto: Un texto...', date: '2026-10-04', ok: true },
          { title: 'Las tablas de doble entrada', date: '<span class="notranslate">06/10/2026</span>', ok: true }
        ],
        dateRange: '<span class="notranslate"><span class="notranslate">28/09/2026</span> - <span class="notranslate">06/10/2026</span></span> · 2 aprendidos',
        dateList: [
          { title: 'Construcción - Producto: Un texto...', date: '2026-10-04', ok: true },
          { title: 'Las tablas de doble entrada', date: '<span class="notranslate">06/10/2026</span>', ok: true }
        ]
      },
      {
        id: 'escobar', name: 'Escobar Mejía, Valeria Sofía', short: 'Valeria', fin: '55.6%', acc: '56.3%', x: 55.6, y: 43.7,
        recentUnit: 'Repaso / (1) Construcción - Producto: Un texto instructivo', recentLesson: 'Repaso y anticipación',
        classCompPct: '18.8', classCompSub: '15 de 80 actividades de aprendizaje completadas', classCompDetail: 'Problemas completados: 9 · Actividades completadas: 6',
        correctAvgPct: '56.3', correctAvgSub: 'Tasa promedio de respuestas correctas de 2 unidades de lección estudiadas', correctAvgDetail: 'Correctas 5 · Incorrectas 4',
        qRatePct: '18', qRateSub: '9 de 50 problemas completados', aRatePct: '20', aRateSub: '6 completadas de un total de 30 actividades',
        acqPct: '25', acqSub: 'De un total de 4 conocimientos, 1 adquiridos', acqCountSub: 'Adquisición completada 1 en total',
        acqList: [{ title: 'Construcción - Producto: Un texto...', date: '2026-10-03', ok: true }],
        dateRange: '28/09/2026 ~ 26-10-03 · 1 aprendidos',
        dateList: [{ title: 'Construcción - Producto: Un texto...', date: '2026-10-03', ok: true }]
      },
      {
        id: 'flores', name: 'Flores Ramírez, José Daniel', short: 'José', fin: '61.1%', acc: '88.9%', x: 61.1, y: 11.1,
        recentUnit: 'Repaso / (2) Las tablas de doble entrada', recentLesson: 'Repaso y anticipación',
        classCompPct: '22.5', classCompSub: '18 de 80 actividades de aprendizaje completadas', classCompDetail: 'Problemas completados: 11 · Actividades completadas: 7',
        correctAvgPct: '88.9', correctAvgSub: 'Tasa promedio de respuestas correctas de 3 unidades de lección estudiadas', correctAvgDetail: 'Correctas 10 · Incorrectas 1',
        qRatePct: '22', qRateSub: '11 de 50 problemas completados', aRatePct: '23.3', aRateSub: '7 completadas de un total de 30 actividades',
        acqPct: '50', acqSub: 'De un total de 4 conocimientos, 2 adquiridos', acqCountSub: 'Adquisición completada 2 en total',
        acqList: [
          { title: 'Construcción - Producto: Un texto...', date: '2026-10-04', ok: true },
          { title: 'Las tablas de doble entrada', date: '<span class="notranslate">06/10/2026</span>', ok: true }
        ],
        dateRange: '<span class="notranslate"><span class="notranslate">28/09/2026</span> - <span class="notranslate">06/10/2026</span></span> · 2 aprendidos',
        dateList: [
          { title: 'Construcción - Producto: Un texto...', date: '2026-10-04', ok: true },
          { title: 'Las tablas de doble entrada', date: '<span class="notranslate">06/10/2026</span>', ok: true }
        ]
      },
      {
        id: 'garcia', name: 'García López, Camila Andrea', short: 'Camila', fin: '97.2%', acc: '100%', x: 97.2, y: 2,
        recentUnit: 'Repaso / (2) Las tablas de doble entrada', recentLesson: 'Repaso y anticipación',
        classCompPct: '47.5', classCompSub: '38 de 80 actividades de aprendizaje completadas', classCompDetail: 'Problemas completados: 24 · Actividades completadas: 14',
        correctAvgPct: '100', correctAvgSub: 'Tasa promedio de respuestas correctas de 4 unidades de lección estudiadas', correctAvgDetail: 'Correctas 24 · Incorrectas 0',
        qRatePct: '48', qRateSub: '24 de 50 problemas completados', aRatePct: '46.7', aRateSub: '14 completadas de un total de 30 actividades',
        acqPct: '75', acqSub: 'De un total de 4 conocimientos, 3 adquiridos', acqCountSub: 'Adquisición completada 3 en total',
        acqList: [
          { title: 'Construcción - Producto: Un texto...', date: '2026-10-02', ok: true },
          { title: 'Las tablas de doble entrada', date: '2026-10-05', ok: true },
          { title: 'Lectura - Personajes y ambiente', date: '<span class="notranslate">06/10/2026</span>', ok: true }
        ],
        dateRange: '<span class="notranslate"><span class="notranslate">28/09/2026</span> - <span class="notranslate">06/10/2026</span></span> · 3 aprendidos',
        dateList: [
          { title: 'Construcción - Producto: Un texto...', date: '2026-10-02', ok: true },
          { title: 'Las tablas de doble entrada', date: '2026-10-05', ok: true },
          { title: 'Lectura - Personajes y ambiente', date: '<span class="notranslate">06/10/2026</span>', ok: true }
        ]
      },
      {
        id: 'henriquez', name: 'Henríquez Portillo, Luis Fernando', short: 'Luis', fin: '97.2%', acc: '70%', x: 97.2, y: 30,
        recentUnit: 'Repaso / (2) Las tablas de doble entrada', recentLesson: 'Repaso y anticipación',
        classCompPct: '45', classCompSub: '36 de 80 actividades de aprendizaje completadas', classCompDetail: 'Problemas completados: 22 · Actividades completadas: 14',
        correctAvgPct: '70', correctAvgSub: 'Tasa promedio de respuestas correctas de 4 unidades de lección estudiadas', correctAvgDetail: 'Correctas 15 · Incorrectas 7',
        qRatePct: '44', qRateSub: '22 de 50 problemas completados', aRatePct: '46.7', aRateSub: '14 completadas de un total de 30 actividades',
        acqPct: '50', acqSub: 'De un total de 4 conocimientos, 2 adquiridos', acqCountSub: 'Adquisición completada 2 en total',
        acqList: [
          { title: 'Construcción - Producto: Un texto...', date: '2026-10-03', ok: true },
          { title: 'Las tablas de doble entrada', date: '<span class="notranslate">06/10/2026</span>', ok: true }
        ],
        dateRange: '<span class="notranslate"><span class="notranslate">28/09/2026</span> - <span class="notranslate">06/10/2026</span></span> · 2 aprendidos',
        dateList: [
          { title: 'Construcción - Producto: Un texto...', date: '2026-10-03', ok: true },
          { title: 'Las tablas de doble entrada', date: '<span class="notranslate">06/10/2026</span>', ok: true }
        ]
      },
      {
        id: 'iraheta', name: 'Iraheta Molina, Ana Gabriela', short: 'Ana', fin: '77.8%', acc: '100%', x: 77.8, y: 2,
        recentUnit: 'Repaso / (2) Las tablas de doble entrada', recentLesson: 'Repaso y anticipación',
        classCompPct: '35', classCompSub: '28 de 80 actividades de aprendizaje completadas', classCompDetail: 'Problemas completados: 18 · Actividades completadas: 10',
        correctAvgPct: '100', correctAvgSub: 'Tasa promedio de respuestas correctas de 3 unidades de lección estudiadas', correctAvgDetail: 'Correctas 18 · Incorrectas 0',
        qRatePct: '36', qRateSub: '18 de 50 problemas completados', aRatePct: '33.3', aRateSub: '10 completadas de un total de 30 actividades',
        acqPct: '50', acqSub: 'De un total de 4 conocimientos, 2 adquiridos', acqCountSub: 'Adquisición completada 2 en total',
        acqList: [
          { title: 'Construcción - Producto: Un texto...', date: '2026-10-03', ok: true },
          { title: 'Las tablas de doble entrada', date: '<span class="notranslate">06/10/2026</span>', ok: true }
        ],
        dateRange: '<span class="notranslate"><span class="notranslate">28/09/2026</span> - <span class="notranslate">06/10/2026</span></span> · 2 aprendidos',
        dateList: [
          { title: 'Construcción - Producto: Un texto...', date: '2026-10-03', ok: true },
          { title: 'Las tablas de doble entrada', date: '<span class="notranslate">06/10/2026</span>', ok: true }
        ]
      },
      {
        id: 'juarez', name: 'Juárez Rivas, Carlos Eduardo', short: 'Eduardo', fin: '94.4%', acc: '75.9%', x: 94.4, y: 24.1,
        recentUnit: 'Repaso / (2) Las tablas de doble entrada', recentLesson: 'Repaso y anticipación',
        classCompPct: '42.5', classCompSub: '34 de 80 actividades de aprendizaje completadas', classCompDetail: 'Problemas completados: 21 · Actividades completadas: 13',
        correctAvgPct: '75.9', correctAvgSub: 'Tasa promedio de respuestas correctas de 4 unidades de lección estudiadas', correctAvgDetail: 'Correctas 16 · Incorrectas 5',
        qRatePct: '42', qRateSub: '21 de 50 problemas completados', aRatePct: '43.3', aRateSub: '13 completadas de un total de 30 actividades',
        acqPct: '50', acqSub: 'De un total de 4 conocimientos, 2 adquiridos', acqCountSub: 'Adquisición completada 2 en total',
        acqList: [
          { title: 'Construcción - Producto: Un texto...', date: '2026-10-03', ok: true },
          { title: 'Las tablas de doble entrada', date: '<span class="notranslate">06/10/2026</span>', ok: true }
        ],
        dateRange: '<span class="notranslate"><span class="notranslate">28/09/2026</span> - <span class="notranslate">06/10/2026</span></span> · 2 aprendidos',
        dateList: [
          { title: 'Construcción - Producto: Un texto...', date: '2026-10-03', ok: true },
          { title: 'Las tablas de doble entrada', date: '<span class="notranslate">06/10/2026</span>', ok: true }
        ]
      }
        ,{ id: 'diaz', name: 'Díaz García, Julia', short: 'Julia', fin: '72.0%', acc: '80.0%', x: 72.0, y: 20.0, recentUnit: 'Repaso / (2) Las tablas de doble entrada', recentLesson: 'Repaso y anticipación' }
        ,{ id: 'dominguez', name: 'Domínguez Navarro, Mateo', short: 'Mateo', fin: '68.5%', acc: '75.0%', x: 68.5, y: 25.0, recentUnit: 'Repaso / (2) Las tablas de doble entrada', recentLesson: 'Repaso y anticipación' }
        ,{ id: 'fernandez_e', name: 'Fernández Pérez, Elena', short: 'Elena', fin: '64.0%', acc: '70.0%', x: 64.0, y: 30.0, recentUnit: 'Repaso / (2) Las tablas de doble entrada', recentLesson: 'Repaso y anticipación' }
        ,{ id: 'gil', name: 'Gil Torres, Elena', short: 'Elena', fin: '81.2%', acc: '88.0%', x: 81.2, y: 12.0, recentUnit: 'Repaso / (2) Las tablas de doble entrada', recentLesson: 'Repaso y anticipación' }
        ,{ id: 'gomez', name: 'Gómez Sánchez, Carmen', short: 'Carmen', fin: '70.0%', acc: '78.0%', x: 70.0, y: 22.0, recentUnit: 'Repaso / (2) Las tablas de doble entrada', recentLesson: 'Repaso y anticipación' }
        ,{ id: 'gonzalez', name: 'González Ruiz, Lucas', short: 'Lucas', fin: '75.5%', acc: '82.0%', x: 75.5, y: 18.0, recentUnit: 'Repaso / (2) Las tablas de doble entrada', recentLesson: 'Repaso y anticipación' }
        ,{ id: 'moreno_p', name: 'Moreno Domínguez, Paula', short: 'Paula', fin: '66.0%', acc: '72.0%', x: 66.0, y: 28.0, recentUnit: 'Repaso / (2) Las tablas de doble entrada', recentLesson: 'Repaso y anticipación' }
        ,{ id: 'navarro_s', name: 'Navarro García, Sara', short: 'Sara', fin: '79.0%', acc: '85.0%', x: 79.0, y: 15.0, recentUnit: 'Repaso / (2) Las tablas de doble entrada', recentLesson: 'Repaso y anticipación' }
        ,{ id: 'vazquez_e', name: 'Vázquez López, Elena', short: 'Elena', fin: '63.5%', acc: '68.0%', x: 63.5, y: 32.0, recentUnit: 'Repaso / (2) Las tablas de doble entrada', recentLesson: 'Repaso y anticipación' }
    ];

    let rightBodyHTML = '';
    if (st.inGroupPanel) {
      const selectedStuObj = all10GroupStudents.find(s => s.name === st.panelStudent) || null;
      const isStudentView = Boolean(selectedStuObj);
      const u1Open = st.panelL1Open !== false;
      const u2Open = !!st.panelL2Open;
      const u3Open = !!st.panelL3Open;
      const u4Open = !!st.panelL4Open;
      const isUnit2 = st.panelUnit === 'Unidad 2. El mundo de la novela';

      rightBodyHTML = `
        <div class="space-y-4 text-xs pb-10">
          <div class="flex items-center justify-between flex-wrap gap-2">
            <div class="flex items-center gap-2 flex-wrap">
              <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-bold text-[10px]">Categoría A</span>
              <span class="px-2 py-0.5 rounded bg-rose-50 text-rose-600 font-bold text-[10px]">Nueva</span>
              <span class="text-[11px] text-slate-400">26.05.26 (6 m desde el inicio) | A Coruña | 10011 | 3° / A / Lenguaje / Clase regular / Mañana</span>
            </div>
            ${isStudentView ? `
              <button type="button" onclick="m7HandleSelectPanelStudent('Toda la clase')"
                      class="px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-bold text-[11px] cursor-pointer">
                ‹ Volver a Toda la clase
              </button>
            ` : ''}
          </div>

          <div class="flex items-center justify-between flex-wrap gap-3">
            <div class="inline-flex items-center gap-3">
              <div class="w-9 h-9 rounded-xl bg-[#65A30D] text-white flex flex-col items-center justify-center shrink-0 shadow-2xs leading-none gap-0.5">
                <div class="flex items-center gap-0.5 text-[9px] font-bold"><span>○</span><span>≡</span></div>
                <div class="flex items-center gap-0.5 text-[9px] font-bold"><span>×</span><span>≡</span></div>
              </div>
              <h4 class="text-lg font-extrabold text-slate-900 leading-none m-0">Tablero de Clase de Lenguaje</h4>
              <select onchange="m7HandleSelectPanelStudent(this.value)"
                      class="ml-1 px-3.5 py-1.5 rounded-xl border-2 border-[#2563EB] bg-white text-xs font-bold text-[#1D4ED8] cursor-pointer">
                <option value="Toda la clase" ${!isStudentView ? 'selected' : ''}>Toda la clase</option>
                ${all10GroupStudents.map(s => `<option value="${s.name}" ${st.panelStudent === s.name ? 'selected' : ''}>${s.name}</option>`).join('')}
              </select>
            </div>
          </div>

          ${!isStudentView ? `
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div class="lg:col-span-5 space-y-3">
                <div class="grid grid-cols-2 gap-3">
                  <div class="p-4 rounded-2xl bg-white border border-slate-200">
                    <div class="text-slate-600 font-semibold">No. de estudiantes</div>
                    <div class="text-2xl font-extrabold text-slate-900 mt-2">10 <span class="text-xs font-semibold text-slate-500">Estudiante(s)</span></div>
                  </div>
                  <div class="p-4 rounded-2xl bg-white border border-slate-200 flex items-center justify-between">
                    <div>
                      <div class="text-slate-600 font-semibold">Aciertos promedio de la clase</div>
                      <div class="text-2xl font-extrabold text-slate-900 mt-1">76.8<span class="text-sm">%</span></div>
                    </div>
                    <i class="fa-solid fa-bullseye text-2xl text-slate-700"></i>
                  </div>
                </div>
                <div class="p-4 rounded-2xl bg-white border border-slate-200 flex items-center justify-between">
                  <div>
                    <div class="text-slate-600 font-semibold">Tasa de progreso de la clase</div>
                    <div class="text-2xl font-extrabold text-slate-900 mt-1">50<span class="text-sm">%</span></div>
                    <div class="text-[10.5px] text-slate-400 mt-1">Total 4 clases, 2 clases completadas</div>
                  </div>
                  <div class="w-12 h-12 rounded-full border-4 border-amber-400 flex items-center justify-center font-extrabold text-[11px] text-slate-800">50%</div>
                </div>
                <div class="p-4 rounded-2xl bg-white border border-slate-200 space-y-1">
                  <div class="text-slate-600 font-semibold">Clase actual</div>
                  <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80">
                    <div class="text-[10px] text-slate-400">Repaso</div>
                    <div class="font-extrabold text-slate-900">(1) Construcción - Producto: Un texto instructivo</div>
                  </div>
                </div>
              </div>

              <div class="lg:col-span-7 p-4 rounded-2xl bg-white border border-slate-200 space-y-2">
                <div class="font-extrabold text-slate-900">Progreso de los estudiantes</div>
                <div class="relative h-52 border border-slate-200 ml-8 bg-white">
                  <div class="absolute inset-x-0 top-[20%] border-t border-slate-100"></div>
                  <div class="absolute inset-x-0 top-[40%] border-t border-slate-100"></div>
                  <div class="absolute inset-x-0 top-[60%] border-t border-slate-100"></div>
                  <div class="absolute inset-x-0 top-[80%] border-t border-slate-100"></div>
                  <span class="absolute -left-8 top-0 text-[9.5px] text-slate-400">100%</span>
                  <span class="absolute -left-7 top-[38%] text-[9.5px] text-slate-400">60%</span>
                  <span class="absolute -left-7 top-[78%] text-[9.5px] text-slate-400">20%</span>
                  <span class="absolute -left-6 bottom-0 text-[9.5px] text-slate-400">0%</span>
                  ${all10GroupStudents.map(d => `
                    <div onclick="m7HandleSelectPanelStudent('${d.name}')" class="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-10 hover:z-50" style="left:${d.x}%; top:${d.y}%;">
                      <div class="w-4 h-4 rounded-full transition bg-amber-300/45 border-2 border-amber-400 group-hover:bg-amber-400 group-hover:scale-125"></div>
                      <div style="background-color:#FFFFFF;" class="hidden group-hover:block absolute left-4 top-1 z-50 w-56 p-3 rounded-xl bg-white border border-slate-200 shadow-xl text-[10.5px] space-y-1 pointer-events-none">
                        <div class="font-bold text-slate-900 flex items-center gap-1.5">
                          <span class="w-4 h-4 rounded-full bg-[#4F46E5] text-white text-[8px] flex items-center justify-center font-extrabold">${d.name.charAt(0)}</span>
                          <span class="truncate">${d.name}</span>
                        </div>
                        <div class="text-slate-600">Aciertos <strong>${d.acc}</strong></div>
                        ${d.id === 'alvarado' ? `<div class="text-slate-500">En comparación con la tasa promedio de aciertos de la clase <span class="px-1.5 py-0.2 rounded bg-rose-50 text-rose-600 font-bold">4.6% ↓</span></div>` : ''}
                        <div class="text-slate-600">Clases completadas <strong>${d.fin}</strong></div>
                      </div>
                    </div>
                  `).join('')}
                </div>
                <div class="ml-8 pt-1 flex justify-between text-[9.5px] text-slate-400"><span>0%</span><span>20%</span><span>40%</span><span>60%</span><span>80%</span><span>100%</span></div>
              </div>
            </div>

            <div id="m7PanelUnitAccordionWrap" class="space-y-3">
              <h5 class="text-base font-extrabold text-slate-900">Estado de aprendizaje por unidad</h5>
              <select onchange="m7IsolatedState.panelUnit=this.value; rerenderM7()" class="w-full max-w-md px-3.5 py-2 rounded-xl border border-slate-200 bg-white font-semibold text-slate-800 cursor-pointer">
                <option value="Repaso" ${!isUnit2?'selected':''}>Repaso</option>
                <option value="Unidad 2. El mundo de la novela" ${isUnit2?'selected':''}>Unidad 2. El mundo de la novela</option>
              </select>

              ${!isUnit2 ? `
                <div class="rounded-2xl border border-slate-200 bg-white overflow-hidden">
                  <button type="button" onclick="m7IsolatedState.panelL1Open=!${u1Open}; rerenderM7()" class="w-full p-3.5 flex items-center justify-between text-left hover:bg-slate-50 cursor-pointer">
                    <span class="font-extrabold text-slate-900">${u1Open ? '▾' : '▸'} (1) Construcción - Producto: Un texto instructivo</span>
                    <span class="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">En público</span>
                  </button>
                  ${u1Open ? `
                    <div class="p-4 border-t border-slate-100 space-y-3 bg-[#FAFAFA]">
                      <div class="flex items-center justify-between">
                        <span class="font-extrabold text-slate-800">Repaso y anticipación</span>
                        <span class="text-[10.5px] text-slate-500">Tasa de finalización 70% · Aciertos 76.5%</span>
                      </div>
                      <div class="flex flex-wrap gap-1.5">
                        ${[
                          { v: '80%', c: 'bg-[#6EE7B7] text-slate-900', l: 'Detectives' },
                          { v: '✓', c: 'bg-[#C4B5FD] text-slate-900', l: 'Tablas (1)' },
                          { v: '80%', c: 'bg-[#6EE7B7] text-slate-900', l: 'Tablas (2)' },
                          { v: '✓', c: 'bg-[#C4B5FD] text-slate-900', l: 'Recreo' },
                          { v: '90%', c: 'bg-[#6EE7B7] text-slate-900', l: 'P1' },
                          { v: '80%', c: 'bg-[#6EE7B7] text-slate-900', l: 'P2' },
                          { v: '70%', c: 'bg-[#6EE7B7] text-slate-900', l: 'P3' },
                          { v: '88.9%', c: 'bg-[#6EE7B7] text-slate-900', l: 'P4' },
                          { v: '66.7%', c: 'bg-[#FCD34D] text-slate-900', l: 'P5' },
                          { v: '62.5%', c: 'bg-[#FCD34D] text-slate-900', l: 'P6' },
                          { v: '100%', c: 'bg-[#6EE7B7] text-slate-900', l: 'Mensaje' }
                        ].map(b => `
                          <div class="w-14 text-center">
                            <div class="py-1 rounded font-bold text-[10px] ${b.c}">${b.v}</div>
                            <div class="text-[9px] text-slate-500 truncate mt-0.5">${b.l}</div>
                          </div>
                        `).join('')}
                      </div>
                    </div>
                  ` : ''}
                </div>

                <div class="rounded-2xl border border-slate-200 bg-white overflow-hidden">
                  <button type="button" onclick="m7IsolatedState.panelL2Open=!${u2Open}; rerenderM7()" class="w-full p-3.5 flex items-center justify-between text-left hover:bg-slate-50 cursor-pointer">
                    <span class="font-extrabold text-slate-900">${u2Open ? '▾' : '▸'} (2) Las tablas de doble entrada</span>
                    <span class="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">En público</span>
                  </button>
                  ${u2Open ? `
                    <div class="p-4 border-t border-slate-100 space-y-3 bg-[#FAFAFA]">
                      <div class="flex items-center justify-between">
                        <span class="font-extrabold text-slate-800">Repaso y anticipación</span>
                        <span class="text-[10.5px] text-slate-500">Tasa de finalización 30% (3/10) · Aciertos 75.7%</span>
                      </div>
                      <div class="flex flex-wrap gap-1.5">
                        ${[
                          { v: '✓', c: 'bg-[#C4B5FD] text-slate-900', l: 'Exploración' },
                          { v: '85%', c: 'bg-[#6EE7B7] text-slate-900', l: 'Lectura (1)' },
                          { v: '75%', c: 'bg-[#6EE7B7] text-slate-900', l: 'Lectura (2)' },
                          { v: '✓', c: 'bg-[#C4B5FD] text-slate-900', l: 'Síntesis' },
                          { v: '80%', c: 'bg-[#6EE7B7] text-slate-900', l: 'P1' },
                          { v: '72.7%', c: 'bg-[#6EE7B7] text-slate-900', l: 'P2' },
                          { v: '65%', c: 'bg-[#FCD34D] text-slate-900', l: 'P3' },
                          { v: '76%', c: 'bg-[#6EE7B7] text-slate-900', l: 'P4' },
                          { v: '90%', c: 'bg-[#6EE7B7] text-slate-900', l: 'Cierre' }
                        ].map(b => `
                          <div class="w-14 text-center">
                            <div class="py-1 rounded font-bold text-[10px] ${b.c}">${b.v}</div>
                            <div class="text-[9px] text-slate-500 truncate mt-0.5">${b.l}</div>
                          </div>
                        `).join('')}
                      </div>
                    </div>
                  ` : ''}
                </div>
              ` : `
                <div class="rounded-2xl border border-slate-200 bg-white overflow-hidden">
                  <button type="button" onclick="m7IsolatedState.panelL3Open=!${u3Open}; rerenderM7()" class="w-full p-3.5 flex items-center justify-between text-left hover:bg-slate-50 cursor-pointer">
                    <span class="font-extrabold text-slate-900">${u3Open ? '▾' : '▸'} (1) Lectura - Personajes y ambiente</span>
                    <span class="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200 text-[10px] font-bold">Programada</span>
                  </button>
                  ${u3Open ? `
                    <div class="p-4 border-t border-slate-100 bg-[#FAFAFA] text-[11px] text-slate-500">
                      Clase programada para la Unidad 2. El mundo de la novela · Sin registros de finalización aún.
                    </div>
                  ` : ''}
                </div>

                <div class="rounded-2xl border border-slate-200 bg-white overflow-hidden">
                  <button type="button" onclick="m7IsolatedState.panelL4Open=!${u4Open}; rerenderM7()" class="w-full p-3.5 flex items-center justify-between text-left hover:bg-slate-50 cursor-pointer">
                    <span class="font-extrabold text-slate-900">${u4Open ? '▾' : '▸'} (2) Lectura - Narrador y punto de vista</span>
                    <span class="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200 text-[10px] font-bold">Programada</span>
                  </button>
                  ${u4Open ? `
                    <div class="p-4 border-t border-slate-100 bg-[#FAFAFA] text-[11px] text-slate-500">
                      Clase programada para la Unidad 2. El mundo de la novela · Sin registros de finalización aún.
                    </div>
                  ` : ''}
                </div>
              `}
            </div>

            <div class="space-y-3">
              <h5 class="text-base font-extrabold text-slate-900">Ver el estado de aprendizaje en detalle</h5>
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
                <div class="lg:col-span-6 p-4 rounded-2xl bg-white border border-slate-200 space-y-2">
                  <div class="font-extrabold text-slate-900">Lista de clases</div>
                  <div class="divide-y divide-slate-100">
                    <div onclick="m7IsolatedState.panelUnit='Repaso'; m7IsolatedState.panelL1Open=true; rerenderM7(); document.getElementById('m7PanelUnitAccordionWrap')?.scrollIntoView({behavior:'smooth', block:'nearest'})"
                         class="py-2 px-1.5 rounded-lg hover:bg-slate-50 flex items-center justify-between cursor-pointer transition">
                      <div><div class="font-bold">1 · (1) Construcción - Producto: Un texto...</div><div class="text-[10px] text-slate-400">Repaso</div></div>
                      <span class="font-mono font-bold">0% (0/10) · 76.5%</span>
                    </div>
                    <div onclick="m7IsolatedState.panelUnit='Repaso'; m7IsolatedState.panelL2Open=true; rerenderM7(); document.getElementById('m7PanelUnitAccordionWrap')?.scrollIntoView({behavior:'smooth', block:'nearest'})"
                         class="py-2 px-1.5 rounded-lg hover:bg-slate-50 flex items-center justify-between cursor-pointer transition">
                      <div><div class="font-bold">2 · (2) Las tablas de doble entrada</div><div class="text-[10px] text-slate-400">Repaso</div></div>
                      <span class="font-mono font-bold text-emerald-600">30% (3/10) · 75.7%</span>
                    </div>
                    <div onclick="m7IsolatedState.panelUnit='Unidad 2. El mundo de la novela'; m7IsolatedState.panelL3Open=true; rerenderM7(); document.getElementById('m7PanelUnitAccordionWrap')?.scrollIntoView({behavior:'smooth', block:'nearest'})"
                         class="py-2 px-1.5 rounded-lg hover:bg-slate-50 flex items-center justify-between cursor-pointer transition">
                      <div><div class="font-bold">3 · (1) Lectura - Personajes y ambiente</div><div class="text-[10px] text-slate-400">Unidad 2. El mundo de la novela</div></div>
                      <span class="text-slate-400">Programada</span>
                    </div>
                    <div onclick="m7IsolatedState.panelUnit='Unidad 2. El mundo de la novela'; m7IsolatedState.panelL4Open=true; rerenderM7(); document.getElementById('m7PanelUnitAccordionWrap')?.scrollIntoView({behavior:'smooth', block:'nearest'})"
                         class="py-2 px-1.5 rounded-lg hover:bg-slate-50 flex items-center justify-between cursor-pointer transition">
                      <div><div class="font-bold">4 · (2) Lectura - Narrador y punto de vista</div><div class="text-[10px] text-slate-400">Unidad 2. El mundo de la novela</div></div>
                      <span class="text-slate-400">Programada</span>
                    </div>
                  </div>
                </div>
                <div class="lg:col-span-6 p-4 rounded-2xl bg-white border border-slate-200 space-y-2">
                  <div class="font-extrabold text-slate-900">Registro de aprendizaje por estudiante</div>
                  <div class="divide-y divide-slate-100">
                    ${all10GroupStudents.map((s, idx) => `
                      <div onclick="m7HandleSelectPanelStudent('${s.name}')" class="py-2 flex items-center justify-between hover:bg-blue-50/60 px-1.5 rounded-lg cursor-pointer">
                        <div><span class="font-mono text-slate-400 mr-2">${idx + 1}</span><span class="font-bold text-slate-900">${s.name}</span></div>
                        <div class="flex items-center gap-4 font-mono">
                          <span class="text-emerald-600 font-bold">${s.fin}</span>
                          <span class="font-bold text-slate-800">${s.acc}</span>
                        </div>
                      </div>
                    `).join('')}
                  </div>
                </div>
              </div>
            </div>
          ` : `
            <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
              <div class="md:col-span-4 p-5 rounded-2xl bg-white border border-slate-200 flex flex-col items-center justify-center text-center space-y-2.5">
                <div class="w-16 h-16 rounded-full bg-[#2563EB] text-white font-extrabold text-sm flex items-center justify-center shadow-2xs">${selectedStuObj.short}</div>
                <div class="text-base font-extrabold text-slate-900">${selectedStuObj.name}</div>
                <div class="w-full pt-3 border-t border-slate-100 text-left">
                  <div class="text-[10.5px] text-slate-400">Aprendizaje reciente</div>
                  <div class="mt-1 p-2.5 rounded-xl bg-slate-50 border border-slate-200/80">
                    <div class="text-[10px] text-slate-400">${selectedStuObj.recentUnit}</div>
                    <div class="font-bold text-slate-800">${selectedStuObj.recentLesson}</div>
                  </div>
                </div>
              </div>
              <div class="md:col-span-8 grid grid-cols-2 gap-3">
                <div class="p-4 rounded-2xl bg-white border border-slate-200 space-y-1">
                  <div class="font-bold text-slate-800">Clases completadas</div>
                  <div class="text-[11px] text-slate-400">${selectedStuObj.classCompSub}</div>
                  <div class="text-2xl font-extrabold text-slate-900 pt-2">${selectedStuObj.classCompPct}<span class="text-sm">%</span></div>
                  <div class="text-[10px] text-slate-500 pt-1">${selectedStuObj.classCompDetail}</div>
                </div>
                <div class="p-4 rounded-2xl bg-white border border-slate-200 space-y-1">
                  <div class="font-bold text-slate-800">Promedio de tasa de respuestas correctas</div>
                  <div class="text-[11px] text-slate-400">${selectedStuObj.correctAvgSub}</div>
                  <div class="text-2xl font-extrabold text-slate-900 pt-2">${selectedStuObj.correctAvgPct}<span class="text-sm">%</span></div>
                  <div class="text-[10px] text-emerald-700 pt-1">${selectedStuObj.correctAvgDetail}</div>
                </div>
                <div class="p-4 rounded-2xl bg-white border border-slate-200 space-y-1">
                  <div class="font-bold text-slate-800">Tasa de finalización de preguntas</div>
                  <div class="text-[11px] text-slate-400">${selectedStuObj.qRateSub}</div>
                  <div class="text-2xl font-extrabold text-slate-900 pt-2">${selectedStuObj.qRatePct}<span class="text-sm">%</span></div>
                </div>
                <div class="p-4 rounded-2xl bg-white border border-slate-200 space-y-1">
                  <div class="font-bold text-slate-800">Tasa de finalización de actividades</div>
                  <div class="text-[11px] text-slate-400">${selectedStuObj.aRateSub}</div>
                  <div class="text-2xl font-extrabold text-slate-900 pt-2">${selectedStuObj.aRatePct}<span class="text-sm">%</span></div>
                </div>
              </div>
            </div>

            <div class="space-y-2">
              <h5 class="text-base font-extrabold text-slate-900">Estado de logro de conocimiento</h5>
              <div class="p-4 rounded-2xl bg-white border border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <div class="font-bold text-slate-800">Tasa de adquisición</div>
                  <div class="text-[11px] text-slate-400">${selectedStuObj.acqSub}</div>
                  <div class="text-2xl font-extrabold text-slate-900 pt-2">${selectedStuObj.acqPct}<span class="text-sm">%</span></div>
                </div>
                <div>
                  <div class="font-bold text-slate-800">Lista de conocimientos</div>
                  <div class="text-[11px] text-slate-400">${selectedStuObj.acqCountSub}</div>
                  <div class="mt-2 space-y-1.5">
                    ${selectedStuObj.acqList.map(k => `
                      <div class="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold text-[10.5px]">
                        <span>${k.title}</span>
                        <span class="px-1.5 py-0.2 rounded bg-emerald-600 text-white">${k.date}</span>
                      </div>
                    `).join('')}
                  </div>
                </div>
                <div>
                  <div class="font-bold text-slate-800">Lista por Fecha de aprendizaje</div>
                  <div class="text-[10.5px] text-slate-400">${selectedStuObj.dateRange}</div>
                  <div class="mt-2 space-y-1.5">
                    ${selectedStuObj.dateList.map(d => `
                      <div class="inline-flex items-center gap-2 px-2.5 py-1 rounded-full ${d.ok ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-rose-50 border-rose-200 text-rose-700'} border font-bold text-[10.5px]">
                        <span>${d.title}</span>
                        <span class="px-1.5 py-0.2 rounded ${d.ok ? 'bg-emerald-600' : 'bg-rose-600'} text-white">${d.date}</span>
                      </div>
                    `).join('')}
                  </div>
                </div>
              </div>
            </div>
          `}
        </div>
      `;
    } else if (st.selectedGroup) {
      const is1B = st.selectedGroup === '1B-L';
      const groupTitle = is1B ? '1B Clase de Lenguaje' : '3A Clase de Lenguaje';
      const groupMeta = is1B
        ? '26.05.26 (6 m desde el inicio) | A Coruña | 10011 | 1° / B / Lenguaje / Clase regular / Mañana'
        : '26.05.26 (6 m desde el inicio) | A Coruña | 10011 | 3° / A / Lenguaje / Clase regular / Mañana';
      const groupTeachers = is1B ? [
        { nip: 'ninguno', dui: 'ninguno', name: 'Docente', email: '10011-1b@aidt.app', phone: '-', uso: '○', att: '○' },
        { nip: '1995839', dui: '28398686', name: 'Moreno Torres, Carmen', email: 'carmen.moreno@aidt.app', phone: '7313 7689', uso: '○', att: '○' }
      ] : [
        { nip: 'ninguno', dui: 'ninguno', name: 'Docente', email: '10011-3a@aidt.app', phone: '-', uso: '×', att: '×' },
        { nip: '1238718', dui: '26731626', name: 'López Vázquez, Paula', email: 'paula.lopez@aidt.app', phone: '6648 5132', uso: '×', att: '×' }
      ];
      const groupStudents = is1B ? [
        { id: 'alvarez_a', name: 'Álvarez Hernández, Álvaro', code: '10974448@aidt.app', att: '○', usage: '○', dev: '×' },
        { id: 'alvarez_p', name: 'Álvarez Torres, Pablo', code: '10578078@aidt.app', att: '○', usage: '×', dev: '×' },
        { id: 'diaz_d', name: 'Díaz Navarro, Daniel', code: '10303771@aidt.app', att: '×', usage: '×', dev: '×' },
        { id: 'diaz_c', name: 'Díaz Sánchez, Carmen', code: '10548452@aidt.app', att: '○', usage: '×', dev: '×' },
        { id: 'fernandez_s', name: 'Fernández Álvarez, Sergio', code: '10399537@aidt.app', att: '○', usage: '×', dev: '×' },
        { id: 'fernandez_el', name: 'Fernández Moreno, Elena', code: '10437764@aidt.app', att: '○', usage: '×', dev: '×' },
        { id: 'garcia_m', name: 'García Jiménez, Mateo', code: '11052940@aidt.app', att: '×', usage: '×', dev: '○' },
        { id: 'gil_c', name: 'Gil Álvarez, Carmen', code: '10727946@aidt.app', att: '×', usage: '×', dev: '×' },
        { id: 'lopez_l', name: 'López Jiménez, Lucía', code: '10994629@aidt.app', att: '○', usage: '×', dev: '×' },
        { id: 'munoz_p', name: 'Muñoz Álvarez, Pablo', code: '10027032@aidt.app', att: '×', usage: '○', dev: '×' }
      ] : [
        { id: 'diaz', name: 'Díaz García, Julia', code: '10110668@aidt.app', att: '○', usage: '×', dev: '○' },
        { id: 'dominguez', name: 'Domínguez Navarro, Mateo', code: '11089384@aidt.app', att: '○', usage: '×', dev: '×' },
        { id: 'fernandez_e', name: 'Fernández Pérez, Elena', code: '10446574@aidt.app', att: '×', usage: '×', dev: '×' },
        { id: 'gil', name: 'Gil Torres, Elena', code: '10425514@aidt.app', att: '○', usage: '○', dev: '×' },
        { id: 'gomez', name: 'Gómez Sánchez, Carmen', code: '10681634@aidt.app', att: '○', usage: '×', dev: '×' },
        { id: 'gonzalez', name: 'González Ruiz, Lucas', code: '10394812@aidt.app', att: '○', usage: '○', dev: '×' },
        { id: 'hernandez_c', name: 'Hernández Aguilar, Carlos', code: '10512894@aidt.app', att: '○', usage: '○', dev: '×' },
        { id: 'martin_c', name: 'Martín López, Carmen', code: '10476074@aidt.app', att: '○', usage: '×', dev: '×' },
        { id: 'alvarado', name: 'Alvarado Guerrero, Jake Santiago', code: '10794963@aidt.app', att: '○', usage: '×', dev: '×' },
        { id: 'martinez_s', name: 'Martínez Martín, Sergio', code: '10221135@aidt.app', att: '○', usage: '×', dev: '×' },
        { id: 'moreno_p', name: 'Moreno Domínguez, Paula', code: '10252431@aidt.app', att: '○', usage: '×', dev: '×' },
        { id: 'moreno_s', name: 'Moreno Gómez, Sergio', code: '10424631@aidt.app', att: '○', usage: '×', dev: '×' },
        { id: 'moreno_d', name: 'Moreno Muñoz, Diego', code: '10617378@aidt.app', att: '○', usage: '×', dev: '×' },
        { id: 'munoz_gm', name: 'Muñoz Gómez, Manuel', code: '10736523@aidt.app', att: '○', usage: '○', dev: '○' },
        { id: 'munoz_mm', name: 'Muñoz Martínez, Manuel', code: '10165145@aidt.app', att: '○', usage: '○', dev: '○' },
        { id: 'navarro_s', name: 'Navarro García, Sara', code: '11077810@aidt.app', att: '○', usage: '○', dev: '○' },
        { id: 'perez_v', name: 'Pérez Ramos, Valeria', code: '10414656@aidt.app', att: '○', usage: '×', dev: '×' },
        { id: 'ramos_s', name: 'Ramos Gómez, Sara', code: '10282036@aidt.app', att: '○', usage: '×', dev: '○' },
        { id: 'vazquez_e', name: 'Vázquez López, Elena', code: '10599952@aidt.app', att: '×', usage: '×', dev: '×' }
      ];
      const stuQuery = (st.groupStudentSearch || '').toLowerCase().trim();
      const filteredGroupStudents = stuQuery
        ? groupStudents.filter(gs => gs.name.toLowerCase().includes(stuQuery) || gs.code.toLowerCase().includes(stuQuery))
        : groupStudents;

      rightBodyHTML = `
        <div onclick="if(m7IsolatedState.datePickerOpen){m7IsolatedState.datePickerOpen=false; rerenderM7();}" class="space-y-4 text-xs pb-10 relative">
          <div class="flex items-center justify-between flex-wrap gap-2">
            <div>
              <button type="button" onclick="m7IsolatedState.selectedGroup=null; rerenderM7()" class="text-slate-500 hover:text-slate-900 font-bold cursor-pointer">‹ Volver a <span class="notranslate">CEIP Rosalía de Castro</span></button>
              <div class="flex items-center gap-2 mt-1">
                <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-bold text-[10px]">Categoría A</span>
                <span class="px-2 py-0.5 rounded bg-rose-50 text-rose-600 font-bold text-[10px]">Nueva</span>
                <span class="text-[11px] text-slate-400">${groupMeta}</span>
              </div>
            </div>
          </div>

          <!-- Barra de Fecha interactiva + Botones derechos (clon exacto de image_1a9766.png) -->
          <div class="flex items-center justify-between flex-wrap gap-2 relative">
            <div class="flex items-center gap-3 relative">
              <button type="button" onclick="event.stopPropagation(); m7IsolatedState.datePickerOpen=!m7IsolatedState.datePickerOpen; rerenderM7()"
                      class="text-base font-extrabold text-slate-900 hover:text-[#2563EB] cursor-pointer">
                ${dateDisplayLabel}
              </button>
              <div class="flex items-center gap-1.5 text-slate-500">
                <button type="button" onclick="event.stopPropagation(); m7ShiftDay(-1)" class="w-6 h-6 rounded hover:bg-slate-200/60 flex items-center justify-center cursor-pointer"><i class="fa-solid fa-chevron-left text-[10px]"></i></button>
                <button type="button" onclick="event.stopPropagation(); m7IsolatedState.selectedYear=2026; m7IsolatedState.selectedMonth=12; m7IsolatedState.selectedDay=9; rerenderM7()" class="px-2.5 py-1 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-[11px] font-semibold text-slate-700 cursor-pointer">Hoy</button>
                <button type="button" onclick="event.stopPropagation(); m7ShiftDay(1)" class="w-6 h-6 rounded hover:bg-slate-200/60 flex items-center justify-center cursor-pointer"><i class="fa-solid fa-chevron-right text-[10px]"></i></button>
              </div>
              ${st.datePickerOpen ? renderM7CalendarPopoverHTML(curYear, curMonth, curDay, monthNamesOnly) : ''}
            </div>

            <div class="flex items-center gap-2 flex-wrap">
              <span class="px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-400 font-semibold text-[11px]">Pantalla completa, zoom</span>
              <span class="px-3 py-1.5 rounded-xl bg-[#18181B] text-white font-bold text-[11px] inline-flex items-center gap-1.5"><i class="fa-solid fa-pen text-[10px]"></i> Retroalimentación</span>
              <button type="button" onclick="m7HandleOpenGroupPanel()"
                      class="px-3.5 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-blue-50 text-slate-800 hover:text-[#2563EB] font-bold shadow-2xs flex items-center gap-1.5 cursor-pointer text-[11px]">
                <i class="fa-solid fa-chart-column"></i>
                <span>Panel</span>
              </button>
            </div>
          </div>

          <!-- Estado de docentes (tabla exacta de image_1a9766.png) -->
          <div class="p-4 rounded-2xl bg-white border border-slate-200 space-y-2 overflow-x-auto">
            <div class="font-extrabold text-slate-900 text-sm">Estado de docentes</div>
            <table class="w-full text-left border-collapse text-[11px]">
              <thead>
                <tr class="border-b border-slate-200 text-[10.5px] font-semibold text-slate-500">
                  <th class="py-2 pr-4 w-24">Docentes</th>
                  <th class="py-2 px-4 text-center">Uso de plataforma (docentes)</th>
                  <th class="py-2 px-4 text-center">Asistencia tomada (docentes)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td class="py-3 pr-4 font-mono font-bold text-slate-900">2</td>
                  <td class="py-3 px-4 text-center">${renderAidtCircleCross(is1B ? '○' : '×')}</td>
                  <td class="py-3 px-4 text-center">${renderAidtCircleCross(is1B ? '○' : '×')}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- Lista de docentes (tabla con NIP, DUI, Docente, Correo, Teléfono, Uso, Asistencia) -->
          <div class="p-4 rounded-2xl bg-white border border-slate-200 space-y-2 overflow-x-auto">
            <div class="font-extrabold text-slate-900 text-sm">Lista de docentes</div>
            <table class="w-full text-left border-collapse text-[11px]">
              <thead>
                <tr class="border-b border-slate-200 text-[10.5px] font-semibold text-slate-500">
                  <th class="py-2 px-2">NIP</th>
                  <th class="py-2 px-2">DUI</th>
                  <th class="py-2 px-2">Docente</th>
                  <th class="py-2 px-2">Correo</th>
                  <th class="py-2 px-2">Teléfono</th>
                  <th class="py-2 px-2 text-center">Uso de plataforma</th>
                  <th class="py-2 px-2 text-center">Asistencia tomada</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${groupTeachers.map(t => `
                  <tr>
                    <td class="py-2.5 px-2 font-mono text-slate-600">${t.nip}</td>
                    <td class="py-2.5 px-2 font-mono text-slate-600">${t.dui}</td>
                    <td class="py-2.5 px-2 font-bold text-slate-900">${t.name}</td>
                    <td class="py-2.5 px-2 font-mono text-slate-600">${t.email}</td>
                    <td class="py-2.5 px-2 font-mono text-slate-600">${t.phone}</td>
                    <td class="py-2.5 px-2 text-center">${renderAidtCircleCross(t.uso)}</td>
                    <td class="py-2.5 px-2 text-center">${renderAidtCircleCross(t.att)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>

          <!-- Estado de estudiantes (tabla exacta de image_1a9766.png) -->
          <div class="p-4 rounded-2xl bg-white border border-slate-200 space-y-2 overflow-x-auto">
            <div class="font-extrabold text-slate-900 text-sm">Estado de estudiantes</div>
            <table class="w-full text-left border-collapse text-[11px]">
              <thead>
                <tr class="border-b border-slate-200 text-[10.5px] font-semibold text-slate-500">
                  <th class="py-2 pr-4 w-24">Estudiantes</th>
                  <th class="py-2 px-4 text-center">Asistencia de estudiantes</th>
                  <th class="py-2 px-4 text-center">Uso de plataforma (estudiantes)</th>
                  <th class="py-2 px-4 text-center">Problemas de dispositivo (estudiantes)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td class="py-3 pr-4 font-mono font-bold text-slate-900">${is1B ? '18' : '19'}</td>
                  <td class="py-3 px-4 text-center"><div class="font-bold text-slate-900">${is1B ? '61%' : '89%'}</div><div class="text-[9.5px] text-slate-400 font-mono">${is1B ? '11/18' : '17/19'}</div></td>
                  <td class="py-3 px-4 text-center"><div class="font-bold text-slate-900">${is1B ? '11%' : '32%'}</div><div class="text-[9.5px] text-slate-400 font-mono">${is1B ? '2/18' : '6/19'}</div></td>
                  <td class="py-3 px-4 text-center"><div class="font-bold text-slate-900">${is1B ? '11%' : '16%'}</div><div class="text-[9.5px] text-slate-400 font-mono">${is1B ? '2/18' : '3/19'}</div></td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- Lista de estudiantes (clon exacto de image_1a9766.png y image_1a9786.png) -->
          <div class="p-4 rounded-2xl bg-white border border-slate-200 space-y-3 overflow-x-auto">
            <div class="flex items-center justify-between gap-3 flex-wrap">
              <div class="font-extrabold text-slate-900 text-sm">Lista de estudiantes</div>
              <div class="relative w-64">
                <i class="fa-solid fa-magnifying-glass text-slate-400 text-[11px] absolute left-3 top-1/2 -translate-y-1/2"></i>
                <input id="m7GroupStudentSearchInput" type="text" value="${st.groupStudentSearch || ''}" oninput="m7IsolatedState.groupStudentSearch=this.value; rerenderM7()"
                       placeholder="Buscar por nombre o cuenta" class="w-full pl-8 pr-3 py-1.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#2563EB]">
              </div>
            </div>
            <table class="w-full text-left border-collapse text-[11px]">
              <thead>
                <tr class="border-b border-slate-200 text-[10.5px] font-semibold text-slate-500">
                  <th class="py-2.5 px-2">Estudiante</th>
                  <th class="py-2.5 px-4 text-center w-28">Asistencia</th>
                  <th class="py-2.5 px-4 text-center w-28">Uso de plataforma</th>
                  <th class="py-2.5 px-4 text-center w-28">Problema de dispositivo</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${filteredGroupStudents.map(gs => `
                  <tr onclick="m7HandleClickStudentInList('${gs.id}')"
                      class="cursor-pointer transition ${st.clickedElenaInList && gs.id === 'gil' ? 'bg-blue-50/80 font-bold text-[#1D4ED8]' : 'hover:bg-slate-50'}">
                    <td class="py-2.5 px-2">
                      <div class="font-bold text-slate-900">${gs.name}</div>
                      <div class="text-[10px] text-slate-400 font-mono">${gs.code}</div>
                    </td>
                    <td class="py-2.5 px-4 text-center">${renderAidtCircleCross(gs.att)}</td>
                    <td class="py-2.5 px-4 text-center">${renderAidtCircleCross(gs.usage)}</td>
                    <td class="py-2.5 px-4 text-center">${renderAidtCircleCross(gs.dev)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (st.selectedSchool) {
      // VISTA DETALLADA DE CENTRO EDUCATIVO (`<span class="notranslate">CEIP Rosalía de Castro</span> 10011` o `<span class="notranslate">CEIP Miguel de Cervantes</span> 10002`, etc.)
      const schoolObj = resolvedSchools.find(x => x.code === st.selectedSchool) || resolvedSchools.find(x => x.code === '10011');
      const isCervantes = schoolObj.code === '10002';

      const schoolClassesCatalog = isCervantes ? [
        { id: '1A-M', grado: '1°', sec: 'A', asig: 'Matemática', turno: 'Mañana', name: '1A Clase de Matemática', meta: '1° / A / Matemática / Clase regular / Mañana / Rodríguez Fernández, Irene', students: 22, att: '82%', attFrac: '18/22', usage: '23%', usageFrac: '5/22', dev: '14%', devFrac: '3/22', usoIcon: '×', attIcon: '○', activeStu: '23%', activeFrac: '5/22', completedActs: 30, avgAcc: '80%', avgTime: '30 min' },
        { id: '2A-L', grado: '2°', sec: 'A', asig: 'Lenguaje', turno: 'Tarde', name: '2A Clase de Lenguaje', meta: '2° / A / Lenguaje / Clase regular / Tarde / Romero Domínguez, Mario', students: 19, att: '84%', attFrac: '16/19', usage: '42%', usageFrac: '8/19', dev: '21%', devFrac: '4/19', usoIcon: '×', attIcon: '○', activeStu: '42%', activeFrac: '8/19', completedActs: 64, avgAcc: '69%', avgTime: '31 min' },
        { id: '2A-M', grado: '2°', sec: 'A', asig: 'Matemática', turno: 'Mañana', name: '2A Clase de Matemática', meta: '2° / A / Matemática / Clase regular / Mañana / Martínez Ramos, Diego', students: 28, att: '86%', attFrac: '24/28', usage: '29%', usageFrac: '8/28', dev: '11%', devFrac: '3/28', usoIcon: '○', attIcon: '○', activeStu: '29%', activeFrac: '8/28', completedActs: 48, avgAcc: '58%', avgTime: '34 min' },
        { id: '3A', grado: '3°', sec: 'A', asig: 'Lenguaje', turno: 'Tarde', name: '3A Clase de Lenguaje', meta: '3° / A / Lenguaje / Clase regular / Tarde / Díaz García, Martina', students: 25, att: '96%', attFrac: '24/25', usage: '56%', usageFrac: '14/25', dev: '20%', devFrac: '5/25', usoIcon: '×', attIcon: '○', activeStu: '56%', activeFrac: '14/25', completedActs: 98, avgAcc: '91%', avgTime: '39 min' },
        { id: '4A-C', grado: '4°', sec: 'A', asig: 'Ciencias', turno: 'Mañana', name: '4A Clase de Ciencias', meta: '4° / A / Ciencias / Clase regular / Mañana / Jiménez Rodríguez, Daniel', students: 18, att: '89%', attFrac: '16/18', usage: '44%', usageFrac: '8/18', dev: '22%', devFrac: '4/18', usoIcon: '×', attIcon: '×', activeStu: '44%', activeFrac: '8/18', completedActs: 48, avgAcc: '76%', avgTime: '15 min' },
        { id: '4A-L', grado: '4°', sec: 'A', asig: 'Lenguaje', turno: 'Mañana', name: '4A Clase de Lenguaje', meta: '4° / A / Lenguaje / Clase regular / Mañana / Gómez Rodríguez, Sofía', students: 26, att: '88%', attFrac: '23/26', usage: '23%', usageFrac: '6/26', dev: '15%', devFrac: '4/26', usoIcon: '○', attIcon: '○', activeStu: '23%', activeFrac: '6/26', completedActs: 48, avgAcc: '89%', avgTime: '21 min' },
        { id: '4A-M', grado: '4°', sec: 'A', asig: 'Matemática', turno: 'Tarde', name: '4A Clase de Matemática', meta: '4° / A / Matemática / Clase regular / Tarde / Moreno Romero, Adrián', students: 25, att: '96%', attFrac: '24/25', usage: '48%', usageFrac: '12/25', dev: '0%', devFrac: '0/25', usoIcon: '○', attIcon: '○', activeStu: '48%', activeFrac: '12/25', completedActs: 84, avgAcc: '66%', avgTime: '19 min' },
        { id: '5A-E', grado: '5°', sec: 'A', asig: 'Estudios Sociales', turno: 'Mañana', name: '5A Clase de Estudios Sociales', meta: '5° / A / Estudios Sociales / Clase regular / Mañana / Domínguez Martín, Marta', students: 24, att: '83%', attFrac: '20/24', usage: '33%', usageFrac: '8/24', dev: '8.3%', devFrac: '2/24', usoIcon: '○', attIcon: '○', activeStu: '33%', activeFrac: '8/24', completedActs: 56, avgAcc: '64%', avgTime: '40 min' },
        { id: '5A-L', grado: '5°', sec: 'A', asig: 'Lenguaje', turno: 'Mañana', name: '5A Clase de Lenguaje', meta: '5° / A / Lenguaje / Clase regular / Mañana / Vázquez Pérez, Julia', students: 32, att: '91%', attFrac: '29/32', usage: '41%', usageFrac: '13/32', dev: '16%', devFrac: '5/32', usoIcon: '×', attIcon: '×', activeStu: '41%', activeFrac: '13/32', completedActs: 52, avgAcc: '65%', avgTime: '28 min' },
        { id: '5A-M', grado: '5°', sec: 'A', asig: 'Matemática', turno: 'Mañana', name: '5A Clase de Matemática', meta: '5° / A / Matemática / Clase regular / Mañana / Fernández Rodríguez, Valeria', students: 32, att: '84%', attFrac: '27/32', usage: '31%', usageFrac: '10/32', dev: '19%', devFrac: '6/32', usoIcon: '○', attIcon: '×', activeStu: '31%', activeFrac: '10/32', completedActs: 30, avgAcc: '84%', avgTime: '20 min' }
      ] : [
        // Página 1 (1–10)
        { id: '1B-L', grado: '1°', sec: 'B', asig: 'Lenguaje', turno: 'Mañana', name: '1B Clase de Lenguaje', meta: '1° / B / Lenguaje / Clase regular / Mañana / Moreno Torres, Carmen', students: 18, att: '94%', attFrac: '17/18', usage: '22%', usageFrac: '4/18', dev: '33%', devFrac: '6/18', usoIcon: '○', attIcon: '○', activeStu: '22%', activeFrac: '4/18', completedActs: 34, avgAcc: '78%', avgTime: '26 min' },
        { id: '1C-L', grado: '1°', sec: 'C', asig: 'Lenguaje', turno: 'Mañana', name: '1C Clase de Lenguaje', meta: '1° / C / Lenguaje / Clase regular / Mañana / Navarro Rodríguez, Valeria', students: 23, att: '65%', attFrac: '15/23', usage: '30%', usageFrac: '7/23', dev: '13%', devFrac: '3/23', usoIcon: '○', attIcon: '○', activeStu: '30%', activeFrac: '7/23', completedActs: 41, avgAcc: '72%', avgTime: '24 min' },
        { id: '2A-L', grado: '2°', sec: 'A', asig: 'Lenguaje', turno: 'Tarde', name: '2A Clase de Lenguaje', meta: '2° / A / Lenguaje / Clase regular / Tarde / Sánchez González, Lucía', students: 22, att: '82%', attFrac: '18/22', usage: '27%', usageFrac: '6/22', dev: '18%', devFrac: '4/22', usoIcon: '×', attIcon: '○', activeStu: '27%', activeFrac: '6/22', completedActs: 52, avgAcc: '81%', avgTime: '29 min' },
        { id: '3A', grado: '3°', sec: 'A', asig: 'Lenguaje', turno: 'Mañana', name: '3A Clase de Lenguaje', meta: '3° / A / Lenguaje / Clase regular / Mañana / López Vázquez, Paula', students: 19, att: '89%', attFrac: '17/19', usage: '32%', usageFrac: '6/19', dev: '16%', devFrac: '3/19', usoIcon: '×', attIcon: '×', activeStu: '32%', activeFrac: '6/19', completedActs: 68, avgAcc: '77%', avgTime: '32 min' },
        { id: '3A-M', grado: '3°', sec: 'A', asig: 'Matemática', turno: 'Mañana', name: '3A Clase de Matemática', meta: '3° / A / Matemática / Clase regular / Mañana / Gómez Díaz, Álvaro', students: 31, att: '87%', attFrac: '27/31', usage: '3.2%', usageFrac: '1/31', dev: '32%', devFrac: '10/31', usoIcon: '○', attIcon: '○', activeStu: '32%', activeFrac: '10/31', completedActs: 59, avgAcc: '83%', avgTime: '27 min' },
        { id: '4A-L', grado: '4°', sec: 'A', asig: 'Lenguaje', turno: 'Tarde', name: '4A Clase de Lenguaje', meta: '4° / A / Lenguaje / Clase regular / Tarde / Muñoz Jiménez, Mario', students: 33, att: '82%', attFrac: '27/33', usage: '12%', usageFrac: '4/33', dev: '21%', devFrac: '7/33', usoIcon: '○', attIcon: '○', activeStu: '24%', activeFrac: '8/33', completedActs: 45, avgAcc: '75%', avgTime: '22 min' },
        { id: '1A-C', grado: '1°', sec: 'A', asig: 'Ciencias', turno: 'Mañana', name: '1A Clase de Ciencias', meta: '1° / A / Ciencias / Clase regular / Mañana / Ortega Ruiz, Elena', students: 22, att: '86%', attFrac: '19/22', usage: '23%', usageFrac: '5/22', dev: '32%', devFrac: '7/22', usoIcon: '×', attIcon: '○', activeStu: '23%', activeFrac: '5/22', completedActs: 38, avgAcc: '79%', avgTime: '25 min' },
        { id: '1A-M', grado: '1°', sec: 'A', asig: 'Matemática', turno: 'Mañana', name: '1A Clase de Matemática', meta: '1° / A / Matemática / Clase regular / Mañana / Castro Méndez, Javier', students: 19, att: '84%', attFrac: '16/19', usage: '16%', usageFrac: '3/19', dev: '26%', devFrac: '5/19', usoIcon: '×', attIcon: '×', activeStu: '16%', activeFrac: '3/19', completedActs: 31, avgAcc: '74%', avgTime: '21 min' },
        { id: '2B-L', grado: '2°', sec: 'B', asig: 'Lenguaje', turno: 'Mañana', name: '2B Clase de Lenguaje', meta: '2° / B / Lenguaje / Clase regular / Mañana / Ramos Delgado, Sofía', students: 28, att: '89%', attFrac: '25/28', usage: '25%', usageFrac: '7/28', dev: '11%', devFrac: '3/28', usoIcon: '○', attIcon: '×', activeStu: '25%', activeFrac: '7/28', completedActs: 47, avgAcc: '82%', avgTime: '28 min' },
        { id: '2C-M', grado: '2°', sec: 'C', asig: 'Matemática', turno: 'Tarde', name: '2C Clase de Matemática', meta: '2° / C / Matemática / Clase regular / Tarde / Molina Pérez, Carlos', students: 25, att: '72%', attFrac: '18/25', usage: '36%', usageFrac: '9/25', dev: '8.0%', devFrac: '2/25', usoIcon: '×', attIcon: '○', activeStu: '36%', activeFrac: '9/25', completedActs: 54, avgAcc: '80%', avgTime: '30 min' },
        // Página 2 (11–20)
        { id: '4A-L2', grado: '4°', sec: 'A', asig: 'Lenguaje', turno: 'Tarde', name: '4A Clase de Lenguaje', meta: '4° / A / Lenguaje / Clase regular / Tarde / Muñoz Jiménez, Mario', students: 33, att: '100%', attFrac: '33/33', usage: '18%', usageFrac: '6/33', dev: '9.1%', devFrac: '3/33', usoIcon: '×', attIcon: '×', activeStu: '18%', activeFrac: '6/33', completedActs: 49, avgAcc: '81%', avgTime: '25 min' },
        { id: '4B-C', grado: '4°', sec: 'B', asig: 'Ciencias', turno: 'Mañana', name: '4B Clase de Ciencias', meta: '4° / B / Ciencias / Clase regular / Mañana / López Ruiz, Irene', students: 32, att: '78%', attFrac: '25/32', usage: '16%', usageFrac: '5/32', dev: '28%', devFrac: '9/32', usoIcon: '○', attIcon: '○', activeStu: '16%', activeFrac: '5/32', completedActs: 42, avgAcc: '76%', avgTime: '23 min' },
        { id: '4B-L', grado: '4°', sec: 'B', asig: 'Lenguaje', turno: 'Tarde', name: '4B Clase de Lenguaje', meta: '4° / B / Lenguaje / Clase regular / Tarde / Álvarez Navarro, Martina', students: 20, att: '95%', attFrac: '19/20', usage: '35%', usageFrac: '7/20', dev: '10%', devFrac: '2/20', usoIcon: '○', attIcon: '○', activeStu: '35%', activeFrac: '7/20', completedActs: 61, avgAcc: '85%', avgTime: '31 min' },
        { id: '4C-C', grado: '4°', sec: 'C', asig: 'Ciencias', turno: 'Tarde', name: '4C Clase de Ciencias', meta: '4° / C / Ciencias / Clase regular / Tarde / Domínguez Ramos, Sergio', students: 21, att: '76%', attFrac: '16/21', usage: '14%', usageFrac: '3/21', dev: '9.5%', devFrac: '2/21', usoIcon: '×', attIcon: '○', activeStu: '14%', activeFrac: '3/21', completedActs: 37, avgAcc: '73%', avgTime: '20 min' },
        { id: '4C-E', grado: '4°', sec: 'C', asig: 'Estudios Sociales', turno: 'Tarde', name: '4C Clase de Estudios Sociales', meta: '4° / C / Estudios Sociales / Clase regular / Tarde / Romero López, Manuel', students: 33, att: '91%', attFrac: '30/33', usage: '27%', usageFrac: '9/33', dev: '12%', devFrac: '4/33', usoIcon: '○', attIcon: '○', activeStu: '27%', activeFrac: '9/33', completedActs: 55, avgAcc: '82%', avgTime: '28 min' },
        { id: '4C-L', grado: '4°', sec: 'C', asig: 'Lenguaje', turno: 'Tarde', name: '4C Clase de Lenguaje', meta: '4° / C / Lenguaje / Clase regular / Tarde / Ruiz Ramos, Sara', students: 23, att: '91%', attFrac: '21/23', usage: '43%', usageFrac: '10/23', dev: '0%', devFrac: '0/23', usoIcon: '○', attIcon: '○', activeStu: '43%', activeFrac: '10/23', completedActs: 72, avgAcc: '88%', avgTime: '34 min' },
        { id: '4C-M', grado: '4°', sec: 'C', asig: 'Matemática', turno: 'Mañana', name: '4C Clase de Matemática', meta: '4° / C / Matemática / Clase regular / Mañana / Jiménez Ramos, Lucía', students: 26, att: '96%', attFrac: '25/26', usage: '35%', usageFrac: '9/26', dev: '35%', devFrac: '9/26', usoIcon: '○', attIcon: '×', activeStu: '35%', activeFrac: '9/26', completedActs: 63, avgAcc: '84%', avgTime: '29 min' },
        { id: '5A-C', grado: '5°', sec: 'A', asig: 'Ciencias', turno: 'Tarde', name: '5A Clase de Ciencias', meta: '5° / A / Ciencias / Clase regular / Tarde / Jiménez Ramos, Manuel', students: 20, att: '60%', attFrac: '12/20', usage: '25%', usageFrac: '5/20', dev: '30%', devFrac: '6/20', usoIcon: '○', attIcon: '○', activeStu: '25%', activeFrac: '5/20', completedActs: 40, avgAcc: '71%', avgTime: '22 min' },
        { id: '5A-E', grado: '5°', sec: 'A', asig: 'Estudios Sociales', turno: 'Mañana', name: '5A Clase de Estudios Sociales', meta: '5° / A / Estudios Sociales / Clase regular / Mañana / Torres Domínguez, Pablo', students: 27, att: '85%', attFrac: '23/27', usage: '48%', usageFrac: '13/27', dev: '30%', devFrac: '8/27', usoIcon: '○', attIcon: '○', activeStu: '48%', activeFrac: '13/27', completedActs: 76, avgAcc: '86%', avgTime: '35 min' },
        { id: '5A-L', grado: '5°', sec: 'A', asig: 'Lenguaje', turno: 'Mañana', name: '5A Clase de Lenguaje', meta: '5° / A / Lenguaje / Clase regular / Mañana / Martínez González, Paula', students: 33, att: '79%', attFrac: '26/33', usage: '30%', usageFrac: '10/33', dev: '45%', devFrac: '15/33', usoIcon: '×', attIcon: '○', activeStu: '30%', activeFrac: '10/33', completedActs: 58, avgAcc: '79%', avgTime: '27 min' },
        // Página 3 (21–30)
        { id: '5A-M', grado: '5°', sec: 'A', asig: 'Matemática', turno: 'Mañana', name: '5A Clase de Matemática', meta: '5° / A / Matemática / Clase regular / Mañana / Martín Gil, Marta', students: 31, att: '90%', attFrac: '28/31', usage: '39%', usageFrac: '12/31', dev: '32%', devFrac: '10/31', usoIcon: '○', attIcon: '○', activeStu: '39%', activeFrac: '12/31', completedActs: 67, avgAcc: '83%', avgTime: '30 min' },
        { id: '5B-C', grado: '5°', sec: 'B', asig: 'Ciencias', turno: 'Tarde', name: '5B Clase de Ciencias', meta: '5° / B / Ciencias / Clase regular / Tarde / Gómez Ramos, Julia', students: 30, att: '97%', attFrac: '29/30', usage: '30%', usageFrac: '9/30', dev: '17%', devFrac: '5/30', usoIcon: '×', attIcon: '○', activeStu: '30%', activeFrac: '9/30', completedActs: 56, avgAcc: '81%', avgTime: '26 min' },
        { id: '5B-E', grado: '5°', sec: 'B', asig: 'Estudios Sociales', turno: 'Mañana', name: '5B Clase de Estudios Sociales', meta: '5° / B / Estudios Sociales / Clase regular / Mañana / Vázquez Moreno, Sara', students: 20, att: '80%', attFrac: '16/20', usage: '30%', usageFrac: '6/20', dev: '10%', devFrac: '2/20', usoIcon: '×', attIcon: '○', activeStu: '30%', activeFrac: '6/20', completedActs: 51, avgAcc: '78%', avgTime: '24 min' },
        { id: '5B-M', grado: '5°', sec: 'B', asig: 'Matemática', turno: 'Mañana', name: '5B Clase de Matemática', meta: '5° / B / Matemática / Clase regular / Mañana / Jiménez González, Hugo', students: 23, att: '65%', attFrac: '15/23', usage: '8.7%', usageFrac: '2/23', dev: '8.7%', devFrac: '2/23', usoIcon: '×', attIcon: '×', activeStu: '8.7%', activeFrac: '2/23', completedActs: 28, avgAcc: '69%', avgTime: '18 min' },
        { id: '5C-C', grado: '5°', sec: 'C', asig: 'Ciencias', turno: 'Tarde', name: '5C Clase de Ciencias', meta: '5° / C / Ciencias / Clase regular / Tarde / Díaz Vázquez, Valeria', students: 26, att: '100%', attFrac: '26/26', usage: '27%', usageFrac: '7/26', dev: '42%', devFrac: '11/26', usoIcon: '○', attIcon: '○', activeStu: '27%', activeFrac: '7/26', completedActs: 53, avgAcc: '80%', avgTime: '25 min' },
        { id: '5C-L', grado: '5°', sec: 'C', asig: 'Lenguaje', turno: 'Tarde', name: '5C Clase de Lenguaje', meta: '5° / C / Lenguaje / Clase regular / Tarde / Pérez Martínez, Sergio', students: 18, att: '89%', attFrac: '16/18', usage: '5.6%', usageFrac: '1/18', dev: '17%', devFrac: '3/18', usoIcon: '○', attIcon: '○', activeStu: '5.6%', activeFrac: '1/18', completedActs: 24, avgAcc: '72%', avgTime: '17 min' },
        { id: '5C-M', grado: '5°', sec: 'C', asig: 'Matemática', turno: 'Mañana', name: '5C Clase de Matemática', meta: '5° / C / Matemática / Clase regular / Mañana / Ruiz Hernández, Marta', students: 29, att: '93%', attFrac: '27/29', usage: '10%', usageFrac: '3/29', dev: '34%', devFrac: '10/29', usoIcon: '×', attIcon: '×', activeStu: '10%', activeFrac: '3/29', completedActs: 33, avgAcc: '74%', avgTime: '19 min' },
        { id: '6A-C', grado: '6°', sec: 'A', asig: 'Ciencias', turno: 'Mañana', name: '6A Clase de Ciencias', meta: '6° / A / Ciencias / Clase regular / Mañana / Moreno Romero, Elena', students: 18, att: '83%', attFrac: '15/18', usage: '28%', usageFrac: '5/18', dev: '11%', devFrac: '2/18', usoIcon: '○', attIcon: '×', activeStu: '28%', activeFrac: '5/18', completedActs: 48, avgAcc: '79%', avgTime: '24 min' },
        { id: '6A-E', grado: '6°', sec: 'A', asig: 'Estudios Sociales', turno: 'Mañana', name: '6A Clase de Estudios Sociales', meta: '6° / A / Estudios Sociales / Clase regular / Mañana / Romero Jiménez, Sofía', students: 27, att: '89%', attFrac: '24/27', usage: '7.4%', usageFrac: '2/27', dev: '30%', devFrac: '8/27', usoIcon: '○', attIcon: '×', activeStu: '7.4%', activeFrac: '2/27', completedActs: 29, avgAcc: '73%', avgTime: '18 min' },
        { id: '6A-M', grado: '6°', sec: 'A', asig: 'Matemática', turno: 'Mañana', name: '6A Clase de Matemática', meta: '6° / A / Matemática / Clase regular / Mañana / Muñoz Díaz, Pablo', students: 24, att: '96%', attFrac: '23/24', usage: '25%', usageFrac: '6/24', dev: '13%', devFrac: '3/24', usoIcon: '○', attIcon: '○', activeStu: '25%', activeFrac: '6/24', completedActs: 50, avgAcc: '82%', avgTime: '26 min' },
        // Página 4 (31–40)
        { id: '6B-E', grado: '6°', sec: 'B', asig: 'Estudios Sociales', turno: 'Mañana', name: '6B Clase de Estudios Sociales', meta: '6° / B / Estudios Sociales / Clase regular / Mañana / Vázquez Rodríguez, Javier', students: 24, att: '58%', attFrac: '14/24', usage: '25%', usageFrac: '6/24', dev: '33%', devFrac: '8/24', usoIcon: '×', attIcon: '×', activeStu: '25%', activeFrac: '6/24', completedActs: 44, avgAcc: '75%', avgTime: '22 min' },
        { id: '6C-C', grado: '6°', sec: 'C', asig: 'Ciencias', turno: 'Mañana', name: '6C Clase de Ciencias', meta: '6° / C / Ciencias / Clase regular / Mañana / Jiménez Gómez, Laura', students: 28, att: '93%', attFrac: '26/28', usage: '36%', usageFrac: '10/28', dev: '11%', devFrac: '3/28', usoIcon: '○', attIcon: '○', activeStu: '36%', activeFrac: '10/28', completedActs: 64, avgAcc: '84%', avgTime: '29 min' },
        { id: '6C-E', grado: '6°', sec: 'C', asig: 'Estudios Sociales', turno: 'Mañana', name: '6C Clase de Estudios Sociales', meta: '6° / C / Estudios Sociales / Clase regular / Mañana / Torres García, Mateo', students: 30, att: '97%', attFrac: '29/30', usage: '10%', usageFrac: '3/30', dev: '43%', devFrac: '13/30', usoIcon: '○', attIcon: '○', activeStu: '10%', activeFrac: '3/30', completedActs: 35, avgAcc: '76%', avgTime: '20 min' },
        { id: '6C-L', grado: '6°', sec: 'C', asig: 'Lenguaje', turno: 'Tarde', name: '6C Clase de Lenguaje', meta: '6° / C / Lenguaje / Clase regular / Tarde / Navarro Romero, Álvaro', students: 33, att: '97%', attFrac: '32/33', usage: '33%', usageFrac: '11/33', dev: '15%', devFrac: '5/33', usoIcon: '○', attIcon: '○', activeStu: '33%', activeFrac: '11/33', completedActs: 62, avgAcc: '85%', avgTime: '30 min' },
        { id: '6C-M', grado: '6°', sec: 'C', asig: 'Matemática', turno: 'Tarde', name: '6C Clase de Matemática', meta: '6° / C / Matemática / Clase regular / Tarde / Gómez García, Irene', students: 19, att: '95%', attFrac: '18/19', usage: '16%', usageFrac: '3/19', dev: '16%', devFrac: '3/19', usoIcon: '○', attIcon: '○', activeStu: '16%', activeFrac: '3/19', completedActs: 39, avgAcc: '78%', avgTime: '21 min' },
        { id: '7A-C', grado: '7°', sec: 'A', asig: 'Ciencias', turno: 'Mañana', name: '7A Clase de Ciencias', meta: '7° / A / Ciencias / Clase regular / Mañana / Muñoz González, Daniel', students: 24, att: '92%', attFrac: '22/24', usage: '21%', usageFrac: '5/24', dev: '17%', devFrac: '4/24', usoIcon: '○', attIcon: '○', activeStu: '21%', activeFrac: '5/24', completedActs: 46, avgAcc: '80%', avgTime: '25 min' },
        { id: '7A-I', grado: '7°', sec: 'A', asig: 'Inglés', turno: 'Tarde', name: '7A Clase de Inglés', meta: '7° / A / Inglés / Clase regular / Tarde / Gil Fernández, Sara', students: 26, att: '92%', attFrac: '24/26', usage: '12%', usageFrac: '3/26', dev: '38%', devFrac: '10/26', usoIcon: '×', attIcon: '×', activeStu: '12%', activeFrac: '3/26', completedActs: 36, avgAcc: '74%', avgTime: '20 min' },
        { id: '7A-L', grado: '7°', sec: 'A', asig: 'Lenguaje', turno: 'Mañana', name: '7A Clase de Lenguaje', meta: '7° / A / Lenguaje / Clase regular / Mañana / Ramos Gil, Hugo', students: 21, att: '95%', attFrac: '20/21', usage: '9.5%', usageFrac: '2/21', dev: '14%', devFrac: '3/21', usoIcon: '○', attIcon: '○', activeStu: '9.5%', activeFrac: '2/21', completedActs: 32, avgAcc: '77%', avgTime: '19 min' },
        { id: '7B-C', grado: '7°', sec: 'B', asig: 'Ciencias', turno: 'Tarde', name: '7B Clase de Ciencias', meta: '7° / B / Ciencias / Clase regular / Tarde / Muñoz Vázquez, Elena', students: 31, att: '77%', attFrac: '24/31', usage: '6.5%', usageFrac: '2/31', dev: '3.2%', devFrac: '1/31', usoIcon: '○', attIcon: '○', activeStu: '6.5%', activeFrac: '2/31', completedActs: 27, avgAcc: '71%', avgTime: '18 min' },
        { id: '7B-E', grado: '7°', sec: 'B', asig: 'Estudios Sociales', turno: 'Mañana', name: '7B Clase de Estudios Sociales', meta: '7° / B / Estudios Sociales / Clase regular / Mañana / Hernández Fernández, Mateo', students: 20, att: '95%', attFrac: '19/20', usage: '40%', usageFrac: '8/20', dev: '25%', devFrac: '5/20', usoIcon: '×', attIcon: '×', activeStu: '40%', activeFrac: '8/20', completedActs: 68, avgAcc: '86%', avgTime: '32 min' },
        // Página 5 (41–50)
        { id: '7B-I', grado: '7°', sec: 'B', asig: 'Inglés', turno: 'Mañana', name: '7B Clase de Inglés', meta: '7° / B / Inglés / Clase regular / Mañana / Martínez Díaz, Carmen', students: 29, att: '97%', attFrac: '28/29', usage: '14%', usageFrac: '4/29', dev: '17%', devFrac: '5/29', usoIcon: '○', attIcon: '×', activeStu: '14%', activeFrac: '4/29', completedActs: 38, avgAcc: '76%', avgTime: '21 min' },
        { id: '7B-L', grado: '7°', sec: 'B', asig: 'Lenguaje', turno: 'Mañana', name: '7B Clase de Lenguaje', meta: '7° / B / Lenguaje / Clase regular / Mañana / Sánchez López, Martina', students: 29, att: '100%', attFrac: '29/29', usage: '31%', usageFrac: '9/29', dev: '14%', devFrac: '4/29', usoIcon: '×', attIcon: '○', activeStu: '31%', activeFrac: '9/29', completedActs: 59, avgAcc: '83%', avgTime: '28 min' },
        { id: '7B-M', grado: '7°', sec: 'B', asig: 'Matemática', turno: 'Tarde', name: '7B Clase de Matemática', meta: '7° / B / Matemática / Clase regular / Tarde / Torres Domínguez, Martina', students: 22, att: '68%', attFrac: '15/22', usage: '23%', usageFrac: '5/22', dev: '45%', devFrac: '10/22', usoIcon: '○', attIcon: '○', activeStu: '23%', activeFrac: '5/22', completedActs: 45, avgAcc: '75%', avgTime: '23 min' },
        { id: '7C-E', grado: '7°', sec: 'C', asig: 'Estudios Sociales', turno: 'Tarde', name: '7C Clase de Estudios Sociales', meta: '7° / C / Estudios Sociales / Clase regular / Tarde / Gómez Pérez, Laura', students: 33, att: '76%', attFrac: '25/33', usage: '30%', usageFrac: '10/33', dev: '0%', devFrac: '0/33', usoIcon: '○', attIcon: '×', activeStu: '30%', activeFrac: '10/33', completedActs: 57, avgAcc: '82%', avgTime: '27 min' },
        { id: '7C-L', grado: '7°', sec: 'C', asig: 'Lenguaje', turno: 'Tarde', name: '7C Clase de Lenguaje', meta: '7° / C / Lenguaje / Clase regular / Tarde / Fernández Muñoz, Mario', students: 34, att: '85%', attFrac: '29/34', usage: '24%', usageFrac: '8/34', dev: '2.9%', devFrac: '1/34', usoIcon: '×', attIcon: '○', activeStu: '24%', activeFrac: '8/34', completedActs: 49, avgAcc: '79%', avgTime: '24 min' },
        { id: '7C-M', grado: '7°', sec: 'C', asig: 'Matemática', turno: 'Tarde', name: '7C Clase de Matemática', meta: '7° / C / Matemática / Clase regular / Tarde / Sánchez Gil, Leo', students: 30, att: '93%', attFrac: '28/30', usage: '50%', usageFrac: '15/30', dev: '27%', devFrac: '8/30', usoIcon: '○', attIcon: '○', activeStu: '50%', activeFrac: '15/30', completedActs: 79, avgAcc: '87%', avgTime: '36 min' },
        { id: '8A-C', grado: '8°', sec: 'A', asig: 'Ciencias', turno: 'Mañana', name: '8A Clase de Ciencias', meta: '8° / A / Ciencias / Clase regular / Mañana / Ruiz Martín, Elena', students: 20, att: '85%', attFrac: '17/20', usage: '45%', usageFrac: '9/20', dev: '5.0%', devFrac: '1/20', usoIcon: '○', attIcon: '○', activeStu: '45%', activeFrac: '9/20', completedActs: 74, avgAcc: '86%', avgTime: '33 min' },
        { id: '8A-L', grado: '8°', sec: 'A', asig: 'Lenguaje', turno: 'Tarde', name: '8A Clase de Lenguaje', meta: '8° / A / Lenguaje / Clase regular / Tarde / García Jiménez, Lucía', students: 24, att: '75%', attFrac: '18/24', usage: '8.3%', usageFrac: '2/24', dev: '13%', devFrac: '3/24', usoIcon: '×', attIcon: '×', activeStu: '8.3%', activeFrac: '2/24', completedActs: 30, avgAcc: '72%', avgTime: '18 min' },
        { id: '8B-C', grado: '8°', sec: 'B', asig: 'Ciencias', turno: 'Tarde', name: '8B Clase de Ciencias', meta: '8° / B / Ciencias / Clase regular / Tarde / García Gómez, Pablo', students: 24, att: '100%', attFrac: '24/24', usage: '8.3%', usageFrac: '2/24', dev: '8.3%', devFrac: '2/24', usoIcon: '○', attIcon: '○', activeStu: '8.3%', activeFrac: '2/24', completedActs: 31, avgAcc: '74%', avgTime: '19 min' },
        { id: '8B-L', grado: '8°', sec: 'B', asig: 'Lenguaje', turno: 'Tarde', name: '8B Clase de Lenguaje', meta: '8° / B / Lenguaje / Clase regular / Tarde / González López, Mario', students: 22, att: '64%', attFrac: '14/22', usage: '27%', usageFrac: '6/22', dev: '14%', devFrac: '3/22', usoIcon: '○', attIcon: '○', activeStu: '27%', activeFrac: '6/22', completedActs: 52, avgAcc: '80%', avgTime: '25 min' },
        // Página 6 (51–60)
        { id: '8B-M', grado: '8°', sec: 'B', asig: 'Matemática', turno: 'Mañana', name: '8B Clase de Matemática', meta: '8° / B / Matemática / Clase regular / Mañana / Díaz Rodríguez, Sara', students: 18, att: '78%', attFrac: '14/18', usage: '39%', usageFrac: '7/18', dev: '5.6%', devFrac: '1/18', usoIcon: '×', attIcon: '×', activeStu: '39%', activeFrac: '7/18', completedActs: 65, avgAcc: '84%', avgTime: '30 min' },
        { id: '8C-C', grado: '8°', sec: 'C', asig: 'Ciencias', turno: 'Tarde', name: '8C Clase de Ciencias', meta: '8° / C / Ciencias / Clase regular / Tarde / García Martín, Carmen', students: 20, att: '90%', attFrac: '18/20', usage: '35%', usageFrac: '7/20', dev: '5.0%', devFrac: '1/20', usoIcon: '○', attIcon: '○', activeStu: '35%', activeFrac: '7/20', completedActs: 60, avgAcc: '83%', avgTime: '28 min' },
        { id: '8C-I', grado: '8°', sec: 'C', asig: 'Inglés', turno: 'Mañana', name: '8C Clase de Inglés', meta: '8° / C / Inglés / Clase regular / Mañana / González Gil, Leo', students: 27, att: '81%', attFrac: '22/27', usage: '19%', usageFrac: '5/27', dev: '11%', devFrac: '3/27', usoIcon: '○', attIcon: '○', activeStu: '19%', activeFrac: '5/27', completedActs: 43, avgAcc: '77%', avgTime: '22 min' },
        { id: '8C-L', grado: '8°', sec: 'C', asig: 'Lenguaje', turno: 'Tarde', name: '8C Clase de Lenguaje', meta: '8° / C / Lenguaje / Clase regular / Tarde / Martínez Rodríguez, Sara', students: 30, att: '83%', attFrac: '25/30', usage: '30%', usageFrac: '9/30', dev: '37%', devFrac: '11/30', usoIcon: '○', attIcon: '○', activeStu: '30%', activeFrac: '9/30', completedActs: 58, avgAcc: '81%', avgTime: '27 min' },
        { id: '9A-I', grado: '9°', sec: 'A', asig: 'Inglés', turno: 'Tarde', name: '9A Clase de Inglés', meta: '9° / A / Inglés / Clase regular / Tarde / Martínez Díaz, Adrián', students: 20, att: '85%', attFrac: '17/20', usage: '30%', usageFrac: '6/20', dev: '20%', devFrac: '4/20', usoIcon: '○', attIcon: '○', activeStu: '30%', activeFrac: '6/20', completedActs: 55, avgAcc: '80%', avgTime: '26 min' },
        { id: '9A-M', grado: '9°', sec: 'A', asig: 'Matemática', turno: 'Tarde', name: '9A Clase de Matemática', meta: '9° / A / Matemática / Clase regular / Tarde / Jiménez Rodríguez, Lucía', students: 33, att: '70%', attFrac: '23/33', usage: '15%', usageFrac: '5/33', dev: '39%', devFrac: '13/33', usoIcon: '○', attIcon: '○', activeStu: '15%', activeFrac: '5/33', completedActs: 39, avgAcc: '75%', avgTime: '21 min' },
        { id: '9B-C', grado: '9°', sec: 'B', asig: 'Ciencias', turno: 'Tarde', name: '9B Clase de Ciencias', meta: '9° / B / Ciencias / Clase regular / Tarde / Ruiz Navarro, Sofía', students: 20, att: '100%', attFrac: '20/20', usage: '35%', usageFrac: '7/20', dev: '5.0%', devFrac: '1/20', usoIcon: '○', attIcon: '○', activeStu: '35%', activeFrac: '7/20', completedActs: 62, avgAcc: '85%', avgTime: '29 min' },
        { id: '9B-E', grado: '9°', sec: 'B', asig: 'Estudios Sociales', turno: 'Mañana', name: '9B Clase de Estudios Sociales', meta: '9° / B / Estudios Sociales / Clase regular / Mañana / Martín Domínguez, Adrián', students: 25, att: '88%', attFrac: '22/25', usage: '20%', usageFrac: '5/25', dev: '12%', devFrac: '3/25', usoIcon: '○', attIcon: '○', activeStu: '20%', activeFrac: '5/25', completedActs: 45, avgAcc: '78%', avgTime: '23 min' },
        { id: '9B-I', grado: '9°', sec: 'B', asig: 'Inglés', turno: 'Tarde', name: '9B Clase de Inglés', meta: '9° / B / Inglés / Clase regular / Tarde / Pérez Gómez, Sofía', students: 27, att: '70%', attFrac: '19/27', usage: '22%', usageFrac: '6/27', dev: '15%', devFrac: '4/27', usoIcon: '○', attIcon: '○', activeStu: '22%', activeFrac: '6/27', completedActs: 47, avgAcc: '77%', avgTime: '24 min' },
        { id: '9B-L', grado: '9°', sec: 'B', asig: 'Lenguaje', turno: 'Mañana', name: '9B Clase de Lenguaje', meta: '9° / B / Lenguaje / Clase regular / Mañana / Díaz Jiménez, Sergio', students: 22, att: '100%', attFrac: '22/22', usage: '32%', usageFrac: '7/22', dev: '14%', devFrac: '3/22', usoIcon: '×', attIcon: '×', activeStu: '32%', activeFrac: '7/22', completedActs: 60, avgAcc: '83%', avgTime: '28 min' },
        // Página 7 (61–64)
        { id: '9B-M', grado: '9°', sec: 'B', asig: 'Matemática', turno: 'Mañana', name: '9B Clase de Matemática', meta: '9° / B / Matemática / Clase regular / Mañana / Álvarez Romero, Javier', students: 27, att: '89%', attFrac: '24/27', usage: '11%', usageFrac: '3/27', dev: '48%', devFrac: '13/27', usoIcon: '○', attIcon: '○', activeStu: '11%', activeFrac: '3/27', completedActs: 34, avgAcc: '74%', avgTime: '19 min' },
        { id: '9C-C', grado: '9°', sec: 'C', asig: 'Ciencias', turno: 'Mañana', name: '9C Clase de Ciencias', meta: '9° / C / Ciencias / Clase regular / Mañana / Martín García, Elena', students: 26, att: '81%', attFrac: '21/26', usage: '19%', usageFrac: '5/26', dev: '19%', devFrac: '5/26', usoIcon: '○', attIcon: '○', activeStu: '19%', activeFrac: '5/26', completedActs: 42, avgAcc: '78%', avgTime: '22 min' },
        { id: '9C-E', grado: '9°', sec: 'C', asig: 'Estudios Sociales', turno: 'Mañana', name: '9C Clase de Estudios Sociales', meta: '9° / C / Estudios Sociales / Clase regular / Mañana / Hernández González, Sofía', students: 18, att: '83%', attFrac: '15/18', usage: '28%', usageFrac: '5/18', dev: '17%', devFrac: '3/18', usoIcon: '○', attIcon: '○', activeStu: '28%', activeFrac: '5/18', completedActs: 53, avgAcc: '81%', avgTime: '25 min' },
        { id: '9C-M', grado: '9°', sec: 'C', asig: 'Matemática', turno: 'Tarde', name: '9C Clase de Matemática', meta: '9° / C / Matemática / Clase regular / Tarde / Martín Moreno, Lucía', students: 30, att: '100%', attFrac: '30/30', usage: '17%', usageFrac: '5/30', dev: '40%', devFrac: '12/30', usoIcon: '×', attIcon: '×', activeStu: '17%', activeFrac: '5/30', completedActs: 40, avgAcc: '76%', avgTime: '21 min' }
      ];

      const groups = schoolClassesCatalog.filter(g => {
        if (st.classSearch.trim()) {
          const q = st.classSearch.toLowerCase().trim();
          const nameEs = g.name.toLowerCase();
          const nameEn = nameEs.replace('clase de lenguaje', 'language class').replace('lenguaje', 'language').replace('matemática', 'math').replace('matematica', 'math');
          if (!nameEs.includes(q) && !nameEn.includes(q)) return false;
        }
        if (st.filterGrado && g.grado !== st.filterGrado) return false;
        if (st.filterSeccion && g.sec !== st.filterSeccion) return false;
        if (st.filterAsignatura && g.asig !== st.filterAsignatura) return false;
        if (st.filterTurno && g.turno !== st.filterTurno) return false;
        return true;
      });
      const isFiltered = Boolean(st.classSearch.trim() || st.filterGrado || st.filterSeccion || st.filterAsignatura || (st.filterTipo && st.filterTipo !== 'Clase regular') || st.filterTurno);
      const totalClassesCount = groups.length;
      const schPSize = st.schoolPageSize || 10;
      const schTotalPages = Math.max(1, Math.ceil(totalClassesCount / schPSize));
      const schCurPage = Math.min(schTotalPages, Math.max(1, st.schoolPage || 1));
      const schoolPageRows = groups.slice((schCurPage - 1) * schPSize, schCurPage * schPSize);

      const renderFilterBtn = (key, label, options) => `
        <div class="relative inline-block">
          <button type="button" onclick="event.stopPropagation(); m7IsolatedState.openFilterMenu=(m7IsolatedState.openFilterMenu==='${key}' ? null : '${key}'); rerenderM7()"
                  class="px-3 py-1.5 rounded-xl border ${st.openFilterMenu===key ? 'border-slate-900 bg-slate-50' : 'border-slate-200 bg-white hover:bg-slate-50'} text-xs font-semibold text-slate-700 flex items-center gap-1.5 cursor-pointer">
            <span>${label}</span>
            <i class="fa-solid fa-chevron-down text-[9px] text-slate-400"></i>
          </button>
          ${st.openFilterMenu === key ? `
            <div onclick="event.stopPropagation()" style="background-color:#FFFFFF;" class="absolute left-0 top-9 z-40 w-44 bg-white rounded-xl border border-slate-200 shadow-xl py-1 text-xs">
              <button type="button" onclick="m7HandleSetFilter('${key}', '')" class="w-full px-3 py-1.5 text-left hover:bg-slate-50 text-slate-400 font-semibold cursor-pointer">Todos</button>
              ${options.map(opt => `
                <button type="button" onclick="m7HandleSetFilter('${key}', '${opt}')" class="w-full px-3 py-1.5 text-left hover:bg-blue-50 text-slate-800 font-semibold cursor-pointer">${opt}</button>
              `).join('')}
            </div>
          ` : ''}
        </div>
      `;

      rightBodyHTML = `
        <div onclick="if(m7IsolatedState.openFilterMenu||m7IsolatedState.schoolPageSizeOpen||m7IsolatedState.datePickerOpen){m7IsolatedState.openFilterMenu=null; m7IsolatedState.schoolPageSizeOpen=false; m7IsolatedState.datePickerOpen=false; rerenderM7();}" class="space-y-4 text-xs pb-10 relative">
          <!-- Encabezado metadatos de la escuela (image_08371d.png) -->
          <div class="flex items-center gap-2 flex-wrap">
            <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-bold text-[10px]">Categoría ${schoolObj.cat.charAt(0)}</span>
            <span class="px-2 py-0.5 rounded ${schoolObj.status==='Automatizada'?'bg-sky-100 text-[#0284C7]':(schoolObj.status==='Nueva'?'bg-rose-100 text-[#E11D48]':'bg-emerald-100 text-[#059669]')} font-bold text-[10px]">${schoolObj.status}</span>
            <span class="text-[11px] text-slate-400">${schoolObj.since} | ${schoolObj.region} | ${schoolObj.code}</span>
          </div>

          <!-- Fecha + < Hoy > + Popover calendario interactivo (image_1a905f.png) -->
          <div class="flex items-center gap-3 relative">
            <button type="button" onclick="event.stopPropagation(); m7IsolatedState.datePickerOpen=!m7IsolatedState.datePickerOpen; m7IsolatedState.openFilterMenu=null; rerenderM7()"
                    class="text-base font-extrabold text-slate-900 hover:text-[#2563EB] cursor-pointer">
              ${isCervantes ? '7 oct 2026' : dateDisplayLabel}
            </button>
            <div class="flex items-center gap-1.5 text-slate-500">
              <button type="button" onclick="event.stopPropagation(); m7ShiftDay(-1)" class="w-6 h-6 rounded hover:bg-slate-200/60 flex items-center justify-center cursor-pointer"><i class="fa-solid fa-chevron-left text-[10px]"></i></button>
              <button type="button" onclick="event.stopPropagation(); m7IsolatedState.selectedYear=2026; m7IsolatedState.selectedMonth=12; m7IsolatedState.selectedDay=9; rerenderM7()" class="px-2.5 py-1 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-[11px] font-semibold text-slate-700 cursor-pointer">Hoy</button>
              <button type="button" onclick="event.stopPropagation(); m7ShiftDay(1)" class="w-6 h-6 rounded hover:bg-slate-200/60 flex items-center justify-center cursor-pointer"><i class="fa-solid fa-chevron-right text-[10px]"></i></button>
            </div>
            ${st.datePickerOpen ? renderM7CalendarPopoverHTML(curYear, curMonth, curDay, monthNamesOnly) : ''}
          </div>

          <!-- Pestañas Escuelas en operación / Estado de aprendizaje (image_08371d.png vs image_083a01.png) -->
          <div class="flex items-center gap-5 border-b border-slate-200 font-bold">
            <button type="button" onclick="m7IsolatedState.schoolSubTab='escuelas'; rerenderM7()"
                    class="pb-2.5 border-b-2 transition cursor-pointer ${st.schoolSubTab==='escuelas' ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-400 hover:text-slate-700'}">
              Escuelas en operación
            </button>
            <button type="button" onclick="m7IsolatedState.schoolSubTab='aprendizaje'; rerenderM7()"
                    class="pb-2.5 border-b-2 transition cursor-pointer ${st.schoolSubTab==='aprendizaje' ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-400 hover:text-slate-700'}">
              Estado de aprendizaje
            </button>
          </div>

          <!-- Barra de 7 filtros (image_083a42.png - image_083adc.png) -->
          <div class="flex items-center gap-2 flex-wrap">
            ${renderFilterBtn('Grado', st.filterGrado || 'Grado', ['1°','2°','3°','4°','5°','6°','7°','8°','9°'])}
            ${renderFilterBtn('Seccion', st.filterSeccion || 'Sección', ['A','B','C','Ingresar manualmente'])}
            ${renderFilterBtn('Asignatura', st.filterAsignatura || 'Asignatura', ['Matemática','Lenguaje','Ciencias','Estudios Sociales','Inglés'])}
            ${renderFilterBtn('Tipo', st.filterTipo || 'Tipo', ['Clase regular','Tarea','Refuerzo'])}
            <span class="px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-400 font-semibold">Bachillera... ▾</span>
            <span class="px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-400 font-semibold">Opción ▾</span>
            ${renderFilterBtn('Turno', st.filterTurno || 'Turno', ['Mañana','Tarde'])}
            ${isFiltered ? `
              <button type="button" onclick="m7IsolatedState.filterGrado=''; m7IsolatedState.filterSeccion=''; m7IsolatedState.filterAsignatura=''; m7IsolatedState.filterTipo='Clase regular'; m7IsolatedState.filterTurno=''; m7IsolatedState.classSearch=''; m7IsolatedState.schoolPage=1; rerenderM7()"
                      class="px-3 py-1.5 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-bold flex items-center gap-1.5 cursor-pointer transition">
                <i class="fa-solid fa-rotate-left text-[10px]"></i>
                <span>Limpiar filtros</span>
              </button>
            ` : ''}
          </div>

          ${st.schoolSubTab === 'escuelas' ? `
            <!-- Tarjeta Estado de la escuela (Sin duplicados / Con duplicados) -->
            <div class="p-4 rounded-2xl bg-white border border-slate-200/90 space-y-2 overflow-x-auto">
              <div class="font-extrabold text-slate-900 text-sm">Estado de la escuela</div>
              <table class="w-full text-left border-collapse text-[11px]">
                <thead>
                  <tr class="border-b border-slate-200 text-[10.5px] font-semibold text-slate-500">
                    <th class="py-2 pr-4"></th>
                    <th class="py-2 px-2 text-center">Docentes</th>
                    <th class="py-2 px-2 text-center">Uso de plataforma...</th>
                    <th class="py-2 px-2 text-center">Asistencia tomada...</th>
                    <th class="py-2 px-2 text-center">Estudiantes</th>
                    <th class="py-2 px-2 text-center">Asistencia de estudiantes</th>
                    <th class="py-2 px-2 text-center">Uso de plataforma...</th>
                    <th class="py-2 px-2 text-center">Problemas de dispositivo...</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  <tr>
                    <td class="py-3 pr-4">
                      <div class="font-bold text-slate-900">Sin duplicados</div>
                      <div class="text-[10px] text-slate-400">Un usuario en varias clases se cuenta una sola vez.</div>
                    </td>
                    <td class="py-3 px-2 text-center font-mono font-bold text-slate-900">${isFiltered ? '3' : schoolObj.teachers}</td>
                    <td class="py-3 px-2 text-center"><div class="font-bold text-slate-900">${isCervantes ? '43%' : '33%'}</div><div class="text-[9.5px] text-slate-400 font-mono">${isCervantes ? '13/30' : '1/3'}</div></td>
                    <td class="py-3 px-2 text-center"><div class="font-bold text-slate-900">${isCervantes ? '50%' : '67%'}</div><div class="text-[9.5px] text-slate-400 font-mono">${isCervantes ? '15/30' : '2/3'}</div></td>
                    <td class="py-3 px-2 text-center font-mono font-bold text-slate-900">${isFiltered ? '19' : schoolObj.students}</td>
                    <td class="py-3 px-2 text-center"><div class="font-bold text-slate-900">${isCervantes ? '85%' : '89%'}</div><div class="text-[9.5px] text-slate-400 font-mono">${isCervantes ? '205/241' : '17/19'}</div></td>
                    <td class="py-3 px-2 text-center"><div class="font-bold text-slate-900">${isCervantes ? '35%' : '16%'}</div><div class="text-[9.5px] text-slate-400 font-mono">${isCervantes ? '84/241' : '3/19'}</div></td>
                    <td class="py-3 px-2 text-center"><div class="font-bold text-slate-900">${isCervantes ? '15%' : '26%'}</div><div class="text-[9.5px] text-slate-400 font-mono">${isCervantes ? '36/241' : '5/19'}</div></td>
                  </tr>
                  <tr>
                    <td class="py-3 pr-4">
                      <div class="font-bold text-slate-900">Con duplicados</div>
                      <div class="text-[10px] text-slate-400">Un usuario en varias clases se cuenta una vez por clase.</div>
                    </td>
                    <td class="py-3 px-2 text-center font-mono font-bold text-slate-900">${isFiltered ? '4' : (isCervantes ? '37' : '110')}</td>
                    <td class="py-3 px-2 text-center"><div class="font-bold text-slate-900">${isCervantes ? '43%' : '25%'}</div><div class="text-[9.5px] text-slate-400 font-mono">${isCervantes ? '16/37' : '1/4'}</div></td>
                    <td class="py-3 px-2 text-center"><div class="font-bold text-slate-900">${isCervantes ? '51%' : '50%'}</div><div class="text-[9.5px] text-slate-400 font-mono">${isCervantes ? '19/37' : '2/4'}</div></td>
                    <td class="py-3 px-2 text-center font-mono font-bold text-slate-900">${isFiltered ? '50' : (isCervantes ? '624' : '1,614')}</td>
                    <td class="py-3 px-2 text-center"><div class="font-bold text-slate-900">${isCervantes ? '85%' : '88%'}</div><div class="text-[9.5px] text-slate-400 font-mono">${isCervantes ? '532/624' : '44/50'}</div></td>
                    <td class="py-3 px-2 text-center"><div class="font-bold text-slate-900">${isCervantes ? '35%' : '14%'}</div><div class="text-[9.5px] text-slate-400 font-mono">${isCervantes ? '218/624' : '7/50'}</div></td>
                    <td class="py-3 px-2 text-center"><div class="font-bold text-slate-900">${isCervantes ? '15%' : '26%'}</div><div class="text-[9.5px] text-slate-400 font-mono">${isCervantes ? '93/624' : '13/50'}</div></td>
                  </tr>
                </tbody>
              </table>
            </div>
          ` : ''}

          <!-- Tabla Clases (image_08371d.png en Escuelas en operación / image_083a01.png en Estado de aprendizaje) -->
          <div class="p-4 rounded-2xl bg-white border border-slate-200/90 space-y-3">
            <div class="flex items-center justify-between gap-3 flex-wrap">
              <div class="font-extrabold text-slate-900 text-sm">Clases <span class="text-slate-400 font-semibold ml-1 text-xs">${totalClassesCount} clases</span></div>
              <div class="relative w-64">
                <i class="fa-solid fa-magnifying-glass text-slate-400 text-[11px] absolute left-3 top-1/2 -translate-y-1/2"></i>
                <input id="m7ClassSearchInput" type="text" value="${st.classSearch}" oninput="m7HandleSearchClass(this.value)"
                       placeholder="Buscar clase" class="w-full pl-8 pr-3 py-1.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#2563EB]">
              </div>
            </div>

            <div class="overflow-x-auto">
              ${st.schoolSubTab === 'escuelas' ? `
                <table class="w-full text-left border-collapse text-[11px]">
                  <thead>
                    <tr class="border-b border-slate-200 text-[10.5px] font-semibold text-slate-500">
                      <th class="py-2.5 px-2">Clase</th>
                      <th class="py-2.5 px-2 text-center">Uso de plataforma...</th>
                      <th class="py-2.5 px-2 text-center">Asistencia tomada...</th>
                      <th class="py-2.5 px-2 text-center">Estudiantes</th>
                      <th class="py-2.5 px-2 text-center">Asistencia de estudiantes</th>
                      <th class="py-2.5 px-2 text-center">Uso de plataforma...</th>
                      <th class="py-2.5 px-2 text-center">Problemas de dispositivo...</th>
                      <th class="py-2.5 px-2 text-center">Panel</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100">
                    ${schoolPageRows.map(g => `
                      <tr onclick="m7HandleSelectGroup('${g.id}')" class="hover:bg-blue-50/60 cursor-pointer transition">
                        <td class="py-3 px-2">
                          <div class="font-bold text-slate-900">${g.name}</div>
                          <div class="text-[10px] text-slate-400">${g.meta}</div>
                        </td>
                        <td class="py-3 px-2 text-center">${renderAidtCircleCross(g.usoIcon)}</td>
                        <td class="py-3 px-2 text-center">${renderAidtCircleCross(g.attIcon)}</td>
                        <td class="py-3 px-2 text-center font-mono text-slate-800">${g.students}</td>
                        <td class="py-3 px-2 text-center"><div class="font-bold text-slate-900">${g.att}</div><div class="text-[9.5px] text-slate-400 font-mono">${g.attFrac}</div></td>
                        <td class="py-3 px-2 text-center"><div class="font-bold text-slate-900">${g.usage}</div><div class="text-[9.5px] text-slate-400 font-mono">${g.usageFrac}</div></td>
                        <td class="py-3 px-2 text-center"><div class="font-bold text-slate-900">${g.dev}</div><div class="text-[9.5px] text-slate-400 font-mono">${g.devFrac}</div></td>
                        <td class="py-3 px-2 text-center text-slate-400"><i class="fa-solid fa-chart-line"></i></td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              ` : `
                <table class="w-full text-left border-collapse text-[11px]">
                  <thead>
                    <tr class="border-b border-slate-200 text-[10.5px] font-semibold text-slate-500">
                      <th class="py-2.5 px-2">Clase</th>
                      <th class="py-2.5 px-2 text-center">Estudiantes</th>
                      <th class="py-2.5 px-2 text-center">Estudiantes activos</th>
                      <th class="py-2.5 px-2 text-center">Actividades completadas</th>
                      <th class="py-2.5 px-2 text-center">Precisión promedio</th>
                      <th class="py-2.5 px-2 text-center">Tiempo promedio</th>
                      <th class="py-2.5 px-2 text-center">Panel</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100">
                    ${schoolPageRows.map(g => `
                      <tr onclick="m7HandleSelectGroup('${g.id}')" class="hover:bg-blue-50/60 cursor-pointer transition">
                        <td class="py-3 px-2">
                          <div class="font-bold text-slate-900">${g.name}</div>
                          <div class="text-[10px] text-slate-400">${g.meta}</div>
                        </td>
                        <td class="py-3 px-2 text-center font-mono text-slate-800">${g.students}</td>
                        <td class="py-3 px-2 text-center"><div class="font-bold text-slate-900">${g.activeStu}</div><div class="text-[9.5px] text-slate-400 font-mono">${g.activeFrac}</div></td>
                        <td class="py-3 px-2 text-center font-mono text-slate-800">${g.completedActs}</td>
                        <td class="py-3 px-2 text-center font-mono font-bold text-slate-900">${g.avgAcc}</td>
                        <td class="py-3 px-2 text-center font-mono text-slate-700">${g.avgTime}</td>
                        <td class="py-3 px-2 text-center text-slate-400"><i class="fa-solid fa-chart-line"></i></td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              `}
            </div>

            <!-- Paginador inferior de Clases (< 1 2 3 > · 23 en total · 10 por página) -->
            <div class="pt-3 border-t border-slate-100 flex items-center justify-between gap-3 flex-wrap text-[11px]">
              <span class="w-24"></span>
              <div class="flex items-center gap-1.5">
                <button type="button" onclick="m7IsolatedState.schoolPage=Math.max(1,${schCurPage}-1); rerenderM7()" class="w-7 h-7 rounded-lg text-slate-400 hover:bg-slate-100 flex items-center justify-center cursor-pointer">‹</button>
                ${Array.from({ length: schTotalPages }, (_, idxP) => idxP + 1).map(pNum => `
                  <button type="button" onclick="m7IsolatedState.schoolPage=${pNum}; rerenderM7()"
                          class="w-7 h-7 rounded-lg font-bold flex items-center justify-center cursor-pointer ${pNum === schCurPage ? 'bg-slate-100 text-slate-900 border border-slate-200' : 'text-slate-500 hover:bg-slate-50'}">
                    ${pNum}
                  </button>
                `).join('')}
                <button type="button" onclick="m7IsolatedState.schoolPage=Math.min(${schTotalPages},${schCurPage}+1); rerenderM7()" class="w-7 h-7 rounded-lg text-slate-500 hover:bg-slate-100 flex items-center justify-center cursor-pointer">›</button>
              </div>
              <div class="flex items-center gap-2.5 relative">
                <span class="text-slate-500 font-medium">${totalClassesCount} en total</span>
                <div class="relative">
                  <button type="button" onclick="event.stopPropagation(); m7IsolatedState.schoolPageSizeOpen=!m7IsolatedState.schoolPageSizeOpen; rerenderM7()"
                          class="px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold flex items-center gap-2 cursor-pointer">
                    <span>${schPSize} por página</span>
                    <i class="fa-solid fa-chevron-down text-[9px] text-slate-400"></i>
                  </button>
                  ${st.schoolPageSizeOpen ? `
                    <div onclick="event.stopPropagation()" style="background-color:#FFFFFF;" class="absolute right-0 bottom-9 z-40 w-36 bg-white rounded-xl border border-slate-200 shadow-xl py-1 text-xs">
                      ${[10, 20, 50].map(sz => `
                        <button type="button" onclick="m7IsolatedState.schoolPageSize=${sz}; m7IsolatedState.schoolPage=1; m7IsolatedState.schoolPageSizeOpen=false; rerenderM7()"
                                class="w-full px-3 py-1.5 text-left hover:bg-slate-50 flex items-center justify-between cursor-pointer ${schPSize===sz ? 'text-[#059669] font-bold' : 'text-slate-700 font-medium'}">
                          <span>${sz} por página</span>
                          ${schPSize===sz ? '<i class="fa-solid fa-check text-[10px]"></i>' : ''}
                        </button>
                      `).join('')}
                    </div>
                  ` : ''}
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    } else if (st.navTab === 'implementacion') {
      rightBodyHTML = `
        <div class="space-y-4 text-xs pb-10">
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
              ${resolvedSchools.slice(0, 10).map(sc => `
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
      // CLON 1:1 DE "Gestión diaria" con snapshots exactos por fecha (`12 jun`, `23 jul`, `21 ago`, `9 oct`, `9 dic`)
      const statusPillBadge = (scObj) => {
        const stName = scObj.status;
        if (stName === 'En implementación') {
          return `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-emerald-100/90 text-[#059669] text-[10px] font-bold">En implementación</span>`;
        }
        const isOpen = st.openRowStatusCode === scObj.code;
        const badgeHtml = stName === 'Automatizada'
          ? `<button type="button" onclick="event.stopPropagation(); m7IsolatedState.openRowStatusCode=(m7IsolatedState.openRowStatusCode==='${scObj.code}'?null:'${scObj.code}'); rerenderM7()" class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-sky-100/90 hover:bg-sky-200/80 text-[#0284C7] text-[10px] font-bold cursor-pointer">Automatizada <i class="fa-solid fa-caret-down text-[8px]"></i></button>`
          : `<button type="button" onclick="event.stopPropagation(); m7IsolatedState.openRowStatusCode=(m7IsolatedState.openRowStatusCode==='${scObj.code}'?null:'${scObj.code}'); rerenderM7()" class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-rose-100/90 hover:bg-rose-200/80 text-[#E11D48] text-[10px] font-bold cursor-pointer">Nueva <i class="fa-solid fa-caret-down text-[8px]"></i></button>`;
        return `
          <div class="relative inline-block">
            ${badgeHtml}
            ${isOpen ? `
              <div onclick="event.stopPropagation()" style="background-color:#FFFFFF;" class="absolute left-0 top-7 z-50 w-40 bg-white rounded-xl border border-slate-200 shadow-xl py-1 text-xs">
                ${['Nueva', 'En implementación', 'Automatizada'].map(optSt => `
                  <button type="button" onclick="m7IsolatedState.rowStatusOverrides=m7IsolatedState.rowStatusOverrides||{}; m7IsolatedState.rowStatusOverrides['${scObj.code}']='${optSt}'; m7IsolatedState.openRowStatusCode=null; rerenderM7()"
                          class="w-full px-3 py-1.5 text-left hover:bg-slate-50 flex items-center justify-between cursor-pointer ${stName===optSt ? 'text-[#059669] font-bold' : 'text-slate-700 font-medium'}">
                    <span>${optSt}</span>
                    ${stName===optSt ? '<i class="fa-solid fa-check text-[10px]"></i>' : ''}
                  </button>
                `).join('')}
              </div>
            ` : ''}
          </div>
        `;
      };

      const buildMonthGrid = (yNum, mNum) => {
        const totalD = new Date(yNum, mNum, 0).getDate();
        const firstW = new Date(yNum, mNum - 1, 1).getDay();
        const prevTotal = new Date(yNum, mNum - 1, 0).getDate();
        const cells = [];
        for (let k = firstW - 1; k >= 0; k--) cells.push({ d: prevTotal - k, muted: true });
        for (let d = 1; d <= totalD; d++) cells.push({ d, muted: false });
        let nxt = 1;
        while (cells.length < 42) cells.push({ d: nxt++, muted: true });
        const weeks = [];
        for (let w = 0; w < 42; w += 7) weeks.push(cells.slice(w, w + 7));
        return weeks;
      };
      const calWeeks = buildMonthGrid(curYear, curMonth);

      const usoBarsList = (activeSnap && activeSnap.usoBars) || [
        { name: 'CEIP Las Acacias', pct: '20%', frac: '45/229', w: '20%' },
        { name: 'Colegio Sagrado Corazón', pct: '22%', frac: '54/243', w: '22%' },
        { name: 'CEIP La Paz', pct: '22%', frac: '46/205', w: '22%' }
      ];
      const devBarsList = (activeSnap && activeSnap.devBars) || [
        { name: 'IES Alfonso X el Sabio', pct: '22%', frac: '47/214', w: '22%' },
        { name: 'Colegio Sagrado Corazón', pct: '22%', frac: '53/243', w: '22%' },
        { name: 'CEIP Lope de Vega', pct: '21%', frac: '93/446', w: '21%' }
      ];

      rightBodyHTML = `
        <div onclick="if(m7IsolatedState.datePickerOpen||m7IsolatedState.catMenuOpen||m7IsolatedState.profileMenuOpen||m7IsolatedState.pageSizeMenuOpen||m7IsolatedState.openRowStatusCode){m7IsolatedState.datePickerOpen=false; m7IsolatedState.catMenuOpen=false; m7IsolatedState.profileMenuOpen=false; m7IsolatedState.pageSizeMenuOpen=false; m7IsolatedState.openRowStatusCode=null; rerenderM7();}"
             class="space-y-4 text-xs pb-10 relative">
          <!-- Fecha + < Hoy > + Popover calendario con selector libre de cualquier mes y año -->
          <div class="flex items-center gap-3 relative">
            <button type="button" onclick="event.stopPropagation(); m7IsolatedState.datePickerOpen=!m7IsolatedState.datePickerOpen; m7IsolatedState.catMenuOpen=false; rerenderM7()"
                    class="text-base font-extrabold text-slate-900 hover:text-[#2563EB] cursor-pointer">
              ${dateDisplayLabel}
            </button>
            <div class="flex items-center gap-1.5 text-slate-500">
              <button type="button" onclick="event.stopPropagation(); m7ShiftDay(-1)" class="w-6 h-6 rounded hover:bg-slate-200/60 flex items-center justify-center cursor-pointer"><i class="fa-solid fa-chevron-left text-[10px]"></i></button>
              <button type="button" onclick="event.stopPropagation(); m7IsolatedState.selectedYear=2026; m7IsolatedState.selectedMonth=12; m7IsolatedState.selectedDay=9; rerenderM7()" class="px-2.5 py-1 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-[11px] font-semibold text-slate-700 cursor-pointer">Hoy</button>
              <button type="button" onclick="event.stopPropagation(); m7ShiftDay(1)" class="w-6 h-6 rounded hover:bg-slate-200/60 flex items-center justify-center cursor-pointer"><i class="fa-solid fa-chevron-right text-[10px]"></i></button>
            </div>

            ${st.datePickerOpen ? `
              <div onclick="event.stopPropagation()" style="background-color:#FFFFFF;" class="absolute left-0 top-9 z-50 w-68 bg-white rounded-2xl border border-slate-200 shadow-2xl p-3.5 space-y-2.5 text-[11px]">
                <div class="flex items-center justify-between gap-1.5 font-bold text-slate-800">
                  <div class="flex items-center gap-1">
                    <select onchange="m7IsolatedState.selectedMonth=Number(this.value); rerenderM7()" class="px-1.5 py-0.5 rounded border border-slate-200 bg-white text-[11px] font-bold text-slate-800 cursor-pointer">
                      ${Object.entries(monthNamesOnly).map(([mVal, mLbl]) => `<option value="${mVal}" ${Number(mVal)===curMonth?'selected':''}>${mLbl}</option>`).join('')}
                    </select>
                    <select onchange="m7IsolatedState.selectedYear=Number(this.value); rerenderM7()" class="px-1.5 py-0.5 rounded border border-slate-200 bg-white text-[11px] font-bold text-slate-800 cursor-pointer">
                      ${[2024, 2025, 2026, 2027, 2028].map(yVal => `<option value="${yVal}" ${yVal===curYear?'selected':''}>${yVal}</option>`).join('')}
                    </select>
                  </div>
                  <div class="flex items-center gap-1 text-slate-500">
                    <button type="button" onclick="m7ShiftMonth(-1)" class="hover:text-slate-900 cursor-pointer px-1">↑</button>
                    <button type="button" onclick="m7ShiftMonth(1)" class="hover:text-slate-900 cursor-pointer px-1">↓</button>
                  </div>
                </div>
                <div class="grid grid-cols-7 text-center text-[9.5px] font-bold text-slate-400">
                  <span>DO</span><span>LU</span><span>MA</span><span>MI</span><span>JU</span><span>VI</span><span>SA</span>
                </div>
                <div class="space-y-1">
                  ${calWeeks.map(wk => `
                    <div class="grid grid-cols-7 text-center gap-0.5">
                      ${wk.map(c => {
                        const isSel = !c.muted && c.d === curDay;
                        return `
                          <button type="button" onclick="if(!${c.muted}){m7IsolatedState.selectedDay=${c.d}; m7IsolatedState.datePickerOpen=false; rerenderM7();}"
                                  class="py-1 rounded-md cursor-pointer ${isSel ? 'bg-[#2563EB] text-white font-extrabold' : (c.muted ? 'text-slate-300' : 'text-slate-700 hover:bg-slate-100 font-medium')}">
                            ${c.d}
                          </button>
                        `;
                      }).join('')}
                    </div>
                  `).join('')}
                </div>
                <div class="flex items-center justify-between pt-1.5 border-t border-slate-100 text-[10.5px] font-semibold text-[#2563EB]">
                  <button type="button" onclick="m7IsolatedState.selectedYear=2026; m7IsolatedState.selectedMonth=12; m7IsolatedState.selectedDay=9; m7IsolatedState.datePickerOpen=false; rerenderM7()" class="cursor-pointer hover:underline">Borrar</button>
                  <button type="button" onclick="m7IsolatedState.selectedYear=2026; m7IsolatedState.selectedMonth=12; m7IsolatedState.selectedDay=9; m7IsolatedState.datePickerOpen=false; rerenderM7()" class="cursor-pointer hover:underline">Hoy</button>
                </div>
              </div>
            ` : ''}
          </div>

          <!-- Pestañas Escuelas en operación / Estado de aprendizaje -->
          <div class="flex items-center gap-5 border-b border-slate-200 font-bold">
            <button type="button" onclick="m7IsolatedState.diariaSubTab='escuelas'; rerenderM7()"
                    class="pb-2.5 border-b-2 transition cursor-pointer ${st.diariaSubTab==='escuelas' ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-400 hover:text-slate-700'}">
              Escuelas en operación
            </button>
            <button type="button" onclick="m7HandleClickAprendizajeTab()"
                    class="pb-2.5 border-b-2 transition cursor-pointer ${st.diariaSubTab==='aprendizaje' ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-400 hover:text-slate-700'}">
              Estado de aprendizaje
            </button>
          </div>

          ${st.diariaSubTab === 'escuelas' ? `
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch">
              <div class="lg:col-span-3 p-4 rounded-2xl bg-white border border-slate-200/90 flex flex-col justify-between space-y-3">
                <div>
                  <div class="text-[11px] font-semibold text-slate-500">Total de escuelas</div>
                  <div class="text-2xl font-extrabold text-slate-900 mt-0.5">42</div>
                </div>
                <div class="flex items-center justify-center py-1">
                  <svg viewBox="0 0 120 120" class="w-28 h-28 -rotate-90">
                    <circle cx="60" cy="60" r="42" fill="none" stroke="#FCA5A5" stroke-width="14" stroke-dasharray="119 264" stroke-dashoffset="0"></circle>
                    <circle cx="60" cy="60" r="42" fill="none" stroke="#6EE7B7" stroke-width="14" stroke-dasharray="44 264" stroke-dashoffset="-119"></circle>
                    <circle cx="60" cy="60" r="42" fill="none" stroke="#93C5FD" stroke-width="14" stroke-dasharray="101 264" stroke-dashoffset="-163"></circle>
                  </svg>
                </div>
                <div class="space-y-1.5 text-[11px]">
                  <div class="flex items-center justify-between text-slate-600">
                    <span class="flex items-center gap-2"><span class="w-2.5 h-2.5 rounded-xs border border-rose-400 bg-rose-100"></span>Escuelas nuevas</span>
                    <strong class="text-slate-900">19</strong>
                  </div>
                  <div class="flex items-center justify-between text-slate-600">
                    <span class="flex items-center gap-2"><span class="w-2.5 h-2.5 rounded-xs border border-emerald-400 bg-emerald-100"></span>Escuelas en implementación</span>
                    <strong class="text-slate-900">7</strong>
                  </div>
                  <div class="flex items-center justify-between text-slate-600">
                    <span class="flex items-center gap-2"><span class="w-2.5 h-2.5 rounded-xs border border-sky-400 bg-sky-100"></span>Escuelas automatizadas</span>
                    <strong class="text-slate-900">16</strong>
                  </div>
                </div>
              </div>

              <div class="lg:col-span-9 flex flex-col justify-between gap-3.5">
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <div class="p-4 rounded-2xl bg-white border border-slate-200/90 flex items-start justify-between">
                    <div>
                      <div class="text-[11px] font-semibold text-slate-500">Total de clases</div>
                      <div class="text-2xl font-extrabold text-slate-900 mt-1">1,608</div>
                    </div>
                    <span class="w-7 h-7 rounded-lg bg-sky-50 text-[#0284C7] flex items-center justify-center text-xs"><i class="fa-solid fa-chart-simple"></i></span>
                  </div>
                  <div class="p-4 rounded-2xl bg-white border border-slate-200/90 flex items-start justify-between">
                    <div>
                      <div class="text-[11px] font-semibold text-slate-500">Total de docentes</div>
                      <div class="text-2xl font-extrabold text-slate-900 mt-1">2,104 <span class="text-xs font-normal text-slate-400">2,707</span></div>
                    </div>
                    <span class="w-7 h-7 rounded-lg bg-sky-50 text-[#0284C7] flex items-center justify-center text-xs"><i class="fa-solid fa-chart-simple"></i></span>
                  </div>
                  <div class="p-4 rounded-2xl bg-white border border-slate-200/90 flex items-start justify-between">
                    <div>
                      <div class="text-[11px] font-semibold text-slate-500">Total de estudiantes</div>
                      <div class="text-2xl font-extrabold text-slate-900 mt-1">16,406 <span class="text-xs font-normal text-slate-400">41,985</span></div>
                    </div>
                    <span class="w-7 h-7 rounded-lg bg-sky-50 text-[#0284C7] flex items-center justify-center text-xs"><i class="fa-solid fa-chart-simple"></i></span>
                  </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5 flex-1">
                  <div class="p-4 rounded-2xl bg-white border border-slate-200/90 space-y-3">
                    <div class="flex items-center justify-between">
                      <span class="font-bold text-slate-800">Uso de la plataforma <i class="fa-regular fa-circle-question text-slate-400 ml-1"></i></span>
                      <button type="button" onclick="m7IsolatedState.cardListModal='uso'; rerenderM7()" class="text-[11px] font-semibold text-slate-500 hover:text-slate-900 cursor-pointer">Lista ›</button>
                    </div>
                    <div class="space-y-2.5 text-[11px]">
                      ${usoBarsList.map(bar => `
                        <div class="space-y-1">
                          <div class="font-semibold text-slate-800">${bar.name}</div>
                          <div class="flex items-center gap-2">
                            <div class="flex-1 h-1.5 rounded-full bg-slate-100 overflow-hidden"><div class="h-full bg-[#38BDF8] rounded-full" style="width:${bar.w};"></div></div>
                            <span class="font-mono font-bold text-slate-700">${bar.pct}</span>
                            <span class="font-mono text-[10px] text-slate-400">${bar.frac}</span>
                          </div>
                        </div>
                      `).join('')}
                    </div>
                  </div>

                  <div class="p-4 rounded-2xl bg-white border border-slate-200/90 space-y-3">
                    <div class="flex items-center justify-between">
                      <span class="font-bold text-slate-800">Problemas de dispositivo <i class="fa-regular fa-circle-question text-slate-400 ml-1"></i></span>
                      <button type="button" onclick="m7IsolatedState.cardListModal='dispositivo'; rerenderM7()" class="text-[11px] font-semibold text-slate-500 hover:text-slate-900 cursor-pointer">Lista ›</button>
                    </div>
                    <div class="space-y-2.5 text-[11px]">
                      ${devBarsList.map(bar => `
                        <div class="space-y-1">
                          <div class="font-semibold text-slate-800">${bar.name}</div>
                          <div class="flex items-center gap-2">
                            <div class="flex-1 h-1.5 rounded-full bg-slate-100 overflow-hidden"><div class="h-full bg-[#38BDF8] rounded-full" style="width:${bar.w};"></div></div>
                            <span class="font-mono font-bold text-slate-700">${bar.pct}</span>
                            <span class="font-mono text-[10px] text-slate-400">${bar.frac}</span>
                          </div>
                        </div>
                      `).join('')}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ` : `
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              <div class="p-4 rounded-2xl bg-white border border-slate-200/90">
                <div class="text-[11px] font-semibold text-slate-500">Total de escuelas</div>
                <div class="text-2xl font-extrabold text-slate-900 mt-1">42</div>
              </div>
              <div class="p-4 rounded-2xl bg-white border border-slate-200/90 flex items-start justify-between">
                <div>
                  <div class="text-[11px] font-semibold text-slate-500">Total de clases</div>
                  <div class="text-2xl font-extrabold text-slate-900 mt-1">1,608</div>
                </div>
                <span class="w-7 h-7 rounded-lg bg-sky-50 text-[#0284C7] flex items-center justify-center text-xs"><i class="fa-solid fa-chart-simple"></i></span>
              </div>
              <div class="p-4 rounded-2xl bg-white border border-slate-200/90 flex items-start justify-between">
                <div>
                  <div class="text-[11px] font-semibold text-slate-500">Total de docentes</div>
                  <div class="text-2xl font-extrabold text-slate-900 mt-1">2,104 <span class="text-xs font-normal text-slate-400">2,707</span></div>
                </div>
                <span class="w-7 h-7 rounded-lg bg-sky-50 text-[#0284C7] flex items-center justify-center text-xs"><i class="fa-solid fa-chart-simple"></i></span>
              </div>
              <div class="p-4 rounded-2xl bg-white border border-slate-200/90 flex items-start justify-between">
                <div>
                  <div class="text-[11px] font-semibold text-slate-500">Total de estudiantes</div>
                  <div class="text-2xl font-extrabold text-slate-900 mt-1">16,406 <span class="text-xs font-normal text-slate-400">41,985</span></div>
                </div>
                <span class="w-7 h-7 rounded-lg bg-sky-50 text-[#0284C7] flex items-center justify-center text-xs"><i class="fa-solid fa-chart-simple"></i></span>
              </div>
            </div>
          `}

          <!-- Tabla Detalle por escuela + Paginación completa -->
          <div class="p-4 rounded-2xl bg-white border border-slate-200/90 space-y-3">
            <div class="flex items-center gap-2">
              <span class="font-extrabold text-slate-900 text-sm">Detalle por escuela</span>
              <span class="text-[11px] text-slate-400">Las estadísticas solo cuentan las clases regulares de cada escuela.</span>
            </div>

            <div class="flex items-center justify-between gap-3 flex-wrap">
              <div class="flex items-center gap-2 flex-wrap relative">
                <div class="relative">
                  <button type="button" onclick="event.stopPropagation(); m7IsolatedState.catMenuOpen=!m7IsolatedState.catMenuOpen; m7IsolatedState.datePickerOpen=false; rerenderM7()"
                          class="px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 flex items-center gap-2 cursor-pointer">
                    <span>${st.selectedCategory}</span>
                    <i class="fa-solid fa-chevron-down text-[9px] text-slate-400"></i>
                  </button>
                  ${st.catMenuOpen ? `
                    <div onclick="event.stopPropagation()" style="background-color:#FFFFFF;" class="absolute left-0 top-9 z-40 w-40 bg-white rounded-xl border border-slate-200 shadow-xl py-1 text-xs">
                      ${['Todas', 'Categoría A', 'Categoría B', 'Categoría C'].map(catOpt => `
                        <button type="button" onclick="m7IsolatedState.selectedCategory='${catOpt}'; m7IsolatedState.catMenuOpen=false; m7IsolatedState.currentPage=1; rerenderM7()"
                                class="w-full px-3 py-1.5 text-left hover:bg-slate-50 flex items-center justify-between cursor-pointer ${st.selectedCategory===catOpt ? 'text-[#059669] font-bold' : 'text-slate-700 font-medium'}">
                          <span>${catOpt}</span>
                          ${st.selectedCategory===catOpt ? '<i class="fa-solid fa-check text-[10px]"></i>' : ''}
                        </button>
                      `).join('')}
                    </div>
                  ` : ''}
                </div>

                <div class="inline-flex items-center p-1 rounded-xl bg-[#F8F9FA] border border-slate-200/80 gap-1">
                  ${[
                    { k: 'Todas', count: countTodas, badgeCls: 'bg-slate-200 text-slate-700' },
                    { k: 'Nueva', count: countNueva, badgeCls: 'bg-rose-500 text-white' },
                    { k: 'En implementación', count: countImpl, badgeCls: 'bg-emerald-500 text-white' },
                    { k: 'Automatizada', count: countAuto, badgeCls: 'bg-[#0284C7] text-white' }
                  ].map(pill => `
                    <button type="button" onclick="m7IsolatedState.statusPillFilter='${pill.k}'; m7IsolatedState.currentPage=1; rerenderM7()"
                            class="px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1.5 transition cursor-pointer ${st.statusPillFilter===pill.k ? 'bg-white text-slate-900 shadow-2xs border border-slate-200/80' : 'text-slate-600 hover:text-slate-900'}">
                      <span>${pill.k}</span>
                      <span class="px-1.5 py-0.2 rounded-full text-[9.5px] font-extrabold ${pill.badgeCls}">${pill.count}</span>
                    </button>
                  `).join('')}
                </div>
              </div>

              <div class="relative w-64">
                <i class="fa-solid fa-magnifying-glass text-slate-400 text-[11px] absolute left-3 top-1/2 -translate-y-1/2"></i>
                <input id="m7SchoolSearchInput" type="text" value="${st.searchQuery}" oninput="m7IsolatedState.searchQuery=this.value; m7IsolatedState.currentPage=1; rerenderM7()"
                       placeholder="Buscar por código o nombre de esc..."
                       class="w-full pl-8 pr-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs text-slate-800 focus:outline-none focus:border-[#2563EB]">
              </div>
            </div>

            <div class="overflow-x-auto">
              ${st.diariaSubTab === 'escuelas' ? `
                <table class="w-full text-left border-collapse">
                  <thead>
                    <tr class="border-b border-slate-200 text-[10.5px] font-semibold text-slate-500">
                      <th class="py-2.5 px-2.5">Estado</th>
                      <th class="py-2.5 px-2.5">Región</th>
                      <th class="py-2.5 px-2.5">Código</th>
                      <th class="py-2.5 px-2.5">Escuela</th>
                      <th class="py-2.5 px-2.5 text-right">Clases</th>
                      <th class="py-2.5 px-2.5 text-right">Docentes</th>
                      <th class="py-2.5 px-2.5 text-right">Estudiantes</th>
                      <th class="py-2.5 px-2.5 text-center">Asistencia de...</th>
                      <th class="py-2.5 px-2.5 text-center">Uso de plataforma...</th>
                      <th class="py-2.5 px-2.5 text-center">Problemas de dispositivo...</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100 text-[11px]">
                    ${pageRows.map(sc => `
                      <tr onclick="m7HandleSelectSchool('${sc.code}')" class="hover:bg-blue-50/70 cursor-pointer transition">
                        <td class="py-3 px-2.5">${statusPillBadge(sc)}</td>
                        <td class="py-3 px-2.5 text-slate-700">${sc.region}</td>
                        <td class="py-3 px-2.5 font-mono text-slate-800">${sc.code}</td>
                        <td class="py-3 px-2.5">
                          <div class="font-bold text-slate-900">${sc.name}</div>
                          <div class="text-[10px] text-slate-400">${sc.since}</div>
                        </td>
                        <td class="py-3 px-2.5 text-right font-mono text-slate-800">${sc.classes}</td>
                        <td class="py-3 px-2.5 text-right font-mono text-slate-800">${sc.teachers}</td>
                        <td class="py-3 px-2.5 text-right font-mono text-slate-800">${sc.students}</td>
                        <td class="py-3 px-2.5 text-center">
                          <div class="font-bold text-slate-900">${sc.att}</div>
                          ${sc.attFrac ? `<div class="text-[9.5px] text-slate-400 font-mono">${sc.attFrac}</div>` : ''}
                        </td>
                        <td class="py-3 px-2.5 text-center">
                          <div class="font-bold text-slate-900">${sc.usage}</div>
                          ${sc.usageFrac ? `<div class="text-[9.5px] text-slate-400 font-mono">${sc.usageFrac}</div>` : ''}
                        </td>
                        <td class="py-3 px-2.5 text-center">
                          <div class="font-bold text-slate-900">${sc.dev}</div>
                          ${sc.devFrac ? `<div class="text-[9.5px] text-slate-400 font-mono">${sc.devFrac}</div>` : ''}
                        </td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              ` : `
                <table class="w-full text-left border-collapse">
                  <thead>
                    <tr class="border-b border-slate-200 text-[10.5px] font-semibold text-slate-500">
                      <th class="py-2.5 px-2.5">Categoría</th>
                      <th class="py-2.5 px-2.5">Estado</th>
                      <th class="py-2.5 px-2.5">Región</th>
                      <th class="py-2.5 px-2.5">Código</th>
                      <th class="py-2.5 px-2.5">Escuela</th>
                      <th class="py-2.5 px-2.5 text-right">Clases</th>
                      <th class="py-2.5 px-2.5">Calendario académico</th>
                      <th class="py-2.5 px-2.5 text-right">Inicio de operación</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100 text-[11px]">
                    ${pageRows.map(sc => `
                      <tr onclick="m7HandleSelectSchool('${sc.code}')" class="hover:bg-blue-50/70 cursor-pointer transition">
                        <td class="py-3 px-2.5 font-semibold text-slate-700">${sc.cat}</td>
                        <td class="py-3 px-2.5">${statusPillBadge(sc)}</td>
                        <td class="py-3 px-2.5 text-slate-700">${sc.region}</td>
                        <td class="py-3 px-2.5 font-mono text-slate-800">${sc.code}</td>
                        <td class="py-3 px-2.5">
                          <div class="font-bold text-slate-900">${sc.name}</div>
                          <div class="text-[10px] text-slate-400">${sc.since}</div>
                        </td>
                        <td class="py-3 px-2.5 text-right font-mono text-slate-800">${sc.classes}</td>
                        <td class="py-3 px-2.5 text-slate-700">${sc.cal}</td>
                        <td class="py-3 px-2.5 text-right font-mono text-slate-700">${sc.startDate}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              `}
            </div>

            <!-- Paginador inferior de Detalle por escuela -->
            <div class="pt-3 border-t border-slate-100 flex items-center justify-between gap-3 flex-wrap text-[11px]">
              <span class="w-24"></span>
              <div class="flex items-center gap-1.5">
                <button type="button" onclick="m7IsolatedState.currentPage=Math.max(1,${curPage}-1); rerenderM7()" class="w-7 h-7 rounded-lg text-slate-400 hover:bg-slate-100 flex items-center justify-center cursor-pointer">‹</button>
                ${Array.from({ length: totalPages }, (_, idxP) => idxP + 1).map(pNum => `
                  <button type="button" onclick="m7IsolatedState.currentPage=${pNum}; rerenderM7()"
                          class="w-7 h-7 rounded-lg font-bold flex items-center justify-center cursor-pointer ${pNum === curPage ? 'bg-slate-100 text-slate-900 border border-slate-200' : 'text-slate-500 hover:bg-slate-50'}">
                    ${pNum}
                  </button>
                `).join('')}
                <button type="button" onclick="m7IsolatedState.currentPage=Math.min(${totalPages},${curPage}+1); rerenderM7()" class="w-7 h-7 rounded-lg text-slate-500 hover:bg-slate-100 flex items-center justify-center cursor-pointer">›</button>
              </div>
              <div class="flex items-center gap-2.5 relative">
                <span class="text-slate-500 font-medium">${effectiveTotalCount} en total</span>
                <div class="relative">
                  <button type="button" onclick="event.stopPropagation(); m7IsolatedState.pageSizeMenuOpen=!m7IsolatedState.pageSizeMenuOpen; rerenderM7()"
                          class="px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold flex items-center gap-2 cursor-pointer">
                    <span>${pSize} por página</span>
                    <i class="fa-solid fa-chevron-down text-[9px] text-slate-400"></i>
                  </button>
                  ${st.pageSizeMenuOpen ? `
                    <div onclick="event.stopPropagation()" style="background-color:#FFFFFF;" class="absolute right-0 bottom-9 z-40 w-36 bg-white rounded-xl border border-slate-200 shadow-xl py-1 text-xs">
                      ${[10, 20, 50].map(sz => `
                        <button type="button" onclick="m7IsolatedState.pageSize=${sz}; m7IsolatedState.currentPage=1; m7IsolatedState.pageSizeMenuOpen=false; rerenderM7()"
                                class="w-full px-3 py-1.5 text-left hover:bg-slate-50 flex items-center justify-between cursor-pointer ${pSize===sz ? 'text-[#059669] font-bold' : 'text-slate-700 font-medium'}">
                          <span>${sz} por página</span>
                          ${pSize===sz ? '<i class="fa-solid fa-check text-[10px]"></i>' : ''}
                        </button>
                      `).join('')}
                    </div>
                  ` : ''}
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    let breadcrumbHTML = `<span class="font-bold text-slate-900">${st.navTab === 'implementacion' ? 'Gestión de implementación' : 'Gestión diaria'}</span>`;
    if (st.selectedSchool) {
      const bSchool = resolvedSchools.find(x => x.code === st.selectedSchool) || { name: '<span class="notranslate">CEIP Rosalía de Castro</span>' };
      breadcrumbHTML = `<button type="button" onclick="m7IsolatedState.selectedSchool=null; m7IsolatedState.selectedGroup=null; m7IsolatedState.inGroupPanel=false; rerenderM7()" class="hover:text-slate-900 cursor-pointer">Gestión diaria</button> / Gestión de clases / <strong class="text-slate-900">${bSchool.name}</strong>`;
      if (st.selectedGroup === '1B-L') {
        breadcrumbHTML += ` / <strong class="text-slate-900">1B Clase de Lenguaje</strong> <span class="ml-2 text-[#2563EB] font-semibold"><i class="fa-regular fa-user mr-1"></i>Moreno Torres, Carmen +1</span>`;
      } else if (st.selectedGroup) {
        breadcrumbHTML += ` / <strong class="text-slate-900">3A Clase de Lenguaje</strong> <span class="ml-2 text-[#2563EB] font-semibold"><i class="fa-regular fa-user mr-1"></i>López Vázquez, Paula +1</span>`;
      }
    }

    const cardListModalHTML = st.cardListModal ? `
      <div onclick="m7IsolatedState.cardListModal=null; rerenderM7()" class="absolute inset-0 bg-slate-950/45 z-50 flex items-center justify-center p-4">
        <div onclick="event.stopPropagation()" style="background-color:#FFFFFF;" class="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-md w-full p-5 space-y-3 text-xs">
          <div class="flex items-center justify-between border-b border-slate-100 pb-2">
            <span class="font-extrabold text-slate-900">${st.cardListModal === 'uso' ? 'Uso de la plataforma — Ranking' : 'Problemas de dispositivo — Ranking'}</span>
            <button type="button" onclick="m7IsolatedState.cardListModal=null; rerenderM7()" class="text-slate-400 hover:text-slate-800 cursor-pointer">×</button>
          </div>
          <div class="divide-y divide-slate-100">
            ${resolvedSchools.slice(0, 6).map((sc, i) => `
              <div class="py-2 flex items-center justify-between">
                <span><strong class="font-mono text-slate-400 mr-2">${i + 1}</strong>${sc.name}</span>
                <span class="font-mono font-bold text-[#0284C7]">${st.cardListModal === 'uso' ? sc.usage : sc.dev}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    ` : '';

    viewportHTML = `
      <div class="flex flex-1 min-h-full bg-white relative">
        ${st.sidebarCollapsed ? `
          <div class="w-12 bg-white border-r border-slate-200/90 py-3 flex flex-col justify-between items-center shrink-0">
            <button type="button" onclick="m7IsolatedState.sidebarCollapsed=false; rerenderM7()" class="w-8 h-8 rounded-lg hover:bg-slate-100 text-slate-600 flex items-center justify-center cursor-pointer"><i class="fa-solid fa-angles-right text-xs"></i></button>
            ${st.selectedSchool ? `<button type="button" onclick="m7IsolatedState.selectedSchool=null; m7IsolatedState.selectedGroup=null; m7IsolatedState.inGroupPanel=false; rerenderM7()" title="Gestión diaria" class="w-8 h-8 rounded-lg border border-slate-200 text-slate-600 flex items-center justify-center cursor-pointer"><i class="fa-solid fa-house text-xs"></i></button>` : '<span></span>'}
          </div>
        ` : `
          <div class="w-56 bg-white border-r border-slate-200/90 p-3.5 flex flex-col justify-between shrink-0">
            <div class="space-y-3">
              <div class="px-2 py-1 flex items-center justify-between">
                <div class="flex items-center gap-2 font-extrabold text-slate-900 text-sm">
                  <span class="px-1.5 py-0.5 rounded bg-slate-900 text-white text-[9px] font-mono">SUP</span>
                  <span>supervisor</span>
                </div>
                <button type="button" onclick="m7IsolatedState.sidebarCollapsed=true; rerenderM7()" class="text-slate-400 hover:text-slate-700 text-xs cursor-pointer">×</button>
              </div>
              ${st.selectedSchool ? `
                <div class="space-y-1">
                  <button type="button" onclick="clearSimMistakeToast(); m7IsolatedState.inGroupPanel=false; rerenderM7()"
                          class="w-full px-3 py-2 rounded-xl text-left text-xs font-bold flex items-center gap-2.5 cursor-pointer ${!st.inGroupPanel ? 'bg-slate-100 text-slate-900' : 'text-slate-600 hover:bg-slate-50'}">
                    <i class="fa-solid fa-chalkboard-user text-slate-700"></i>
                    <span>Gestión de clases</span>
                  </button>
                  ${st.selectedGroup === '3A' ? `
                    <button type="button" onclick="m7HandleOpenGroupPanel()"
                            class="w-full px-3 py-2 rounded-xl text-left text-xs font-bold flex items-center gap-2.5 cursor-pointer ${st.inGroupPanel ? 'bg-slate-100 text-slate-900' : 'text-slate-600 hover:bg-slate-50'}">
                      <i class="fa-solid fa-chart-column text-slate-700"></i>
                      <span>Panel</span>
                    </button>
                    <button type="button" onclick="clearSimMistakeToast()"
                            class="w-full px-3 py-2 rounded-xl text-left text-xs font-bold flex items-center gap-2.5 text-slate-600 hover:bg-slate-50 cursor-pointer">
                      <i class="fa-solid fa-gear text-slate-400"></i>
                      <span>Configuración</span>
                    </button>
                  ` : ''}
                </div>
              ` : `
                <div class="space-y-1">
                  <button type="button" onclick="clearSimMistakeToast(); m7IsolatedState.navTab='diaria'; rerenderM7()"
                          class="w-full px-3 py-2 rounded-xl text-left text-xs font-bold flex items-center gap-2.5 cursor-pointer ${st.navTab==='diaria' ? 'bg-slate-100 text-slate-900' : 'text-slate-600 hover:bg-slate-50'}">
                    <i class="fa-solid fa-graduation-cap text-slate-700"></i>
                    <span>Gestión diaria</span>
                  </button>
                  <button type="button" onclick="m7HandleOpenImplementacion()"
                          class="w-full px-3 py-2 rounded-xl text-left text-xs font-bold flex items-center gap-2.5 cursor-pointer ${st.navTab==='implementacion' ? 'bg-slate-100 text-slate-900' : 'text-slate-600 hover:bg-slate-50'}">
                    <i class="fa-solid fa-chart-area text-slate-500"></i>
                    <span>Gestión de implementación</span>
                  </button>
                </div>
              `}
            </div>

            ${st.selectedSchool ? `
              <button type="button" onclick="clearSimMistakeToast(); m7IsolatedState.selectedSchool=null; m7IsolatedState.selectedGroup=null; m7IsolatedState.inGroupPanel=false; rerenderM7()"
                      class="w-full py-2 px-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 flex items-center justify-center gap-2 cursor-pointer">
                <i class="fa-solid fa-house text-slate-500"></i>
                <span>Gestión diaria</span>
              </button>
            ` : '<div></div>'}
          </div>
        `}

        <div class="flex-1 flex flex-col bg-[#FBFBFD] overflow-hidden">
          <div class="px-5 py-2.5 bg-white border-b border-slate-200/80 flex items-center justify-between text-xs shrink-0 relative">
            <div class="text-slate-500 truncate">${breadcrumbHTML}</div>
            <div class="relative">
              <button type="button" onclick="event.stopPropagation(); m7IsolatedState.profileMenuOpen=!m7IsolatedState.profileMenuOpen; rerenderM7()"
                      class="flex items-center gap-1 cursor-pointer">
                <span class="w-7 h-7 rounded-full bg-[#0284C7] text-white font-extrabold text-[10.5px] flex items-center justify-center">AM</span>
                <i class="fa-solid fa-chevron-down text-[9px] text-slate-400"></i>
              </button>
              ${st.profileMenuOpen ? `
                <div onclick="event.stopPropagation()" style="background-color:#FFFFFF;" class="absolute right-0 top-9 z-50 w-48 bg-white rounded-xl border border-slate-200 shadow-xl py-2 text-xs">
                  <div class="px-3.5 py-2 border-b border-slate-100">
                    <div class="font-extrabold text-slate-900">Ana Martínez</div>
                    <div class="text-[10.5px] text-slate-500">Administrador ·</div>
                    <div class="text-[10.5px] text-slate-400">admin@demo.aidt</div>
                  </div>
                  <button type="button" onclick="m7IsolatedState.profileMenuOpen=false; m7IsolatedState.step=1; rerenderM7()"
                          class="w-full px-3.5 py-2 text-left hover:bg-slate-50 font-semibold text-slate-700 cursor-pointer">
                    Cerrar sesión
                  </button>
                </div>
              ` : ''}
            </div>
          </div>
          <div id="m7MainScrollArea" class="flex-1 p-5 sm:p-6 overflow-y-auto custom-scroll">
            ${rightBodyHTML}
          </div>
        </div>
        ${cardListModalHTML}
      </div>
    `;
  }

  container.innerHTML = renderSimulatorShell(mod, pct, activeUrl, viewportHTML);
}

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
  st.schoolSubTab = 'escuelas';
  st.schoolPage = 1;
  st.classSearch = '';
  st.filterGrado = '';
  st.filterSeccion = '';
  st.filterAsignatura = '';
  st.filterTipo = 'Clase regular';
  st.filterTurno = '';
  rerenderM7();
}

function m7HandleSetFilter(key, val) {
  const st = ensureM7IsolatedState();
  st.openFilterMenu = null;
  st.schoolPage = 1;
  if (key === 'Grado') st.filterGrado = val;
  if (key === 'Seccion') st.filterSeccion = val === 'Ingresar manualmente' ? '' : val;
  if (key === 'Asignatura') st.filterAsignatura = val;
  if (key === 'Tipo') st.filterTipo = val;
  if (key === 'Turno') st.filterTurno = val;
  if (st.filterGrado === '3°' || st.classSearch.toLowerCase().includes('3a')) {
    clearSimMistakeToast();
    st.searchedGroup3A = true;
  }
  rerenderM7();
}

function m7HandleSearchClass(val) {
  const st = ensureM7IsolatedState();
  st.classSearch = val;
  st.schoolPage = 1;
  if (val.toLowerCase().includes('3a')) {
    clearSimMistakeToast();
    st.searchedGroup3A = true;
  }
  rerenderM7();
}

function m7HandleSelectGroup(groupId) {
  const st = ensureM7IsolatedState();
  if (!isPracticeAt100('M7') && groupId !== '3A' && groupId !== '1B-L') {
    showSimMistakeToast('Ingresa únicamente al grupo «3A Clase de Lenguaje».');
    return;
  }
  if (groupId === '3A') st.searchedGroup3A = true;
  clearSimMistakeToast();
  st.selectedGroup = groupId;
  st.groupStudentSearch = '';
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
  if (!isPracticeAt100('M7') && val !== 'Toda la clase' && val !== 'Alvarado Guerrero, Jake Santiago') {
    showSimMistakeToast('Despliega el menú «Toda la clase» y selecciona a «Alvarado Guerrero, Jake Santiago».');
    rerenderM7();
    return;
  }
  clearSimMistakeToast();
  if (val === 'Alvarado Guerrero, Jake Santiago') st.inspectedJake = true;
  rerenderM7();
}

function m7ShiftMonth(delta) {
  const st = ensureM7IsolatedState();
  const d = new Date(st.selectedYear || 2026, (st.selectedMonth || 12) - 1 + delta, 1);
  st.selectedYear = d.getFullYear();
  st.selectedMonth = d.getMonth() + 1;
  const maxD = new Date(st.selectedYear, st.selectedMonth, 0).getDate();
  if ((st.selectedDay || 9) > maxD) st.selectedDay = maxD;
  rerenderM7();
}

function m7ShiftDay(delta) {
  const st = ensureM7IsolatedState();
  const d = new Date(st.selectedYear || 2026, (st.selectedMonth || 12) - 1, (st.selectedDay || 9) + delta);
  st.selectedYear = d.getFullYear();
  st.selectedMonth = d.getMonth() + 1;
  st.selectedDay = d.getDate();
  rerenderM7();
}

window.__aidtModuleRenderers['M7'] = renderM7SupervisorSimulator;
