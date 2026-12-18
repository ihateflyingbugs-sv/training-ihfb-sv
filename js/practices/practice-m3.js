// =================================================================================================
// CONFIGURACIÓN EDITABLE DE ADMINISTRADOR — PRÁCTICA 3 (M3)
// Edita aquí los textos de "instruccion" o "revisionDefault" sin tocar la lógica interna.
// =================================================================================================
window.__aidtPracticeConfigs = window.__aidtPracticeConfigs || {};
window.__aidtPracticeConfigs.M3 = {
  id: 'M3',
  title: 'Clase Regular en Tiempo Real y Asistencia',
  steps: [
    {
      id: 1,
      instruccion: 'Inicia sesión.',
      revisionDefault: 'Utiliza el método de inicio de sesión recomendado.',
      isDone: () => m3SimState.step > 1
    },
    {
      id: 2,
      instruccion: 'Elige la cuenta institucional.',
      revisionDefault: 'Selecciona tu cuenta institucional registrada para continuar.',
      isDone: () => m3SimState.step > 2
    },
    {
      id: 3,
      instruccion: 'Ingresa al aula 6A Clase de Matemática.',
      revisionDefault: 'Asegúrate de tener seleccionado el año 2026 e ingresa únicamente al aula «6A Clase de Matemática».',
      isDone: () => m3SimState.step > 3
    },
    {
      id: 4,
      instruccion: 'Previsualiza «Clase de hoy» y dirígete a «Lista de clases regulares».',
      revisionDefault: 'Primero dirígete a la sección «Lista de clases regulares».',
      isDone: () => m3SimState.step >= 4 && (m3SimState.activeNav === 'lista_clases' || m3SimState.step === 5)
    },
    {
      id: 5,
      instruccion: 'Cambia la configuración de visualización de la Clase 2 «(2) 2.8.2.2 Conozcamos el litro como unidad de medida» para que sea visible.',
      revisionDefault: 'Cambia únicamente la configuración de visualización de la Clase 2 «(2) 2.8.2.2 Conozcamos el litro como unidad de medida» para que sea visible.',
      isDone: () => m3SimState.step >= 4 && m2SimState.lessonVisibility.u1l2 === 'En público'
    },
    {
      id: 6,
      instruccion: 'Ingresa a la clase.',
      revisionDefault: 'Ingresa a la Clase 2 «(2) 2.8.2.2 Conozcamos el litro como unidad de medida».',
      isDone: () => m3SimState.step === 5
    },
    {
      id: 7,
      instruccion: 'Activa la función «Pasar lista» antes de continuar.',
      revisionDefault: 'Activa primero el botón superior «Pasar lista» antes de continuar.',
      isDone: () => m3SimState.step === 5 && (m3SimState.attendanceModalOpen || m3SimState.attendanceClosedAfterOn)
    },
    {
      id: 8,
      instruccion: 'Enciende el botón para pasar lista.',
      revisionDefault: 'Activa primero el botón para registrar la asistencia de forma automática.',
      isDone: () => m3SimState.step === 5 && m3SimState.attendanceHasStarted
    },
    {
      id: 9,
      instruccion: 'Actualiza el estado que aún aparece en «Comprobar» por el correcto («Asistencia»), indicando que el estudiante presenta problemas con su dispositivo y escribe el detalle en «Notas».',
      revisionDefault: 'Actualiza el registro de Alvarado Guerrero, Jake Santiago, reporta su dispositivo y escribe el detalle.',
      isDone: () => m3SimState.step === 5 && m3SimState.luisStatus === 'Asistencia' && m3SimState.deviceReported && m3SimState.notesWritten
    },
    {
      id: 10,
      instruccion: 'Apaga el botón de pasar lista y cierra la ventana.',
      revisionDefault: 'Apaga el botón de pasar lista y cierra la ventana.',
      isDone: () => m3SimState.step === 5 && m3SimState.attendanceTurnedOffAfterOn && m3SimState.attendanceClosedAfterOn
    },
    {
      id: 11,
      instruccion: 'Haz clic en «Finalizar práctica».',
      revisionDefault: 'Haz clic en «Finalizar práctica».',
      isDone: () => isPracticeAt100('M3')
    }
  ]
};

// =================================================================================================
// PRÁCTICA 3 (M3): CLASE REGULAR EN TIEMPO REAL Y ASISTENCIA (100% AISLADA — PLAN 17)
// =================================================================================================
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
      const m3CfgSteps = (window.__aidtPracticeConfigs && window.__aidtPracticeConfigs.M3 && Array.isArray(window.__aidtPracticeConfigs.M3.steps))
        ? window.__aidtPracticeConfigs.M3.steps
        : [];
      const m3ActionSteps = m3CfgSteps.filter(s => s.id >= 1 && s.id <= 10);
      if (m3ActionSteps.length === 10) {
        const doneCount = m3ActionSteps.filter(s => typeof s.isDone === 'function' && s.isDone()).length;
        pct = Math.min(100, doneCount * 10);
      } else {
        pct = Math.min(100,
          (m3SimState.step > 1 ? 10 : 0)
          + (m3SimState.step > 2 ? 10 : 0)
          + (m3SimState.step > 3 ? 10 : 0)
          + ((m3SimState.step >= 4 && (m3SimState.activeNav === 'lista_clases' || m3SimState.step === 5)) ? 10 : 0)
          + ((m3SimState.step >= 4 && m2SimState.lessonVisibility && m2SimState.lessonVisibility.u1l2 === 'En público') ? 10 : 0)
          + (m3SimState.step === 5 ? 10 : 0)
          + ((m3SimState.step === 5 && (m3SimState.attendanceModalOpen || m3SimState.attendanceClosedAfterOn)) ? 10 : 0)
          + ((m3SimState.step === 5 && m3SimState.attendanceHasStarted) ? 10 : 0)
          + ((m3SimState.step === 5 && m3SimState.luisStatus === 'Asistencia' && m3SimState.deviceReported && m3SimState.notesWritten) ? 10 : 0)
          + ((m3SimState.step === 5 && m3SimState.attendanceTurnedOffAfterOn && m3SimState.attendanceClosedAfterOn) ? 10 : 0)
        );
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
        viewportHTML = renderSharedAidtLoginScreen("m3SimState.step=2; renderM3RealtimeAttendanceSimulator(document.getElementById('practiceStudioViewport'))", "Utiliza el método de inicio de sesión recomendado.");
      } else if (m3SimState.step === 2) {
        viewportHTML = renderSharedGoogleAccountChooser("m3SimState.step=3; renderM3RealtimeAttendanceSimulator(document.getElementById('practiceStudioViewport'))", "Selecciona tu cuenta institucional registrada para continuar.");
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
                  <button type="button" onclick="m3SimState.luisStatus='Ausente'; showSimMistakeToast('Selecciona el estado de asistencia correcto.'); m3SimState.luisMenuOpen=false; renderM3RealtimeAttendanceSimulator(document.getElementById('practiceStudioViewport'))"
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
                ${renderDualPaneBrowserAddressBarHTML(urlMap[m3SimState.step] || 'https://aidt.app/class-room/6A-math/real-time', false)}
                ${teacherPaneHTML}
              </div>

              <div class="xl:col-span-6 flex flex-col h-full overflow-hidden rounded-xl border border-slate-300 shadow-sm bg-white">
                <div class="px-3 py-1.5 bg-[#064E3B] text-white text-[10.5px] font-bold flex items-center justify-between shrink-0">
                  <span><i class="fa-solid fa-user-graduate text-[#34D399] mr-1.5"></i>Vista de estudiante</span>
                  <span class="text-emerald-200 font-mono">Carlos Hernández Aguilar (CH)</span>
                </div>
                ${renderDualPaneBrowserAddressBarHTML(String(getStudentIndependentBrowserUrl() || '').replace('/6A-lang/', '/6A-math/'), true)}
                ${renderSharedStudentRightPaneHTML()}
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
        startSharedStudentExerciseTimer();
      }
    }

    function onM3SidebarNav(key) {
      if (key !== 'lista_clases' && key !== 'realtime') resetStudentTransientSubPanels();
      if (m3SimState.step === 4 && m3SimState.activeNav === 'hoy' && key !== 'lista_clases' && key !== 'hoy') {
        showSimMistakeToast('Primero dirígete a la sección «Lista de clases regulares».');
        return;
      }
      if (key === 'realtime' && m3SimState.step < 5) {
        if ((m2SimState.lessonVisibility.u1l2 || 'Privado') === 'En público') {
          clearSimMistakeToast();
          m3SimState.step = 5;
          m3SimState.activeNav = 'realtime';
          m3SimState.stuLessonNum = 2;
          m2SimState.realtimeLessonNum = 2;
          m2SimState.realtimeSlideIdx = 1;
          rerenderActiveClassroomSim();
          return;
        }
        if (m3SimState.activeNav !== 'lista_clases') {
          showSimMistakeToast('Primero dirígete a la sección «Lista de clases regulares».');
          return;
        } else {
          showSimMistakeToast('Cambia únicamente la configuración de visualización de la Clase 2 «(2) 2.8.2.2 Conozcamos el litro como unidad de medida» para que sea visible.');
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

    window.__aidtModuleRenderers['M3'] = renderM3RealtimeAttendanceSimulator;
    window.__aidtModuleHooks['M3'] = {
      syncStudentLessonVis: true,
      shouldTickStudentTimer: () => m3SimState.step >= 4 && m3SimState.stuView === 'aprender',
      onHoyStartClass: () => { if (!isPracticeAt100('M3')) showSimMistakeToast('Primero dirígete a la sección «Lista de clases regulares».'); },
      onHoyContinueClass: () => { if (!isPracticeAt100('M3')) showSimMistakeToast('Primero dirígete a la sección «Lista de clases regulares».'); },
      onHoyProgressLink: () => onM3SidebarNav('progreso'),
      onHoyScatterClick: () => {},
      onHoyPerfStudentClick: () => {},
      onDrawerLessonVisClick: (visKey) => {
        if (!isPracticeAt100('M3') && visKey !== 'u1l2') {
          showSimMistakeToast('Cambia únicamente la configuración de visualización de la Clase 2 «(2) 2.8.2.2 Conozcamos el litro como unidad de medida» para que sea visible.');
          return false;
        }
        return true;
      },
      onLessonVisDropdownClick: (key) => {
        if (!isPracticeAt100('M3') && key !== 'u1l2') {
          showSimMistakeToast('Cambia únicamente la configuración de visualización de la Clase 2 «(2) 2.8.2.2 Conozcamos el litro como unidad de medida» para que sea visible.');
          return false;
        }
        return true;
      },
      onBulkVisDropdownClick: () => {
        if (!isPracticeAt100('M3')) {
          showSimMistakeToast('Cambia únicamente la configuración de visualización de la Clase 2 «(2) 2.8.2.2 Conozcamos el litro como unidad de medida» para que sea visible.');
          return false;
        }
        return true;
      },
      onOpenRealtimeSlide: () => { m3SimState.activeNav = 'realtime'; },
      onOpenRealtimeLesson: (lessonNum) => {
        if (isPracticeAt100('M3')) {
          m3SimState.step = 5;
          m3SimState.activeNav = 'realtime';
          m3SimState.stuLessonNum = lessonNum;
          return true;
        }
        if (lessonNum !== 2) {
          showSimMistakeToast('Ingresa a la Clase 2 «(2) 2.8.2.2 Conozcamos el litro como unidad de medida».');
          return false;
        }
        if ((m2SimState.lessonVisibility.u1l2 || 'Privado') !== 'En público') {
          showSimMistakeToast('Cambia únicamente la configuración de visualización de la Clase 2 «(2) 2.8.2.2 Conozcamos el litro como unidad de medida» para que sea visible.');
          return false;
        }
        m3SimState.step = 5;
        m3SimState.activeNav = 'realtime';
        m3SimState.stuLessonNum = 2;
        return true;
      },
      onVisibilityUpdated: (v) => {
        if (isPracticeAt100('M3')) { clearSimMistakeToast(); return; }
        if (v.u1l2 === 'En público') {
          clearSimMistakeToast();
        } else if (v.u1l1 === 'En público' || v.u2l1 === 'En público' || v.u2l2 === 'En público') {
          showSimMistakeToast('Cambia únicamente la configuración de visualización de la Clase 2 «(2) 2.8.2.2 Conozcamos el litro como unidad de medida» para que sea visible.');
        }
      },
      onSetLessonVisibility: (lessonKey) => {
        if (!isPracticeAt100('M3') && lessonKey !== 'u1l2') {
          showSimMistakeToast('Cambia únicamente la configuración de visualización de la Clase 2 «(2) 2.8.2.2 Conozcamos el litro como unidad de medida» para que sea visible.');
          return false;
        }
        return true;
      },
      onBulkSetVisibility: () => {
        if (!isPracticeAt100('M3')) {
          showSimMistakeToast('Cambia únicamente la configuración de visualización de la Clase 2 «(2) 2.8.2.2 Conozcamos el litro como unidad de medida» para que sea visible.');
          return false;
        }
        return true;
      }
    };
