// =================================================================================================
// CONFIGURACIÓN EDITABLE DE ADMINISTRADOR — PRÁCTICA 2 (M2)
// Edita aquí los textos de "instruccion" o "revisionDefault" sin tocar la lógica interna.
// =================================================================================================
window.__aidtPracticeConfigs = window.__aidtPracticeConfigs || {};
window.__aidtPracticeConfigs.M2 = {
  id: 'M2',
  title: 'Navegación y Gestión de Clases',
  steps: [
    {
      id: 1,
      instruccion: 'Inicia sesión en la plataforma.',
      revisionDefault: 'Haz clic en el botón "Iniciar sesión con Google".',
      isDone: () => m2SimState.step > 1
    },
    {
      id: 2,
      instruccion: 'En la ventana de selección, elige la cuenta institucional para acceder a la plataforma.',
      revisionDefault: 'Selecciona tu cuenta institucional para acceder a la plataforma.',
      isDone: () => m2SimState.step > 2
    },
    {
      id: 3,
      instruccion: 'Ingresa al aula 6A Clase de Lenguaje.',
      revisionDefault: 'Ingresa al aula "6A Clase de Lenguaje" en la opción "Ir al aula".',
      isDone: () => m2SimState.step >= 4 && m2SimState.activeClassId === '6A-lang'
    },
    {
      id: 4,
      instruccion: 'Revisa el «Progreso de los estudiantes» y haz clic sobre el círculo del estudiante con el porcentaje de aciertos más bajo.',
      revisionDefault: 'En "Progreso de los estudiantes", haz clic sobre el círculo del estudiante con el porcentaje de aciertos más bajo.',
      isDone: () => m2SimState.step >= 4 && !!m2SimState.lowestScatterClicked
    },
    {
      id: 5,
      instruccion: 'Dirígete a «Desempeño de los estudiantes», selecciona «Evaluación en espera» y haz clic sobre el nombre del estudiante con menor porcentaje en «Tasa de finalización de clases».',
      revisionDefault: 'En "Desempeño de los estudiantes", selecciona "Evaluación en espera" y haz clic sobre el nombre del estudiante con menor porcentaje en "Tasa de finalización de clases".',
      isDone: () => m2SimState.step >= 4 && !!m2SimState.lowestEvalStudentClicked
    },
    {
      id: 6,
      instruccion: 'Revisa las demás secciones de Clase de hoy y, si hay una clase pendiente, continúa con ella.',
      revisionDefault: 'En "Resumen de la clase anterior", haz clic en el botón "Continuar ›" para continuar con la clase pendiente.',
      isDone: () => m2SimState.step >= 4 && !!m2SimState.continuedPrevClassClicked
    },
    {
      id: 7,
      instruccion: 'Ya que la clase está en privado debes cambiar la configuración de visualización.',
      revisionDefault: 'Debes cambiar la configuración de la visibilidad de la clase.',
      isDone: () => m2SimState.step >= 4 && (!!m2SimState.editarClaseFromEmptyClicked || m2SimState.activeNav === 'lista_clases' || m2SimState.lessonVisibility.u1l1 === 'En público')
    },
    {
      id: 8,
      instruccion: 'Cambia la visibilidad de la lección (1) Construcción - Producto: Un texto instructivo a «En público» y accede a la clase.',
      revisionDefault: 'Debes cambiar la configuración de la visibilidad de la clase.',
      isDone: () => (
        m2SimState.step >= 4 &&
        m2SimState.lessonVisibility.u1l1 === 'En público' &&
        m2SimState.lessonVisibility.u1l2 === 'Privado' &&
        m2SimState.lessonVisibility.u2l1 === 'Privado' &&
        m2SimState.lessonVisibility.u2l2 === 'Privado' &&
        !!m2SimState.viewedClass1InRealtime
      )
    },
    {
      id: 9,
      instruccion: 'Antes de dar inicio con la clase dirígete a Información de aula y cambia el tema por el color Morado.',
      revisionDefault: 'Dirígete a "Información del aula" y cambia el tema por el color "Morado".',
      isDone: () => m2SimState.step >= 4 && m2SimState.classroomTheme === 'morado'
    },
    {
      id: 10,
      instruccion: 'Por último, dirígete al Control de asistencia y descarga en formato Excel la asistencia con la fecha Viernes 27 de noviembre.',
      revisionDefault: 'En "Control de asistencia", selecciona primero la fecha "viernes, 27 de noviembre" y descarga el archivo Excel.',
      isDone: () => m2SimState.step >= 4 && (m2SimState.attendanceDownloadedFile || '').startsWith('20261127-')
    },
    {
      id: 11,
      instruccion: 'Haz clic en Finalizar práctica.',
      revisionDefault: 'Completa todas las indicaciones hasta alcanzar el 100% y haz clic en "Finalizar práctica".',
      isDone: () => isPracticeAt100('M2')
    }
  ]
};

// =================================================================================================
// PRÁCTICA 2 (M2): NAVEGACIÓN Y GESTIÓN DE CLASES (100% AISLADA — PLAN 17)
// =================================================================================================
    function renderM2NavigationSimulator(container) {
      const rightScrollEl = document.getElementById('m2RightScrollArea');
      const prevScrollTop = rightScrollEl ? rightScrollEl.scrollTop : (container ? container.scrollTop : 0);
      const prevStuRightScrollTopM2 = (document.getElementById('m3StudentRightScrollArea') || {}).scrollTop || 0;
      const prevRtLeftTop = (document.getElementById('m2RtLeftScroll') || {}).scrollTop || 0;
      const prevRtCenterTop = (document.getElementById('m2RtCenterScroll') || {}).scrollTop || 0;
      const prevRtRightTop = (document.getElementById('m2RtRightScroll') || {}).scrollTop || 0;
      const prevRcStudentsTop = (document.getElementById('m2RollCallStudentsScroll') || {}).scrollTop || 0;
      const prevAiModalTop = (document.getElementById('m2AiModalScroll') || {}).scrollTop || 0;

      const mod = ALL_MODULES_MASTER.find(m => m.id === "M2");
      const m2OnlyClass1Public = (
        m2SimState.lessonVisibility.u1l1 === 'En público' &&
        m2SimState.lessonVisibility.u1l2 === 'Privado' &&
        m2SimState.lessonVisibility.u2l1 === 'Privado' &&
        m2SimState.lessonVisibility.u2l2 === 'Privado'
      );
      const m2Class1InRealtimeDone = m2OnlyClass1Public && !!m2SimState.viewedClass1InRealtime;
      const m2ThemePurpleDone = m2SimState.classroomTheme === 'morado';
      const m2ExcelNov27Done = (m2SimState.attendanceDownloadedFile || '').startsWith('20261127-');
      const isM2AllDone = (
        m2SimState.step >= 4 &&
        m2SimState.visitedHoy &&
        m2SimState.lowestScatterClicked &&
        m2SimState.lowestEvalStudentClicked &&
        !!m2SimState.continuedPrevClassClicked &&
        !!m2SimState.editarClaseFromEmptyClicked &&
        m2Class1InRealtimeDone &&
        m2ThemePurpleDone &&
        m2ExcelNov27Done
      );

      let pct = 0;
      if (m2SimState.step === 2) pct = 10;
      else if (m2SimState.step === 3) pct = 20;
      else if (m2SimState.step >= 4) {
        if (isM2AllDone) {
          pct = 100;
        } else {
          pct = 20
            + (m2SimState.visitedHoy ? 8 : 0)
            + (m2SimState.lowestScatterClicked ? 10 : 0)
            + (m2SimState.lowestEvalStudentClicked ? 10 : 0)
            + (m2SimState.continuedPrevClassClicked ? 8 : 0)
            + (m2SimState.editarClaseFromEmptyClicked ? 8 : 0)
            + (m2Class1InRealtimeDone ? 14 : 0)
            + (m2ThemePurpleDone ? 11 : 0)
            + (m2ExcelNov27Done ? 11 : 0);
          if (pct >= 100) pct = 95;
        }
      }

      const activeCid = m2SimState.activeClassId || '6A-lang';
      const navUrlMap = {
        hoy: `https://aidt.app/class-room/${activeCid}/today`,
        realtime: `https://aidt.app/class-room/${activeCid}/real-time`,
        progreso: `https://aidt.app/class-room/${activeCid}/progress`,
        lista_clases: `https://aidt.app/class-room/${activeCid}/regular-classes`,
        lista_tareas: `https://aidt.app/class-room/${activeCid}/tasks`,
        info_aula: `https://aidt.app/class-room/${activeCid}/info`,
        asistencia: `https://aidt.app/class-room/${activeCid}/attendance`
      };

      const urlMap = {
        1: "https://aidt.app",
        2: "https://accounts.google.com/v3/signin/accountchooser",
        3: "https://aidt.app/class-room?year=2026",
        4: navUrlMap[m2SimState.activeNav] || "https://aidt.app/class-room/6A-lang/today",
        5: "https://aidt.app/class-room/6A-lang/real-time/lesson-1"
      };

      const logoutToLoginJs = "m2SimState.profileMenuOpen=false; m2SimState.step=1; m2SimState.activeNav='hoy'; m2SimState.progressStudentFilter='Toda la clase'; rerenderActiveClassroomSim()";
      const toggleProfileJs = "m2SimState.profileMenuOpen=!m2SimState.profileMenuOpen; rerenderActiveClassroomSim()";

      let viewportHTML = "";
      if (m2SimState.step === 1) {
        viewportHTML = renderSharedAidtLoginScreen("m2SimState.step=2; rerenderActiveClassroomSim()", "Haz clic en el botón \"Iniciar sesión con Google\".");
      } else if (m2SimState.step === 2) {
        viewportHTML = renderSharedGoogleAccountChooser("m2SimState.step=3; rerenderActiveClassroomSim()", "Selecciona tu cuenta institucional para acceder a la plataforma.");
      } else if (m2SimState.step === 3) {
        const listThemeMap = {
          basico: { pageBg: 'bg-white', tabBorder: 'border-slate-900 text-slate-900', countText: 'text-emerald-600', btnBorder: 'border-slate-300 text-slate-800 hover:bg-slate-50', orgBadge: 'bg-[#0B0F17] text-white' },
          azul: { pageBg: 'bg-white', tabBorder: 'border-[#3B5BDB] text-[#3B5BDB]', countText: 'text-[#3B5BDB]', btnBorder: 'border-[#3B5BDB] text-[#3B5BDB] hover:bg-blue-50', orgBadge: 'bg-[#3B5BDB] text-white' },
          morado: { pageBg: 'bg-white', tabBorder: 'border-[#9333EA] text-[#9333EA]', countText: 'text-[#9333EA]', btnBorder: 'border-[#9333EA] text-[#9333EA] hover:bg-purple-50', orgBadge: 'bg-[#9333EA] text-white' }
        };
        const curListTheme = listThemeMap[m2SimState.classroomTheme] || listThemeMap.basico;
        const yr = m2SimState.classroomYear || '2026';

        const classes = yr === '2025' ? [
          { id: "5A-math", title: "5A Clase de Matemática", meta: "5 / - / - / A / Matemática / Clase", color: "bg-[#F43F5E]" },
          { id: "5A-lang", title: "5A Clase de Lenguaje", meta: "5 / - / - / A / Lenguaje / Clase", color: m2SimState.classroomTheme === 'morado' ? "bg-[#9333EA]" : "bg-[#2563EB]" }
        ] : [
          { id: "6A-math", title: "6A Clase de Matemática", meta: "6 / - / - / A / Matemática / Clase", color: "bg-[#F43F5E]" },
          { id: "6A-lang", title: "6A Clase de Lenguaje", meta: "6 / - / - / A / Lenguaje / Clase", color: m2SimState.classroomTheme === 'morado' ? "bg-[#9333EA]" : "bg-[#2563EB]" },
          { id: "2A-math", title: "2A Clase de Matemática", meta: "2 / - / - / A / Matemática / Clase", color: "bg-[#F43F5E]" },
          { id: "2A-lang", title: "2A Clase de Lenguaje", meta: "2 / - / - / A / Lenguaje / Clase", color: m2SimState.classroomTheme === 'morado' ? "bg-[#9333EA]" : "bg-[#2563EB]" }
        ];
        viewportHTML = `
          <div onclick="if(m2SimState.profileMenuOpen){m2SimState.profileMenuOpen=false; rerenderActiveClassroomSim();}" class="${curListTheme.pageBg} flex-1 min-h-full flex flex-col">
            <div class="px-6 py-3 border-b border-slate-200/80 flex items-center justify-between text-xs sticky top-0 bg-white z-20">
              <div class="flex items-center gap-2">
                <span class="w-6 h-6 rounded-md ${curListTheme.orgBadge} flex items-center justify-center"><svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z"/></svg></span>
                <span class="font-extrabold text-slate-900">Escuela</span>
                <span class="text-slate-400">Gestión de Aula / <strong class="text-slate-800">Lista de Aula</strong></span>
              </div>
              ${renderM2ProfileAvatarMenu(logoutToLoginJs, toggleProfileJs)}
            </div>

            <div class="max-w-3xl w-full mx-auto px-6 py-6 space-y-4">
              <div class="flex items-end justify-between">
                <div class="space-y-1">
                  <div class="text-xs font-semibold text-slate-500">${yr}</div>
                  <h4 class="text-2xl font-extrabold text-slate-900 tracking-tight">${yr === '2025' ? 'mar, 2 de diciembre' : 'mié, 2 de diciembre'}</h4>
                </div>
                <div class="flex items-center justify-center shrink-0">
                  <img src="${MODULE_MASCOT_ART_MAP['M' + '1']}" alt="Mascota AIDT" class="w-16 h-16 object-contain">
                </div>
              </div>

              <div class="flex items-center gap-6 border-b border-slate-200 text-xs font-bold">
                <span class="pb-2.5 border-b-2 ${curListTheme.tabBorder}">Aulas con clases <span class="${curListTheme.countText} ml-0.5">${classes.length}</span></span>
                <span class="pb-2.5 text-slate-400">Todo ${classes.length}</span>
              </div>

              <div class="flex items-center gap-3">
                <select onchange="m2SimState.classroomYear=this.value; rerenderActiveClassroomSim()" class="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-800 bg-white cursor-pointer outline-none focus:border-[#2563EB]">
                  <option value="2026" ${yr==='2026'?'selected':''}>2026</option>
                  <option value="2025" ${yr==='2025'?'selected':''}>2025</option>
                </select>
                <i class="fa-solid fa-bars-staggered text-slate-400 text-xs"></i>
              </div>

              <div class="space-y-3 pb-24">
                ${classes.map(c => {
                  const isTarget = c.id === "6A-lang";
                  return `
                    <div class="p-4 rounded-2xl border border-slate-200/90 hover:border-slate-300 bg-white flex items-center justify-between gap-4 shadow-2xs transition">
                      <div class="flex items-center gap-3.5 min-w-0">
                        <div class="w-11 h-11 rounded-xl ${c.color} text-white flex items-center justify-center text-base font-extrabold shrink-0 shadow-2xs">
                          <span class="leading-none text-xs font-mono">○=<br>×≡</span>
                        </div>
                        <div class="min-w-0">
                          <div class="text-sm font-extrabold text-slate-900 truncate">${c.title}</div>
                          <div class="text-[11px] text-slate-400 mt-0.5">${c.meta}</div>
                        </div>
                      </div>
                      <button type="button" onclick="${isTarget ? `clearSimMistakeToast(); m2SimState.activeClassId='${c.id}'; m2SimState.step=4; m2SimState.activeNav='hoy'; m2SimState.visitedHoy=true; m2SimState.realtimeLessonNum=1; m2SimState.realtimeSlideIdx=1; rerenderActiveClassroomSim()` : `showSimMistakeToast('Ingresa al aula "6A Clase de Lenguaje" en la opción "Ir al aula".')`}"
                              class="px-4 py-2 rounded-xl border ${curListTheme.btnBorder} text-xs font-bold transition shrink-0 cursor-pointer">
                        Ir al aula &nbsp;›
                      </button>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          </div>
        `;
      } else {
        const isStep5 = m2SimState.step === 5;
        const effectiveActiveNav = isStep5 ? 'realtime' : m2SimState.activeNav;

        const topNavItems = [
          { key: 'hoy', icon: 'fa-bullhorn', label: 'Clase de hoy' },
          { key: 'realtime', icon: 'fa-chalkboard', label: 'Clase regular en tiempo real' },
          { key: 'progreso', icon: 'fa-chart-line', label: 'Mi progreso' }
        ];
        const mgmtNavItems = [
          { key: 'lista_clases', icon: 'fa-pen-to-square', label: 'Lista de clases regulares' },
          { key: 'lista_tareas', icon: 'fa-file-lines', label: 'Lista de tareas' },
          { key: 'info_aula', icon: 'fa-gear', label: 'Información del aula' },
          { key: 'asistencia', icon: 'fa-id-card', label: 'Control de asistencia' }
        ];

        const themeActiveClassMap = {
          basico: {
            sidebarBg: 'bg-[#F8F9FA] border-slate-200/90',
            btn: 'bg-slate-200/80 text-slate-900 font-bold',
            icon: 'text-slate-900',
            tabBorder: 'border-slate-900 text-slate-900'
          },
          azul: {
            sidebarBg: 'bg-[#F4F7FF] border-blue-200/80',
            btn: 'bg-[#E2EAFF] text-[#3B5BDB] font-bold',
            icon: 'text-[#3B5BDB]',
            tabBorder: 'border-[#3B5BDB] text-[#3B5BDB]'
          },
          morado: {
            sidebarBg: 'bg-[#F7F3FC] border-purple-200/80',
            btn: 'bg-[#EFE4FC] text-[#9333EA] font-bold',
            icon: 'text-[#9333EA]',
            tabBorder: 'border-[#9333EA] text-[#9333EA]'
          }
        };
        const curThemeStyle = themeActiveClassMap[m2SimState.classroomTheme] || themeActiveClassMap.basico;

        const sidebarHTML = m2SimState.sidebarCollapsed ? `
          <div class="w-14 h-full ${curThemeStyle.sidebarBg} border-r flex flex-col justify-between items-center py-3 shrink-0 select-none z-20 transition-colors">
            <div class="space-y-3 flex flex-col items-center w-full">
              <button type="button" onclick="m2SimState.sidebarCollapsed=false; rerenderActiveClassroomSim()" title="Expandir menú" class="w-9 h-9 rounded-lg hover:bg-black/5 text-slate-600 flex items-center justify-center text-xs cursor-pointer">
                <i class="fa-solid fa-angles-right"></i>
              </button>
              <div class="w-8 h-px bg-slate-200/80"></div>
              ${topNavItems.map(it => `
                <button type="button" onclick="onM2SidebarNav('${it.key}')" title="${it.label}" class="w-9 h-9 rounded-lg flex items-center justify-center transition cursor-pointer ${effectiveActiveNav === it.key ? curThemeStyle.btn : 'text-slate-500 hover:bg-black/5'}">
                  <i class="fa-solid ${it.icon} text-xs"></i>
                </button>
              `).join('')}
              <div class="w-8 h-px bg-slate-200/80"></div>
              ${mgmtNavItems.map(it => `
                <button type="button" onclick="onM2SidebarNav('${it.key}')" title="${it.label}" class="w-9 h-9 rounded-lg flex items-center justify-center transition cursor-pointer ${effectiveActiveNav === it.key ? curThemeStyle.btn : 'text-slate-500 hover:bg-black/5'}">
                  <i class="fa-solid ${it.icon} text-xs"></i>
                </button>
              `).join('')}
            </div>
            <button type="button" onclick="m2SimState.step=3; m2SimState.progressStudentFilter='Toda la clase'; rerenderActiveClassroomSim()" title="Ir a Lista de Aulas" class="w-9 h-9 rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 flex items-center justify-center text-xs cursor-pointer">
              <i class="fa-solid fa-house"></i>
            </button>
          </div>
        ` : `
          <div class="w-56 h-full ${curThemeStyle.sidebarBg} border-r flex flex-col justify-between shrink-0 select-none z-20 transition-colors">
            <div class="p-3 space-y-4 overflow-y-auto custom-scroll">
              <div class="flex items-center justify-between px-2 py-1.5 relative">
                <button type="button" onclick="event.stopPropagation(); m2SimState.classDropdownOpen=!m2SimState.classDropdownOpen; rerenderActiveClassroomSim()"
                        class="flex items-center gap-1 text-xs font-extrabold text-slate-900 truncate hover:text-[#2563EB] cursor-pointer">
                  <span class="truncate">${({ '6A-math': '6A Clase de M...', '6A-lang': '6A Clase de Le...', '2A-math': '2A Clase de M...', '2A-lang': '2A Clase de Le...' })[m2SimState.activeClassId || '6A-lang']}</span>
                  <i class="fa-solid fa-chevron-down text-[10px] text-slate-400 ml-0.5"></i>
                </button>
                <button type="button" onclick="m2SimState.sidebarCollapsed=true; rerenderActiveClassroomSim()" title="Contraer menú" class="w-6 h-6 rounded hover:bg-black/5 text-slate-400 hover:text-slate-700 flex items-center justify-center text-xs cursor-pointer">×</button>
                ${m2SimState.classDropdownOpen ? `
                  <div onclick="event.stopPropagation()" style="background-color:#FFFFFF;" class="absolute left-1 top-9 z-50 w-48 bg-white rounded-2xl border border-slate-200 shadow-2xl py-1.5 text-xs">
                    ${(m2SimState.classroomYear === '2025' ? [
                      { id: '5A-math', label: '5A Clase de Matemática' },
                      { id: '5A-lang', label: '5A Clase de Lenguaje' }
                    ] : [
                      { id: '6A-math', label: '6A Clase de Matemática' },
                      { id: '6A-lang', label: '6A Clase de Lenguaje' },
                      { id: '2A-math', label: '2A Clase de Matemática' },
                      { id: '2A-lang', label: '2A Clase de Lenguaje' }
                    ]).map(opt => `
                      <button type="button" onclick="if(!isPracticeAt100('M2') && '${opt.id}' !== '6A-lang'){ m2SimState.classDropdownOpen=false; showSimMistakeToast('Permanece en el aula asignada para esta práctica.'); rerenderActiveClassroomSim(); return; } m2SimState.activeClassId='${opt.id}'; m2SimState.classDropdownOpen=false; m2SimState.realtimeLessonNum=1; m2SimState.realtimeSlideIdx=1; rerenderActiveClassroomSim()"
                              class="w-full px-3.5 py-2 text-left transition cursor-pointer ${m2SimState.activeClassId===opt.id ? 'bg-slate-100 font-extrabold text-slate-900' : 'text-slate-700 hover:bg-slate-50 font-medium'}">
                        ${opt.label}
                      </button>
                    `).join('')}
                  </div>
                ` : ''}
              </div>

              <div class="space-y-1">
                <div class="px-2.5 text-[10px] font-semibold text-slate-400">Espacio de clase</div>
                ${topNavItems.map(it => `
                  <button type="button" onclick="onM2SidebarNav('${it.key}')" class="w-full px-2.5 py-2 rounded-lg text-left text-[11.5px] flex items-center gap-2.5 transition cursor-pointer ${effectiveActiveNav === it.key ? curThemeStyle.btn : 'text-slate-600 hover:bg-black/5 font-medium'}">
                    <i class="fa-solid ${it.icon} text-xs w-4 text-center ${effectiveActiveNav === it.key ? curThemeStyle.icon : 'text-slate-400'}"></i>
                    <span class="truncate">${it.label}</span>
                  </button>
                `).join('')}
              </div>

              <div class="space-y-1 pt-1">
                <div class="px-2.5 text-[10px] font-semibold text-slate-400">Gestión de clases</div>
                ${mgmtNavItems.map(it => `
                  <button type="button" onclick="onM2SidebarNav('${it.key}')" class="w-full px-2.5 py-2 rounded-lg text-left text-[11.5px] flex items-center gap-2.5 transition cursor-pointer ${effectiveActiveNav === it.key ? curThemeStyle.btn : 'text-slate-600 hover:bg-black/5 font-medium'}">
                    <i class="fa-solid ${it.icon} text-xs w-4 text-center ${effectiveActiveNav === it.key ? curThemeStyle.icon : 'text-slate-400'}"></i>
                    <span class="truncate">${it.label}</span>
                  </button>
                `).join('')}
              </div>
            </div>

            <div class="p-3 border-t border-slate-200/70 shrink-0">
              <button type="button" onclick="m2SimState.step=3; m2SimState.progressStudentFilter='Toda la clase'; rerenderActiveClassroomSim()" class="w-full py-2 px-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-[11px] font-semibold text-slate-700 flex items-center justify-center gap-1.5 cursor-pointer">
                <i class="fa-solid fa-house text-[10px] text-slate-500"></i>
                <span>Ir a Lista de Aulas</span>
              </button>
            </div>
          </div>
        `;

        const scatterDots = [
          { id: "juarez", x: 14, y: 22, name: "Juárez Rivas, Carlos Eduardo", acc: "72%", diff: "9% ↑", comp: "9.8%", low: false },
          { id: "garcia", x: 19, y: 16, name: "García López, Camila Andrea", acc: "78%", diff: "15% ↑", comp: "16.2%", low: false },
          { id: "flores", x: 25, y: 18, name: "Flores Ramírez, José Daniel", acc: "76%", diff: "13% ↑", comp: "21.4%", low: false },
          { id: "bonilla", x: 30, y: 18, name: "Bonilla Castro, María Fernanda", acc: "75%", diff: "12% ↑", comp: "25.0%", low: false },
          { id: "escobar", x: 25, y: 23, name: "Escobar Mejía, Valeria Sofía", acc: "68%", diff: "5% ↑", comp: "23.1%", low: false },
          { id: "cruz", x: 31, y: 25, name: "Cruz Hernández, Diego Alejandro", acc: "67%", diff: "4% ↑", comp: "26.5%", low: false },
          { id: "alvarado", x: 25, y: 40, name: "Alvarado Guerrero, Jake Santiago", acc: "53%", diff: "10% ↓", comp: "20.1%", low: false },
          { id: "henriquez", x: 43, y: 42, name: "Alvarado Guerrero, Jake Santiago", acc: "51%", diff: "12% ↓", comp: "39.0%", low: false },
          { id: "iraheta", x: 60, y: 39, name: "Iraheta Molina, Ana Gabriela", acc: "55%", diff: "8% ↓", comp: "56.4%", low: false },
          { id: "hernandez", x: 23, y: 74, name: "Hernández Aguilar, Carlos", acc: "11%", diff: "52% ↓", comp: "19.5%", low: true }
        ];

        const statusBadgeMap = {
          rev: '<span class="inline-block w-2.5 h-2.5 rounded-full bg-[#F43F5E]"></span>',
          ate: '<span class="inline-block w-2.5 h-2.5 rounded-full bg-[#F97316]"></span>',
          obs: '<span class="inline-block w-2.5 h-2.5 rounded-full bg-[#FACC15]"></span>',
          eval: '<span class="inline-flex w-4 h-4 rounded-full bg-slate-200/90 text-slate-500 items-center justify-center text-[9px]"><i class="fa-solid fa-comment-dots"></i></span>',
          ok: '<span class="inline-block w-2.5 h-2.5 rounded-full bg-[#10B981]"></span>'
        };

        const all10StudentsPerf = [
          { id: 'hernandez', firstName: 'Carlos', initials: 'HA', avatarBg: 'bg-amber-500', cat: 'rev', name: 'Hernández Aguilar, Carlos', email: 'student1@demo.aidt', asistPct: '40%', asistFrac: '2/5', finPct: '40%', finFrac: '2/5', respPct: '50%', respFrac: '10/20', progFin: '47.2%', progAcc: '61.5%', stuCompPct: '47.2%', stuCompFrac: '40 de 85', stuAccPct: '62%', stuUnits: '6', stuProbPct: '51%', stuActPct: '40%', acqPct: '25%' },
          { id: 'alvarado', firstName: 'Jake', initials: 'AG', avatarBg: 'bg-sky-600', cat: 'rev', name: 'Alvarado Guerrero, Jake Santiago', email: '10620191@aidt.app', asistPct: '40%', asistFrac: '2/5', finPct: '40%', finFrac: '2/5', respPct: '50%', respFrac: '10/20', progFin: '61.1%', progAcc: '72.2%', stuCompPct: '61.1%', stuCompFrac: '52 de 85', stuAccPct: '72%', stuUnits: '6', stuProbPct: '64%', stuActPct: '55%', acqPct: '50%' },
          { id: 'bonilla', firstName: 'María', initials: 'BC', avatarBg: 'bg-[#2563EB]', cat: 'ate', name: 'Bonilla Castro, María Fernanda', email: '10620228@aidt.app', asistPct: '60%', asistFrac: '3/5', finPct: '40%', finFrac: '2/5', respPct: '60%', respFrac: '12/20', progFin: '50%', progAcc: '71.4%', stuCompPct: '20.7%', stuCompFrac: '17 de 82', stuAccPct: '54%', stuUnits: '3', stuProbPct: '23%', stuActPct: '17%', acqPct: '25%' },
          { id: 'cruz', firstName: 'Diego', initials: 'CH', avatarBg: 'bg-[#2563EB]', cat: 'obs', name: 'Cruz Hernández, Diego Alejandro', email: '10620265@aidt.app', asistPct: '60%', asistFrac: '3/5', finPct: '80%', finFrac: '4/5', respPct: '60%', respFrac: '12/20', progFin: '69.4%', progAcc: '71.4%', stuCompPct: '25.9%', stuCompFrac: '22 de 85', stuAccPct: '78%', stuUnits: '5', stuProbPct: '27%', stuActPct: '24%', acqPct: '50%' },
          { id: 'escobar', firstName: 'Valeria', initials: 'EM', avatarBg: 'bg-[#2563EB]', cat: 'eval', name: 'Escobar Mejía, Valeria Sofía', email: '10620302@aidt.app', asistPct: '80%', asistFrac: '4/5', finPct: '40%', finFrac: '2/5', respPct: '60%', respFrac: '12/20', progFin: '55.6%', progAcc: '56.3%', stuCompPct: '56.3%', stuCompFrac: '49 de 87', stuAccPct: '57%', stuUnits: '7', stuProbPct: '58%', stuActPct: '53%', acqPct: '25%' },
          { id: 'flores', firstName: 'José', initials: 'FR', avatarBg: 'bg-indigo-600', cat: 'eval', name: 'Flores Ramírez, José Daniel', email: '10620339@aidt.app', asistPct: '40%', asistFrac: '2/5', finPct: '60%', finFrac: '3/5', respPct: '80%', respFrac: '16/20', progFin: '61.1%', progAcc: '88.9%', stuCompPct: '61.1%', stuCompFrac: '52 de 85', stuAccPct: '89%', stuUnits: '6', stuProbPct: '65%', stuActPct: '54%', acqPct: '50%' },
          { id: 'garcia', firstName: 'Camila', initials: 'GL', avatarBg: 'bg-teal-600', cat: 'ok', name: 'García López, Camila Andrea', email: '10620376@aidt.app', asistPct: '100%', asistFrac: '5/5', finPct: '80%', finFrac: '4/5', respPct: '100%', respFrac: '20/20', progFin: '97.2%', progAcc: '100%', stuCompPct: '97.2%', stuCompFrac: '83 de 85', stuAccPct: '100%', stuUnits: '7', stuProbPct: '98%', stuActPct: '96%', acqPct: '100%' },
          { id: 'henriquez', firstName: 'Luis', initials: 'HP', avatarBg: 'bg-rose-600', cat: 'ok', name: 'Henríquez Portillo, Luis Fernando', email: '10620413@aidt.app', asistPct: '80%', asistFrac: '4/5', finPct: '100%', finFrac: '5/5', respPct: '80%', respFrac: '16/20', progFin: '97.2%', progAcc: '70%', stuCompPct: '97.2%', stuCompFrac: '83 de 85', stuAccPct: '70%', stuUnits: '7', stuProbPct: '98%', stuActPct: '96%', acqPct: '75%' },
          { id: 'iraheta', firstName: 'Ana', initials: 'IM', avatarBg: 'bg-pink-600', cat: 'ok', name: 'Iraheta Molina, Ana Gabriela', email: '10620450@aidt.app', asistPct: '100%', asistFrac: '5/5', finPct: '80%', finFrac: '4/5', respPct: '100%', respFrac: '20/20', progFin: '77.8%', progAcc: '100%', stuCompPct: '77.8%', stuCompFrac: '66 de 85', stuAccPct: '100%', stuUnits: '7', stuProbPct: '80%', stuActPct: '73%', acqPct: '75%' },
          { id: 'juarez', firstName: 'Carlos', initials: 'JR', avatarBg: 'bg-cyan-600', cat: 'ok', name: 'Juárez Rivas, Carlos Eduardo', email: '10620487@aidt.app', asistPct: '80%', asistFrac: '4/5', finPct: '100%', finFrac: '5/5', respPct: '80%', respFrac: '16/20', progFin: '94.4%', progAcc: '75.9%', stuCompPct: '94.4%', stuCompFrac: '80 de 85', stuAccPct: '76%', stuUnits: '7', stuProbPct: '95%', stuActPct: '93%', acqPct: '75%' }
        ];

        const renderObsTable = (rows, highlightLowestId = null) => `
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse text-[11px]">
              <thead>
                <tr class="border-b border-slate-200 text-slate-400 font-medium text-[10px]">
                  <th class="py-2 pr-2 w-6"></th>
                  <th class="py-2 pr-2">Estado</th>
                  <th class="py-2 pr-3">Estudiante</th>
                  <th class="py-2 px-2 text-right">Asist. (%)</th>
                  <th class="py-2 px-2 text-right">Tasa de finalización de clases</th>
                  <th class="py-2 pl-2 text-right">Tasa de respuestas correctas</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${rows.map((r, i) => {
                  const isSelected = highlightLowestId && m2SimState.lowestEvalStudentClicked && r.id === highlightLowestId;
                  return `
                    <tr onclick="onM2SelectPerformanceStudent('${r.id}')" class="transition cursor-pointer ${isSelected ? 'bg-emerald-50/90 ring-1 ring-emerald-400' : 'hover:bg-slate-50'}">
                      <td class="py-2.5 pr-2 font-mono text-[10.5px] text-slate-400">${i + 1}</td>
                      <td class="py-2.5 pr-2">${statusBadgeMap[r.cat]}</td>
                      <td class="py-2.5 pr-3">
                        <div class="font-normal text-slate-900 flex items-center gap-1.5">
                          <span>${r.name}</span>
                          ${isSelected ? '<span class="px-1.5 py-0.2 rounded bg-emerald-600 text-white text-[9px] font-semibold">✓ Seleccionado</span>' : ''}
                        </div>
                        <div class="text-[10px] text-slate-400">${r.email}</div>
                      </td>
                      <td class="py-2.5 px-2 text-right">
                        <div class="font-semibold text-slate-800">${r.asistPct}</div>
                        <div class="text-[9.5px] text-slate-400">${r.asistFrac}</div>
                      </td>
                      <td class="py-2.5 px-2 text-right">
                        <div class="font-semibold text-slate-800">${r.finPct}</div>
                        <div class="text-[9.5px] text-slate-400">${r.finFrac}</div>
                      </td>
                      <td class="py-2.5 pl-2 text-right">
                        <div class="font-semibold text-slate-800">${r.respPct}</div>
                        <div class="text-[9.5px] text-slate-400">${r.respFrac}</div>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        `;

        const obsDataMap = {
          'total': renderObsTable(all10StudentsPerf),
          'revisión': `
            <div class="p-3 rounded-xl bg-rose-50/90 border border-rose-200 text-[11px] text-rose-800 space-y-1">
              <div class="font-bold"><i class="fa-solid fa-circle-exclamation mr-1"></i>2 estudiantes requieren revisión inmediata</div>
              <p class="text-[10.5px] text-rose-700 leading-relaxed">Casi no han participado ni completado las clases recientes. Verifique primero si hay problemas de conexión.</p>
            </div>
            ${renderObsTable(all10StudentsPerf.filter(s => s.cat === 'rev'))}`,
          'atención': renderObsTable(all10StudentsPerf.filter(s => s.cat === 'ate')),
          'observación': renderObsTable(all10StudentsPerf.filter(s => s.cat === 'obs')),
          'evaluación': renderObsTable(all10StudentsPerf.filter(s => s.cat === 'eval'), 'escobar'),
          'sin_problemas': renderObsTable(all10StudentsPerf.filter(s => s.cat === 'ok'))
        };

        const navLabels = {
          hoy: 'Clase de hoy',
          realtime: 'Clase regular en tiempo real',
          progreso: 'Mi progreso',
          lista_clases: 'Lista de clases regulares',
          lista_tareas: 'Lista de tareas',
          info_aula: 'Información del aula',
          asistencia: 'Control de asistencia'
        };

        const breadcrumbParentMap = {
          hoy: 'Espacio de clase',
          realtime: 'Espacio de clase',
          progreso: 'Espacio de clase',
          lista_clases: 'Gestión de clases',
          lista_tareas: 'Gestión de clases',
          info_aula: 'Gestión de clases',
          asistencia: 'Gestión de clases'
        };

        let centerWorkspaceHTML = "";
        if (effectiveActiveNav === 'hoy') {
          centerWorkspaceHTML = renderSharedClaseDeHoyHTML('M2');
        } else if (effectiveActiveNav === 'realtime') {
          centerWorkspaceHTML = renderM2RealtimeClassroomWorkspace();
        } else {
          centerWorkspaceHTML = renderM2SecondarySubViewHTML(effectiveActiveNav);
        }

        const aiSuccessToastHTML = m2SimState.aiToastVisible ? `
          <div style="background-color:#ECFDF5;" class="fixed top-14 right-6 z-50 max-w-xs p-3.5 rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#065F46] shadow-[0_12px_30px_rgba(6,95,70,0.18)] text-xs space-y-1">
            <div class="font-extrabold text-[#047857]">Envio completado</div>
            <p class="text-[11.5px] leading-snug text-[#065F46]">Puede verificar el aprendizaje recomendado enviado en la Lista de tareas.</p>
          </div>
        ` : '';

        // Top button above Detalle por estudiante:
        // Turns white with blue text & blue border ("Asistencia completada" / disabled state) once all students are checked!
        const recordsTodayTop = getM2AttendanceRecords('2026-11-29');
        const allAttendanceCompletedTop = recordsTodayTop.every(r => r.status !== 'Comprobar');
        const pasarListaTopBtnHTML = effectiveActiveNav === 'realtime' ? (
          allAttendanceCompletedTop
            ? `<button type="button" disabled style="background-color:#FFFFFF; border:1.5px solid #2563EB; color:#2563EB;"
                       class="px-3.5 py-1.5 rounded-full font-bold text-xs cursor-not-allowed opacity-90 shrink-0">
                 Pasar lista
               </button>`
            : `<button type="button" onclick="m2SimState.rtRollCallModalOpen=true; rerenderActiveClassroomSim()"
                       style="background:linear-gradient(90deg,#A855F7 0%,#3B82F6 100%);"
                       class="px-3.5 py-1.5 rounded-xl text-white font-bold text-xs shadow-2xs hover:opacity-95 transition cursor-pointer shrink-0">
                 Pasar lista
               </button>`
        ) : '';

        const teacherSinglePaneHTML = `
          <div onclick="if(m2SimState.profileMenuOpen){m2SimState.profileMenuOpen=false; rerenderActiveClassroomSim();}" class="flex flex-1 h-full overflow-hidden bg-white relative">
            ${sidebarHTML}
            <div id="m2RightScrollArea" class="flex-1 min-w-0 h-full overflow-y-auto custom-scroll p-4 sm:p-5 bg-[#FBFBFD] space-y-3">
              <div class="flex items-center justify-between gap-2 text-xs border-b border-slate-200/70 pb-2">
                <div class="flex items-center gap-2 min-w-0">
                  <span class="px-2 py-0.5 rounded bg-blue-50 text-[#1A64FF] font-bold text-[10.5px] shrink-0">Profesor</span>
                  <span class="text-slate-400 truncate">${breadcrumbParentMap[effectiveActiveNav] || 'Espacio de clase'} / <strong class="text-slate-800">${navLabels[effectiveActiveNav] || 'Clase de hoy'}</strong></span>
                </div>
                <div class="flex items-center gap-2.5 shrink-0">
                  ${pasarListaTopBtnHTML}

                  ${renderM2ProfileAvatarMenu(logoutToLoginJs, toggleProfileJs)}
                </div>
              </div>
              ${centerWorkspaceHTML}
            </div>
            ${renderM2AiPersonalizedModal()}
            ${aiSuccessToastHTML}
          </div>
        `;

        if (effectiveActiveNav === 'lista_clases') {
          viewportHTML = `
            <div class="grid grid-cols-1 xl:grid-cols-12 gap-3 bg-slate-200/80 p-2 flex-1 h-full overflow-hidden">
              <div class="xl:col-span-6 flex flex-col h-full overflow-hidden rounded-xl border border-slate-300 shadow-sm bg-white">
                <div class="px-3 py-1.5 bg-[#0B0F17] text-white text-[10.5px] font-bold flex items-center justify-between shrink-0">
                  <span><i class="fa-solid fa-chalkboard-user text-[#60A5FA] mr-1.5"></i>Vista de docente</span>
                  <span class="text-slate-400 font-mono">Profesor Oficial</span>
                </div>
                ${teacherSinglePaneHTML}
              </div>

              <div class="xl:col-span-6 flex flex-col h-full overflow-hidden rounded-xl border border-slate-300 shadow-sm bg-white">
                <div class="px-3 py-1.5 bg-[#064E3B] text-white text-[10.5px] font-bold flex items-center justify-between shrink-0">
                  <span><i class="fa-solid fa-user-graduate text-[#34D399] mr-1.5"></i>Vista de estudiante</span>
                  <span class="text-emerald-200 font-mono">Carlos Hernández Aguilar (CH)</span>
                </div>
                ${renderSharedStudentRightPaneHTML()}
              </div>
            </div>
          `;
        } else {
          viewportHTML = teacherSinglePaneHTML;
        }
      }

      if (container) {
        if (m2SimState.step >= 4) {
          container.classList.remove('overflow-y-scroll');
          container.classList.add('overflow-hidden');
        } else {
          container.classList.remove('overflow-hidden');
          container.classList.add('overflow-y-scroll');
        }
      }

      container.innerHTML = renderSimulatorShell(mod, pct, urlMap[m2SimState.step], viewportHTML);
      const newRightScrollEl = document.getElementById('m2RightScrollArea');
      if (newRightScrollEl && prevScrollTop > 0) {
        newRightScrollEl.scrollTop = prevScrollTop;
      } else if (container && prevScrollTop > 0 && m2SimState.step < 4) {
        container.scrollTop = prevScrollTop;
      }
      const newRtLeft = document.getElementById('m2RtLeftScroll');
      if (newRtLeft && prevRtLeftTop > 0) newRtLeft.scrollTop = prevRtLeftTop;
      const newRtCenter = document.getElementById('m2RtCenterScroll');
      if (newRtCenter && prevRtCenterTop > 0) newRtCenter.scrollTop = prevRtCenterTop;
      const newRtRight = document.getElementById('m2RtRightScroll');
      if (newRtRight && prevRtRightTop > 0) newRtRight.scrollTop = prevRtRightTop;
      const newRcStudents = document.getElementById('m2RollCallStudentsScroll');
      if (newRcStudents && prevRcStudentsTop > 0) newRcStudents.scrollTop = prevRcStudentsTop;
      const newAiModal = document.getElementById('m2AiModalScroll');
      if (newAiModal && prevAiModalTop > 0) newAiModal.scrollTop = prevAiModalTop;
      const newStuRightScrollM2 = document.getElementById('m3StudentRightScrollArea');
      if (newStuRightScrollM2 && prevStuRightScrollTopM2 > 0) newStuRightScrollM2.scrollTop = prevStuRightScrollTopM2;
      if (m3SimState.stuWhiteboardOpen) { requestAnimationFrame(initM3StudentWhiteboardCanvas); }
      const dlBubble = document.getElementById('studioChromeDownloadBubble');
      const dlIcon = document.getElementById('studioChromeDownloadIcon');
      const dlNameEl = document.getElementById('studioChromeDownloadFileName');
      if (dlBubble && dlIcon && dlNameEl) {
        const showBubbleNow = m2SimState.attendanceDownloadedFile && m2SimState.activeNav === 'asistencia' && m2SimState.step >= 4 && !m2SimState.attendanceBubbleDismissed;
        if (showBubbleNow) {
          dlNameEl.textContent = m2SimState.attendanceDownloadedFile;
          dlBubble.classList.remove('hidden');
          dlIcon.classList.remove('hidden');
          dlIcon.classList.add('flex');
          clearTimeout(window.__m2DownloadBubbleTimer);
          window.__m2DownloadBubbleTimer = setTimeout(() => {
            m2SimState.attendanceBubbleDismissed = true;
            const b = document.getElementById('studioChromeDownloadBubble');
            if (b) b.classList.add('hidden');
          }, 5000);
        } else {
          dlBubble.classList.add('hidden');
          if (!m2SimState.attendanceDownloadedFile) {
            dlIcon.classList.add('hidden');
            dlIcon.classList.remove('flex');
          }
        }
      }
    }

        function getM2CurrentStepToast() {
      if (isPracticeAt100('M2')) return '';
      if (m2SimState.step === 1) return 'Haz clic en el botón «Iniciar sesión con Google».';
      if (m2SimState.step === 2) return 'Selecciona tu cuenta institucional para acceder a la plataforma.';
      if (m2SimState.step === 3) return 'Ingresa al aula «6A Clase de Lenguaje» en la opción «Ir al aula».';
      if (!m2SimState.lowestScatterClicked) return 'En «Progreso de los estudiantes», haz clic sobre el círculo del estudiante con el porcentaje de aciertos más bajo.';
      if (!m2SimState.lowestEvalStudentClicked) return 'En «Desempeño de los estudiantes», selecciona «Evaluación en espera» y haz clic sobre el nombre del estudiante con menor porcentaje en «Tasa de finalización de clases».';
      if (!m2SimState.continuedPrevClassClicked) return 'En «Resumen de la clase anterior», haz clic en el botón «Continuar ›» para continuar con la clase pendiente.';
      if (!m2SimState.editarClaseFromEmptyClicked && m2SimState.activeNav !== 'lista_clases' && m2SimState.lessonVisibility.u1l1 !== 'En público') {
        return 'Debes cambiar la configuración de la visibilidad de la clase.';
      }
      const onlyClass1Public = (
        m2SimState.lessonVisibility.u1l1 === 'En público' &&
        m2SimState.lessonVisibility.u1l2 === 'Privado' &&
        m2SimState.lessonVisibility.u2l1 === 'Privado' &&
        m2SimState.lessonVisibility.u2l2 === 'Privado'
      );
      if (!onlyClass1Public || !m2SimState.viewedClass1InRealtime) {
        return !onlyClass1Public
          ? 'Cambia únicamente a «En público» la lección «(1) Construcción - Producto: Un texto instructivo».'
          : 'Debes cambiar la configuración de la visibilidad de la clase.';
      }
      if (m2SimState.classroomTheme !== 'morado') {
        return 'Dirígete a «Información del aula» y cambia el tema por el color «Morado».';
      }
      if (!(m2SimState.attendanceDownloadedFile || '').startsWith('20261127-')) {
        return 'En «Control de asistencia», selecciona primero la fecha «viernes, 27 de noviembre» y descarga el archivo Excel.';
      }
      return 'Completa todas las indicaciones hasta alcanzar el 100% y haz clic en «Finalizar práctica».';
    }

    function onM2SidebarNav(key) {
      m2SimState.attendanceBubbleDismissed = true;
      if (currentSelectedModuleId === 'M2') {
        const onlyClass1Public = (
          m2SimState.lessonVisibility.u1l1 === 'En público' &&
          m2SimState.lessonVisibility.u1l2 === 'Privado' &&
          m2SimState.lessonVisibility.u2l1 === 'Privado' &&
          m2SimState.lessonVisibility.u2l2 === 'Privado'
        );
        if (!isPracticeAt100('M2')) {
          if (key !== 'hoy' && (!m2SimState.lowestScatterClicked || !m2SimState.lowestEvalStudentClicked || !m2SimState.continuedPrevClassClicked)) {
            showSimMistakeToast(getM2CurrentStepToast());
            return;
          }
          if ((key === 'info_aula' || key === 'asistencia') && (!onlyClass1Public || !m2SimState.viewedClass1InRealtime)) {
            showSimMistakeToast(getM2CurrentStepToast());
            return;
          }
          if (key === 'asistencia' && m2SimState.classroomTheme !== 'morado') {
            showSimMistakeToast('Dirígete a «Información del aula» y cambia el tema por el color «Morado».');
            return;
          }
        }
      }
      if (m2SimState.step === 5) m2SimState.step = 4;
      m2SimState.activeNav = key;
      // Reset student filter back to "Toda la clase" whenever changing menu options!
      m2SimState.progressStudentFilter = 'Toda la clase';
      m2SimState.profileMenuOpen = false;
      m2SimState.calendarOpen = false;
      m2SimState.openRowStatusMenu = null;
      m2SimState.openConfigDropdown = null;
      m2SimState.aiModalOpen = false;
      m2SimState.rtRollCallModalOpen = false;
      if (key === 'hoy') m2SimState.visitedHoy = true;
      if (key === 'lista_clases') {
        m2SimState.sidebarCollapsed = true;
        if (m2SimState.continuedPrevClassClicked) m2SimState.editarClaseFromEmptyClicked = true;
      }
      if (key === 'realtime' && m2SimState.lessonVisibility.u1l1 === 'En público' && m2SimState.realtimeLessonNum === 1) {
        m2SimState.viewedClass1InRealtime = true;
        m2SimState.editarClaseFromEmptyClicked = true;
      }
      clearSimMistakeToast();
      const vp = document.getElementById('practiceStudioViewport');
      rerenderActiveClassroomSim();
      const rightArea = document.getElementById('m2RightScrollArea');
      if (rightArea) rightArea.scrollTop = 0;
    }

    function onM2ClickScatterDot(studentId) {
      if (isPracticeAt100('M2')) return;
      if (m2SimState.lowestScatterClicked || getPracticeSession('M2').completedStepIds.has(4)) {
        const nextToast = getM2CurrentStepToast();
        if (nextToast) showSimMistakeToast(nextToast);
        return;
      }
      if (studentId === 'hernandez') {
        clearSimMistakeToast();
        m2SimState.lowestScatterClicked = true;
        rerenderActiveClassroomSim();
      } else {
        showSimMistakeToast('En «Progreso de los estudiantes», haz clic sobre el círculo del estudiante con el porcentaje de aciertos más bajo.');
      }
    }

    function onM2SelectObsTab(tabKey) {
      if (currentSelectedModuleId === 'M2' && !m2SimState.lowestScatterClicked) {
        showSimMistakeToast('En «Progreso de los estudiantes», haz clic sobre el círculo del estudiante con el porcentaje de aciertos más bajo.');
        return;
      }
      const prevBar = document.getElementById('m2ObsTabsScrollBar');
      const savedScrollLeft = prevBar ? prevBar.scrollLeft : 0;
      m2SimState.selectedObsTab = tabKey;
      if (currentSelectedModuleId === 'M2') clearSimMistakeToast();
      rerenderActiveClassroomSim();
      const newBar = document.getElementById('m2ObsTabsScrollBar');
      if (newBar) {
        newBar.scrollLeft = savedScrollLeft;
        const activeBtn = newBar.querySelector(`[data-obs-tab="${tabKey}"]`);
        if (activeBtn && typeof activeBtn.scrollIntoView === 'function') {
          activeBtn.scrollIntoView({ behavior: 'auto', block: 'nearest', inline: 'nearest' });
        }
      }
    }

    function onM2SelectPerformanceStudent(studentId) {
      if (isPracticeAt100('M2')) return;
      if (!m2SimState.lowestScatterClicked) {
        showSimMistakeToast('En «Progreso de los estudiantes», haz clic sobre el círculo del estudiante con el porcentaje de aciertos más bajo.');
        return;
      }
      if (m2SimState.lowestEvalStudentClicked || getPracticeSession('M2').completedStepIds.has(5)) {
        const nextToast = getM2CurrentStepToast();
        if (nextToast) showSimMistakeToast(nextToast);
        return;
      }
      if (m2SimState.selectedObsTab !== 'evaluación') {
        showSimMistakeToast('En «Desempeño de los estudiantes», selecciona «Evaluación en espera» y haz clic sobre el nombre del estudiante con menor porcentaje en «Tasa de finalización de clases».');
        return;
      }
      if (studentId === 'escobar') {
        clearSimMistakeToast();
        m2SimState.lowestEvalStudentClicked = true;
        rerenderActiveClassroomSim();
      } else {
        showSimMistakeToast('En «Desempeño de los estudiantes», selecciona «Evaluación en espera» y haz clic sobre el nombre del estudiante con menor porcentaje en «Tasa de finalización de clases».');
      }
    }

    function validateM2StartClass() {
      if (isPracticeAt100('M2')) {
        m2SimState.activeNav = 'realtime';
        rerenderActiveClassroomSim();
        return;
      }
      showSimMistakeToast('En «Resumen de la clase anterior», haz clic en el botón «Continuar ›» para continuar con la clase pendiente.');
    }

    function validateM2ContinuePrevClass() {
      
      if (!m2SimState.lowestScatterClicked) {
        showSimMistakeToast('En «Progreso de los estudiantes», haz clic sobre el círculo del estudiante con el porcentaje de aciertos más bajo.');
        return;
      }
      if (!m2SimState.lowestEvalStudentClicked) {
        showSimMistakeToast('En «Desempeño de los estudiantes», selecciona «Evaluación en espera» y haz clic sobre el nombre del estudiante con menor porcentaje en «Tasa de finalización de clases».');
        return;
      }
      clearSimMistakeToast();
      m2SimState.continuedPrevClassClicked = true;
      m2SimState.step = 5;
      m2SimState.activeNav = 'realtime';
      const pubNums = [1, 2, 3, 4].filter(n => {
        const vk = n === 1 ? 'u1l1' : (n === 2 ? 'u1l2' : (n === 3 ? 'u2l1' : 'u2l2'));
        return (m2SimState.lessonVisibility[vk] || 'En público') === 'En público';
      });
      m2SimState.realtimeLessonNum = pubNums.length > 0 ? pubNums[0] : 1;
      m2SimState.realtimeSlideIdx = 1;
      rerenderActiveClassroomSim();
      const rightArea = document.getElementById('m2RightScrollArea');
      if (rightArea) rightArea.scrollTop = 0;
    }

    window.__aidtModuleRenderers['M2'] = renderM2NavigationSimulator;
    window.__aidtModuleHooks['M2'] = {
      isDualStudentView: true,
      syncStudentLessonVis: true,
      onHoyStartClass: () => validateM2StartClass(),
      onHoyContinueClass: () => validateM2ContinuePrevClass(),
      onHoyProgressLink: () => onM2SidebarNav('progreso'),
      onHoyScatterClick: (studentId) => onM2ClickScatterDot(studentId),
      onHoyPerfStudentClick: (studentId) => onM2SelectPerformanceStudent(studentId),
      onOpenRealtimeSlide: (lessonNum, slideIdx) => {
        if (lessonNum === 1 && m2SimState.lessonVisibility.u1l1 === 'En público') {
          m2SimState.viewedClass1InRealtime = true;
          m2SimState.editarClaseFromEmptyClicked = true;
        }
      },
      onOpenRealtimeLesson: (lessonNum) => {
        if (isPracticeAt100('M2')) return true;
        const onlyClass1Public = (
          m2SimState.lessonVisibility.u1l1 === 'En público' &&
          m2SimState.lessonVisibility.u1l2 === 'Privado' &&
          m2SimState.lessonVisibility.u2l1 === 'Privado' &&
          m2SimState.lessonVisibility.u2l2 === 'Privado'
        );
        if (lessonNum !== 1 || !onlyClass1Public) {
          showSimMistakeToast('Cambia la visibilidad de la clase');
          return false;
        }
        m2SimState.viewedClass1InRealtime = true;
        m2SimState.editarClaseFromEmptyClicked = true;
        return true;
      },
      onVisibilityUpdated: (v) => {
        if (isPracticeAt100('M2')) { clearSimMistakeToast(); return; }
        if (v.u1l1 === 'En público' && v.u1l2 === 'Privado' && v.u2l1 === 'Privado' && v.u2l2 === 'Privado') {
          m2SimState.editarClaseFromEmptyClicked = true;
          clearSimMistakeToast();
        } else if (v.u1l2 === 'En público' || v.u2l1 === 'En público' || v.u2l2 === 'En público') {
          showSimMistakeToast('Cambia únicamente a «En público» la lección «(1) Construcción - Producto: Un texto instructivo».');
        }
      },
      onSetLessonVisibility: (lessonKey, visVal) => {
        if (isPracticeAt100('M2')) return true;
        if (lessonKey !== 'u1l1') {
          showSimMistakeToast('Cambia únicamente a «En público» la lección «(1) Construcción - Producto: Un texto instructivo».');
          return false;
        }
        if (visVal === 'En público') {
          m2SimState.editarClaseFromEmptyClicked = true;
        }
        return true;
      },
      onBulkSetVisibility: () => {
        if (isPracticeAt100('M2')) return true;
        showSimMistakeToast('Cambia únicamente a «En público» la lección «(1) Construcción - Producto: Un texto instructivo».');
        return false;
      },
      isAttendanceDateBlocked: (attDate) => !isPracticeAt100('M2') && attDate !== '2026-11-27',
      onDownloadAttendance: (attDate) => {
        if (!isPracticeAt100('M2') && attDate !== '2026-11-27') {
          showSimMistakeToast('En «Control de asistencia», selecciona primero la fecha «viernes, 27 de noviembre» y descarga el archivo Excel.');
          return false;
        }
        return true;
      }
    };
