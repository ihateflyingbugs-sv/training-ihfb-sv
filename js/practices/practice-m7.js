// =================================================================================================
// CONFIGURACIÓN EDITABLE DE ADMINISTRADOR — PRÁCTICA 7 (M7)
// Plan (38) · Supervisión y seguimiento · 100% Aislada (`m7Store`)
// =================================================================================================
window.__aidtPracticeConfigs = window.__aidtPracticeConfigs || {};
window.__aidtPracticeConfigs.M7 = {
  id: 'M7',
  title: 'Supervisión y seguimiento',
  steps: [
    { id: 1, role: 'supervisor', instruccion: 'Inicia sesión en el portal de supervisor.', revisionDefault: 'Utiliza el método de inicio de sesión recomendado.', isDone: () => m7IsolatedState.step > 1 || m7IsolatedState.maxStepReached > 1 },
    { id: 2, role: 'supervisor', instruccion: 'Elige la cuenta institucional.', revisionDefault: 'Selecciona tu cuenta institucional registrada para continuar.', isDone: () => m7IsolatedState.step > 2 || m7IsolatedState.maxStepReached > 2 },
    { id: 3, role: 'supervisor', instruccion: 'En «Gestión diaria», revisa los indicadores generales de la fecha en las pestañas «Escuelas en operación» y «Estado de aprendizaje».', revisionDefault: 'En «Gestión diaria», revisa primero las pestañas «Escuelas en operación» y «Estado de aprendizaje».', isDone: () => (m7IsolatedState.step >= 3 || m7IsolatedState.maxStepReached >= 3) && m7IsolatedState.visitedAprendizajeTab },
    { id: 4, role: 'supervisor', instruccion: 'Selecciona «Gestión de implementación» en el menú lateral izquierdo para consultar las estadísticas acumuladas.', revisionDefault: 'Selecciona «Gestión de implementación» en el menú lateral izquierdo.', isDone: () => (m7IsolatedState.step >= 3 || m7IsolatedState.maxStepReached >= 3) && m7IsolatedState.visitedImpl },
    { id: 5, role: 'supervisor', instruccion: 'Regresa a «Gestión diaria», busca el centro educativo «CEIP Rosalía de Castro» (código «10011») en «Detalle por escuela» e ingresa.', revisionDefault: 'Busca y selecciona únicamente el centro educativo «CEIP Rosalía de Castro» (código «10011»).', isDone: () => (m7IsolatedState.step >= 3 || m7IsolatedState.maxStepReached >= 3) && m7IsolatedState.selectedSchool === '10011' },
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
  const effStep = Math.max(st.step, st.maxStepReached || 1);
  if (effStep === 1) return 1;
  if (effStep === 2) return 2;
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
  if (stg === 5) return 'Busca y selecciona únicamente el centro educativo «CEIP Rosalía de Castro» (código «10011»).';
  if (stg === 6) return 'En el buscador «Buscar clase», escribe «3A Clase de Lenguaje».';
  if (stg === 7) return st.selectedGroup === '3A' ? 'En «Lista de estudiantes», haz clic sobre «Gil Torres, Elena».' : 'Ingresa únicamente al grupo «3A Clase de Lenguaje».';
  if (stg === 8) return 'Haz clic en «Panel» en el menú lateral izquierdo para ingresar al tablero del grupo.';
  if (stg === 9) return 'Despliega el menú «Toda la clase» y selecciona a «Alvarado Guerrero, Jake Santiago».';
  return 'Haz clic en el botón «Finalizar práctica» para registrar tu avance.';
}

function rerenderM7() {
  const vp = document.getElementById('practiceStudioViewport');
  if (vp) renderM7SupervisorSimulator(vp);
}

const M7_SCHOOLS_CATALOG = [
  // Página 1 (1–10)
  { code: '10002', name: 'CEIP Miguel de Cervantes', since: '25.05.04 (1 a 7 m desde el inicio)', region: 'Madrid', cat: 'B1', status: 'En implementación', classes: 23, teachers: 30, students: 241, att: '84%', attFrac: '202/241', usage: '39%', usageFrac: '94/241', dev: '18%', devFrac: '43/241', cal: 'Calendario Escolar 2026 - Centros Concertados', startDate: '2026-01-19' },
  { code: '10005', name: 'CEIP Federico García Lorca', since: '25.05.04 (1 a 7 m desde el inicio)', region: 'Granada', cat: 'C2', status: 'Automatizada', classes: 42, teachers: 54, students: 449, att: '85%', attFrac: '381/449', usage: '76%', usageFrac: '340/449', dev: '13%', devFrac: '57/449', cal: 'Calendario Escolar Oficial 2026', startDate: '2026-02-02' },
  { code: '10009', name: 'IES Juan de la Cierva', since: '26.08.03 (4 m desde el inicio)', region: 'Murcia', cat: 'A1', status: 'Nueva', classes: 36, teachers: 51, students: 469, att: '82%', attFrac: '383/469', usage: '25%', usageFrac: '116/469', dev: '18%', devFrac: '84/469', cal: 'Calendario Escolar Oficial 2026', startDate: '2026-02-02' },
  { code: '10011', name: 'CEIP Rosalía de Castro', since: '26.05.26 (6 m desde el inicio)', region: 'A Coruña', cat: 'A1', status: 'Nueva', classes: 64, teachers: 86, students: 633, att: '84%', attFrac: '532/633', usage: '25%', usageFrac: '160/633', dev: '20%', devFrac: '126/633', cal: 'Calendario Escolar Oficial 2026', startDate: '2026-02-02' },
  { code: '10013', name: 'Colegio San José', since: '25.05.04 (1 a 7 m desde el inicio)', region: 'Valladolid', cat: 'C1', status: 'Nueva', classes: 73, teachers: 93, students: 654, att: '86%', attFrac: '563/654', usage: '25%', usageFrac: '163/654', dev: '19%', devFrac: '125/654', cal: 'Calendario Escolar 2026 - Centros Concertados', startDate: '2026-01-19' },
  { code: '10018', name: 'IES Severo Ochoa', since: '26.05.04 (7 m desde el inicio)', region: 'Madrid', cat: 'A2', status: 'Automatizada', classes: 42, teachers: 57, students: 469, att: '85%', attFrac: '400/469', usage: '78%', usageFrac: '365/469', dev: '13%', devFrac: '62/469', cal: 'Calendario Escolar Oficial 2026', startDate: '2026-02-02' },
  { code: '10021', name: 'CEIP Gloria Fuertes', since: '26.05.04 (7 m desde el inicio)', region: 'Zaragoza', cat: 'C2', status: 'Automatizada', classes: 42, teachers: 54, students: 405, att: '86%', attFrac: '347/405', usage: '75%', usageFrac: '303/405', dev: '15%', devFrac: '62/405', cal: 'Calendario Escolar Oficial 2026', startDate: '2026-02-02' },
  { code: '10022', name: 'CEIP Antonio Machado', since: '26.04.15 (7 m desde el inicio)', region: 'Sevilla', cat: 'C1', status: 'Nueva', classes: 45, teachers: 58, students: 379, att: '84%', attFrac: '320/379', usage: '26%', usageFrac: '99/379', dev: '17%', devFrac: '65/379', cal: 'Calendario Escolar Oficial 2026', startDate: '2026-02-02' },
  { code: '10025', name: 'IES Isaac Albéniz', since: '25.05.04 (1 a 7 m desde el inicio)', region: 'Málaga', cat: 'A1', status: 'Nueva', classes: 57, teachers: 74, students: 630, att: '84%', attFrac: '527/630', usage: '26%', usageFrac: '162/630', dev: '20%', devFrac: '124/630', cal: 'Calendario Escolar Oficial 2026', startDate: '2026-02-02' },
  { code: '10029', name: 'CEIP Joan Miró', since: '25.05.04 (1 a 7 m desde el inicio)', region: 'Barcelona', cat: 'A2', status: 'Nueva', classes: 46, teachers: 59, students: 487, att: '85%', attFrac: '414/487', usage: '25%', usageFrac: '122/487', dev: '21%', devFrac: '100/487', cal: 'Calendario Escolar Oficial 2026', startDate: '2026-02-02' },
  // Página 2 (11–20)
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
  // Página 3 (21–30)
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
  // Página 4 (31–40)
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
  // Página 5 (41–42)
  { code: '10121', name: 'IES Camilo José Cela', since: '26.05.26 (6 m desde el inicio)', region: 'Illes Balears', cat: 'B1', status: 'Nueva', classes: 22, teachers: 29, students: 212, att: '86%', attFrac: '182/212', usage: '25%', usageFrac: '54/212', dev: '16%', devFrac: '34/212', cal: 'Calendario Escolar Oficial 2026', startDate: '2026-02-02' },
  { code: '10125', name: 'CEIP Atalaya', since: '26.04.15 (7 m desde el inicio)', region: 'Navarra', cat: 'C1', status: 'Automatizada', classes: 42, teachers: 56, students: 443, att: '84%', attFrac: '374/443', usage: '77%', usageFrac: '342/443', dev: '15%', devFrac: '68/443', cal: 'Calendario Escolar Oficial 2026', startDate: '2026-02-02' }
];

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
    else if (st.selectedSchool === '10011') activeUrl = 'https://supervisor.aidt.app/#/supervisor/s/10011';
    else activeUrl = 'https://supervisor.aidt.app/#/supervisor';
  }

  let viewportHTML = '';
  if (st.step === 1) {
    viewportHTML = renderSharedAidtLoginScreen(
      'm7IsolatedState.step=2; m7IsolatedState.maxStepReached=Math.max(m7IsolatedState.maxStepReached||1, 2); clearSimMistakeToast(); rerenderM7()',
      'Utiliza el método de inicio de sesión recomendado.'
    );
  } else if (st.step === 2) {
    viewportHTML = `
      <div class="bg-[#F0F4F9] p-6 sm:p-10 flex-1 min-h-full flex items-center justify-center">
        <div class="max-w-2xl w-full space-y-3">
          <div class="bg-white rounded-[28px] border border-slate-200/90 shadow-sm p-8 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div class="md:col-span-5 space-y-3">
              <div class="flex items-center gap-2 text-xs font-semibold text-slate-600">
                <svg class="w-4 h-4" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"/><path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"/></svg>
                <span>Acceder con Google</span>
              </div>
              <h4 class="text-2xl font-normal text-slate-900">Elige una cuenta</h4>
              <p class="text-xs text-slate-600">Ir a <span class="text-[#1A64FF] font-semibold">schoolpt.info</span></p>
            </div>
            <div class="md:col-span-7 divide-y divide-slate-200 border-y border-slate-200">
              <button type="button" onclick="clearSimMistakeToast(); m7IsolatedState.step=Math.max(3, m7IsolatedState.maxStepReached||3); m7IsolatedState.maxStepReached=Math.max(m7IsolatedState.maxStepReached||3, 3); rerenderM7()"
                      class="w-full py-3.5 px-2 hover:bg-blue-50/70 flex items-center gap-3 text-left transition cursor-pointer">
                <span class="w-8 h-8 rounded-full bg-[#7E22CE] text-white font-bold text-xs flex items-center justify-center shrink-0">S</span>
                <div class="min-w-0">
                  <div class="text-xs font-semibold text-slate-900 truncate">Supervisor Oficial</div>
                  <div class="text-[11px] text-slate-500 truncate">supervisor_oficial@gmail.com</div>
                </div>
              </button>
              <button type="button" onclick="showSimMistakeToast('Selecciona tu cuenta institucional registrada para continuar.')"
                      class="w-full py-3.5 px-2 hover:bg-slate-50 flex items-center gap-3 text-left transition cursor-pointer">
                <span class="w-8 h-8 rounded-full bg-[#9333EA] text-white font-bold text-xs flex items-center justify-center shrink-0">C</span>
                <div class="min-w-0">
                  <div class="text-xs font-semibold text-slate-900 truncate">Cuenta personal 1</div>
                  <div class="text-[11px] text-slate-500 truncate">personal_1@gmail.com</div>
                </div>
              </button>
              <button type="button" onclick="showSimMistakeToast('Selecciona tu cuenta institucional registrada para continuar.')"
                      class="w-full py-3.5 px-2 hover:bg-slate-50 flex items-center gap-3 text-left text-xs font-semibold text-slate-700 cursor-pointer">
                <span class="w-8 h-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center shrink-0"><i class="fa-regular fa-circle-user"></i></span>
                <span>Usar otra cuenta</span>
              </button>
            </div>
          </div>
          <div class="flex items-center justify-between text-[11px] text-slate-500 px-2">
            <span>Español (Latinoamérica) ▾</span>
            <div class="flex gap-4"><span>Ayuda</span><span>Privacidad</span><span>Condiciones</span></div>
          </div>
        </div>
      </div>
    `;
  } else {
    const resolvedSchools = M7_SCHOOLS_CATALOG.map(s => ({
      ...s,
      status: (st.rowStatusOverrides && st.rowStatusOverrides[s.code]) ? st.rowStatusOverrides[s.code] : s.status
    }));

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
      { id: 'hernandez', name: 'Hernández Aguilar, Carlos', fin: '47.2%', acc: '61.5%', x: 47.2, y: 38.5 },
      { id: 'alvarado', name: 'Alvarado Guerrero, Jake Santiago', fin: '61.1%', acc: '72.2%', x: 61.1, y: 27.8 },
      { id: 'bonilla', name: 'Bonilla Castro, María Fernanda', fin: '50%', acc: '71.4%', x: 50, y: 28.6 },
      { id: 'cruz', name: 'Cruz Hernández, Diego Alejandro', fin: '69.4%', acc: '71.4%', x: 69.4, y: 28.6 },
      { id: 'escobar', name: 'Escobar Mejía, Valeria Sofía', fin: '55.6%', acc: '56.3%', x: 55.6, y: 43.7 },
      { id: 'flores', name: 'Flores Ramírez, José Daniel', fin: '61.1%', acc: '88.9%', x: 61.1, y: 11.1 },
      { id: 'garcia', name: 'García López, Camila Andrea', fin: '97.2%', acc: '100%', x: 97.2, y: 2 },
      { id: 'henriquez', name: 'Henríquez Portillo, Luis Fernando', fin: '97.2%', acc: '70%', x: 97.2, y: 30 },
      { id: 'iraheta', name: 'Iraheta Molina, Ana Gabriela', fin: '77.8%', acc: '100%', x: 77.8, y: 2 },
      { id: 'juarez', name: 'Juárez Rivas, Carlos Eduardo', fin: '94.4%', acc: '75.9%', x: 94.4, y: 24.1 }
    ];

    let rightBodyHTML = '';
    if (st.inGroupPanel) {
      const isJake = st.panelStudent === 'Alvarado Guerrero, Jake Santiago';
      const u1Open = st.panelL1Open !== false;
      const u2Open = !!st.panelL2Open;

      rightBodyHTML = `
        <div class="space-y-4 text-xs pb-10">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-bold text-[10px]">Categoría A</span>
            <span class="px-2 py-0.5 rounded bg-rose-50 text-rose-600 font-bold text-[10px]">Nueva</span>
            <span class="text-[11px] text-slate-400">26.05.26 (6 m desde el inicio) | A Coruña | 10011 | 3° / A / Lenguaje / Clase regular / Mañana</span>
          </div>

          <div class="flex items-center justify-between flex-wrap gap-2">
            <div class="flex items-center gap-3">
              <span class="w-9 h-9 rounded-xl bg-[#65A30D] text-white flex items-center justify-center text-xs font-mono font-extrabold shadow-2xs">○=<br>×≡</span>
              <h4 class="text-lg font-extrabold text-slate-900">Tablero de Clase de Lenguaje</h4>
              <select onchange="m7HandleSelectPanelStudent(this.value)"
                      class="px-3.5 py-1.5 rounded-xl border-2 border-[#2563EB] bg-white text-xs font-bold text-[#1D4ED8] cursor-pointer">
                <option value="Toda la clase" ${!isJake ? 'selected' : ''}>Toda la clase</option>
                ${all10GroupStudents.map(s => `<option value="${s.name}" ${st.panelStudent === s.name ? 'selected' : ''}>${s.name}</option>`).join('')}
              </select>
            </div>
          </div>

          ${!isJake ? `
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

            <div class="space-y-3">
              <h5 class="text-base font-extrabold text-slate-900">Estado de aprendizaje por unidad</h5>
              <select onchange="m7IsolatedState.panelUnit=this.value; rerenderM7()" class="w-full max-w-md px-3.5 py-2 rounded-xl border border-slate-200 bg-white font-semibold text-slate-800 cursor-pointer">
                <option value="Repaso" ${st.panelUnit==='Repaso'?'selected':''}>Repaso</option>
                <option value="Unidad 2. El mundo de la novela" ${st.panelUnit==='Unidad 2. El mundo de la novela'?'selected':''}>Unidad 2. El mundo de la novela</option>
              </select>

              <div class="rounded-2xl border border-slate-200 bg-white overflow-hidden">
                <button type="button" onclick="m7IsolatedState.panelL1Open=!${u1Open}; rerenderM7()" class="w-full p-3.5 flex items-center justify-between text-left hover:bg-slate-50 cursor-pointer">
                  <span class="font-extrabold text-slate-900">▾ (1) Construcción - Producto: Un texto instructivo</span>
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
                  <span class="font-extrabold text-slate-900">▸ (2) Las tablas de doble entrada</span>
                  <span class="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">En público</span>
                </button>
              </div>
            </div>

            <div class="space-y-3">
              <h5 class="text-base font-extrabold text-slate-900">Ver el estado de aprendizaje en detalle</h5>
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
                <div class="lg:col-span-6 p-4 rounded-2xl bg-white border border-slate-200 space-y-2">
                  <div class="font-extrabold text-slate-900">Lista de clases</div>
                  <div class="divide-y divide-slate-100">
                    <div class="py-2 flex items-center justify-between"><div><div class="font-bold">1 · (1) Construcción - Producto: Un texto...</div><div class="text-[10px] text-slate-400">Repaso</div></div><span class="font-mono font-bold">0% (0/10) · 76.5%</span></div>
                    <div class="py-2 flex items-center justify-between"><div><div class="font-bold">2 · (2) Las tablas de doble entrada</div><div class="text-[10px] text-slate-400">Repaso</div></div><span class="font-mono font-bold text-emerald-600">30% (3/10) · 75.7%</span></div>
                    <div class="py-2 flex items-center justify-between"><div><div class="font-bold">3 · (1) Lectura - Personajes y ambiente</div><div class="text-[10px] text-slate-400">Unidad 2. El mundo de la novela</div></div><span class="text-slate-400">Programada</span></div>
                    <div class="py-2 flex items-center justify-between"><div><div class="font-bold">4 · (2) Lectura - Narrador y punto de vista</div><div class="text-[10px] text-slate-400">Unidad 2. El mundo de la novela</div></div><span class="text-slate-400">Programada</span></div>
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
                <div class="w-16 h-16 rounded-full bg-[#2563EB] text-white font-extrabold text-sm flex items-center justify-center shadow-2xs">Jake</div>
                <div class="text-base font-extrabold text-slate-900">Alvarado Guerrero, Jake Santiago</div>
                <div class="w-full pt-3 border-t border-slate-100 text-left">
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
                  <div class="text-[11px] text-slate-400">17 de 80 actividades de aprendizaje completadas</div>
                  <div class="text-2xl font-extrabold text-slate-900 pt-2">21.3<span class="text-sm">%</span></div>
                  <div class="text-[10px] text-slate-500 pt-1">Problemas completados: 11 · Actividades completadas: 6</div>
                </div>
                <div class="p-4 rounded-2xl bg-white border border-slate-200 space-y-1">
                  <div class="font-bold text-slate-800">Promedio de tasa de respuestas correctas</div>
                  <div class="text-[11px] text-slate-400">Tasa promedio de respuestas correctas de 3 unidades de lección estudiadas</div>
                  <div class="text-2xl font-extrabold text-slate-900 pt-2">72<span class="text-sm">%</span></div>
                  <div class="text-[10px] text-emerald-700 pt-1">Correctas 7 · Incorrectas 4</div>
                </div>
                <div class="p-4 rounded-2xl bg-white border border-slate-200 space-y-1">
                  <div class="font-bold text-slate-800">Tasa de finalización de preguntas</div>
                  <div class="text-[11px] text-slate-400">11 de 50 problemas completados</div>
                  <div class="text-2xl font-extrabold text-slate-900 pt-2">22<span class="text-sm">%</span></div>
                </div>
                <div class="p-4 rounded-2xl bg-white border border-slate-200 space-y-1">
                  <div class="font-bold text-slate-800">Tasa de finalización de actividades</div>
                  <div class="text-[11px] text-slate-400">6 completadas de un total de 30 actividades</div>
                  <div class="text-2xl font-extrabold text-slate-900 pt-2">20<span class="text-sm">%</span></div>
                </div>
              </div>
            </div>

            <div class="space-y-2">
              <h5 class="text-base font-extrabold text-slate-900">Estado de logro de conocimiento</h5>
              <div class="p-4 rounded-2xl bg-white border border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <div class="font-bold text-slate-800">Tasa de adquisición</div>
                  <div class="text-[11px] text-slate-400">De un total de 4 conocimientos, 1 adquiridos</div>
                  <div class="text-2xl font-extrabold text-slate-900 pt-2">25<span class="text-sm">%</span></div>
                </div>
                <div>
                  <div class="font-bold text-slate-800">Lista de conocimientos</div>
                  <div class="text-[11px] text-slate-400">Adquisición completada 1 en total</div>
                  <div class="mt-2 inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold text-[10.5px]">
                    <span>Construcción - Producto: Un texto...</span>
                    <span class="px-1.5 py-0.2 rounded bg-emerald-600 text-white">2026-10-06</span>
                  </div>
                </div>
                <div>
                  <div class="font-bold text-slate-800">Lista por Fecha de aprendizaje</div>
                  <div class="text-[10.5px] text-slate-400">26-09-28 ~ 26-10-06 · 2 aprendidos</div>
                  <div class="mt-2 space-y-1.5">
                    <div class="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold text-[10.5px]">
                      <span>Construcción - Producto: Un texto...</span>
                      <span class="px-1.5 py-0.2 rounded bg-emerald-600 text-white">2026-10-06</span>
                    </div>
                    <div class="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-700 font-bold text-[10.5px]">
                      <span>Lectura - Narrador y punto de vista</span>
                      <span class="px-1.5 py-0.2 rounded bg-rose-600 text-white">2026-09-28</span>
                    </div>
                  </div>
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
        <div class="space-y-4 text-xs pb-10">
          <div class="flex items-center justify-between flex-wrap gap-2">
            <div>
              <button type="button" onclick="m7IsolatedState.selectedGroup=null; rerenderM7()" class="text-slate-500 hover:text-slate-900 font-bold cursor-pointer">‹ Volver a CEIP Rosalía de Castro</button>
              <div class="flex items-center gap-2 mt-1">
                <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-bold text-[10px]">Categoría A</span>
                <span class="px-2 py-0.5 rounded bg-rose-50 text-rose-600 font-bold text-[10px]">Nueva</span>
                <span class="text-[11px] text-slate-400">26.05.26 (6 m desde el inicio) | A Coruña | 10011 | 3° / A / Lenguaje / Clase regular / Mañana</span>
              </div>
            </div>
            <div class="flex items-center gap-2">
              <span class="px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-slate-600 font-semibold">Toma de asistencia</span>
              <span class="px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-slate-600 font-semibold">Sincronizar pantalla</span>
              <span class="px-3 py-1.5 rounded-xl bg-[#18181B] text-white font-bold">Retroalimentación</span>
              <button type="button" onclick="m7HandleOpenGroupPanel()"
                      class="px-3.5 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-blue-50 text-slate-800 hover:text-[#2563EB] font-bold shadow-2xs flex items-center gap-1.5 cursor-pointer">
                <i class="fa-solid fa-chart-column"></i>
                <span>Panel</span>
              </button>
            </div>
          </div>

          <div class="p-4 rounded-2xl bg-white border border-slate-200 space-y-2">
            <div class="font-extrabold text-slate-900">Estado de docentes</div>
            <div class="grid grid-cols-3 text-[11px] text-slate-500 pt-1">
              <div>Docentes: <strong class="text-slate-900 ml-1">2</strong></div>
              <div>Uso de plataforma (docentes): <strong class="text-rose-500 ml-1">×</strong></div>
              <div>Asistencia tomada (docentes): <strong class="text-rose-500 ml-1">×</strong></div>
            </div>
          </div>

          <div class="p-4 rounded-2xl bg-white border border-slate-200 space-y-2">
            <div class="font-extrabold text-slate-900">Lista de docentes</div>
            <div class="divide-y divide-slate-100">
              <div class="grid grid-cols-12 py-2 items-center">
                <div class="col-span-2 text-slate-400">ninguno</div>
                <div class="col-span-3 font-bold text-slate-800">Docente</div>
                <div class="col-span-4 text-slate-500 font-mono">10011-3a@aidt.app</div>
                <div class="col-span-3 text-right">Uso: <strong class="text-rose-500">×</strong> · Asistencia: <strong class="text-rose-500">×</strong></div>
              </div>
              <div class="grid grid-cols-12 py-2 items-center">
                <div class="col-span-2 font-mono text-slate-500">1238718</div>
                <div class="col-span-3 font-bold text-slate-800">López Vázquez, Paula</div>
                <div class="col-span-4 text-slate-500 font-mono">paula.lopez@aidt.app</div>
                <div class="col-span-3 text-right">Uso: <strong class="text-rose-500">×</strong> · Asistencia: <strong class="text-rose-500">×</strong></div>
              </div>
            </div>
          </div>

          <div class="p-4 rounded-2xl bg-white border border-slate-200 space-y-2">
            <div class="font-extrabold text-slate-900">Estado de estudiantes</div>
            <div class="grid grid-cols-4 text-[11px] text-slate-500 pt-1">
              <div>Estudiantes: <strong class="text-slate-900 ml-1">19</strong></div>
              <div>Asistencia: <strong class="text-slate-900 ml-1">89% (17/19)</strong></div>
              <div>Uso de plataforma: <strong class="text-slate-900 ml-1">32% (6/19)</strong></div>
              <div>Problemas de dispositivo: <strong class="text-slate-900 ml-1">16% (3/19)</strong></div>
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
      const allGroups = [
        { id: '1B', grado: '1°', sec: 'B', asig: 'Lenguaje', turno: 'Mañana', name: '1B Clase de Lenguaje', meta: '1° / B / Lenguaje / Clase regular / Mañana / Moreno Torres, Carmen', students: 18, att: '94%', usage: '22%', dev: '33%', usoIcon: '○', attIcon: '○' },
        { id: '1C', grado: '1°', sec: 'C', asig: 'Lenguaje', turno: 'Mañana', name: '1C Clase de Lenguaje', meta: '1° / C / Lenguaje / Clase regular / Mañana / Navarro Rodríguez, Valeria', students: 23, att: '65%', usage: '30%', dev: '13%', usoIcon: '○', attIcon: '○' },
        { id: '2A', grado: '2°', sec: 'A', asig: 'Lenguaje', turno: 'Tarde', name: '2A Clase de Lenguaje', meta: '2° / A / Lenguaje / Clase regular / Tarde / Sánchez González, Lucía', students: 22, att: '82%', usage: '27%', dev: '18%', usoIcon: '×', attIcon: '○' },
        { id: '3A', grado: '3°', sec: 'A', asig: 'Lenguaje', turno: 'Mañana', name: '3A Clase de Lenguaje', meta: '3° / A / Lenguaje / Clase regular / Mañana / López Vázquez, Paula', students: 19, att: '89%', usage: '32%', dev: '16%', usoIcon: '×', attIcon: '×' },
        { id: '3A-M', grado: '3°', sec: 'A', asig: 'Matemática', turno: 'Mañana', name: '3A Clase de Matemática', meta: '3° / A / Matemática / Clase regular / Mañana / Gómez Díaz, Álvaro', students: 31, att: '87%', usage: '3.2%', dev: '32%', usoIcon: '○', attIcon: '○' },
        { id: '4A', grado: '4°', sec: 'A', asig: 'Lenguaje', turno: 'Tarde', name: '4A Clase de Lenguaje', meta: '4° / A / Lenguaje / Clase regular / Tarde / Muñoz Jiménez, Mario', students: 33, att: '82%', usage: '12%', dev: '21%', usoIcon: '○', attIcon: '○' }
      ];
      const groups = allGroups.filter(g => {
        if (st.classSearch.trim() && !g.name.toLowerCase().includes(st.classSearch.toLowerCase())) return false;
        if (st.filterGrado && g.grado !== st.filterGrado) return false;
        if (st.filterSeccion && g.sec !== st.filterSeccion) return false;
        if (st.filterAsignatura && g.asig !== st.filterAsignatura) return false;
        if (st.filterTurno && g.turno !== st.filterTurno) return false;
        return true;
      });
      const is3AFiltered = st.searchedGroup3A || groups.length <= 2;

      const renderFilterBtn = (key, label, options) => `
        <div class="relative inline-block">
          <button type="button" onclick="event.stopPropagation(); m7IsolatedState.openFilterMenu=(m7IsolatedState.openFilterMenu==='${key}' ? null : '${key}'); rerenderM7()"
                  class="px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 flex items-center gap-1.5 cursor-pointer">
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
        <div onclick="if(m7IsolatedState.openFilterMenu){m7IsolatedState.openFilterMenu=null; rerenderM7();}" class="space-y-4 text-xs pb-10">
          <div class="flex items-center justify-between flex-wrap gap-2">
            <div>
              <button type="button" onclick="m7IsolatedState.selectedSchool=null; rerenderM7()" class="text-slate-500 hover:text-slate-900 font-bold cursor-pointer">‹ Volver a Gestión diaria</button>
              <div class="flex items-center gap-2 mt-1">
                <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-bold text-[10px]">Categoría A</span>
                <span class="px-2 py-0.5 rounded bg-rose-50 text-rose-600 font-bold text-[10px]">Nueva</span>
                <span class="text-[11px] text-slate-400">26.05.26 (6 m desde el inicio) | A Coruña | 10011</span>
              </div>
            </div>
          </div>

          <div class="flex items-center gap-4 border-b border-slate-200 font-bold">
            <span class="pb-2 border-b-2 border-slate-900 text-slate-900">Escuelas en operación</span>
            <span class="pb-2 text-slate-400">Estado de aprendizaje</span>
          </div>

          <div class="flex items-center gap-2 flex-wrap">
            ${renderFilterBtn('Grado', st.filterGrado || 'Grado', ['1°','2°','3°','4°','5°','6°','7°','8°','9°'])}
            ${renderFilterBtn('Seccion', st.filterSeccion || 'Sección', ['A','B','C'])}
            ${renderFilterBtn('Asignatura', st.filterAsignatura || 'Asignatura', ['Lenguaje','Matemática','Ciencias','Estudios Sociales','Inglés'])}
            ${renderFilterBtn('Tipo', st.filterTipo || 'Tipo', ['Clase regular','Tarea','Refuerzo'])}
            <span class="px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-400 font-semibold">Bachillera... ▾</span>
            <span class="px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-400 font-semibold">Opción ▾</span>
            ${renderFilterBtn('Turno', st.filterTurno || 'Turno', ['Mañana','Tarde'])}
          </div>

          <div class="p-4 rounded-2xl bg-white border border-slate-200 space-y-2">
            <div class="font-extrabold text-slate-900">Estado de la escuela</div>
            <div class="grid grid-cols-2 gap-3 pt-1">
              <div class="p-3 rounded-xl bg-slate-50 flex items-center justify-between">
                <div><div class="font-bold text-slate-800">Sin duplicados</div><div class="text-[10px] text-slate-400">Un usuario en varias clases se cuenta una sola vez.</div></div>
                <div class="flex gap-4 font-mono"><span>Docentes: <strong>${is3AFiltered ? '3' : '86'}</strong></span><span>Estudiantes: <strong>${is3AFiltered ? '19' : '633'}</strong></span><span>Asistencia: <strong>${is3AFiltered ? '89%' : '83%'}</strong></span></div>
              </div>
              <div class="p-3 rounded-xl bg-slate-50 flex items-center justify-between">
                <div><div class="font-bold text-slate-800">Con duplicados</div><div class="text-[10px] text-slate-400">Un usuario en varias clases se cuenta una vez por clase.</div></div>
                <div class="flex gap-4 font-mono"><span>Docentes: <strong>${is3AFiltered ? '4' : '110'}</strong></span><span>Estudiantes: <strong>${is3AFiltered ? '50' : '1,614'}</strong></span><span>Asistencia: <strong>${is3AFiltered ? '88%' : '83%'}</strong></span></div>
              </div>
            </div>
          </div>

          <div class="p-4 rounded-2xl bg-white border border-slate-200 space-y-3">
            <div class="flex items-center justify-between gap-3 flex-wrap">
              <div class="font-extrabold text-slate-900">Clases <span class="text-slate-400 font-semibold ml-1">${is3AFiltered ? `${groups.length} clases` : '64 clases'}</span></div>
              <input type="text" value="${st.classSearch}" oninput="m7HandleSearchClass(this.value)"
                     placeholder="Buscar clase" class="px-3 py-1.5 rounded-xl border border-slate-300 text-xs w-64">
            </div>
            <div class="divide-y divide-slate-100">
              ${groups.map(g => `
                <div onclick="m7HandleSelectGroup('${g.id}')"
                     class="py-3 px-2 hover:bg-blue-50/60 flex items-center justify-between cursor-pointer transition">
                  <div>
                    <div class="font-extrabold text-slate-900">${g.name}</div>
                    <div class="text-[10.5px] text-slate-400">${g.meta}</div>
                  </div>
                  <div class="flex items-center gap-5 font-mono">
                    <span>Uso: <strong class="${g.usoIcon==='○'?'text-[#2563EB]':'text-rose-500'}">${g.usoIcon}</strong></span>
                    <span>Asistencia: <strong class="${g.attIcon==='○'?'text-[#2563EB]':'text-rose-500'}">${g.attIcon}</strong></span>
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
              ${M7_SCHOOLS_CATALOG.slice(0, 8).map(sc => `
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

      const calDaysGrid = [
        [29, 30, 1, 2, 3, 4, 5],
        [6, 7, 8, 9, 10, 11, 12],
        [13, 14, 15, 16, 17, 18, 19],
        [20, 21, 22, 23, 24, 25, 26],
        [27, 28, 29, 30, 31, 1, 2],
        [3, 4, 5, 6, 7, 8, 9]
      ];

      rightBodyHTML = `
        <div onclick="if(m7IsolatedState.datePickerOpen||m7IsolatedState.catMenuOpen||m7IsolatedState.profileMenuOpen||m7IsolatedState.pageSizeMenuOpen||m7IsolatedState.openRowStatusCode){m7IsolatedState.datePickerOpen=false; m7IsolatedState.catMenuOpen=false; m7IsolatedState.profileMenuOpen=false; m7IsolatedState.pageSizeMenuOpen=false; m7IsolatedState.openRowStatusCode=null; rerenderM7();}"
             class="space-y-4 text-xs pb-10 relative">
          <div class="flex items-center gap-3 relative">
            <button type="button" onclick="event.stopPropagation(); m7IsolatedState.datePickerOpen=!m7IsolatedState.datePickerOpen; m7IsolatedState.catMenuOpen=false; rerenderM7()"
                    class="text-base font-extrabold text-slate-900 hover:text-[#2563EB] cursor-pointer">
              ${st.selectedDay || 9} dic 2026
            </button>
            <div class="flex items-center gap-1.5 text-slate-500">
              <button type="button" onclick="event.stopPropagation(); m7IsolatedState.selectedDay=Math.max(1,(m7IsolatedState.selectedDay||9)-1); rerenderM7()" class="w-6 h-6 rounded hover:bg-slate-200/60 flex items-center justify-center cursor-pointer"><i class="fa-solid fa-chevron-left text-[10px]"></i></button>
              <button type="button" onclick="event.stopPropagation(); m7IsolatedState.selectedDay=9; rerenderM7()" class="px-2.5 py-1 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-[11px] font-semibold text-slate-700 cursor-pointer">Hoy</button>
              <button type="button" onclick="event.stopPropagation(); m7IsolatedState.selectedDay=Math.min(31,(m7IsolatedState.selectedDay||9)+1); rerenderM7()" class="w-6 h-6 rounded hover:bg-slate-200/60 flex items-center justify-center cursor-pointer"><i class="fa-solid fa-chevron-right text-[10px]"></i></button>
            </div>

            ${st.datePickerOpen ? `
              <div onclick="event.stopPropagation()" style="background-color:#FFFFFF;" class="absolute left-0 top-9 z-50 w-60 bg-white rounded-2xl border border-slate-200 shadow-2xl p-3.5 space-y-2.5 text-[11px]">
                <div class="flex items-center justify-between font-bold text-slate-800">
                  <span>diciembre de 2026 ▾</span>
                  <div class="flex items-center gap-2 text-slate-500"><span>↑</span><span>↓</span></div>
                </div>
                <div class="grid grid-cols-7 text-center text-[9.5px] font-bold text-slate-400">
                  <span>DO</span><span>LU</span><span>MA</span><span>MI</span><span>JU</span><span>VI</span><span>SA</span>
                </div>
                <div class="space-y-1">
                  ${calDaysGrid.map((wk, wIdx) => `
                    <div class="grid grid-cols-7 text-center gap-0.5">
                      ${wk.map(d => {
                        const isMuted = (wIdx === 0 && d > 20) || (wIdx >= 4 && d < 15);
                        const isSel = !isMuted && d === (st.selectedDay || 9);
                        return `
                          <button type="button" onclick="m7IsolatedState.selectedDay=${d}; m7IsolatedState.datePickerOpen=false; rerenderM7()"
                                  class="py-1 rounded-md cursor-pointer ${isSel ? 'bg-[#2563EB] text-white font-extrabold' : (isMuted ? 'text-slate-300' : 'text-slate-700 hover:bg-slate-100 font-medium')}">
                            ${d}
                          </button>
                        `;
                      }).join('')}
                    </div>
                  `).join('')}
                </div>
                <div class="flex items-center justify-between pt-1.5 border-t border-slate-100 text-[10.5px] font-semibold text-[#2563EB]">
                  <button type="button" onclick="m7IsolatedState.selectedDay=9; m7IsolatedState.datePickerOpen=false; rerenderM7()" class="cursor-pointer hover:underline">Borrar</button>
                  <button type="button" onclick="m7IsolatedState.selectedDay=9; m7IsolatedState.datePickerOpen=false; rerenderM7()" class="cursor-pointer hover:underline">Hoy</button>
                </div>
              </div>
            ` : ''}
          </div>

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
                      ${[
                        { name: 'CEIP Las Acacias', pct: '20%', frac: '45/229', w: '20%' },
                        { name: 'Colegio Sagrado Corazón', pct: '22%', frac: '54/243', w: '22%' },
                        { name: 'CEIP La Paz', pct: '22%', frac: '46/205', w: '22%' }
                      ].map(bar => `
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
                      ${[
                        { name: 'IES Alfonso X el Sabio', pct: '22%', frac: '47/214', w: '22%' },
                        { name: 'Colegio Sagrado Corazón', pct: '22%', frac: '53/243', w: '22%' },
                        { name: 'CEIP Lope de Vega', pct: '21%', frac: '93/446', w: '21%' }
                      ].map(bar => `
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
                <input type="text" value="${st.searchQuery}" oninput="m7IsolatedState.searchQuery=this.value; m7IsolatedState.currentPage=1; rerenderM7()"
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
                          <div class="text-[9.5px] text-slate-400 font-mono">${sc.attFrac}</div>
                        </td>
                        <td class="py-3 px-2.5 text-center">
                          <div class="font-bold text-slate-900">${sc.usage}</div>
                          <div class="text-[9.5px] text-slate-400 font-mono">${sc.usageFrac}</div>
                        </td>
                        <td class="py-3 px-2.5 text-center">
                          <div class="font-bold text-slate-900">${sc.dev}</div>
                          <div class="text-[9.5px] text-slate-400 font-mono">${sc.devFrac}</div>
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

            <!-- Barra inferior de paginación exacta (< 1 2 3 4 5 > · 42 en total · 10 por página ▾) -->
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
    if (st.selectedSchool === '10011') {
      breadcrumbHTML = `Gestión diaria / Gestión de clases / <strong class="text-slate-900">CEIP Rosalía de Castro</strong>`;
      if (st.selectedGroup === '3A') {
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
            ${M7_SCHOOLS_CATALOG.slice(0, 6).map((sc, i) => `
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
          <div class="w-12 bg-white border-r border-slate-200/90 py-3 flex flex-col items-center gap-3 shrink-0">
            <button type="button" onclick="m7IsolatedState.sidebarCollapsed=false; rerenderM7()" class="w-8 h-8 rounded-lg hover:bg-slate-100 text-slate-600 flex items-center justify-center cursor-pointer"><i class="fa-solid fa-angles-right text-xs"></i></button>
          </div>
        ` : `
          <div class="w-56 bg-white border-r border-slate-200/90 p-3.5 space-y-3 shrink-0">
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
          <div class="flex-1 p-5 sm:p-6 overflow-y-auto custom-scroll">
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
  rerenderM7();
}

function m7HandleSetFilter(key, val) {
  const st = ensureM7IsolatedState();
  st.openFilterMenu = null;
  if (key === 'Grado') st.filterGrado = val;
  if (key === 'Seccion') st.filterSeccion = val;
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
    if (val !== 'Alvarado Guerrero, Jake Santiago') {
      showSimMistakeToast('Despliega el menú «Toda la clase» y selecciona a «Alvarado Guerrero, Jake Santiago».');
      rerenderM7();
      return;
    }
  }
  clearSimMistakeToast();
  if (val === 'Alvarado Guerrero, Jake Santiago') st.inspectedJake = true;
  rerenderM7();
}

window.__aidtModuleRenderers['M7'] = renderM7SupervisorSimulator;
