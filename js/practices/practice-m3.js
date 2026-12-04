function renderM3StudentRightPaneHTML() {
      const isM2Dual = (currentSelectedModuleId === 'M2');
      if (isM2Dual && !m3SimState.m2StuInitialized) {
        m3SimState.m2StuInitialized = true;
        m3SimState.stuClassId = m2SimState.activeClassId || '6A-lang';
        m3SimState.stuInListaAulas = false;
        m3SimState.stuView = 'lista_clases';
        m3SimState.stuAuthStep = 0;
        m3SimState.stuLoggedOut = false;
      }
      const stuYear = m3SimState.stuYear || '2026';
      const stuClassId = m3SimState.stuClassId || (isM2Dual ? (m2SimState.activeClassId || '6A-lang') : '6A-math');
      const isStuMath = (stuClassId === '6A-math' || stuClassId === '5A-math' || stuClassId === '2A-math');
      const stuClassName = ({
        '6A-math': '6A Clase de Matemática',
        '6A-lang': '6A Clase de Lenguaje',
        '5A-math': '5A Clase de Matemática',
        '5A-lang': '5A Clase de Lenguaje'
      })[stuClassId] || '6A Clase de Matemática';
      const stuClassShort = ({
        '6A-math': '6A Clase de M...',
        '6A-lang': '6A Clase de Le...',
        '5A-math': '5A Clase de M...',
        '5A-lang': '5A Clase de Le...'
      })[stuClassId] || '6A Clase de M...';
      const stuGradeLabel = stuClassId.startsWith('5A') ? '5° grado' : '6° grado';
      const stuSubjectFull = isStuMath ? `Clase de Matemática – Clase de Matemática ${stuGradeLabel}` : `Clase de Lenguaje – Clase de Lenguaje ${stuGradeLabel}`;

      const stuAvatarMenuHTML = `
        <div class="relative shrink-0">
          <button type="button" onclick="event.stopPropagation(); m3SimState.stuProfileMenuOpen=!m3SimState.stuProfileMenuOpen; rerenderActiveClassroomSim()"
                  title="Carlos Hernández Aguilar" class="flex items-center gap-1 cursor-pointer">
            <span class="w-6 h-6 rounded-full bg-[#F97316] text-white font-bold text-[10px] flex items-center justify-center">CH</span>
            <i class="fa-solid fa-chevron-down text-[9px] text-slate-400"></i>
          </button>
          ${m3SimState.stuProfileMenuOpen ? `
            <div onclick="event.stopPropagation()" style="background-color:#FFFFFF;" class="absolute right-0 top-8 z-[95] w-56 rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden text-left">
              <div class="px-4 py-3 space-y-0.5">
                <div class="text-xs font-extrabold text-slate-900">Carlos Hernández Aguilar</div>
                <div class="text-[10.5px] text-slate-500">Estudiante · student1@demo.aidt</div>
              </div>
              <div class="border-t border-slate-100">
                <button type="button" onclick="m3SimState.stuProfileMenuOpen=false; m3SimState.stuLoggedOut=true; rerenderActiveClassroomSim()"
                        class="w-full px-4 py-2.5 text-left text-xs font-bold text-rose-600 hover:bg-rose-50 flex items-center gap-2 cursor-pointer">
                  <i class="fa-solid fa-right-from-bracket"></i>
                  <span>Cerrar sesión</span>
                </button>
              </div>
            </div>
          ` : ''}
        </div>
      `;

      // Student 2-Step Login Flow (1: AIDT Login -> 2: Google Institutional Account Chooser)
      if (m3SimState.stuLoggedOut || m3SimState.stuAuthStep === 1) {
        return renderSharedAidtLoginScreen("m3SimState.stuLoggedOut=false; m3SimState.stuAuthStep=2; rerenderActiveClassroomSim()");
      }
      if (m3SimState.stuAuthStep === 2) {
        return `
          <div class="bg-[#F0F4F9] p-5 sm:p-8 flex-1 min-h-full flex items-center justify-center">
            <div class="bg-white rounded-[24px] border border-slate-200/90 shadow-sm max-w-lg w-full p-6 sm:p-8 space-y-5">
              <div class="flex items-center gap-2 text-xs font-semibold text-slate-600 border-b border-slate-100 pb-3">
                <svg class="w-4 h-4" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"/><path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"/></svg>
                <span>Acceder con Google</span>
              </div>
              <div class="space-y-1">
                <h4 class="text-xl font-normal text-slate-900">Elige una cuenta institucional</h4>
                <p class="text-xs text-slate-600">Ir a <span class="text-[#1A64FF] font-semibold">schoolpt.info</span></p>
              </div>
              <div class="divide-y divide-slate-200 border-y border-slate-200">
                <button type="button" onclick="clearSimMistakeToast(); m3SimState.stuAuthStep=0; m3SimState.stuInListaAulas=true; rerenderActiveClassroomSim()"
                        class="w-full py-3.5 px-2 hover:bg-slate-50 flex items-center gap-3 text-left transition cursor-pointer">
                  <span class="w-8 h-8 rounded-full bg-[#F97316] text-white font-bold text-xs flex items-center justify-center shrink-0">CH</span>
                  <div class="min-w-0">
                    <div class="text-xs font-semibold text-slate-900 truncate">Carlos Hernández Aguilar</div>
                    <div class="text-[11px] text-slate-500 truncate">student1@demo.aidt</div>
                  </div>
                </button>
                <button type="button" onclick="showSimMistakeToast('Selecciona tu cuenta institucional (student1@demo.aidt).')"
                        class="w-full py-3.5 px-2 hover:bg-slate-50 flex items-center gap-3 text-left transition cursor-pointer">
                  <span class="w-8 h-8 rounded-full bg-slate-500 text-white font-bold text-xs flex items-center justify-center shrink-0">C</span>
                  <div class="min-w-0">
                    <div class="text-xs font-semibold text-slate-900 truncate">Carlos Hernández (Personal)</div>
                    <div class="text-[11px] text-slate-500 truncate">carlos.hernandez@gmail.com</div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        `;
      }

      // Phase A (or whenever student clicks "Ir a Lista de Aulas"): Student Lista de Aula with 2026 / 2025 year selector
      if ((!isM2Dual && !m3SimState.attendanceHasStarted) || m3SimState.stuInListaAulas) {
        const stuClasses = stuYear === '2025' ? [
          { id: "5A-math", title: "5A Clase de Matemática", meta: "5 / - / - / A / Matemática / Clase", color: "bg-[#F43F5E]" },
          { id: "5A-lang", title: "5A Clase de Lenguaje", meta: "5 / - / - / A / Lenguaje / Clase", color: "bg-[#2563EB]" }
        ] : [
          { id: "6A-math", title: "6A Clase de Matemática", meta: "6 / - / - / A / Matemática / Clase", color: "bg-[#F43F5E]" },
          { id: "6A-lang", title: "6A Clase de Lenguaje", meta: "6 / - / - / A / Lenguaje / Clase", color: "bg-[#2563EB]" }
        ];
        return `
          <div onclick="if(m3SimState.stuProfileMenuOpen){m3SimState.stuProfileMenuOpen=false; rerenderActiveClassroomSim();}"
               class="flex-1 min-h-full flex flex-col bg-white overflow-y-auto custom-scroll">
            <div class="px-5 py-2.5 border-b border-slate-200/80 flex items-center justify-between text-xs sticky top-0 bg-white z-20">
              <div class="flex items-center gap-2">
                <span class="w-6 h-6 rounded-md bg-[#0B0F17] text-white flex items-center justify-center"><svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z"/></svg></span>
                <span class="font-extrabold text-slate-900">Organización</span>
                <span class="text-slate-400">Gestión de Aula / <strong class="text-slate-800">Lista de Aula</strong></span>
              </div>
              ${stuAvatarMenuHTML}
            </div>

            <div class="max-w-2xl w-full mx-auto px-5 py-5 space-y-4">
              <div class="flex items-end justify-between">
                <div class="space-y-1">
                  <div class="text-xs font-semibold text-slate-500">${stuYear}</div>
                  <h4 class="text-xl font-extrabold text-slate-900 tracking-tight">${stuYear === '2025' ? 'mar, 2 de diciembre' : 'mié, 2 de diciembre'}</h4>
                </div>
                <img src="${MODULE_MASCOT_ART_MAP.M1}" alt="Mascota AIDT" class="w-16 h-16 object-contain">
              </div>

              <div class="flex items-center gap-5 border-b border-slate-200 text-xs font-bold">
                <span class="pb-2 border-b-2 border-slate-900 text-slate-900">Aulas con clases <span class="text-emerald-600 ml-0.5">${stuClasses.length}</span></span>
                <span class="pb-2 text-slate-400">Todo ${stuClasses.length}</span>
              </div>

              <div class="flex items-center gap-3">
                <select onchange="m3SimState.stuYear=this.value; rerenderActiveClassroomSim()" class="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-800 bg-white cursor-pointer outline-none focus:border-[#2563EB]">
                  <option value="2026" ${stuYear==='2026'?'selected':''}>2026</option>
                  <option value="2025" ${stuYear==='2025'?'selected':''}>2025</option>
                </select>
                <i class="fa-solid fa-bars-staggered text-slate-400 text-xs"></i>
              </div>

              <div class="space-y-3.5 pt-1">
                ${stuClasses.map(c => `
                  <div class="p-4 rounded-2xl border border-slate-200/90 hover:border-slate-300 bg-white flex items-center justify-between gap-4 shadow-2xs transition">
                    <div class="flex items-center gap-3.5 min-w-0">
                      <div class="w-11 h-11 rounded-xl ${c.color} text-white flex items-center justify-center text-base font-extrabold shrink-0 shadow-2xs">
                        <span class="leading-none text-[11px] font-mono">○=<br>×≡</span>
                      </div>
                      <div class="min-w-0">
                        <div class="text-sm font-extrabold text-slate-900 truncate">${c.title}</div>
                        <div class="text-[11px] text-slate-400 mt-1">${c.meta}</div>
                      </div>
                    </div>
                    <button type="button" onclick="m3SimState.stuClassId='${c.id}'; m3SimState.stuInListaAulas=false; m3SimState.stuView='lista_clases'; rerenderActiveClassroomSim()"
                            class="px-4 py-2 rounded-xl border border-slate-300 hover:border-slate-900 hover:bg-slate-900 hover:text-white text-slate-800 text-xs font-bold shrink-0 transition cursor-pointer">
                      Ir al aula &nbsp;›
                    </button>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        `;
      }

      const view = m3SimState.stuView || 'lista_clases';
      const sIdx = m3SimState.stuSlideIdx || 1;
      const teacherTasks = (m2SimState && Array.isArray(m2SimState.extraCreatedTasks)) ? m2SimState.extraCreatedTasks : [];
      const stuCollapsed = !!m3SimState.stuSidebarCollapsed;

      // Compute real-time student progress per subject/lesson!
      const ansPrefix = `${stuClassId}_L${m3SimState.stuLessonNum || 1}_`;
      const solvedCountForCurLesson = [1,2,3,4,5,6,7,8,9].filter(n => !!(m3SimState.stuShowResults || {})[`${ansPrefix}${n}`]).length;
      const curLessonPct = Math.round((solvedCountForCurLesson / 9) * 100);

      const stuTopNav = [
        { k: 'lista_clases', ic: 'fa-chalkboard', lbl: 'Lista de clases regulares' },
        { k: 'progreso', ic: 'fa-chart-line', lbl: 'Mi progreso' },
        { k: 'tareas', ic: 'fa-file-lines', lbl: 'Lista de tareas' }
      ];
      const stuLearnNav = [
        { k: 'autonomo', ic: 'fa-graduation-cap', lbl: 'Lista de Aprendizaje autón...' },
        { k: 'fallos', ic: 'fa-list-check', lbl: 'Libreta de fallos' }
      ];

      const stuSidebar = stuCollapsed ? `
        <div class="w-12 bg-[#F8F9FA] border-r border-slate-200 flex flex-col justify-between items-center py-2.5 shrink-0 select-none">
          <div class="space-y-2.5 flex flex-col items-center">
            <button type="button" onclick="m3SimState.stuSidebarCollapsed=false; rerenderActiveClassroomSim()" class="w-8 h-8 rounded-lg hover:bg-slate-200/70 text-slate-600 flex items-center justify-center text-xs cursor-pointer"><i class="fa-solid fa-angles-right"></i></button>
            ${stuTopNav.map(it => `
              <button type="button" onclick="m3SimState.stuView='${it.k}'; m3SimState.stuActiveAutoId=null; m3SimState.stuActiveFalloId=null; rerenderActiveClassroomSim()" title="${it.lbl}"
                      class="w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer ${view===it.k ? 'bg-slate-200/80 text-slate-900' : 'text-slate-500 hover:bg-slate-200/40'}">
                <i class="fa-solid ${it.ic} text-[11px]"></i>
              </button>
            `).join('')}
            <div class="w-6 h-px bg-slate-200"></div>
            ${stuLearnNav.map(it => `
              <button type="button" onclick="m3SimState.stuView='${it.k}'; m3SimState.stuActiveAutoId=null; m3SimState.stuActiveFalloId=null; rerenderActiveClassroomSim()" title="${it.lbl}"
                      class="w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer ${view===it.k ? 'bg-slate-200/80 text-slate-900' : 'text-slate-500 hover:bg-slate-200/40'}">
                <i class="fa-solid ${it.ic} text-[11px]"></i>
              </button>
            `).join('')}
          </div>
          <button type="button" onclick="m3SimState.stuInListaAulas=true; rerenderActiveClassroomSim()" title="Ir a Lista de Aulas" class="w-8 h-8 rounded-lg border border-slate-200 bg-white text-slate-600 flex items-center justify-center text-xs cursor-pointer"><i class="fa-solid fa-house"></i></button>
        </div>
      ` : `
        <div class="w-44 bg-[#F8F9FA] border-r border-slate-200 flex flex-col justify-between shrink-0 select-none text-[11px]">
          <div class="p-2.5 space-y-3">
            <div class="flex items-center justify-between px-1.5 py-1 relative">
              <button type="button" onclick="event.stopPropagation(); m3SimState.stuClassDropdownOpen=!m3SimState.stuClassDropdownOpen; rerenderActiveClassroomSim()"
                      class="flex items-center gap-1 font-extrabold text-slate-900 truncate cursor-pointer">
                <span class="truncate">${stuClassShort}</span>
                <i class="fa-solid fa-chevron-down text-[9px] text-slate-400"></i>
              </button>
              <button type="button" onclick="m3SimState.stuSidebarCollapsed=true; rerenderActiveClassroomSim()" class="text-slate-400 hover:text-slate-700 px-1 cursor-pointer">×</button>
              ${m3SimState.stuClassDropdownOpen ? `
                <div onclick="event.stopPropagation()" style="background-color:#FFFFFF;" class="absolute left-0 top-8 z-50 w-44 bg-white rounded-xl border border-slate-200 shadow-xl py-1 text-xs">
                  ${(stuYear === '2025' ? [
                    { id: '5A-math', label: '5A Clase de Matemática' },
                    { id: '5A-lang', label: '5A Clase de Lenguaje' }
                  ] : [
                    { id: '6A-math', label: '6A Clase de Matemática' },
                    { id: '6A-lang', label: '6A Clase de Lenguaje' }
                  ]).map(opt => `
                    <button type="button" onclick="m3SimState.stuClassId='${opt.id}'; m3SimState.stuClassDropdownOpen=false; rerenderActiveClassroomSim()"
                            class="w-full px-3 py-1.5 text-left cursor-pointer ${stuClassId===opt.id ? 'bg-slate-100 font-extrabold text-slate-900' : 'text-slate-700 hover:bg-slate-50'}">
                      ${opt.label}
                    </button>
                  `).join('')}
                </div>
              ` : ''}
            </div>

            <div class="space-y-0.5">
              <div class="px-2 text-[9.5px] font-semibold text-slate-400">Espacio de clase</div>
              ${stuTopNav.map(it => `
                <button type="button" onclick="m3SimState.stuView='${it.k}'; m3SimState.stuActiveAutoId=null; m3SimState.stuActiveFalloId=null; rerenderActiveClassroomSim()"
                        class="w-full px-2 py-1.5 rounded-lg text-left flex items-center gap-2 transition cursor-pointer ${view===it.k ? 'bg-slate-200/80 text-slate-900 font-bold' : 'text-slate-600 hover:bg-slate-200/40'}">
                  <i class="fa-solid ${it.ic} text-[10px] w-3.5 text-center ${view===it.k ? 'text-slate-900' : 'text-slate-400'}"></i>
                  <span class="truncate">${it.lbl}</span>
                </button>
              `).join('')}
            </div>

            <div class="space-y-0.5 pt-1">
              <div class="px-2 text-[9.5px] font-semibold text-slate-400">Mi aprendizaje</div>
              ${stuLearnNav.map(it => `
                <button type="button" onclick="m3SimState.stuView='${it.k}'; m3SimState.stuActiveAutoId=null; m3SimState.stuActiveFalloId=null; rerenderActiveClassroomSim()"
                        class="w-full px-2 py-1.5 rounded-lg text-left flex items-center gap-2 transition cursor-pointer ${view===it.k ? 'bg-slate-200/80 text-slate-900 font-bold' : 'text-slate-600 hover:bg-slate-200/40'}">
                  <i class="fa-solid ${it.ic} text-[10px] w-3.5 text-center ${view===it.k ? 'text-slate-900' : 'text-slate-400'}"></i>
                  <span class="truncate">${it.lbl}</span>
                </button>
              `).join('')}
            </div>
          </div>

          <div class="p-2.5 border-t border-slate-200 space-y-1.5">
            <button type="button" onclick="m3SimState.stuInListaAulas=true; rerenderActiveClassroomSim()"
                    class="w-full py-1.5 px-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-[10px] font-semibold text-slate-700 text-center cursor-pointer">
              <i class="fa-solid fa-house mr-1 text-[9px]"></i>Ir a Lista de Aulas
            </button>
            <div class="text-[8.5px] text-slate-400 text-center">© 2024 OOOO. All rights reserved</div>
          </div>
        </div>
      `;

      const topBar = (breadcrumbLabel) => `
        <div class="px-4 py-2 bg-white border-b border-slate-200 flex items-center justify-between text-[11px] shrink-0">
          <div class="flex items-center gap-2 min-w-0">
            <span class="px-2 py-0.5 rounded bg-emerald-50 text-[#059669] font-bold shrink-0">Estudiante</span>
            <span class="text-slate-400 truncate">${breadcrumbLabel}</span>
          </div>
          ${stuAvatarMenuHTML}
        </div>
      `;

      let mainStuBody = '';
      if (view === 'lista_clases') {
        const u1Open = m3SimState.stuUnit1Open !== false;
        const u2Open = m3SimState.stuUnit2Open !== false;
        const getLessonPct = (lNum) => {
          const cnt = [1,2,3,4,5,6,7,8,9].filter(n => !!(m3SimState.stuShowResults || {})[`${stuClassId}_L${lNum}_${n}`]).length;
          return `${Math.round((cnt / 9) * 100)}%`;
        };
        const rawU1Lessons = isStuMath ? [
          { key: 'u1l1', n: 1, t: '(1) 2.8.2.1 Comparemos la capacidad de recipientes', pct: getLessonPct(1) },
          { key: 'u1l2', n: 2, t: '(2) 2.8.2.2 Conozcamos el litro como unidad de medida', pct: getLessonPct(2) },
          { key: 'u2l1', n: 3, t: '(3) 2.9.1.1 El tiempo', pct: getLessonPct(3) },
          { key: 'u2l2', n: 4, t: '(4) 2.9.1.2 La hora', pct: getLessonPct(4) },
          { key: 'u1l5', n: 5, t: '(5) 2.9.1.3 Las horas del día', pct: getLessonPct(5) }
        ] : [
          { key: 'u1l1', n: 1, t: '(1) Construcción - Producto: Un texto instructivo', pct: getLessonPct(1) },
          { key: 'u1l2', n: 2, t: '(2) Las tablas de doble entrada', pct: getLessonPct(2) }
        ];
        const u2Title = isStuMath ? 'Unidad 5. Proporcionalidad' : 'Unidad 2. El mundo de la novela';
        const rawU2Lessons = isStuMath ? [
          { key: 'u2l1', n: 110, t: '(110) 6.5.1.7 Propiedad de las proporciones', pct: getLessonPct(110) },
          { key: 'u2l2', n: 111, t: '(111) 6.5.1.8 Proporciones con un dato desconocido', pct: getLessonPct(111) }
        ] : [
          { key: 'u2l1', n: 3, t: '(1) Lectura - Personajes y ambiente', pct: getLessonPct(3) },
          { key: 'u2l2', n: 4, t: '(2) Lectura - Narrador y punto de vista', pct: getLessonPct(4) }
        ];

        const syncWithTeacherVis = (currentSelectedModuleId === 'M2' || currentSelectedModuleId === 'M3');
        const u1Lessons = syncWithTeacherVis
          ? rawU1Lessons.filter(ls => (m2SimState.lessonVisibility[ls.key] || 'Privado') === 'En público')
          : rawU1Lessons;
        const u2Lessons = syncWithTeacherVis
          ? rawU2Lessons.filter(ls => (m2SimState.lessonVisibility[ls.key] || 'Privado') === 'En público')
          : rawU2Lessons;

        const bookPencilGraphic = `
          <svg viewBox="0 0 96 72" class="w-16 h-12 shrink-0" fill="none">
            <rect x="28" y="14" width="46" height="11" rx="3" fill="#E2E8F0"/>
            <rect x="33" y="17" width="38" height="5" rx="1.5" fill="#F8FAFC"/>
            <rect x="28" y="29" width="46" height="11" rx="3" fill="#E2E8F0"/>
            <rect x="33" y="32" width="38" height="5" rx="1.5" fill="#F8FAFC"/>
            <rect x="28" y="44" width="46" height="11" rx="3" fill="#E2E8F0"/>
            <rect x="33" y="47" width="38" height="5" rx="1.5" fill="#F8FAFC"/>
            <g transform="rotate(24 27 36)">
              <rect x="22" y="12" width="10" height="40" rx="2" fill="#CBD5E1"/>
              <polygon points="22,52 32,52 27,61" fill="#94A3B8"/>
            </g>
          </svg>
        `;

        mainStuBody = `
          <div class="flex flex-1 overflow-hidden">
            ${stuSidebar}
            <div id="m3StudentRightScrollArea" class="flex-1 flex flex-col bg-[#FBFBFD] overflow-y-auto custom-scroll">
              ${topBar('Espacio de clase / <strong class="text-slate-800">Lista de clases regulares</strong>')}
              <div class="p-4 sm:p-5 space-y-4">
                <div class="flex items-start justify-between gap-3">
                  <div>
                    <span class="px-2 py-0.5 rounded bg-blue-50 text-[#2563EB] text-[10px] font-bold">Clase</span>
                    <h4 class="text-lg font-extrabold text-slate-900 mt-1">${stuClassName}</h4>
                    <div class="text-[11px] text-slate-400">Sin introducción de clase</div>
                  </div>
                  <div class="w-28 h-16 rounded-xl border border-slate-200 bg-white flex items-center justify-center shrink-0 overflow-hidden">
                    ${m2SimState.classCoverPreviewDataUrl
                      ? `<img src="${m2SimState.classCoverPreviewDataUrl}" alt="Portada" class="w-full h-full object-cover">`
                      : bookPencilGraphic}
                  </div>
                </div>

                ${u1Lessons.length > 0 ? `
                  <div class="rounded-2xl border border-slate-200 bg-white divide-y divide-slate-100 text-xs overflow-hidden">
                    <button type="button" onclick="m3SimState.stuUnit1Open=!${u1Open}; rerenderActiveClassroomSim()"
                            class="w-full p-3 bg-slate-50/70 hover:bg-slate-100/70 flex items-center justify-between text-left transition cursor-pointer">
                      <div>
                        <div class="text-[10px] text-slate-400">📖 01</div>
                        <div class="font-extrabold text-slate-900">Repaso</div>
                      </div>
                      <i class="fa-solid fa-chevron-${u1Open ? 'up' : 'down'} text-slate-400 text-[10px]"></i>
                    </button>
                    ${u1Open ? u1Lessons.map(ls => `
                      <div onclick="m3SimState.stuLessonNum=${ls.n}; m3SimState.stuSlideIdx=1; m3SimState.stuView='aprender'; rerenderActiveClassroomSim()"
                           class="p-3 hover:bg-blue-50/50 flex items-center justify-between gap-3 cursor-pointer transition">
                        <div class="space-y-1 min-w-0">
                          <div class="flex items-center gap-1.5">
                            <span class="w-4 h-4 rounded bg-purple-100 text-purple-600 flex items-center justify-center text-[9px]"><i class="fa-solid fa-cube"></i></span>
                            <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0] text-[9.5px] font-bold"><i class="fa-solid fa-lock-open text-[8px]"></i>En público</span>
                          </div>
                          <div class="font-bold text-slate-900 hover:text-[#2563EB] truncate">${ls.t}</div>
                        </div>
                        <div class="flex items-center gap-2 shrink-0">
                          <div class="w-12 h-1.5 rounded-full bg-slate-100 overflow-hidden"><div class="h-full bg-emerald-500" style="width:${ls.pct}"></div></div>
                          <span class="font-mono text-[10px] text-slate-400">${ls.pct}</span>
                        </div>
                      </div>
                    `).join('') : ''}
                  </div>
                ` : ''}

                ${u2Lessons.length > 0 ? `
                  <div class="rounded-2xl border border-slate-200 bg-white divide-y divide-slate-100 text-xs overflow-hidden">
                    <button type="button" onclick="m3SimState.stuUnit2Open=!${u2Open}; rerenderActiveClassroomSim()"
                            class="w-full p-3 bg-slate-50/70 hover:bg-slate-100/70 flex items-center justify-between text-left transition cursor-pointer">
                      <div>
                        <div class="text-[10px] text-slate-400">📖 02</div>
                        <div class="font-extrabold text-slate-900">${u2Title}</div>
                      </div>
                      <i class="fa-solid fa-chevron-${u2Open ? 'up' : 'down'} text-slate-400 text-[10px]"></i>
                    </button>
                    ${u2Open ? u2Lessons.map(ls => `
                      <div onclick="m3SimState.stuLessonNum=${ls.n}; m3SimState.stuSlideIdx=1; m3SimState.stuView='aprender'; rerenderActiveClassroomSim()"
                           class="p-3 hover:bg-blue-50/50 flex items-center justify-between gap-3 cursor-pointer transition">
                        <div class="space-y-1 min-w-0">
                          <div class="flex items-center gap-1.5">
                            <span class="w-4 h-4 rounded bg-purple-100 text-purple-600 flex items-center justify-center text-[9px]"><i class="fa-solid fa-cube"></i></span>
                            <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0] text-[9.5px] font-bold"><i class="fa-solid fa-lock-open text-[8px]"></i>En público</span>
                          </div>
                          <div class="font-bold text-slate-900 hover:text-[#2563EB] truncate">${ls.t}</div>
                        </div>
                        <div class="flex items-center gap-2 shrink-0">
                          <div class="w-12 h-1.5 rounded-full bg-slate-100 overflow-hidden"><div class="h-full bg-emerald-500" style="width:${ls.pct}"></div></div>
                          <span class="font-mono text-[10px] text-slate-400">${ls.pct}</span>
                        </div>
                      </div>
                    `).join('') : ''}
                  </div>
                ` : ''}

                ${(u1Lessons.length === 0 && u2Lessons.length === 0) ? `
                  <div class="rounded-2xl border border-slate-200 bg-white p-8 text-center space-y-2">
                    <div class="w-10 h-10 rounded-full bg-slate-100 text-slate-400 mx-auto flex items-center justify-center text-sm">
                      <i class="fa-solid fa-lock"></i>
                    </div>
                    <div class="text-xs font-bold text-slate-700">No hay clases públicas disponibles</div>
                    <div class="text-[11px] text-slate-400">Cuando el docente publique una clase en «En público», aparecerá aquí automáticamente.</div>
                  </div>
                ` : ''}
              </div>
            </div>
          </div>
        `;
      } else if (view === 'aprender') {
        const activeAuto = m3SimState.stuAutoCards.find(c => c.id === m3SimState.stuActiveAutoId);
        const activeFallo = m3SimState.stuFallosCards.find(c => c.id === m3SimState.stuActiveFalloId);
        const allowedSlides = activeAuto ? activeAuto.slides : (activeFallo ? activeFallo.wrongSlides : [1, 2, 3, 4, 5, 6, 7, 8, 9]);
        const isAiReportSlide = (sIdx === 100);
        const curS = isAiReportSlide ? 100 : (allowedSlides.includes(sIdx) ? sIdx : allowedSlides[0]);
        const lNum = m3SimState.stuLessonNum || 1;
        const stateKey = `${stuClassId}_L${lNum}_${curS}`;
        const pickedAns = (m3SimState.stuSelectedAnswers || {})[stateKey] || null;
        const isResultShown = !!(m3SimState.stuShowResults || {})[stateKey];
        const drawerOpen = m3SimState.stuAprenderDrawerOpen !== false;

        const rawAllLessonsForClass = isStuMath ? [
          { visKey: 'u1l1', n: 1, title: '(1) 2.8.2.1 Comparemos la capacidad de recipientes', unit: 'Repaso' },
          { visKey: 'u1l2', n: 2, title: '(2) 2.8.2.2 Conozcamos el litro como unidad de medida', unit: 'Repaso' },
          { visKey: 'u2l1', n: 3, title: '(3) 2.9.1.1 El tiempo', unit: 'Repaso' },
          { visKey: 'u2l2', n: 4, title: '(4) 2.9.1.2 La hora', unit: 'Repaso' },
          { visKey: 'u1l5', n: 5, title: '(5) 2.9.1.3 Las horas del día', unit: 'Repaso' }
        ] : [
          { visKey: 'u1l1', n: 1, title: '(1) Construcción - Producto: Un texto instructivo', unit: 'Repaso' },
          { visKey: 'u1l2', n: 2, title: '(2) Las tablas de doble entrada', unit: 'Repaso' },
          { visKey: 'u2l1', n: 3, title: '(1) Lectura - Personajes y ambiente', unit: 'Unidad 2. El mundo de la novela' },
          { visKey: 'u2l2', n: 4, title: '(2) Lectura - Narrador y punto de vista', unit: 'Unidad 2. El mundo de la novela' }
        ];
        const syncAprenderVis = (currentSelectedModuleId === 'M2' || currentSelectedModuleId === 'M3');
        const filteredAprenderLessons = syncAprenderVis
          ? rawAllLessonsForClass.filter(x => (m2SimState.lessonVisibility[x.visKey] || 'Privado') === 'En público')
          : rawAllLessonsForClass;
        const allLessonsForClass = filteredAprenderLessons.length > 0 ? filteredAprenderLessons : rawAllLessonsForClass;
        const curLessonObj = allLessonsForClass.find(x => x.n === lNum) || allLessonsForClass[0];
        const curLessonPos = Math.max(1, allLessonsForClass.findIndex(x => x.n === curLessonObj.n) + 1);

        const totalSecAll = Object.values(m3SimState.stuSlideTimers || {}).reduce((acc, v) => acc + Number(v || 0), 0);
        const totalMinStr = `${Math.floor(totalSecAll / 60)} min ${totalSecAll % 60} s`;
        const knowledgeTagBySlide = isStuMath ? {
          1: 'Qué recipiente c...', 2: 'Qué recipiente c...', 3: 'Medir la capacid...',
          4: 'Medir la capacid...', 5: 'Qué recipiente c...', 6: 'Qué recipiente c...',
          7: 'Medir la capacid...', 8: 'Qué recipiente c...', 9: 'Medir la capacid...'
        } : {
          1: 'Tablas de doble...', 2: 'Filas y columnas', 3: 'Celdas y datos',
          4: 'Leer una tabla', 5: 'Leer una tabla', 6: 'Filas y columnas',
          7: 'Celdas y datos', 8: 'Leer una tabla', 9: 'Tablas de doble...'
        };

        const mathCorrectMap = { 1: 'B', 2: 'A', 3: 'A', 4: 'B', 5: 'B', 6: 'A', 7: 'B', 8: 'A', 9: 'A' };
        const langCorrectMap = { 1: 'C', 2: 'A', 3: 'B', 4: 'B', 5: 'C', 6: 'B', 7: 'D', 8: 'C', 9: 'B' };
        const getSlideStatusIcon = (num) => {
          const sk = `${stuClassId}_L${lNum}_${num}`;
          const done = !!(m3SimState.stuShowResults || {})[sk];
          if (!done) return `<span class="w-3 h-3 rounded-full border border-dashed border-slate-300 shrink-0"></span>`;
          const ans = (m3SimState.stuSelectedAnswers || {})[sk];
          const exp = isStuMath ? mathCorrectMap[num] : langCorrectMap[num];
          if (num === 2 && !isStuMath) return `<span class="text-[#10B981] font-extrabold text-[10px] w-3 text-center shrink-0">✓</span>`;
          return ans === exp
            ? `<span class="text-[#2563EB] font-extrabold text-[10px] w-3 text-center shrink-0">○</span>`
            : `<span class="text-rose-500 font-extrabold text-[10px] w-3 text-center shrink-0">×</span>`;
        };

        mainStuBody = `
          <div class="flex flex-col flex-1 h-full bg-white overflow-hidden relative">
            <!-- Top Aprender Bar -->
            <div class="px-3.5 py-2 bg-[#F8FAFC] border-b border-slate-200 flex items-center justify-between text-[11px] shrink-0">
              <div class="flex items-center gap-2 min-w-0">
                <button type="button" onclick="m3SimState.stuView='lista_clases'; m3SimState.stuActiveAutoId=null; m3SimState.stuActiveFalloId=null; rerenderActiveClassroomSim()"
                        class="px-2.5 py-1 rounded-lg bg-slate-200/70 hover:bg-slate-200 text-slate-700 font-semibold flex items-center gap-1 cursor-pointer shrink-0">
                  <span>‹ Lista de clases regulares</span>
                </button>
                <span class="font-extrabold text-slate-900">Aprender</span>
                <span class="text-slate-600 truncate hidden sm:inline">${stuSubjectFull}</span>
              </div>
              ${stuAvatarMenuHTML}
            </div>

            <div class="flex flex-1 overflow-hidden relative">
              <!-- Collapsible Left Slide Drawer with Functional "Lista de clases: X / Y" selector -->
              ${drawerOpen ? `
                <div class="w-52 border-r border-slate-200 p-2.5 bg-white overflow-y-auto custom-scroll space-y-2 text-[10.5px] shrink-0 relative">
                  <div class="flex items-center justify-between text-slate-500 border-b border-slate-100 pb-1.5 relative">
                    <button type="button" onclick="event.stopPropagation(); m3SimState.stuLessonSwitcherOpen=!m3SimState.stuLessonSwitcherOpen; rerenderActiveClassroomSim()"
                            class="px-2 py-0.5 rounded-full border border-slate-200 hover:border-slate-400 text-[9.5px] font-bold text-slate-700 flex items-center gap-1 cursor-pointer">
                      <i class="fa-solid fa-list"></i>
                      <span>Lista de clases: ${curLessonPos} / ${allLessonsForClass.length}</span>
                      <i class="fa-solid fa-chevron-down text-[8px]"></i>
                    </button>
                    <button type="button" onclick="m3SimState.stuAprenderDrawerOpen=false; rerenderActiveClassroomSim()" title="Ocultar panel" class="text-slate-400 hover:text-slate-800 px-1 cursor-pointer">×</button>

                    ${m3SimState.stuLessonSwitcherOpen ? `
                      <div onclick="event.stopPropagation()" style="background-color:#FFFFFF;" class="absolute left-0 top-7 z-50 w-56 bg-white rounded-xl border border-slate-200 shadow-2xl p-1.5 space-y-1 text-xs">
                        ${allLessonsForClass.map(item => `
                          <button type="button" onclick="m3SimState.stuLessonNum=${item.n}; m3SimState.stuSlideIdx=1; m3SimState.stuLessonSwitcherOpen=false; rerenderActiveClassroomSim()"
                                  class="w-full px-2.5 py-2 rounded-lg text-left transition cursor-pointer ${item.n===curLessonObj.n ? 'bg-blue-50 text-[#2563EB] font-extrabold' : 'hover:bg-slate-50 text-slate-700 font-semibold'}">
                            <div class="text-[9.5px] text-slate-400">${item.unit}</div>
                            <div class="truncate">${item.title}</div>
                          </button>
                        `).join('')}
                      </div>
                    ` : ''}
                  </div>
                  <div class="space-y-1">
                    <div class="flex items-center gap-1.5 text-[9.5px]">
                      <span class="w-4 h-4 rounded bg-purple-100 text-purple-600 flex items-center justify-center"><i class="fa-solid fa-cube text-[8px]"></i></span>
                      <span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 font-bold"><i class="fa-solid fa-lock-open text-[8px]"></i>En público</span>
                    </div>
                    <div class="font-extrabold text-slate-900 text-[11px] leading-snug">${curLessonObj.title}</div>
                    <div class="text-[9.5px] text-slate-400">${curLessonObj.unit}</div>
                    <div class="flex items-center gap-2 pt-0.5">
                      <div class="flex-1 h-1.5 rounded-full bg-slate-100 overflow-hidden"><div class="h-full bg-emerald-500 transition-all" style="width:${curLessonPct}%"></div></div>
                      <span class="font-mono font-bold text-slate-700 text-[9.5px]">${curLessonPct}%</span>
                    </div>
                  </div>
                  <div class="p-2 rounded-xl border border-slate-200 bg-white space-y-1">
                    <div class="text-[9.5px] text-slate-400">Calificación individual</div>
                    <div class="font-extrabold text-slate-900 pb-0.5">Repaso y anticipación</div>
                    ${allowedSlides.map(num => `
                      <button type="button" onclick="selectM3StudentSlide(${num})"
                              class="w-full px-2 py-1 rounded-lg flex items-center gap-1.5 text-left transition cursor-pointer ${curS===num ? 'bg-blue-50/90 font-bold text-slate-900' : 'text-slate-600 hover:bg-slate-50'}">
                        ${getSlideStatusIcon(num)}
                        <span id="m3StuTimer_${num}" class="font-mono text-[9.5px] text-slate-400">${formatM3Timer(m3SimState.stuSlideTimers[num] || 0)}</span>
                        <span>· T${num}</span>
                      </button>
                    `).join('')}
                    <button type="button" onclick="selectM3StudentSlide(100)"
                            class="w-full px-2 py-1 rounded-lg flex items-center gap-1.5 text-left transition cursor-pointer ${curS===100 ? 'bg-blue-50/90 font-bold text-slate-900' : 'text-slate-500 hover:bg-slate-50'}">
                      <span class="w-3 h-3 rounded-full border border-dashed border-slate-300 shrink-0"></span>
                      <span class="font-mono text-[9.5px] text-slate-400">00:00</span>
                      <span class="truncate">· Informe de aprendizaje con IA</span>
                    </button>
                  </div>
                </div>
              ` : ''}

              <!-- Center Interactive Canvas -->
              <div class="flex-1 p-3 flex flex-col justify-between overflow-y-auto custom-scroll relative bg-white">
                <!-- Canvas Top Utility Icons -->
                <div class="flex items-center justify-between gap-2 shrink-0">
                  <button type="button" onclick="m3SimState.stuAprenderDrawerOpen=!${drawerOpen}; rerenderActiveClassroomSim()" title="Alternar índice de actividades"
                          class="w-7 h-7 rounded-lg border ${drawerOpen ? 'border-emerald-300 bg-emerald-50 text-emerald-700' : 'border-slate-200 bg-white text-slate-600'} flex items-center justify-center text-xs cursor-pointer">
                    <i class="fa-solid fa-layer-group"></i>
                  </button>
                  <div class="flex items-center gap-1.5">
                    <button type="button" onclick="m3SimState.stuWhiteboardOpen=!m3SimState.stuWhiteboardOpen; rerenderActiveClassroomSim()" title="Pizarra de escritura"
                            class="w-7 h-7 rounded-lg border ${m3SimState.stuWhiteboardOpen ? 'border-emerald-400 bg-emerald-50 text-emerald-700' : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'} flex items-center justify-center text-xs cursor-pointer">
                      <i class="fa-solid fa-pen"></i>
                    </button>
                    <button type="button" onclick="m3SimState.stuRefOpen=!m3SimState.stuRefOpen; rerenderActiveClassroomSim()" title="Material de referencia"
                            class="w-7 h-7 rounded-lg border ${m3SimState.stuRefOpen ? 'border-emerald-400 bg-emerald-50 text-emerald-700' : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'} flex items-center justify-center text-xs cursor-pointer">
                      <i class="fa-solid fa-puzzle-piece"></i>
                    </button>
                  </div>
                </div>

                ${curS === 100 ? `
                  <div class="max-w-xl w-full mx-auto py-3 space-y-4 text-xs">
                    <div class="space-y-1">
                      <span class="px-2 py-0.5 rounded bg-purple-100 text-purple-700 text-[10px] font-bold">Informe de aprendizaje IA</span>
                      <h4 class="text-base font-extrabold text-slate-900">Repaso y anticipación</h4>
                    </div>

                    <div class="p-4 rounded-2xl border border-purple-200 bg-[#FAF8FF] space-y-2.5">
                      <div class="font-extrabold text-slate-900">Asistencia del tutor IA</div>
                      <p class="text-[11px] text-slate-600 leading-relaxed">
                        <strong>Carlos Hernández Aguilar:</strong> llevas <strong>${solvedCountForCurLesson} de 9</strong> actividades completadas en esta lección.
                      </p>
                      <div class="grid grid-cols-2 gap-2 pt-1">
                        <button type="button" onclick="m3SimState.stuView='autonomo'; rerenderActiveClassroomSim()"
                                class="py-1.5 px-3 rounded-lg bg-[#2563EB] hover:bg-blue-600 text-white font-bold text-[11px] cursor-pointer">Recomendar</button>
                        <button type="button" onclick="m3SimState.stuView='fallos'; rerenderActiveClassroomSim()"
                                class="py-1.5 px-3 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-[11px] cursor-pointer">Enviar respuestas incorrectas</button>
                      </div>
                    </div>

                    <div class="space-y-2">
                      <div class="font-extrabold text-slate-900">Información del resumen</div>
                      <div class="grid grid-cols-3 gap-2.5">
                        <div class="p-3 rounded-xl border border-slate-200 bg-white space-y-1">
                          <div class="text-[10px] text-slate-500">Actividades de aprendizaje</div>
                          <div class="text-base font-extrabold text-slate-900">${solvedCountForCurLesson} <span class="text-[10px] font-normal text-slate-500">completadas</span></div>
                        </div>
                        <div class="p-3 rounded-xl border border-slate-200 bg-white space-y-1">
                          <div class="text-[10px] text-slate-500">Progreso de la lección</div>
                          <div class="text-base font-extrabold text-emerald-600">${curLessonPct}%</div>
                        </div>
                        <div class="p-3 rounded-xl border border-slate-200 bg-white space-y-1">
                          <div class="text-[10px] text-slate-500">Tiempo total de aprendizaje</div>
                          <div class="text-sm font-extrabold text-slate-900">${totalMinStr}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                ` : `
                  <!-- Floating Whiteboard Palette Toolbar -->
                  ${m3SimState.stuWhiteboardOpen ? `
                    <div class="mx-auto my-1 px-3 py-1.5 rounded-2xl bg-white border border-slate-200 shadow-lg flex flex-wrap items-center gap-1.5 text-[11px] z-20">
                      <button type="button" onclick="m3SimState.stuWbTool='hand'; rerenderActiveClassroomSim()" title="Mover todo"
                              class="px-1.5 py-1 rounded-lg ${(m3SimState.stuWbTool||'pencil')==='hand' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'} cursor-pointer">
                        <i class="fa-regular fa-hand"></i><sup class="text-[8px] ml-0.5">1</sup>
                      </button>
                      <button type="button" onclick="m3SimState.stuWbTool='pointer'; rerenderActiveClassroomSim()" title="Cursor normal"
                              class="px-1.5 py-1 rounded-lg ${(m3SimState.stuWbTool||'pencil')==='pointer' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'} cursor-pointer">
                        <i class="fa-solid fa-arrow-pointer"></i><sup class="text-[8px] ml-0.5">2</sup>
                      </button>
                      <button type="button" onclick="m3SimState.stuWbTool='pencil'; rerenderActiveClassroomSim()" title="Lápiz (escritura libre)"
                              class="px-1.5 py-1 rounded-lg ${(m3SimState.stuWbTool||'pencil')==='pencil' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'} cursor-pointer">
                        <i class="fa-solid fa-pencil"></i><sup class="text-[8px] ml-0.5">3</sup>
                      </button>
                      <button type="button" onclick="m3SimState.stuWbTool='eraser'; rerenderActiveClassroomSim()" title="Borrador por trazo"
                              class="px-1.5 py-1 rounded-lg ${(m3SimState.stuWbTool||'pencil')==='eraser' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'} cursor-pointer">
                        <i class="fa-solid fa-eraser"></i><sup class="text-[8px] ml-0.5">4</sup>
                      </button>
                      <button type="button" onclick="m3SimState.stuWbTool='text'; rerenderActiveClassroomSim()" title="Escribir texto donde hagas clic"
                              class="px-1.5 py-1 rounded-lg ${(m3SimState.stuWbTool||'pencil')==='text' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'} cursor-pointer font-serif font-extrabold">
                        <span>T</span><sup class="text-[8px] ml-0.5 font-sans">5</sup>
                      </button>
                      <button type="button" onclick="m3SimState.stuWbTool='line'; rerenderActiveClassroomSim()" title="Línea recta"
                              class="px-1.5 py-1 rounded-lg ${(m3SimState.stuWbTool||'pencil')==='line' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'} cursor-pointer">
                        <i class="fa-solid fa-slash"></i><sup class="text-[8px] ml-0.5">6</sup>
                      </button>
                      <label title="Subir imagen" class="px-1.5 py-1 rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer flex items-center">
                        <input type="file" accept="image/*" onchange="handleM3WbImageUpload(this)" class="hidden">
                        <i class="fa-regular fa-image"></i><sup class="text-[8px] ml-0.5">7</sup>
                      </label>
                      <div class="h-3.5 w-px bg-slate-200"></div>
                      ${['#0F172A','#6366F1','#3B82F6','#10B981','#EF4444','#F59E0B','#EC4899'].map(c => `
                        <button type="button" onclick="m3SimState.stuWbColor='${c}'; rerenderActiveClassroomSim()"
                                class="w-3.5 h-3.5 rounded-full cursor-pointer ${(m3SimState.stuWbColor||'#EF4444')===c ? 'ring-2 ring-offset-1 ring-slate-900' : ''}" style="background:${c};"></button>
                      `).join('')}
                      <button type="button" onclick="clearM3StudentWhiteboard()" title="Limpiar pizarra" class="px-2 py-0.5 rounded bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-600 font-bold text-[10px] cursor-pointer">Limpiar</button>
                    </div>
                  ` : ''}

                  <!-- Slide Content with Interactive Drawing Canvas Overlay -->
                  <div id="m3StudentSlideStage" class="pt-1 pb-2 mb-auto relative overflow-hidden ${m3SimState.stuWhiteboardOpen ? 'rounded-2xl border-2 border-[#3B82F6] p-2.5' : ''}" style="${m3SimState.stuWbGrid ? 'background-image:radial-gradient(#CBD5E1 1px, transparent 1px); background-size:14px 14px;' : ''}">
                    ${isStuMath
                      ? renderMathCapacitySlideHTML(lNum <= 2 ? lNum : 1, curS, true, pickedAns, isResultShown, 'selectM3StudentAnswer')
                      : renderSharedLanguageSlideHTML(lNum, curS, true, pickedAns, isResultShown, 'selectM3StudentAnswer')}
                    ${m3SimState.stuWhiteboardOpen ? `
                      <canvas id="m3StudentWhiteboardCanvas"
                              class="absolute inset-0 w-full h-full z-10 ${m3SimState.stuWbTool==='pointer' ? 'pointer-events-none' : (m3SimState.stuWbTool==='hand' ? 'cursor-grab active:cursor-grabbing' : (m3SimState.stuWbTool==='text' ? 'cursor-text' : 'cursor-crosshair'))}"></canvas>
                    ` : ''}
                  </div>

                  <!-- Bottom Whiteboard Controls when Pizarra ON -->
                  ${m3SimState.stuWhiteboardOpen ? `
                    <div class="mx-auto mb-1.5 px-3 py-1 rounded-xl bg-white border border-slate-200 shadow-sm flex items-center gap-3 text-[10px] z-20">
                      <span class="text-[#2563EB] font-bold"><i class="fa-solid fa-pen-nib mr-1"></i>Escritura a mano</span>
                      <button type="button" onclick="m3SimState.stuWbGrid=!m3SimState.stuWbGrid; rerenderActiveClassroomSim()" class="text-slate-600 font-semibold cursor-pointer">
                        Cuadrícula: <strong>${m3SimState.stuWbGrid ? 'ON' : 'OFF'}</strong>
                      </button>
                      <button type="button" onclick="m3SimState.stuWhiteboardOpen=false; rerenderActiveClassroomSim()" class="px-2.5 py-0.5 rounded bg-slate-900 text-white font-bold cursor-pointer">Listo</button>
                    </div>
                  ` : ''}
                `}

                <!-- Floating Tutor AI Button -->
                <div class="flex justify-end pb-1">
                  <button type="button" onclick="m3SimState.stuTutorAiOpen=!m3SimState.stuTutorAiOpen; rerenderActiveClassroomSim()"
                          class="px-3 py-1.5 rounded-full bg-white border border-slate-200 shadow-md hover:border-[#2563EB] text-[10.5px] font-bold text-slate-800 flex items-center gap-1.5 cursor-pointer">
                    <span class="w-4 h-4 rounded-full bg-[#2563EB] text-white flex items-center justify-center text-[8px]"><i class="fa-solid fa-robot"></i></span>
                    <span>Tutor AI</span>
                  </button>
                </div>

                ${m3SimState.stuTutorAiOpen ? `
                  <div style="background-color:#FFFFFF;" class="absolute bottom-14 right-3 z-30 w-64 p-3 rounded-2xl bg-white border border-blue-200 shadow-xl text-[11px] space-y-1.5">
                    <div class="flex items-center justify-between font-extrabold text-[#2563EB]">
                      <span><i class="fa-solid fa-robot mr-1"></i>Tutor AI</span>
                      <button type="button" onclick="m3SimState.stuTutorAiOpen=false; rerenderActiveClassroomSim()" class="text-slate-400 cursor-pointer">×</button>
                    </div>
                    <p class="text-slate-600 leading-snug">${isStuMath ? 'Cuenta cuántos recipientes pequeños llenan cada objeto y compara cuál tiene mayor cantidad.' : 'Ubica la fila y la columna correspondientes en la tabla de doble entrada para encontrar el dato.'}</p>
                  </div>
                ` : ''}

                <!-- Bottom Navigation Bar -->
                <div class="pt-2 border-t border-slate-100 flex items-center justify-between text-[10.5px] shrink-0">
                  <div class="flex items-center gap-2 text-slate-500">
                    <button type="button" onclick="if(${curS}===100){selectM3StudentSlide(allowedSlides[allowedSlides.length-1]);}else{const pos=allowedSlides.indexOf(${curS}); if(pos>0) selectM3StudentSlide(allowedSlides[pos-1]);}" class="hover:text-slate-900 cursor-pointer">‹</button>
                    <span class="font-mono font-bold text-slate-700">${curS === 100 ? '10 / 10' : `${curS} / 10`}</span>
                    <button type="button" onclick="const pos=allowedSlides.indexOf(${curS}); if(pos>=0 && pos<allowedSlides.length-1){selectM3StudentSlide(allowedSlides[pos+1]);}else{selectM3StudentSlide(100);}" class="hover:text-slate-900 cursor-pointer">›</button>
                  </div>
                  ${curS === 100 ? `<span></span>` : `
                    <button type="button" ${(pickedAns || curS === 2) ? '' : 'disabled'} onclick="revealM3StudentResult()"
                            class="px-4 py-1.5 rounded-lg font-bold transition ${(pickedAns || curS === 2) ? 'bg-[#0F172A] hover:bg-[#2563EB] text-white cursor-pointer' : 'bg-slate-300 text-white cursor-not-allowed'}">
                      Ver resultados
                    </button>
                  `}
                  <span class="w-8"></span>
                </div>
              </div>

              <!-- Right-Hand Material de referencia Drawer -->
              ${m3SimState.stuRefOpen ? `
                <div class="w-48 border-l border-slate-200 bg-white p-3 flex flex-col justify-between shrink-0 text-xs">
                  <div class="flex items-center justify-between border-b border-slate-100 pb-2">
                    <span class="font-extrabold text-slate-900">Material de referencia</span>
                    <button type="button" onclick="m3SimState.stuRefOpen=false; rerenderActiveClassroomSim()" class="text-slate-400 hover:text-slate-800 cursor-pointer">×</button>
                  </div>
                  <div class="my-auto text-center space-y-2 py-6">
                    <div class="w-10 h-10 rounded-full bg-slate-100 text-slate-400 mx-auto flex items-center justify-center"><i class="fa-solid fa-magnifying-glass"></i></div>
                    <div class="text-[10.5px] text-slate-400">No se han añadido materiales de referencia.</div>
                  </div>
                  <span></span>
                </div>
              ` : ''}
            </div>
          </div>
        `;
      } else if (view === 'progreso') {
        const stuKFilter = m3SimState.stuKnowledgeFilter || 'Adquisición completada';
        const stuUnitSel = m3SimState.stuUnitSelected || 'Repaso';
        const stuL1Open = m3SimState.stuProgL1Open !== false;
        const stuL2Open = !!m3SimState.stuProgL2Open;
        const stuChartMet = m3SimState.stuChartMetric || 'Clases completadas';
        const stuResTab = m3SimState.stuResultsTab || 'etapa';
        const stuOnlyAcc = !!m3SimState.stuOnlyAccuracyToggle;
        const stuZoom = m3SimState.stuMapZoom || 100;
        const linePts = stuChartMet === 'Aciertos %' ? [86, 60, 50, 67, 33, 50, 50] : [92, 88, 33, 83, 45, 75, 30];

        const stageResultsRows = [
          { n: 1, stage: 'Práctica', unitPath: isStuMath ? 'Repaso / (1) 2.8.2.1 Comparemos la capacidad de recipientes' : 'Repaso / (1) Construcción - Producto', content: 'Problemas 8 / Actividades 4', fin: 92, acc: 86, tags: [isStuMath ? 'Capacidad' : 'Construc...'] },
          { n: 2, stage: 'Repaso y anticipación', unitPath: isStuMath ? 'Repaso / (1) 2.8.2.1 Comparemos la capacidad de recipientes' : 'Repaso / (1) Construcción - Producto: Un', content: 'Problemas 6 / Actividades 2', fin: 88, acc: 60, tags: [isStuMath ? 'Capacidad' : 'Construc...'] },
          { n: 3, stage: 'Práctica', unitPath: isStuMath ? 'Repaso / (2) 2.8.2.2 Conozcamos el litro como unidad de medida' : 'Repaso / (2) Las tablas de doble entrada', content: 'Problemas 8 / Actividades 4', fin: 33, acc: 50, tags: [isStuMath ? 'El litro' : 'Las tabla...', 'Medida'] },
          { n: 4, stage: 'Práctica', unitPath: isStuMath ? 'Unidad 5. Proporcionalidad / (110) Propiedad de proporciones' : 'Unidad 2. El mundo de la novela / (1) Lect...', content: 'Problemas 7 / Actividades 5', fin: 83, acc: 67, tags: [isStuMath ? 'Proporción' : 'Lectura ...'] },
          { n: 5, stage: 'Repaso y anticipación', unitPath: isStuMath ? 'Unidad 5. Proporcionalidad / (110) Propiedad de proporciones' : 'Unidad 2. El mundo de la novela / (1) Lect...', content: 'Problemas 9 / Actividades 2', fin: 45, acc: 33, tags: [isStuMath ? 'Proporción' : 'Lectura ...'] },
          { n: 6, stage: 'Práctica', unitPath: isStuMath ? 'Unidad 5. Proporcionalidad / (111) Proporciones dato desconocido' : 'Unidad 2. El mundo de la novela / (2) Lect...', content: 'Problemas 7 / Actividades 5', fin: 75, acc: 50, tags: [isStuMath ? 'Proporción' : 'Lectura ...'] },
          { n: 7, stage: 'Repaso y anticipación', unitPath: isStuMath ? 'Unidad 5. Proporcionalidad / (111) Proporciones dato desconocido' : 'Unidad 2. El mundo de la novela / (2) Lect...', content: 'Problemas 6 / Actividades 4', fin: 30, acc: 50, tags: [isStuMath ? 'Proporción' : 'Lectura ...'] }
        ];
        const sectionResultsRows = [
          { n: 1, title: isStuMath ? '(1) 2.8.2.1 Comparemos la capacidad de recipientes' : '(1) Construcción - Producto: Un texto instructivo', unitPath: 'Repaso', content: 'Problemas 14 / Actividades 6', fin: 90, acc: 75, tags: [isStuMath ? 'Capacidad' : 'Construc...'] },
          { n: 2, title: isStuMath ? '(2) 2.8.2.2 Conozcamos el litro como unidad de medida' : '(2) Las tablas de doble entrada', unitPath: 'Repaso', content: 'Problemas 14 / Actividades 8', fin: 18, acc: 50, tags: [isStuMath ? 'El litro' : 'Las tabla...'] },
          { n: 3, title: isStuMath ? '(110) 6.5.1.7 Propiedad de las proporciones' : '(1) Lectura - Personajes y ambiente', unitPath: isStuMath ? 'Unidad 5. Proporcionalidad' : 'Unidad 2. El mundo de la novela', content: 'Problemas 16 / Actividades 7', fin: 65, acc: 56, tags: [isStuMath ? 'Proporción' : 'Lectura ...'] },
          { n: 4, title: isStuMath ? '(111) 6.5.1.8 Proporciones con un dato desconocido' : '(2) Lectura - Narrador y punto de vista', unitPath: isStuMath ? 'Unidad 5. Proporcionalidad' : 'Unidad 2. El mundo de la novela', content: 'Problemas 13 / Actividades 9', fin: 55, acc: 50, tags: [isStuMath ? 'Proporción' : 'Lectura ...'] }
        ];
        const unitResultsRows = [
          { n: 1, title: 'Repaso', content: 'Problemas 28 / Actividades 14', fin: 52, acc: 69, tags: [isStuMath ? 'Capacidad' : 'Construc...'] },
          { n: 2, title: isStuMath ? 'Unidad 5. Proporcionalidad' : 'Unidad 2. El mundo de la novela', content: 'Problemas 29 / Actividades 16', fin: 60, acc: 53, tags: [isStuMath ? 'Proporción' : 'Lectura ...'] }
        ];
        const activeResultsRows = (stuResTab==='etapa' ? stageResultsRows : (stuResTab==='seccion' ? sectionResultsRows : unitResultsRows))
          .filter(r => !stuOnlyAcc || r.acc > 0);

        mainStuBody = `
          <div class="flex flex-1 overflow-hidden">
            ${stuSidebar}
            <div id="m3StudentRightScrollArea" class="flex-1 flex flex-col bg-[#FBFBFD] overflow-y-auto custom-scroll">
              ${topBar('Espacio de clase / <strong class="text-slate-800">Mi progreso</strong>')}
              <div class="p-4 sm:p-5 space-y-5 text-xs">
                <div class="flex items-center gap-2.5">
                  <div class="w-8 h-8 rounded-xl bg-[#EC4899] text-white flex items-center justify-center text-[9px] font-mono font-extrabold shrink-0">○=<br>×≡</div>
                  <h4 class="text-sm sm:text-base font-extrabold text-slate-900">${isStuMath ? 'Clase de Matemática' : 'Clase de Lenguaje'} · Carlos Hernández Aguilar Aprendizaje · Panel de control</h4>
                </div>

                <!-- BLOCK 1: Exact 3-Column Original Layout (Vertical Profile Card on Left + 2x2 Metrics Grid on Right) -->
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch">
                  <div class="lg:col-span-4 p-4 rounded-2xl bg-white border border-slate-200/90 flex flex-col justify-between items-center text-center space-y-3">
                    <div class="pt-2 space-y-2.5 flex flex-col items-center">
                      <div class="w-14 h-14 rounded-full bg-[#2563EB] text-white font-bold text-xs flex items-center justify-center shadow-xs">Carlos</div>
                      <div class="text-sm font-extrabold text-slate-900 leading-snug max-w-[160px]">Carlos Hernández Aguilar</div>
                    </div>
                    <div class="w-full text-left space-y-1 pt-1">
                      <div class="text-[10.5px] font-semibold text-slate-500">Aprendizaje reciente</div>
                      <div onclick="m3SimState.stuLessonNum=1; m3SimState.stuSlideIdx=1; m3SimState.stuView='aprender'; rerenderActiveClassroomSim()"
                           class="p-2.5 rounded-xl border border-slate-200/90 bg-[#F9FAFB] hover:border-[#2563EB] flex items-center justify-between cursor-pointer">
                        <div class="min-w-0">
                          <div class="text-[9.5px] text-slate-400 truncate">${isStuMath ? 'Unidad 5. Proporcionalidad' : 'Unidad 2. El mundo de la novela...'}</div>
                          <div class="text-[11px] font-extrabold text-slate-900 mt-0.5 truncate">Repaso y anticipación</div>
                        </div>
                        <i class="fa-solid fa-up-right-from-square text-slate-400 text-[9px] ml-1.5"></i>
                      </div>
                    </div>
                  </div>

                  <div class="lg:col-span-8 bg-white rounded-2xl border border-slate-200/90 grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
                    <div class="p-4 space-y-2 border-b border-slate-100">
                      <div class="font-extrabold text-slate-900">Clases completadas</div>
                      <div class="text-[10.5px] text-slate-500"><strong>59 de 147</strong> actividades de aprendizaje completadas</div>
                      <div class="flex items-center gap-3 pt-1">
                        <div class="relative w-24 h-14 flex items-end justify-center shrink-0">
                          <svg viewBox="0 0 180 100" class="w-full h-full overflow-visible">
                            <path d="M 15 90 A 75 75 0 0 1 165 90 L 140 90 A 50 50 0 0 0 40 90 Z" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1"/>
                            <path d="M 15 90 A 75 75 0 0 1 65 20 L 75 43 A 50 50 0 0 0 40 90 Z" fill="#FBCFE8" stroke="#F472B6" stroke-width="1"/>
                            <path d="M 118 22 A 75 75 0 0 1 148 48 L 128 63 A 50 50 0 0 0 107 44 Z" fill="#DBEAFE" stroke="#60A5FA" stroke-width="1"/>
                          </svg>
                          <span class="absolute bottom-0 text-sm font-extrabold text-slate-900">40.1%</span>
                        </div>
                        <div class="space-y-1 text-[10px] text-slate-600">
                          <div><span class="inline-block w-2 h-2 bg-[#FBCFE8] border border-[#F472B6] mr-1"></span>Problemas completados: <strong>39</strong></div>
                          <div><span class="inline-block w-2 h-2 bg-slate-100 border border-slate-300 mr-1"></span>Problemas incompletos: <strong>54</strong></div>
                          <div><span class="inline-block w-2 h-2 bg-[#DBEAFE] border border-[#60A5FA] mr-1"></span>Actividades completadas: <strong>20</strong></div>
                        </div>
                      </div>
                    </div>

                    <div class="p-4 flex flex-col justify-between border-b border-slate-100 space-y-2">
                      <div class="flex items-start justify-between gap-2">
                        <div>
                          <div class="font-extrabold text-slate-900">Promedio de tasa de respuestas correctas</div>
                          <div class="text-[10px] text-slate-500 mt-0.5">De <strong>8</strong> unidades de lección estudiadas</div>
                        </div>
                        <div class="text-xl font-extrabold text-slate-900 shrink-0">63%</div>
                      </div>
                      <div class="space-y-1">
                        <div class="flex items-center gap-1 h-2.5">
                          <div class="h-full rounded bg-[#DCFCE7] border border-[#4ADE80]" style="width:63%;"></div>
                          <div class="h-full rounded bg-[#FEE2E2] border border-[#F87171] flex-1"></div>
                        </div>
                        <div class="flex items-center gap-3 text-[10px] text-slate-600">
                          <span><span class="inline-block w-2 h-2 bg-[#DCFCE7] border border-[#4ADE80] mr-1"></span>Correctas 27</span>
                          <span><span class="inline-block w-2 h-2 bg-[#FEE2E2] border border-[#F87171] mr-1"></span>Incorrectas 12</span>
                        </div>
                      </div>
                    </div>

                    <div class="p-4 flex flex-col justify-between space-y-2">
                      <div class="flex items-start justify-between gap-2">
                        <div>
                          <div class="font-extrabold text-slate-900">Tasa de finalización de preguntas</div>
                          <div class="text-[10px] text-slate-500 mt-0.5"><strong>39</strong> de <strong>93</strong> problemas completados</div>
                        </div>
                        <div class="text-xl font-extrabold text-slate-900 shrink-0">42%</div>
                      </div>
                      <div class="space-y-1">
                        <div class="flex items-center gap-1 h-2.5">
                          <div class="h-full rounded bg-[#FCE7F3] border border-[#F472B6]" style="width:42%;"></div>
                          <div class="h-full rounded bg-slate-100 border border-slate-200 flex-1"></div>
                        </div>
                        <div class="flex items-center gap-3 text-[10px] text-slate-600">
                          <span>Completadas 39</span>
                          <span>54 incompletos</span>
                        </div>
                      </div>
                    </div>

                    <div class="p-4 flex flex-col justify-between space-y-2">
                      <div class="flex items-start justify-between gap-2">
                        <div>
                          <div class="font-extrabold text-slate-900">Tasa de finalización de actividades</div>
                          <div class="text-[10px] text-slate-500 mt-0.5"><strong>20</strong> de <strong>54</strong> actividades</div>
                        </div>
                        <div class="text-xl font-extrabold text-slate-900 shrink-0">37%</div>
                      </div>
                      <div class="space-y-1">
                        <div class="flex items-center gap-1 h-2.5">
                          <div class="h-full rounded bg-[#DBEAFE] border border-[#60A5FA]" style="width:37%;"></div>
                          <div class="h-full rounded bg-slate-100 border border-slate-200 flex-1"></div>
                        </div>
                        <div class="flex items-center gap-3 text-[10px] text-slate-600">
                          <span>Completadas 20</span>
                          <span>34 incompletas</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- BLOCK 2: Estado de logro de conocimiento + Interactive Knowledge Map -->
                <div class="space-y-2.5">
                  <h4 class="text-sm font-extrabold text-slate-900">Estado de logro de conocimiento</h4>
                  <div class="grid grid-cols-1 md:grid-cols-3 bg-white rounded-2xl border border-slate-200/90 divide-y md:divide-y-0 md:divide-x divide-slate-100">
                    <div class="p-4 space-y-2">
                      <div class="font-extrabold text-slate-900">Tasa de adquisición</div>
                      <div class="text-[10px] text-slate-500">De un total de <strong>7</strong> conocimientos, <strong>2</strong> adquiridos</div>
                      <div class="flex items-center gap-2 pt-1">
                        <div class="relative w-20 h-14 flex items-end justify-center shrink-0">
                          <svg viewBox="0 0 180 100" class="w-full h-full overflow-visible">
                            <path d="M 15 90 A 75 75 0 0 1 165 90 L 140 90 A 50 50 0 0 0 40 90 Z" fill="#FEE2E2" stroke="#FCA5A5" stroke-width="1"/>
                            <path d="M 15 90 A 75 75 0 0 1 65 20 L 75 43 A 50 50 0 0 0 40 90 Z" fill="#DCFCE7" stroke="#4ADE80" stroke-width="1"/>
                          </svg>
                          <span class="absolute bottom-0 text-xs font-extrabold text-slate-900">28.6%</span>
                        </div>
                        <div class="space-y-1 text-[9.5px] text-slate-600">
                          <div><span class="inline-block w-2 h-2 bg-[#DCFCE7] border border-[#4ADE80] mr-1"></span>Completada: 2</div>
                          <div><span class="inline-block w-2 h-2 bg-[#FEE2E2] border border-[#FCA5A5] mr-1"></span>Requerida: 3</div>
                          <div><span class="inline-block w-2 h-2 bg-slate-100 border border-slate-300 mr-1"></span>Sin registro: 2</div>
                        </div>
                      </div>
                    </div>

                    <div class="p-4 space-y-2">
                      <div class="flex items-center justify-between gap-1 flex-wrap">
                        <div class="font-extrabold text-slate-900">Lista de conocimientos</div>
                        <select onchange="m3SimState.stuKnowledgeFilter=this.value; rerenderActiveClassroomSim()"
                                class="px-2 py-0.5 rounded border border-slate-200 bg-white text-[9.5px] font-semibold text-slate-700 cursor-pointer">
                          <option value="Adquisición completada" ${stuKFilter==='Adquisición completada'?'selected':''}>Adquisición completada</option>
                          <option value="Adquisición requerida" ${stuKFilter==='Adquisición requerida'?'selected':''}>Adquisición requerida</option>
                        </select>
                      </div>
                      <div class="space-y-1.5 text-[10px]">
                        ${stuKFilter === 'Adquisición completada' ? `
                          <div class="px-2.5 py-1.5 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] flex items-center justify-between gap-1">
                            <span class="font-semibold text-slate-800 truncate">6.5.1.7 Propiedad de proporciones</span>
                            <span class="px-1.5 py-0.5 rounded-full bg-[#059669] text-white font-mono text-[8.5px] font-bold shrink-0">2026-09-30</span>
                          </div>
                          <div class="px-2.5 py-1.5 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] flex items-center justify-between gap-1">
                            <span class="font-semibold text-slate-800 truncate">6.5.1.8 Proporciones dato desc...</span>
                            <span class="px-1.5 py-0.5 rounded-full bg-[#059669] text-white font-mono text-[8.5px] font-bold shrink-0">2026-10-06</span>
                          </div>
                        ` : `
                          <div class="px-2.5 py-1.5 rounded-xl bg-[#FFF1F2] border border-[#FECDD3] flex items-center justify-between gap-1">
                            <span class="font-semibold text-slate-800 truncate">2.8.2.1 Comparemos capacidad</span>
                            <span class="px-1.5 py-0.5 rounded-full bg-[#E11D48] text-white font-mono text-[8.5px] font-bold shrink-0">2026-10-07</span>
                          </div>
                        `}
                      </div>
                    </div>

                    <div class="p-4 space-y-2">
                      <div class="flex items-center justify-between gap-1">
                        <div class="font-extrabold text-slate-900">Por Fecha de aprendizaje</div>
                        <span class="px-1.5 py-0.5 rounded border border-slate-200 text-[9px] font-mono text-slate-500">26-09-21 ~ 10-07</span>
                      </div>
                      <div class="space-y-1.5 text-[10px]">
                        <div class="px-2.5 py-1.5 rounded-xl bg-[#FFF1F2] border border-[#FECDD3] flex items-center justify-between gap-1">
                          <span class="font-semibold text-slate-800 truncate">2.8.2.1 Comparemos capacidad</span>
                          <span class="px-1.5 py-0.5 rounded-full bg-[#E11D48] text-white font-mono text-[8.5px] font-bold shrink-0">2026-10-07</span>
                        </div>
                        <div class="px-2.5 py-1.5 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] flex items-center justify-between gap-1">
                          <span class="font-semibold text-slate-800 truncate">6.5.1.8 Proporciones dato desc...</span>
                          <span class="px-1.5 py-0.5 rounded-full bg-[#059669] text-white font-mono text-[8.5px] font-bold shrink-0">2026-10-06</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- Knowledge Map with Zoom controls (scroll position preserved!) -->
                  <div class="p-4 rounded-2xl border border-slate-200/90 bg-[#FAFAFA] space-y-3 overflow-hidden" style="background-image:radial-gradient(#CBD5E1 1px, transparent 1px); background-size:14px 14px;">
                    <div class="flex flex-col items-center space-y-3 transition-transform" style="transform:scale(${stuZoom/100});">
                      <div class="px-4 py-1.5 rounded-xl bg-white border border-slate-200 shadow-2xs text-[11px] font-bold text-slate-800">
                        <i class="fa-solid fa-diagram-project text-slate-400 mr-1.5"></i>${isStuMath ? 'Matemática 2' : 'Lenguaje 2'}
                      </div>
                      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-lg text-[10px]">
                        <div class="space-y-2">
                          <div class="px-3 py-1.5 rounded-xl bg-white border border-slate-200 font-bold text-slate-800">Repaso</div>
                          <div onclick="m3SimState.stuLessonNum=1; m3SimState.stuSlideIdx=1; m3SimState.stuView='aprender'; rerenderActiveClassroomSim()"
                               class="p-2.5 rounded-xl bg-[#FFF1F2] border border-[#FECDD3] hover:border-rose-400 text-rose-900 font-semibold cursor-pointer">× 2.8.2.1 Comparemos la capacidad de recipientes</div>
                        </div>
                        <div class="space-y-2">
                          <div class="px-3 py-1.5 rounded-xl bg-white border border-slate-200 font-bold text-slate-800">${isStuMath ? 'Unidad 5. Proporcionalidad' : 'Unidad 2. El mundo de la novela'}</div>
                          <div onclick="m3SimState.stuLessonNum=1; m3SimState.stuSlideIdx=1; m3SimState.stuView='aprender'; rerenderActiveClassroomSim()"
                               class="p-2.5 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] hover:border-emerald-400 text-emerald-900 font-semibold cursor-pointer">✓ ${isStuMath ? '6.5.1.7 Propiedad de las proporciones' : 'Lectura - Personajes y ambiente'}</div>
                        </div>
                      </div>
                    </div>
                    <div class="flex items-center justify-between pt-1">
                      <div class="inline-flex rounded-lg bg-white border border-slate-200 text-[11px] font-bold text-slate-600">
                        <button type="button" onclick="m3SimState.stuMapZoom=Math.min(120,${stuZoom}+5); rerenderActiveClassroomSim()" class="px-2.5 py-1 hover:bg-slate-50 cursor-pointer">+</button>
                        <button type="button" onclick="m3SimState.stuMapZoom=Math.max(80,${stuZoom}-5); rerenderActiveClassroomSim()" class="px-2.5 py-1 hover:bg-slate-50 border-l border-slate-200 cursor-pointer">−</button>
                      </div>
                      <button type="button" onclick="m3SimState.stuMapZoom=100; rerenderActiveClassroomSim()" class="w-7 h-7 rounded-lg bg-white border border-slate-200 text-slate-500 flex items-center justify-center text-[10px] cursor-pointer"><i class="fa-solid fa-expand"></i></button>
                    </div>
                  </div>
                </div>

                <!-- BLOCK 3: Ver detalles por unidad de currículo -->
                <div class="space-y-2.5">
                  <h4 class="text-sm font-extrabold text-slate-900">Ver detalles por unidad de currículo</h4>
                  <select onchange="m3SimState.stuUnitSelected=this.value; rerenderActiveClassroomSim()" class="w-full max-w-xs px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-800 cursor-pointer">
                    <option value="Repaso" ${stuUnitSel==='Repaso'?'selected':''}>Repaso</option>
                    <option value="Unidad 5" ${stuUnitSel==='Unidad 5'?'selected':''}>${isStuMath ? 'Unidad 5. Proporcionalidad' : 'Unidad 2. El mundo de la novela'}</option>
                  </select>

                  <div class="rounded-2xl bg-white border border-slate-200/90 overflow-hidden">
                    <button type="button" onclick="m3SimState.stuProgL1Open=!${stuL1Open}; rerenderActiveClassroomSim()" class="w-full px-4 py-3 flex items-center justify-between hover:bg-slate-50 cursor-pointer">
                      <div class="flex items-center gap-2 font-extrabold text-slate-900 text-left">
                        <i class="fa-solid fa-chevron-${stuL1Open ? 'down' : 'right'} text-[10px] text-slate-400"></i>
                        <span class="text-purple-500"><i class="fa-solid fa-cube"></i></span>
                        <span>${isStuMath ? '(1) 2.8.2.1 Comparemos la capacidad de recipientes' : '(1) Construcción - Producto: Un texto instructivo'}</span>
                      </div>
                      <span class="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold shrink-0"><i class="fa-solid fa-lock-open text-[8px] mr-1"></i>En público</span>
                    </button>
                    ${stuL1Open ? `
                      <div class="p-3.5 pt-1 border-t border-slate-100 space-y-2.5">
                        <div class="rounded-xl border border-slate-200/90 bg-[#FBFBFD] p-3.5 space-y-3">
                          <div class="flex items-center justify-between flex-wrap gap-1.5">
                            <span class="font-extrabold text-slate-900"><i class="fa-regular fa-file-lines mr-1.5 text-slate-400"></i>Práctica</span>
                            <div class="flex items-center gap-1.5 text-[10.5px]">
                              <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold">Completado 11/12</span>
                              <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold">Aciertos 86%</span>
                              <button type="button" onclick="sendM3StudentTutorial('${isStuMath ? '(1) 2.8.2.1 Comparemos la capacidad de recipientes' : '(1) Construcción - Producto: Un texto instructivo'}')" title="Enviar aprendizaje autónomo con IA" class="p-1.5 rounded hover:bg-slate-200 text-slate-600 cursor-pointer"><i class="fa-regular fa-paper-plane"></i></button>
                            </div>
                          </div>
                          <div class="grid grid-cols-3 bg-white rounded-xl border border-slate-200/80 divide-x divide-slate-100 p-2.5 text-xs">
                            <div><div class="text-[9.5px] text-slate-500">Composición de la unidad</div><div class="text-base font-extrabold text-slate-900 mt-0.5">12 <span class="text-[10px] font-normal text-slate-500">elementos</span></div></div>
                            <div class="pl-2.5"><div class="text-[9.5px] text-slate-500">Clases completadas</div><div class="text-base font-extrabold text-slate-900 mt-0.5">92%</div></div>
                            <div class="pl-2.5"><div class="text-[9.5px] text-slate-500">Tasa de aciertos</div><div class="text-base font-extrabold text-slate-900 mt-0.5">86%</div></div>
                          </div>
                          <div class="grid grid-cols-6 sm:grid-cols-10 gap-1.5">
                            ${['○','○','○','✓','✓','✓','✓','×','○','○','○',''].map((sym, idx) => `
                              <button type="button" onclick="m3SimState.stuLessonNum=1; m3SimState.stuSlideIdx=${Math.min(9, idx+1)}; m3SimState.stuView='aprender'; rerenderActiveClassroomSim()"
                                      class="h-6 rounded-md border flex items-center justify-center text-[10px] font-bold hover:ring-2 hover:ring-[#3B5BDB] transition cursor-pointer ${sym==='○' ? 'bg-[#DCFCE7] border-[#4ADE80] text-emerald-700' : (sym==='×' ? 'bg-[#FEE2E2] border-[#F87171] text-rose-600' : (sym==='✓' ? 'bg-[#DBEAFE] border-[#60A5FA] text-blue-700' : 'bg-slate-100 border-slate-200'))}">${sym}</button>
                            `).join('')}
                          </div>
                        </div>
                      </div>
                    ` : ''}
                  </div>

                  <div class="rounded-2xl bg-white border border-slate-200/90 overflow-hidden">
                    <button type="button" onclick="m3SimState.stuProgL2Open=!${stuL2Open}; rerenderActiveClassroomSim()" class="w-full px-4 py-3 flex items-center justify-between hover:bg-slate-50 cursor-pointer">
                      <div class="flex items-center gap-2 font-extrabold text-slate-900 text-left">
                        <i class="fa-solid fa-chevron-${stuL2Open ? 'down' : 'right'} text-[10px] text-slate-400"></i>
                        <span class="text-purple-500"><i class="fa-solid fa-cube"></i></span>
                        <span>${isStuMath ? '(2) 2.8.2.2 Conozcamos el litro como unidad de medida' : '(2) Las tablas de doble entrada'}</span>
                      </div>
                      <span class="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold shrink-0"><i class="fa-solid fa-lock-open text-[8px] mr-1"></i>En público</span>
                    </button>
                    ${stuL2Open ? `
                      <div class="p-3.5 pt-1 border-t border-slate-100 space-y-2.5">
                        <div class="rounded-xl border border-slate-200/90 bg-[#FBFBFD] p-3.5 space-y-3">
                          <div class="flex items-center justify-between flex-wrap gap-1.5">
                            <span class="font-extrabold text-slate-900"><i class="fa-regular fa-file-lines mr-1.5 text-slate-400"></i>Práctica</span>
                            <div class="flex items-center gap-1.5 text-[10.5px]">
                              <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold">Completado 4/12</span>
                              <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold">Aciertos 50%</span>
                              <button type="button" onclick="sendM3StudentTutorial('${isStuMath ? '(2) 2.8.2.2 Conozcamos el litro como unidad de medida' : '(2) Las tablas de doble entrada'}')" title="Enviar aprendizaje autónomo con IA" class="p-1.5 rounded hover:bg-slate-200 text-slate-600 cursor-pointer"><i class="fa-regular fa-paper-plane"></i></button>
                            </div>
                          </div>
                          <div class="grid grid-cols-6 sm:grid-cols-10 gap-1.5">
                            ${['○','×','○','','','','','×','',''].map((sym, idx) => `
                              <button type="button" onclick="m3SimState.stuLessonNum=2; m3SimState.stuSlideIdx=${Math.min(6, idx+1)}; m3SimState.stuView='aprender'; rerenderActiveClassroomSim()"
                                      class="h-6 rounded-md border flex items-center justify-center text-[10px] font-bold hover:ring-2 hover:ring-[#3B5BDB] transition cursor-pointer ${sym==='○' ? 'bg-[#DCFCE7] border-[#4ADE80] text-emerald-700' : (sym==='×' ? 'bg-[#FEE2E2] border-[#F87171] text-rose-600' : 'bg-slate-100 border-slate-200')}">${sym}</button>
                            `).join('')}
                          </div>
                        </div>
                      </div>
                    ` : ''}
                  </div>
                </div>

                <!-- BLOCK 4: Ver el estado de aprendizaje en detalle -->
                <div class="space-y-3 pb-4">
                  <h4 class="text-sm font-extrabold text-slate-900">Ver el estado de aprendizaje en detalle</h4>
                  <div class="p-4 rounded-2xl bg-white border border-slate-200/90 space-y-3">
                    <div class="flex items-center justify-between flex-wrap gap-2">
                      <div class="font-extrabold text-slate-900">${stuChartMet} <span class="font-normal text-slate-400 ml-1 text-[10.5px]">Unidades de lección 7</span></div>
                      <select onchange="m3SimState.stuChartMetric=this.value; rerenderActiveClassroomSim()" class="px-2.5 py-1 rounded-xl border border-slate-200 bg-white text-[11px] font-bold text-slate-800 cursor-pointer">
                        <option value="Clases completadas" ${stuChartMet==='Clases completadas'?'selected':''}>Clases completadas</option>
                        <option value="Aciertos %" ${stuChartMet==='Aciertos %'?'selected':''}>Aciertos %</option>
                      </select>
                    </div>
                    <div class="flex items-center pt-1">
                      <div class="w-4 flex items-center justify-center shrink-0">
                        <span class="-rotate-90 whitespace-nowrap text-[9.5px] font-semibold text-slate-500">${stuChartMet}</span>
                      </div>
                      <div class="flex-1 ml-6 pr-2">
                        <div class="relative h-32 border-b border-slate-200">
                          <span class="absolute -left-7 top-0 text-[9px] text-slate-400">100%</span>
                          <span class="absolute -left-6 top-1/2 text-[9px] text-slate-400">50%</span>
                          <span class="absolute -left-5 bottom-0 text-[9px] text-slate-400">0%</span>
                          <svg viewBox="0 0 600 120" preserveAspectRatio="none" class="w-full h-full overflow-visible">
                            <polyline fill="none" stroke="#1E8E63" stroke-width="2.5" points="${linePts.map((v, i) => `${i * 100},${120 - (v * 1.2)}`).join(' ')}" />
                            ${linePts.map((v, i) => `<circle cx="${i * 100}" cy="${120 - (v * 1.2)}" r="4" fill="#1E8E63" stroke="#FFFFFF" stroke-width="1.5" />`).join('')}
                          </svg>
                        </div>
                        <div class="text-center text-[10px] font-semibold text-slate-500 pt-1.5">Unidad de clase</div>
                      </div>
                    </div>
                  </div>

                  <div class="p-4 rounded-2xl bg-white border border-slate-200/90 space-y-3">
                    <div class="font-extrabold text-slate-900">Lista de resultados de aprendizaje</div>
                    <div class="flex items-center gap-4 border-b border-slate-200 text-[11px] font-bold">
                      <button type="button" onclick="m3SimState.stuResultsTab='etapa'; rerenderActiveClassroomSim()" class="pb-2 border-b-2 cursor-pointer ${stuResTab==='etapa'?'border-slate-900 text-slate-900':'border-transparent text-slate-400'}">Ver por etapa</button>
                      <button type="button" onclick="m3SimState.stuResultsTab='seccion'; rerenderActiveClassroomSim()" class="pb-2 border-b-2 cursor-pointer ${stuResTab==='seccion'?'border-slate-900 text-slate-900':'border-transparent text-slate-400'}">Ver por sección</button>
                      <button type="button" onclick="m3SimState.stuResultsTab='unidad'; rerenderActiveClassroomSim()" class="pb-2 border-b-2 cursor-pointer ${stuResTab==='unidad'?'border-slate-900 text-slate-900':'border-transparent text-slate-400'}">Ver por unidad</button>
                    </div>
                    <div class="flex items-center justify-between flex-wrap gap-2 text-[11px]">
                      <select class="px-2.5 py-1 rounded-xl border border-slate-200 bg-white font-semibold text-slate-700">
                        <option>Ver todas las etapas</option>
                      </select>
                      <label class="flex items-center gap-1.5 text-[10.5px] text-slate-600 cursor-pointer">
                        <input type="checkbox" ${stuOnlyAcc ? 'checked' : ''} onchange="m3SimState.stuOnlyAccuracyToggle=this.checked; rerenderActiveClassroomSim()" class="accent-[#2563EB]">
                        <span>Ver solo las etapas con tasa de aciertos</span>
                      </label>
                    </div>
                    <div class="overflow-x-auto">
                      <table class="w-full text-left text-[10.5px]">
                        <thead>
                          <tr class="border-b border-slate-200 text-slate-400 text-[9.5px]">
                            <th class="py-1.5 pr-2"></th>
                            <th class="py-1.5 pr-2">${stuResTab==='etapa' ? 'Unidades ⇅' : (stuResTab==='seccion' ? 'Módulos ⇅' : 'Unidades didácticas ⇅')}</th>
                            <th class="py-1.5 px-2">Contenido</th>
                            <th class="py-1.5 px-2">Finalización ⇅</th>
                            <th class="py-1.5 px-2">Tasa de aciertos ⇅</th>
                            <th class="py-1.5 px-2">Etiquetas de conocimiento</th>
                            <th class="py-1.5 pl-2 text-right">Aprendizaje</th>
                          </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-100">
                          ${activeResultsRows.map(row => `
                            <tr class="hover:bg-slate-50">
                              <td class="py-2.5 pr-2 font-mono text-slate-400">${row.n}</td>
                              <td class="py-2.5 pr-2">
                                <div class="font-bold text-slate-900">${row.stage || row.title}</div>
                                ${row.unitPath ? `<div class="text-[9.5px] text-slate-400">${row.unitPath}</div>` : ''}
                              </td>
                              <td class="py-2.5 px-2 text-slate-600">${row.content}</td>
                              <td class="py-2.5 px-2">
                                <div class="flex items-center gap-1.5">
                                  <div class="w-12 h-1.5 rounded-full bg-amber-100 overflow-hidden"><div class="h-full bg-amber-400" style="width:${row.fin}%;"></div></div>
                                  <span class="font-bold text-slate-800">${row.fin}%</span>
                                </div>
                              </td>
                              <td class="py-2.5 px-2"><span class="px-1.5 py-0.5 rounded font-bold ${row.acc>=70?'bg-emerald-50 text-emerald-700':'bg-rose-50 text-rose-600'}">${row.acc}%</span></td>
                              <td class="py-2.5 px-2">
                                <div class="flex items-center gap-1 text-[9.5px] text-[#2563EB]">
                                  ${row.tags.map(tg => `<span><i class="fa-solid fa-tag mr-0.5"></i>${tg}</span>`).join('')}
                                </div>
                              </td>
                              <td class="py-2.5 pl-2 text-right">
                                <button type="button" onclick="sendM3StudentTutorial('${row.stage || row.title}')" class="p-1.5 rounded hover:bg-slate-100 text-slate-600 cursor-pointer"><i class="fa-regular fa-paper-plane"></i></button>
                              </td>
                            </tr>
                          `).join('')}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        `;
      } else if (view === 'tareas') {
        const defaultStuTasks = [
          { title: '[Tarea] Aprendizaje recomendado', period: '2024-04-01 a 2024-04-29', pct: 0, badge: 'En curso', badgeCls: 'bg-emerald-50 text-emerald-700' },
          { title: '[Tarea] Aprendizaje recomendado', period: '2024-04-01 a 2024-04-29', pct: 0, badge: 'Termina hoy', badgeCls: 'bg-rose-50 text-rose-600' },
          { title: '[Tarea] Aprendizaje recomendado', period: '2024-04-01 a 2024-04-29', pct: 50, badge: 'Finalizada', badgeCls: 'bg-slate-100 text-slate-600' }
        ];
        const syncedTeacherCards = teacherTasks.map(tk => ({
          title: tk.title || '[Tarea] Aprendizaje recomendado',
          period: tk.period || '2026-12-01 ~',
          pct: 0,
          badge: tk.status || 'En curso',
          badgeCls: tk.statusStyle || 'bg-emerald-50 text-emerald-700'
        }));
        const allStuTaskCards = [...syncedTeacherCards, ...defaultStuTasks];

        mainStuBody = `
          <div class="flex flex-1 overflow-hidden">
            ${stuSidebar}
            <div id="m3StudentRightScrollArea" class="flex-1 flex flex-col bg-white overflow-y-auto custom-scroll">
              ${topBar('Espacio de clase / <strong class="text-slate-800">Lista de tareas</strong>')}
              <div class="p-4 sm:p-5 space-y-4 text-xs">
                <h4 class="text-base font-extrabold text-slate-900">Lista de tareas</h4>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  ${allStuTaskCards.map(tk => `
                    <div onclick="m3SimState.stuLessonNum=1; m3SimState.stuSlideIdx=1; m3SimState.stuView='aprender'; rerenderActiveClassroomSim()"
                         class="p-4 rounded-2xl bg-white border border-slate-200 hover:border-[#EC4899] cursor-pointer space-y-3 shadow-2xs transition">
                      <div class="flex items-center gap-2.5">
                        <span class="w-8 h-8 rounded-xl bg-[#EC4899] text-white flex items-center justify-center text-xs shadow-2xs"><i class="fa-solid fa-file-lines"></i></span>
                        <span class="w-8 h-8 rounded-full font-mono text-[10px] font-extrabold border-2 ${tk.pct > 0 ? 'border-[#F59E0B] text-[#D97706]' : 'border-slate-200 text-slate-400'} flex items-center justify-center">${tk.pct}%</span>
                      </div>
                      <div class="text-sm font-extrabold text-slate-900 truncate">${tk.title}</div>
                      <div class="flex items-center gap-2 text-[11px] text-slate-500 flex-wrap">
                        <span><i class="fa-regular fa-calendar mr-1 text-slate-400"></i>${tk.period}</span>
                        <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${tk.badgeCls}">${tk.badge}</span>
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>
          </div>
        `;
      } else if (view === 'autonomo') {
        const tutorialRows = [
          { n: 1, title: 'Práctica', sub: 'Repaso / (1) Construcción - Producto: Un texto instructivo', content: '7 preguntas / 5 actividades', acc: '71%', ok: false },
          { n: 2, title: 'Repaso y anticipación', sub: 'Repaso / (1) Construcción - Producto: Un texto instructivo', content: '9 preguntas / 2 actividades', acc: '33%', ok: false },
          { n: 3, title: 'Práctica', sub: 'Repaso / (2) Las tablas de doble entrada', content: '7 preguntas / 5 actividades', acc: '57%', ok: false },
          { n: 4, title: 'Repaso y anticipación', sub: 'Unidad 9. Medida y representación · (159) 4.9.4.1 Interpretación de pict...', content: '2 problemas / 3 actividades', acc: '100%', ok: true }
        ];
        mainStuBody = `
          <div class="flex flex-1 overflow-hidden">
            ${stuSidebar}
            <div id="m3StudentRightScrollArea" class="flex-1 flex flex-col bg-white overflow-y-auto custom-scroll">
              ${topBar('Mi aprendizaje / <strong class="text-slate-800">Lista de Aprendizaje autónomo</strong>')}
              <div class="p-4 sm:p-5 space-y-4 text-xs">
                <h4 class="text-base font-extrabold text-slate-900">Lista de Aprendizaje autónomo</h4>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  ${m3SimState.stuAutoCards.map(ac => `
                    <div onclick="m3SimState.stuActiveAutoId='${ac.id}'; m3SimState.stuSlideIdx=${(ac.slides && ac.slides[0]) || 1}; m3SimState.stuView='aprender'; rerenderActiveClassroomSim()"
                         class="p-3.5 rounded-2xl bg-white border border-slate-200 hover:border-[#F97316] cursor-pointer space-y-2 shadow-2xs">
                      <div class="flex items-center gap-2">
                        <span class="w-7 h-7 rounded-lg bg-[#0F172A] text-white flex items-center justify-center text-xs"><i class="fa-solid fa-graduation-cap"></i></span>
                        <span class="px-2 py-0.5 rounded-full font-mono text-[10px] font-extrabold border-2 ${ac.pct > 0 ? 'border-[#F59E0B] text-[#D97706]' : 'border-slate-200 text-slate-400'}">${ac.pct}%</span>
                      </div>
                      <div class="text-sm font-extrabold text-slate-900">${ac.date}</div>
                      <div class="text-[10.5px] text-slate-500 truncate">${ac.title || 'Repaso y anticipación'}</div>
                    </div>
                  `).join('')}
                </div>

                <div class="space-y-2 pt-1">
                  <h5 class="text-sm font-extrabold text-slate-900">Enviar tutorial</h5>
                  <div class="rounded-xl border border-slate-200 overflow-x-auto">
                    <table class="w-full text-left text-[11px]">
                      <thead class="bg-slate-50 text-slate-500 border-b border-slate-200">
                        <tr>
                          <th class="py-2 px-2.5"></th>
                          <th class="py-2 px-2.5">Lista de unidades de clase</th>
                          <th class="py-2 px-2.5">Contenido</th>
                          <th class="py-2 px-2.5">Tasa de aciertos</th>
                          <th class="py-2 px-2.5 text-center">Enviar</th>
                        </tr>
                      </thead>
                      <tbody class="divide-y divide-slate-100">
                        ${tutorialRows.map(tr => `
                          <tr class="hover:bg-slate-50">
                            <td class="py-2 px-2.5 text-slate-400">${tr.n}</td>
                            <td class="py-2 px-2.5">
                              <div class="font-bold text-slate-900">${tr.title}</div>
                              <div class="text-[9.5px] text-slate-400 truncate max-w-[180px]">${tr.sub}</div>
                            </td>
                            <td class="py-2 px-2.5 text-slate-500">${tr.content}</td>
                            <td class="py-2 px-2.5">
                              <span class="px-2 py-0.5 rounded-md font-bold ${tr.ok ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-600'}">${tr.acc}</span>
                            </td>
                            <td class="py-2 px-2.5 text-center">
                              <button type="button" onclick="sendM3StudentTutorial('${tr.title} · ${tr.sub}')" title="Enviar tutorial con IA" class="w-7 h-7 rounded-lg hover:bg-slate-200/70 text-slate-600 flex items-center justify-center mx-auto cursor-pointer">
                                <i class="fa-regular fa-paper-plane"></i>
                              </button>
                            </td>
                          </tr>
                        `).join('')}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        `;
      } else {
        const falloRows = [
          { n: 1, title: 'Práctica', sub: 'Repaso / (1) Construcción - Producto: Un texto instructivo', content: '7 preguntas / 5 actividades', acc: '71%' },
          { n: 2, title: 'Repaso y anticipación', sub: 'Repaso / (1) Construcción - Producto: Un texto instructivo', content: '9 preguntas / 2 actividades', acc: '33%' },
          { n: 3, title: 'Práctica', sub: 'Repaso / (2) Las tablas de doble entrada', content: '7 preguntas / 5 actividades', acc: '57%' },
          { n: 4, title: 'Repaso y anticipación', sub: 'Repaso / (2) Las tablas de doble entrada', content: '6 preguntas / 4 actividades', acc: '50%' }
        ];
        mainStuBody = `
          <div class="flex flex-1 overflow-hidden">
            ${stuSidebar}
            <div id="m3StudentRightScrollArea" class="flex-1 flex flex-col bg-white overflow-y-auto custom-scroll">
              ${topBar('Mi aprendizaje / <strong class="text-slate-800">Libreta de fallos</strong>')}
              <div class="p-4 sm:p-5 space-y-4 text-xs">
                <h4 class="text-base font-extrabold text-slate-900">Libreta de fallos</h4>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  ${m3SimState.stuFallosCards.map(fc => `
                    <div onclick="m3SimState.stuActiveFalloId='${fc.id}'; m3SimState.stuSlideIdx=${(fc.wrongSlides && fc.wrongSlides[0]) || 1}; m3SimState.stuView='aprender'; rerenderActiveClassroomSim()"
                         class="p-3.5 rounded-2xl bg-white border border-slate-200 hover:border-[#F97316] cursor-pointer space-y-2 shadow-2xs">
                      <div class="flex items-center gap-2">
                        <span class="w-7 h-7 rounded-lg bg-[#F97316] text-white flex items-center justify-center text-xs"><i class="fa-solid fa-list-check"></i></span>
                        <span class="px-2 py-0.5 rounded-full font-mono text-[10px] font-extrabold border-2 border-slate-200 text-slate-400">${fc.pct}%</span>
                      </div>
                      <div class="text-sm font-extrabold text-slate-900">${fc.date}</div>
                      <div class="text-[10.5px] text-slate-500 truncate">${fc.title || 'Repaso y anticipación'}</div>
                    </div>
                  `).join('')}
                </div>

                <div class="space-y-2 pt-1">
                  <h5 class="text-sm font-extrabold text-slate-900">Enviar respuesta incorrecta</h5>
                  <div class="rounded-xl border border-slate-200 overflow-x-auto">
                    <table class="w-full text-left text-[11px]">
                      <thead class="bg-slate-50 text-slate-500 border-b border-slate-200">
                        <tr>
                          <th class="py-2 px-2.5"></th>
                          <th class="py-2 px-2.5">Lista de unidades de clase</th>
                          <th class="py-2 px-2.5">Contenido</th>
                          <th class="py-2 px-2.5">Tasa de aciertos</th>
                          <th class="py-2 px-2.5 text-center">Enviar</th>
                        </tr>
                      </thead>
                      <tbody class="divide-y divide-slate-100">
                        ${falloRows.map(fr => `
                          <tr class="hover:bg-slate-50">
                            <td class="py-2 px-2.5 text-slate-400">${fr.n}</td>
                            <td class="py-2 px-2.5">
                              <div class="font-bold text-slate-900">${fr.title}</div>
                              <div class="text-[9.5px] text-slate-400 truncate max-w-[180px]">${fr.sub}</div>
                            </td>
                            <td class="py-2 px-2.5 text-slate-500">${fr.content}</td>
                            <td class="py-2 px-2.5">
                              <span class="px-2 py-0.5 rounded-md font-bold bg-rose-50 text-rose-600">${fr.acc}</span>
                            </td>
                            <td class="py-2 px-2.5 text-center">
                              <button type="button" onclick="sendM3StudentTutorial('${fr.title} · ${fr.sub}')" title="Enviar respuesta incorrecta" class="w-7 h-7 rounded-lg hover:bg-slate-200/70 text-slate-600 flex items-center justify-center mx-auto cursor-pointer">
                                <i class="fa-regular fa-paper-plane"></i>
                              </button>
                            </td>
                          </tr>
                        `).join('')}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        `;
      }

      const aiSendingModalHTML = m3SimState.stuAiSendingTitle ? `
        <div class="absolute inset-0 bg-slate-950/40 z-40 flex items-center justify-center p-4">
          <div style="background-color:#FFFFFF;" class="bg-white rounded-2xl p-6 max-w-xs w-full text-center space-y-4 shadow-2xl border border-slate-200">
            <div class="text-sm font-extrabold text-slate-900 leading-snug">Recomendaciones de<br>aprendizaje de IA</div>
            <div class="w-14 h-14 rounded-full bg-purple-100 text-purple-600 mx-auto flex items-center justify-center text-xl">
              <i class="fa-solid fa-pencil"></i>
            </div>
            <div class="text-xs text-slate-600 font-medium">Enviando problemas</div>
            <button type="button" onclick="m3SimState.stuAiSendingTitle=null; rerenderActiveClassroomSim()"
                    class="px-4 py-1.5 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer">
              Cancelar transferencia
            </button>
          </div>
        </div>
      ` : '';

      const rollCallWaitOverlay = m3SimState.attendanceOn ? `
        <div class="absolute inset-0 bg-slate-950/35 z-30 flex items-center justify-center p-4">
          <div style="background-color:#FFFFFF;" class="bg-white rounded-2xl p-6 max-w-xs w-full text-center space-y-3 shadow-2xl border border-slate-200">
            <div class="w-14 h-14 rounded-2xl bg-purple-100 text-purple-600 mx-auto flex items-center justify-center text-2xl">
              <i class="fa-solid fa-calendar-check"></i>
            </div>
            <div class="text-sm font-extrabold text-slate-900">El profesor está pasando lista.</div>
            <p class="text-[11px] text-slate-500 leading-relaxed">Por favor, espera un momento. ¡La clase comenzará pronto!</p>
          </div>
        </div>
      ` : '';

      return `
        <div onclick="if(m3SimState.stuProfileMenuOpen || m3SimState.stuLessonSwitcherOpen){m3SimState.stuProfileMenuOpen=false; m3SimState.stuLessonSwitcherOpen=false; rerenderActiveClassroomSim();}"
             class="relative flex flex-col flex-1 h-full bg-white overflow-hidden">
          ${mainStuBody}
          ${aiSendingModalHTML}
          ${rollCallWaitOverlay}
        </div>
      `;
    }
    function toggleM3AttendanceSwitch() {
      if (!m3SimState.attendanceOn) {
        clearSimMistakeToast();
        m3SimState.attendanceOn = true;
        m3SimState.attendanceHasStarted = true;
        if (!isPracticeAt100('M3')) m3SimState.attendanceTurnedOffAfterOn = false;
        m3SimState.stuView = 'lista_clases';
      } else {
        if (!isPracticeAt100('M3')) {
          if (m3SimState.luisStatus === 'Asistencia' && m3SimState.deviceReported && !m3SimState.notesWritten) {
            showSimMistakeToast('Escribe en Notas.');
            return;
          }
          if (m3SimState.luisStatus !== 'Asistencia' || !m3SimState.deviceReported || !m3SimState.notesWritten) {
            showSimMistakeToast('Actualiza el registro de Alvarado Guerrero, Jake Santiago, reporta su dispositivo y escribe el detalle.');
            return;
          }
        }
        clearSimMistakeToast();
        m3SimState.attendanceOn = false;
        m3SimState.attendanceTurnedOffAfterOn = true;
      }
      renderM3RealtimeAttendanceSimulator(document.getElementById('practiceStudioViewport'));
    }

    function renderM3RealtimeAttendanceSimulator(container) {
      const prevRightScrollTop = (document.getElementById('m2RightScrollArea') || {}).scrollTop || 0;
      const prevRcListScrollTop = (document.getElementById('m3RollCallStudentsScroll') || {}).scrollTop || 0;
      const prevStuRightScrollTop = (document.getElementById('m3StudentRightScrollArea') || {}).scrollTop || 0;
      const prevAiModalTopM3 = (document.getElementById('m2AiModalScroll') || {}).scrollTop || 0;

      const mod = ALL_MODULES_MASTER.find(m => m.id === "M3");
      let pct = 0;
      if (m3SimState.step === 2) pct = 15;
      else if (m3SimState.step === 3) pct = 30;
      else if (m3SimState.step === 4) pct = 45;
      else if (m3SimState.step === 5) {
        pct = 55
          + (m3SimState.attendanceHasStarted ? 10 : 0)
          + (m3SimState.luisStatus === 'Asistencia' ? 10 : 0)
          + (m3SimState.deviceReported ? 10 : 0)
          + (m3SimState.notesWritten ? 5 : 0)
          + (m3SimState.attendanceTurnedOffAfterOn ? 5 : 0)
          + (m3SimState.attendanceClosedAfterOn ? 5 : 0);
      }

      const navUrlMap = {
        hoy: "https://aidt.app/class-room/6A-math/today",
        realtime: "https://aidt.app/class-room/6A-math/real-time",
        progreso: "https://aidt.app/class-room/6A-math/progress",
        lista_clases: "https://aidt.app/class-room/6A-math/regular-classes",
        lista_tareas: "https://aidt.app/class-room/6A-math/tasks",
        info_aula: "https://aidt.app/class-room/6A-math/info",
        asistencia: "https://aidt.app/class-room/6A-math/attendance"
      };
      const urlMap = {
        1: "https://aidt.app",
        2: "https://accounts.google.com/v3/signin/accountchooser",
        3: "https://aidt.app/class-room?year=2026",
        4: navUrlMap[m3SimState.activeNav || 'hoy'],
        5: navUrlMap[m3SimState.activeNav || 'realtime']
      };

      const roster = [
        { num: 1, name: "Hernández Aguilar, Carlos", dot: "bg-emerald-500", state: "En curso", time: "00:04:43" },
        { num: 2, name: "Alvarado Guerrero, Jake Santiago", dot: "bg-emerald-500", state: "× A", time: "00:01:44", targetDevice: true },
        { num: 3, name: "Bonilla Castro, María Fernanda", dot: "bg-slate-300", state: "", time: "00:00:00" },
        { num: 4, name: "Cruz Hernández, Diego Alejandro", dot: "bg-emerald-500", state: "○ B", time: "00:00:48" },
        { num: 5, name: "Escobar Mejía, Valeria Sofía", dot: "bg-emerald-500", state: "× A", time: "00:00:49" },
        { num: 6, name: "Flores Ramírez, José Daniel", dot: "bg-slate-300", state: "", time: "00:00:00" },
        { num: 7, name: "García López, Camila Andrea", dot: "bg-emerald-500", state: "○ B", time: "00:01:50" },
        { num: 8, name: "Henríquez Portillo, Luis Fernando", dot: "bg-emerald-500", state: "○ B", time: "00:00:59" },
        { num: 9, name: "Iraheta Molina, Ana Gabriela", dot: "bg-slate-300", state: "", time: "00:00:00" },
        { num: 10, name: "Juárez Rivas, Carlos Eduardo", dot: "bg-emerald-500", state: "○ B", time: "00:01:26" }
      ];

      let viewportHTML = "";
      if (m3SimState.step === 1) {
        viewportHTML = renderSharedAidtLoginScreen("m3SimState.step=2; renderM3RealtimeAttendanceSimulator(document.getElementById('practiceStudioViewport'))");
      } else if (m3SimState.step === 2) {
        viewportHTML = renderSharedGoogleAccountChooser("m3SimState.step=3; renderM3RealtimeAttendanceSimulator(document.getElementById('practiceStudioViewport'))");
      } else if (m3SimState.step === 3) {
        viewportHTML = renderSharedListaDeAulas("6A-math", "m2SimState.activeClassId='6A-math'; m3SimState.step=4; m3SimState.activeNav='hoy'; renderM3RealtimeAttendanceSimulator(document.getElementById('practiceStudioViewport'))", "Ingresa al aula 6A Clase de Matemática.");
      } else {
        const curNav = m3SimState.activeNav || (m3SimState.step === 4 ? 'hoy' : 'realtime');
        const showDualScreens = m3SimState.attendanceModalOpen;

        let centerBodyHTML = '';
        if (curNav === 'hoy') {
          centerBodyHTML = renderSharedClaseDeHoyHTML('M3');
        } else if (curNav === 'realtime') {
          centerBodyHTML = renderM2RealtimeClassroomWorkspace();
        } else {
          centerBodyHTML = renderM2SecondarySubViewHTML(curNav);
        }

        const rcComprobarCount = !m3SimState.attendanceHasStarted ? 10 : (m3SimState.luisStatus === 'Comprobar' ? 1 : 0);
        const rcAusenteCount = !m3SimState.attendanceHasStarted ? 0 : (m3SimState.luisStatus === 'Ausente' ? 1 : 0);
        const filteredRoster = roster.filter(st => {
          const stStatus = !m3SimState.attendanceHasStarted ? 'Comprobar' : (st.targetDevice ? m3SimState.luisStatus : 'Asistencia');
          if (m3SimState.attendanceFilter === 'comprobar') return stStatus === 'Comprobar';
          if (m3SimState.attendanceFilter === 'ausente') return stStatus === 'Ausente';
          return true;
        });

        const rollCallOverlayHTML = m3SimState.attendanceModalOpen ? `
          <div class="absolute inset-0 bg-slate-950/50 backdrop-blur-[1px] z-30 flex items-center justify-center p-3">
            <div id="m3RollCallModalCard" style="background-color:#FFFFFF;" class="relative bg-white rounded-2xl max-w-md w-full p-4 sm:p-5 shadow-2xl border border-slate-200 space-y-3">
              <div class="flex items-center justify-between gap-2">
                <div>
                  <h4 class="text-sm sm:text-base font-extrabold text-slate-900">Lista de asistencia</h4>
                  <div class="text-xs text-slate-500 mt-0.5">1 de diciembre de 2026</div>
                </div>
                <button type="button" onclick="event.stopPropagation(); toggleM3AttendanceSwitch()"
                        style="background-color:${m3SimState.attendanceOn ? '#16A34A' : '#2563EB'};"
                        class="px-3.5 py-1.5 rounded-full text-white text-xs font-bold shadow-xs flex items-center gap-1.5 transition cursor-pointer">
                  <i class="fa-solid fa-rotate text-[10px]"></i>
                  <span>${m3SimState.attendanceOn ? 'Pasar lista: ENCENDIDO' : 'Pasar lista: APAGADO'}</span>
                </button>
              </div>

              <div class="flex items-center gap-4 text-xs font-bold border-b border-slate-200 pb-2">
                <button type="button" onclick="m3SimState.attendanceFilter='todo'; renderM3RealtimeAttendanceSimulator(document.getElementById('practiceStudioViewport'))"
                        class="pb-1.5 border-b-2 cursor-pointer ${m3SimState.attendanceFilter==='todo' ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-500'}">Todo <span class="text-emerald-600">10</span></button>
                <button type="button" onclick="m3SimState.attendanceFilter='comprobar'; renderM3RealtimeAttendanceSimulator(document.getElementById('practiceStudioViewport'))"
                        class="pb-1.5 border-b-2 cursor-pointer ${m3SimState.attendanceFilter==='comprobar' ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-500'}">Comprobar ${rcComprobarCount}</button>
                <button type="button" onclick="m3SimState.attendanceFilter='ausente'; renderM3RealtimeAttendanceSimulator(document.getElementById('practiceStudioViewport'))"
                        class="pb-1.5 border-b-2 cursor-pointer ${m3SimState.attendanceFilter==='ausente' ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-500'}">Ausente ${rcAusenteCount}</button>
              </div>

              <div id="m3RollCallStudentsScroll" class="max-h-52 overflow-y-auto custom-scroll divide-y divide-slate-100 text-xs pr-1">
                ${filteredRoster.map(st => {
                  const statusLabel = !m3SimState.attendanceHasStarted
                    ? 'Comprobar'
                    : (st.targetDevice ? m3SimState.luisStatus : 'Asistencia');
                  const pillCls = statusLabel === 'Asistencia'
                    ? 'bg-[#F3E8FF] text-[#7E22CE]'
                    : (statusLabel === 'Comprobar' ? 'bg-[#F1F5F9] text-[#334155]' : 'bg-amber-100 text-amber-800');
                  const isReported = st.targetDevice && m3SimState.deviceReported;
                  return `
                    <div class="py-2 flex items-center justify-between gap-2">
                      <div class="flex items-center gap-2 min-w-0">
                        <span class="text-slate-400 w-4">${st.num}</span>
                        <span class="font-semibold text-slate-800 truncate">${st.name}</span>
                      </div>
                      <div class="flex items-center gap-2 shrink-0 relative">
                        <div class="relative">
                          <button type="button" onclick="event.stopPropagation(); if(!m3SimState.attendanceHasStarted){showSimMistakeToast('Activa primero el botón para registrar la asistencia de forma automática.');return;} ${st.targetDevice ? `const r=this.getBoundingClientRect(); const c=document.getElementById('m3RollCallModalCard').getBoundingClientRect(); m3SimState.luisMenuRect={top:Math.max(60, r.bottom - c.top + 4), left:Math.max(16, r.right - c.left - 144)}; m3SimState.luisMenuOpen=!m3SimState.luisMenuOpen; renderM3RealtimeAttendanceSimulator(document.getElementById('practiceStudioViewport'));` : `showSimMistakeToast('Los demás estudiantes ya quedaron en Asistencia; actualiza el estado de Alvarado Guerrero, Jake Santiago.');`}"
                                  class="px-3 py-1 rounded-full ${pillCls} text-[11px] font-bold flex items-center gap-1.5 cursor-pointer">
                            <span>${statusLabel}</span>
                            <i class="fa-solid fa-chevron-down text-[9px]"></i>
                          </button>

                        </div>

                        <div class="relative group">
                          <button type="button" onclick="event.stopPropagation(); if(!m3SimState.attendanceHasStarted){showSimMistakeToast('Activa primero el botón para registrar la asistencia de forma automática.');return;} ${st.targetDevice ? `clearSimMistakeToast(); m3SimState.deviceReported=true; renderM3RealtimeAttendanceSimulator(document.getElementById('practiceStudioViewport'));` : `showSimMistakeToast('Debes reportar el dispositivo del estudiante Alvarado Guerrero, Jake Santiago.');`}"
                                  class="w-7 h-7 rounded-lg border ${isReported ? 'bg-rose-50 border-rose-400 text-rose-600' : 'border-slate-200 text-slate-400 hover:text-slate-700'} flex items-center justify-center transition cursor-pointer">
                            <i class="fa-solid fa-tablet-screen-button text-xs"></i>
                          </button>
                          <div class="hidden group-hover:block absolute right-0 bottom-8 z-50 w-52 p-2 rounded-lg bg-[#111827] text-white text-[10px] leading-snug shadow-xl pointer-events-none">
                            <div class="font-bold">• Dispositivo sin problema</div>
                            <div class="text-slate-300">Al hacer clic, se cambiará al estado de "Con problema"</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>

              <div class="relative z-10 space-y-1 bg-white pt-1">
                <label class="block text-xs font-extrabold text-slate-800">Notas</label>
                <textarea id="m3AttendanceNotesInput" rows="2" oninput="m3SimState.notesText=this.value; m3SimState.notesWritten=(this.value.trim().length>=1);" placeholder="Escribe el contenido" class="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs focus:border-[#1A64FF] outline-none">${m3SimState.notesText}</textarea>
              </div>

              <div class="relative z-10 flex justify-end bg-white">
                <button type="button" onclick="validateM3AttendanceClose()" class="px-5 py-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold cursor-pointer">
                  Cerrar
                </button>
              </div>

              ${m3SimState.luisMenuOpen ? `
                <div onclick="event.stopPropagation()" style="background-color:#FFFFFF; position:absolute; top:${(m3SimState.luisMenuRect||{}).top || 175}px; left:${(m3SimState.luisMenuRect||{}).left || 230}px;" class="z-[99] w-36 bg-white rounded-xl border border-slate-200 shadow-2xl py-1 text-xs">
                  <button type="button" onclick="m3SimState.luisStatus='Asistencia'; m3SimState.luisMenuOpen=false; clearSimMistakeToast(); renderM3RealtimeAttendanceSimulator(document.getElementById('practiceStudioViewport'))"
                          class="w-full px-3 py-1.5 text-left hover:bg-[#F3E8FF] text-[#7E22CE] font-bold flex items-center gap-2 cursor-pointer">
                    <span class="w-2 h-2 rounded-full bg-[#7E22CE]"></span>Asistencia
                  </button>
                  <button type="button" onclick="m3SimState.luisStatus='Comprobar'; m3SimState.luisMenuOpen=false; renderM3RealtimeAttendanceSimulator(document.getElementById('practiceStudioViewport'))"
                          class="w-full px-3 py-1.5 text-left hover:bg-slate-50 text-slate-700 font-semibold flex items-center gap-2 cursor-pointer">
                    <span class="w-2 h-2 rounded-full bg-slate-400"></span>Comprobar
                  </button>
                  <button type="button" onclick="m3SimState.luisStatus='Ausente'; showSimMistakeToast('Revisa que el estado de asistencia sea correcto.'); m3SimState.luisMenuOpen=false; renderM3RealtimeAttendanceSimulator(document.getElementById('practiceStudioViewport'))"
                          class="w-full px-3 py-1.5 text-left hover:bg-amber-50 text-amber-700 font-semibold flex items-center gap-2 cursor-pointer">
                    <span class="w-2 h-2 rounded-full bg-amber-500"></span>Ausente
                  </button>
                </div>
              ` : ''}
            </div>
          </div>
        ` : '';

        const isM3Done = !!m3SimState.attendanceClosedAfterOn && rcComprobarCount === 0;
        const pasarListaBtnHTML = curNav === 'realtime' ? (isM3Done ? `
          <button type="button" disabled
                  style="background-color:#FFFFFF; border:1.5px solid #2563EB; color:#2563EB;"
                  class="px-3.5 py-1.5 rounded-full text-xs font-bold cursor-not-allowed opacity-90 shrink-0">
            Pasar lista
          </button>
        ` : `
          <button type="button" onclick="clearSimMistakeToast(); m3SimState.attendanceModalOpen=true; renderM3RealtimeAttendanceSimulator(document.getElementById('practiceStudioViewport'))"
                  style="background:linear-gradient(90deg,#A855F7 0%,#3B82F6 100%);"
                  class="px-3.5 py-1.5 rounded-full text-white text-xs font-bold shadow-2xs hover:opacity-95 transition cursor-pointer shrink-0">
            Pasar lista
          </button>
        `) : '';

        const teacherPaneHTML = renderClonedAidtClassroomFrame({
          classId: '6A-math',
          activeNav: curNav,
          sidebarCollapsed: m3SimState.sidebarCollapsed,
          hideSidebar: showDualScreens,
          onNavFn: 'onM3SidebarNav',
          onToggleCollapseJs: "m3SimState.sidebarCollapsed=!m3SimState.sidebarCollapsed; renderM3RealtimeAttendanceSimulator(document.getElementById('practiceStudioViewport'))",
          onBackToClassesJs: "m3SimState.step=3; m3SimState.attendanceModalOpen=false; renderM3RealtimeAttendanceSimulator(document.getElementById('practiceStudioViewport'))",
          onLogoutJs: "m2SimState.profileMenuOpen=false; m3SimState.attendanceModalOpen=false; m3SimState.step=1; m3SimState.activeNav='hoy'; renderM3RealtimeAttendanceSimulator(document.getElementById('practiceStudioViewport'))",
          topRightExtraHTML: pasarListaBtnHTML,
          bodyHTML: centerBodyHTML,
          overlayHTML: rollCallOverlayHTML
        });

        if (showDualScreens) {
          viewportHTML = `
            <div class="grid grid-cols-1 xl:grid-cols-12 gap-3 bg-slate-200/80 p-2 flex-1 h-full overflow-hidden">
              <div class="xl:col-span-6 flex flex-col h-full overflow-hidden rounded-xl border border-slate-300 shadow-sm bg-white">
                <div class="px-3 py-1.5 bg-[#0B0F17] text-white text-[10.5px] font-bold flex items-center justify-between shrink-0">
                  <span><i class="fa-solid fa-chalkboard-user text-[#60A5FA] mr-1.5"></i>Vista de docente</span>
                  <span class="text-slate-400 font-mono">Profesor Oficial</span>
                </div>
                ${teacherPaneHTML}
              </div>

              <div class="xl:col-span-6 flex flex-col h-full overflow-hidden rounded-xl border border-slate-300 shadow-sm bg-white">
                <div class="px-3 py-1.5 bg-[#064E3B] text-white text-[10.5px] font-bold flex items-center justify-between shrink-0">
                  <span><i class="fa-solid fa-user-graduate text-[#34D399] mr-1.5"></i>Vista de estudiante</span>
                  <span class="text-emerald-200 font-mono">Carlos Hernández Aguilar (CH)</span>
                </div>
                ${renderM3StudentRightPaneHTML()}
              </div>
            </div>
          `;
        } else {
          viewportHTML = teacherPaneHTML;
        }
      }

      if (container) {
        if (m3SimState.step >= 4) {
          container.classList.remove('overflow-y-scroll');
          container.classList.add('overflow-hidden');
        } else {
          container.classList.remove('overflow-hidden');
          container.classList.add('overflow-y-scroll');
        }
      }

      container.innerHTML = renderSimulatorShell(mod, pct, urlMap[m3SimState.step], viewportHTML);
      const newRightScroll = document.getElementById('m2RightScrollArea');
      if (newRightScroll && prevRightScrollTop > 0) newRightScroll.scrollTop = prevRightScrollTop;
      const newRcScroll = document.getElementById('m3RollCallStudentsScroll');
      if (newRcScroll && prevRcListScrollTop > 0) newRcScroll.scrollTop = prevRcListScrollTop;
      const newStuRightScroll = document.getElementById('m3StudentRightScrollArea');
      if (newStuRightScroll && prevStuRightScrollTop > 0) newStuRightScroll.scrollTop = prevStuRightScrollTop;
      const newAiModalM3 = document.getElementById('m2AiModalScroll');
      if (newAiModalM3 && prevAiModalTopM3 > 0) newAiModalM3.scrollTop = prevAiModalTopM3;
      if (m3SimState.stuWhiteboardOpen) { requestAnimationFrame(initM3StudentWhiteboardCanvas); }
      if (m3SimState.step === 5 && m3SimState.stuView === 'aprender' && !m3StudentTimerInterval) {
        startM3StudentExerciseTimer();
      }
    }

    function onM3SidebarNav(key) {
      if (m3SimState.step === 4 && m3SimState.activeNav === 'hoy' && key !== 'lista_clases' && key !== 'hoy') {
        showSimMistakeToast('Primero dirígete a la sección «Lista de clases regulares».');
        return;
      }
      if (key === 'realtime' && m3SimState.step < 5) {
        if (m3SimState.activeNav !== 'lista_clases') {
          showSimMistakeToast('Primero dirígete a la sección «Lista de clases regulares».');
          return;
        } else if ((m2SimState.lessonVisibility.u1l2 || 'Privado') !== 'En público') {
          showSimMistakeToast('Cambia únicamente la configuración de visualización de la Clase 2 «(2) 2.8.2.2 Conozcamos el litro como unidad de medida» para que sea visible.');
          return;
        } else {
          showSimMistakeToast('Ingresa a la Clase 2 «(2) 2.8.2.2 Conozcamos el litro como unidad de medida».');
          return;
        }
      }
      clearSimMistakeToast();
      m3SimState.activeNav = key;
      renderM3RealtimeAttendanceSimulator(document.getElementById('practiceStudioViewport'));
    }

    function validateM3AttendanceClose() {
      if (!isPracticeAt100('M3')) {
        if (!m3SimState.attendanceHasStarted) {
          showSimMistakeToast('Activa primero el botón para registrar la asistencia de forma automática.');
          return;
        }
        if (m3SimState.luisStatus === 'Asistencia' && m3SimState.deviceReported && !m3SimState.notesWritten) {
          showSimMistakeToast('Escribe en Notas.');
          return;
        }
        if (m3SimState.luisStatus !== 'Asistencia' || !m3SimState.deviceReported || !m3SimState.notesWritten) {
          showSimMistakeToast('Actualiza el registro de Alvarado Guerrero, Jake Santiago, reporta su dispositivo y escribe el detalle.');
          return;
        }
        if (!m3SimState.attendanceTurnedOffAfterOn) {
          showSimMistakeToast('Apaga el botón de pasar lista y cierra la ventana.');
          return;
        }
      }
      clearSimMistakeToast();
      m3SimState.attendanceModalOpen = false;
      m3SimState.attendanceClosedAfterOn = true;
      renderM3RealtimeAttendanceSimulator(document.getElementById('practiceStudioViewport'));
    }

    // =================================================================================================
    // PRÁCTICA M4: HERRAMIENTAS DE MODO CLASE (100% CLONADA SOBRE LA PLATAFORMA AIDT)
    // =================================================================================================
