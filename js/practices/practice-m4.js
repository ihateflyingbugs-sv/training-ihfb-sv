// =================================================================================================
// CONFIGURACIÓN EDITABLE DE ADMINISTRADOR — PRÁCTICA 4 (M4)
// Edita aquí los textos de "instruccion" o "revisionDefault" sin tocar la lógica interna.
// =================================================================================================
window.__aidtPracticeConfigs = window.__aidtPracticeConfigs || {};
window.__aidtPracticeConfigs.M4 = {
  id: 'M4',
  title: 'Funciones en Modo Clase',
  steps: [
    { id: 1, instruccion: 'Inicia sesión en la plataforma.', revisionDefault: 'Haz clic en "Iniciar sesión con Google".', isDone: () => m4SimState.step > 1 },
    { id: 2, instruccion: 'En la ventana de selección, elige la cuenta institucional para acceder a la plataforma.', revisionDefault: 'Elige tu cuenta institucional para acceder a la plataforma.', isDone: () => m4SimState.step > 2 },
    { id: 3, instruccion: 'Ingresa al aula 6A Clase de Lenguaje.', revisionDefault: 'Ingresa únicamente al aula "6A Clase de Lenguaje".', isDone: () => m4SimState.step > 3 },
    { id: 4, instruccion: 'En el menú clase de hoy inicia la sesión de este día.', revisionDefault: 'En "Clase de hoy", haz clic en el botón "Iniciar clase ›".', isDone: () => (m4SimState.step > 4 && m2SimState.realtimeLessonNum === 2) || m4SimState.step === 6 },
    { id: 5, instruccion: 'Ingresa al modo clase.', revisionDefault: 'Haz clic en el botón "Modo Clase" para ingresar.', isDone: () => m4SimState.step === 6 },
    { id: 6, instruccion: 'Activa la sincronización y luego dirígete a la Actividad 3.', revisionDefault: 'Activa "Sincronización: ON" y luego dirígete a la Actividad 3.', isDone: () => m4SimState.step === 6 && m4SimState.slide3Synced },
    { id: 7, instruccion: 'Desactiva la sincronización.', revisionDefault: 'Desactiva "Sincronización: OFF" antes de continuar.', isDone: () => m4SimState.step === 6 && m4SimState.slide3Synced && m4SimState.syncDeactivatedAfterSlide3 },
    { id: 8, instruccion: 'Luego activa el bloqueo de pantalla y observa el cambio en la pantalla del estudiante.', revisionDefault: 'Activa "Bloqueo de pantalla: ON" y observa el cambio en la pantalla del estudiante.', isDone: () => m4SimState.step === 6 && m4SimState.lockActivatedOnce },
    { id: 9, instruccion: 'Desactiva el bloqueo.', revisionDefault: 'Desactiva "Bloqueo de pantalla: OFF" antes de continuar.', isDone: () => m4SimState.step === 6 && m4SimState.lockActivatedOnce && m4SimState.lockDeactivatedAfterOn },
    { id: 10, instruccion: 'Con la herramienta pizarra elige el lápiz en color rojo y traza un círculo alrededor del título de la tabla que se presenta en pantalla.', revisionDefault: 'Activa "Pizarra: ON", elige el lápiz en color rojo y traza un círculo alrededor del título "Horario de deportes".', isDone: () => m4SimState.step === 6 && m4SimState.wbCircleDrawn },
    { id: 11, instruccion: 'Desactiva la pizarra.', revisionDefault: 'Desactiva "Pizarra: OFF" antes de continuar.', isDone: () => m4SimState.step === 6 && m4SimState.wbCircleDrawn && m4SimState.wbDeactivatedAfterDraw },
    { id: 12, instruccion: 'Agrega y guarda un material de referencia en la Actividad actual. En título coloca «Ejemplo» y añade una imagen desde tu equipo.', revisionDefault: 'Abre "Material de referencia", coloca "Ejemplo" en el título, añade una imagen desde tu equipo y presiona "Guardar".', isDone: () => m4SimState.step === 6 && m4SimState.refSaved },
    { id: 13, instruccion: 'Revisa que el estudiante haya recibido el material de referencia.', revisionDefault: 'Haz clic en el ícono de Material de referencia en la Vista de estudiante para comprobar que recibió el archivo.', isDone: () => m4SimState.step === 6 && m4SimState.refSaved && !!m4SimState.stuRefVerified },
    { id: 14, instruccion: 'Cierra el menú de Material de referencia.', revisionDefault: 'Cierra el menú de "Material de referencia" haciendo clic en la ×.', isDone: () => m4SimState.step === 6 && m4SimState.refSaved && m4SimState.refClosedAfterSave },
    { id: 15, instruccion: 'Activa la pantalla completa y observa el cambio generado.', revisionDefault: 'Activa el ícono de "Pantalla completa" en la barra superior.', isDone: () => m4SimState.step === 6 && m4SimState.fullscreenActivatedOnce },
    { id: 16, instruccion: 'Utiliza la tecla Esc de tu teclado o la X que aparece en la esquina derecha para cerrar la pantalla completa.', revisionDefault: 'Presiona la tecla Esc o haz clic en la × superior para salir de la pantalla completa.', isDone: () => m4SimState.step === 6 && m4SimState.fullscreenExitedAfterOn },
    { id: 17, instruccion: 'Haz Zoom al 150% en la Actividad actual.', revisionDefault: 'Haz clic en el control de Zoom hasta llevar la Actividad actual al 150%.', isDone: () => m4SimState.step === 6 && (m4SimState.zoomReached150 || m4SimState.zoomReturned100) },
    { id: 18, instruccion: 'Regresa el Zoom de la pantalla al 100%.', revisionDefault: 'Regresa el Zoom de la pantalla al 100% antes de finalizar.', isDone: () => m4SimState.step === 6 && m4SimState.zoomReturned100 },
    { id: 19, instruccion: 'Haz clic en finalizar práctica.', revisionDefault: 'Haz clic en el botón "Finalizar práctica" para registrar tu avance.', isDone: () => isPracticeAt100('M4') }
  ]
};

// =================================================================================================
// PRÁCTICA 4 (M4): FUNCIONES EN MODO CLASE (100% AISLADA — PLAN 17)
// =================================================================================================
function renderM4ClassModeToolsSimulator(container) {
      const prevRightScrollTop = (document.getElementById('m2RightScrollArea') || {}).scrollTop || 0;
      const prevLeftSlideScrollTop = (document.getElementById('m4LeftSlidesScroll') || {}).scrollTop || 0;
      const prevCenterSlideScrollTop = (document.getElementById('m4CenterSlideScroll') || {}).scrollTop || 0;
      const prevStuDetailScrollTop = (document.getElementById('m4StuDetailListScroll') || {}).scrollTop || 0;
      const prevRcScrollTop = (document.getElementById('m2RollCallStudentsScroll') || {}).scrollTop || 0;

      const mod = ALL_MODULES_MASTER.find(m => m.id === "M4");
      let pct = 0;
      if (m4SimState.step === 2) pct = 8;
      else if (m4SimState.step === 3) pct = 16;
      else if (m4SimState.step === 4) pct = 24;
      else if (m4SimState.step === 5) pct = 32;
      else if (m4SimState.step === 6) {
        pct = 40
          + (m4SimState.slide3Synced && m4SimState.syncDeactivatedAfterSlide3 ? 12 : 0)
          + (m4SimState.lockActivatedOnce && m4SimState.lockDeactivatedAfterOn ? 12 : 0)
          + (m4SimState.wbCircleDrawn && m4SimState.wbDeactivatedAfterDraw ? 12 : 0)
          + (m4SimState.refSaved && m4SimState.refClosedAfterSave ? 12 : 0)
          + (m4SimState.fullscreenExitedAfterOn ? 6 : 0)
          + (m4SimState.zoomReturned100 ? 6 : 0);
      }

      const navUrlMap = {
        hoy: "https://aidt.app/class-room/6A-lang/today",
        realtime: "https://aidt.app/class-room/6A-lang/real-time",
        progreso: "https://aidt.app/class-room/6A-lang/progress",
        lista_clases: "https://aidt.app/class-room/6A-lang/regular-classes",
        lista_tareas: "https://aidt.app/class-room/6A-lang/tasks",
        info_aula: "https://aidt.app/class-room/6A-lang/info",
        asistencia: "https://aidt.app/class-room/6A-lang/attendance"
      };
      const urlMap = {
        1: "https://aidt.app",
        2: "https://accounts.google.com/v3/signin/accountchooser",
        3: "https://aidt.app/class-room?year=2026",
        4: navUrlMap[m4SimState.activeNav || 'hoy'],
        5: navUrlMap[m4SimState.activeNav || 'realtime'],
        6: m4SimState.browserTab === 'portal'
          ? "https://aidt.app/class-room/6A-lang/real-time"
          : "https://aidt.app/class-room/6A-lang/live-mode"
      };

      // Update Browser Tabs Bar ABOVE the Address Bar (Point 3)
      const tabsTopBar = document.getElementById('studioBrowserTabsTopBar');
      if (tabsTopBar) {
        if (m4SimState.step === 6 && !m4SimState.fullscreenOn) {
          tabsTopBar.classList.remove('hidden');
          tabsTopBar.innerHTML = `
            <button type="button" onclick="m4SimState.browserTab='portal'; renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'))"
                    class="px-3.5 py-1.5 rounded-t-lg flex items-center gap-2 max-w-[195px] transition cursor-pointer ${m4SimState.browserTab==='portal' ? 'bg-[#E8EAED] text-slate-900 font-bold shadow-2xs' : 'bg-transparent hover:bg-white/40 text-slate-600 font-medium'}">
              <span class="w-3.5 h-3.5 rounded bg-[#0B0F17] text-white flex items-center justify-center text-[8px] shrink-0">✦</span>
              <span class="truncate">Portal AIDT</span>
              <span class="text-slate-400 text-[10px] ml-1">×</span>
            </button>
            <button type="button" onclick="m4SimState.browserTab='modo_clase'; renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'))"
                    class="px-3.5 py-1.5 rounded-t-lg flex items-center gap-2 max-w-[195px] transition cursor-pointer ${m4SimState.browserTab==='modo_clase' ? 'bg-[#E8EAED] text-slate-900 font-bold shadow-2xs' : 'bg-transparent hover:bg-white/40 text-slate-600 font-medium'}">
              <span class="w-3.5 h-3.5 rounded bg-[#181C24] text-white flex items-center justify-center text-[8px] shrink-0"><i class="fa-solid fa-chalkboard"></i></span>
              <span class="truncate">Modo Clase</span>
              <span class="text-slate-400 text-[10px] ml-1">×</span>
            </button>
            <span class="px-2 py-1 text-slate-500 text-xs">+</span>
          `;
        } else {
          tabsTopBar.classList.add('hidden');
        }
      }

      let viewportHTML = "";
      if (m4SimState.step === 1) {
        viewportHTML = renderSharedAidtLoginScreen("m4SimState.step=2; renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'))", "Haz clic en «Iniciar sesión con Google».");
      } else if (m4SimState.step === 2) {
        viewportHTML = renderSharedGoogleAccountChooser("m4SimState.step=3; renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'))", "Elige tu cuenta institucional para acceder a la plataforma.");
      } else if (m4SimState.step === 3) {
        viewportHTML = renderSharedListaDeAulas("6A-lang", "m2SimState.activeClassId='6A-lang'; m2SimState.rtStudentDetailOpen=true; m4SimState.step=4; m4SimState.activeNav='hoy'; renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'))", "Ingresa al aula 6A Clase de Lenguaje.");
      } else if (m4SimState.step === 4 || m4SimState.step === 5 || (m4SimState.step === 6 && m4SimState.browserTab === 'portal')) {
        const curNav = m4SimState.activeNav || (m4SimState.step === 4 ? 'hoy' : 'realtime');
        let bodyHTML = '';
        if (curNav === 'hoy') {
          bodyHTML = renderSharedClaseDeHoyHTML('M4');
        } else if (curNav === 'realtime') {
          bodyHTML = renderM2RealtimeClassroomWorkspace();
        } else {
          bodyHTML = renderM2SecondarySubViewHTML(curNav);
        }

        const confirmModalHTML = m4SimState.confirmModalOpen ? `
          <div class="absolute inset-0 bg-slate-950/55 backdrop-blur-[1.5px] z-30 flex items-center justify-center p-4">
            <div style="background-color:#FFFFFF;" class="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
              <div class="flex items-center justify-between">
                <h4 class="text-base font-extrabold text-slate-900">¿Deseas activar el Modo Clase?</h4>
                <button type="button" onclick="m4SimState.confirmModalOpen=false; renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'))" class="text-slate-400 hover:text-slate-700 text-lg leading-none cursor-pointer">×</button>
              </div>
              <p class="text-xs text-slate-600 leading-relaxed">
                Activa el Modo Clase al iniciar una sesión en tiempo real con tus estudiantes para registrar tu asistencia y la ejecución de la clase. Si continúas sin activarlo, la sesión no será registrada como impartida.
              </p>
              <div class="flex justify-end gap-2.5 pt-2">
                <button type="button" onclick="m4SimState.confirmModalOpen=false; renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'))" class="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer">Cancelar</button>
                <button type="button" onclick="clearSimMistakeToast(); m4SimState.confirmModalOpen=false; m4SimState.step=6; m4SimState.browserTab='modo_clase'; m2SimState.rtStudentDetailOpen=false; renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'))" class="px-5 py-2 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-bold shadow-sm cursor-pointer">Activar Modo Clase</button>
              </div>
            </div>
          </div>
        ` : '';

        // Point 2: Only "Pasar lista" in top-right header; user clicks the native "Modo Clase" button inside the classroom workspace
        viewportHTML = renderClonedAidtClassroomFrame({
          classId: '6A-lang',
          activeNav: curNav,
          sidebarCollapsed: m4SimState.sidebarCollapsed,
          onNavFn: 'onM4SidebarNav',
          onToggleCollapseJs: "m4SimState.sidebarCollapsed=!m4SimState.sidebarCollapsed; renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'))",
          onBackToClassesJs: "m4SimState.step=3; renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'))",
          onLogoutJs: "m2SimState.profileMenuOpen=false; m4SimState.step=1; m4SimState.activeNav='hoy'; renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'))",
          topRightExtraHTML: curNav === 'realtime' ? `<button type="button" onclick="m2SimState.rtRollCallModalOpen=true; rerenderActiveClassroomSim()" style="background:linear-gradient(90deg,#A855F7 0%,#3B82F6 100%);" class="px-3.5 py-1.5 rounded-full text-white text-xs font-bold shadow-2xs cursor-pointer">Pasar lista</button>` : '',
          bodyHTML,
          overlayHTML: confirmModalHTML
        });
      } else {
        // STEP 6: NEW TAB "Modo Clase" for 6A Clase de Lenguaje — (1) Construcción - Producto: Un texto instructivo
        const sIdx = m4SimState.selectedSlide || 1;
        const m4SlidesCatalog = [
          { num: 1, stage: "Repaso y anticipación", title: "Detectives de información", score: "6 / 10" },
          { num: 2, stage: "Comprensión", title: "¡Entendamos las tablas! (1)", score: "6 / 10" },
          { num: 3, stage: "Comprensión", title: "¡Entendamos las tablas! (2)", score: "6 / 10" },
          { num: 4, stage: "Ejercitación modelada y guiada", title: "La tabla del recreo", score: "6 / 10" },
          { num: 5, stage: "Ejercitación modelada y guiada", title: "P1", score: "6 / 10" },
          { num: 6, stage: "Ejercitación modelada y guiada", title: "P2", score: "6 / 10" },
          { num: 7, stage: "Ejercitación modelada y guiada", title: "P3", score: "6 / 10" },
          { num: 8, stage: "Ejercitación modelada y guiada", title: "P4", score: "6 / 10" }
        ];
        const curSlideMeta = m4SlidesCatalog.find(x => x.num === sIdx) || m4SlidesCatalog[0];

        // Mini-replicated visual thumbnails of each Language slide for the Left Sidebar (Point 4)
        const renderSlideMiniThumbHTML = (slNum) => {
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
          const qShortMap = {
            5: "¿Qué actividad realiza 1.° grado?",
            6: "¿En qué lugar juega 3.° grado?",
            7: "¿Qué parte de la tabla leemos?",
            8: "¿Cuál grado no tiene actividad?"
          };
          return `
            <div class="h-14 rounded bg-white border border-slate-200 p-1.5 flex flex-col justify-between overflow-hidden text-left">
              <div class="text-[5.5px] font-extrabold text-slate-800 truncate">${qShortMap[slNum] || 'Pregunta'}</div>
              <div class="space-y-0.5 text-[4.8px] text-slate-600">
                <div class="flex items-center gap-1"><span class="w-2 h-2 rounded-full border border-slate-400 inline-flex items-center justify-center">A</span><span>Opción A</span></div>
                <div class="flex items-center gap-1"><span class="w-2 h-2 rounded-full border border-slate-400 inline-flex items-center justify-center">B</span><span>Opción B</span></div>
              </div>
            </div>
          `;
        };

        // Student roster & detail panel
        const m4StudentRows = [
          { id: "hernandez", n: 1, name: "Hernández A...", fullName: "Hernández Aguilar, Carlos", dot: "bg-amber-400", status: "", time: "00:00:00" },
          { id: "alvarado", n: 2, name: "Alvarado Gu...", fullName: "Alvarado Guerrero, Jake Santiago", dot: "bg-emerald-500", status: sIdx === 3 ? "○ (A) 2:00 PM, (B..." : (sIdx === 5 ? "× Juega juegos d..." : "○ C"), time: "00:01:45" },
          { id: "bonilla", n: 3, name: "Bonilla Castr...", fullName: "Bonilla Castro, María Fernanda", dot: "bg-slate-300", status: "", time: "00:00:00" },
          { id: "cruz", n: 4, name: "Cruz Hernán...", fullName: "Cruz Hernández, Diego Alejandro", dot: "bg-emerald-500", status: sIdx === 3 ? "× (A) Voleibol, (B..." : (sIdx === 5 ? "○ Ve una película." : "○ C"), time: "00:01:15" },
          { id: "escobar", n: 5, name: "Escobar Mejí...", fullName: "Escobar Mejía, Valeria Sofía", dot: "bg-rose-500", status: sIdx === 3 ? "× (A) Voleibol, (B..." : (sIdx === 5 ? "○ Ve una película." : "× B"), time: "00:01:16" },
          { id: "flores", n: 6, name: "Flores Ramír...", fullName: "Flores Ramírez, José Daniel", dot: "bg-slate-300", status: "", time: "00:00:00" },
          { id: "garcia", n: 7, name: "García López...", fullName: "García López, Camila Andrea", dot: "bg-emerald-500", status: sIdx === 3 ? "○ (A) 2:00 PM, (B..." : (sIdx === 5 ? "○ Ve una película." : "○ C"), time: "00:01:17" },
          { id: "henriquez", n: 8, name: "Henríquez Po...", fullName: "Henríquez Portillo, Luis Fernando", dot: "bg-emerald-500", status: sIdx === 3 ? "○ (A) 2:00 PM, (B..." : (sIdx === 5 ? "○ Ve una película." : "○ C"), time: "00:01:00" },
          { id: "iraheta", n: 9, name: "Iraheta Molin...", fullName: "Iraheta Molina, Ana Gabriela", dot: "bg-slate-300", status: "", time: "00:00:00" },
          { id: "juarez", n: 10, name: "Juárez Rivas,...", fullName: "Juárez Rivas, Carlos Eduardo", dot: "bg-emerald-500", status: sIdx === 3 ? "○ (A) 2:00 PM, (B..." : (sIdx === 5 ? "○ Ve una película." : "○ C"), time: "00:01:10" }
        ];

        // Roll Call Modal ("Lista de asistencia")
        const attDateToday = m2SimState.attendanceDate || '2026-11-29';
        const recordsToday = m2SimState.attendanceByDate[attDateToday] || m2SimState.attendanceByDate['2026-11-29'];
        const rcNamesMap = {
          hernandez: 'Hernández Aguilar, Carlos',
          alvarado: 'Alvarado Guerrero, Jake Santiago',
          bonilla: 'Bonilla Castro, María Fernanda',
          cruz: 'Cruz Hernández, Diego Alejandro',
          escobar: 'Escobar Mejía, Valeria Sofía',
          flores: 'Flores Ramírez, José Daniel',
          garcia: 'García López, Camila Andrea',
          henriquez: 'Henríquez Portillo, Mateo',
          iraheta: 'Iraheta Molina, Sofía Lucía',
          juarez: 'Juárez Rivas, Sebastián'
        };
        const rcComprobarCount = recordsToday.filter(r => r.status === 'Comprobar').length;
        const rcAusenteCount = recordsToday.filter(r => r.status === 'Ausente').length;
        const rcVisibleRecords = m2SimState.rtRollCallFilter === 'todo'
          ? recordsToday
          : recordsToday.filter(r => r.status.toLowerCase() === m2SimState.rtRollCallFilter);

        const rollCallModalHTML = m2SimState.rtRollCallModalOpen ? `
          <div onclick="m2SimState.rtRollCallModalOpen=false; m2SimState.rtRollCallOpenMenuId=null; renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'))"
               class="absolute inset-0 bg-slate-950/50 z-50 flex items-center justify-center p-4">
            <div onclick="event.stopPropagation(); if(m2SimState.rtRollCallOpenMenuId){m2SimState.rtRollCallOpenMenuId=null; renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'));}" style="background-color:#FFFFFF;" class="w-[92vw] max-w-[440px] bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[82vh]">
              <div class="px-5 pt-4 pb-2 border-b border-slate-100 space-y-3 shrink-0">
                <div class="text-base font-extrabold text-slate-900">Lista de asistencia</div>
                <div class="flex items-center justify-between gap-2">
                  <span class="text-xs font-semibold text-slate-700">29 de noviembre de 2026</span>
                  <button type="button" onclick="event.stopPropagation(); toggleM2RealtimeRollCallSwitch()"
                          style="background-color:${m2SimState.rtRollCallActive ? '#169C53' : '#3256D4'};"
                          class="px-4 py-1.5 rounded-full font-bold text-xs text-white flex items-center gap-1.5 shadow-2xs transition cursor-pointer">
                    <i class="fa-solid fa-rotate text-[10px]"></i>
                    <span>${m2SimState.rtRollCallActive ? 'Pasar lista: ENCENDIDO' : 'Pasar lista: APAGADO'}</span>
                  </button>
                </div>
                <div class="flex items-center gap-4 text-xs font-bold pt-1">
                  <button type="button" onclick="event.stopPropagation(); m2SimState.rtRollCallFilter='todo'; renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'))" class="pb-2 border-b-2 cursor-pointer ${m2SimState.rtRollCallFilter==='todo' ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-400'}">Todo <span class="text-emerald-600">${recordsToday.length}</span></button>
                  <button type="button" onclick="event.stopPropagation(); m2SimState.rtRollCallFilter='comprobar'; renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'))" class="pb-2 border-b-2 cursor-pointer ${m2SimState.rtRollCallFilter==='comprobar' ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-400'}">Comprobar ${rcComprobarCount}</button>
                  <button type="button" onclick="event.stopPropagation(); m2SimState.rtRollCallFilter='ausente'; renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'))" class="pb-2 border-b-2 cursor-pointer ${m2SimState.rtRollCallFilter==='ausente' ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-400'}">Ausente ${rcAusenteCount}</button>
                </div>
              </div>

              <div id="m2RollCallStudentsScroll" class="px-5 py-1 overflow-y-auto custom-scroll divide-y divide-slate-100 text-xs flex-1 min-h-[180px] max-h-[290px]">
                ${rcVisibleRecords.map((rec, idx) => {
                  const isMenuOpen = m2SimState.rtRollCallOpenMenuId === rec.id;
                  const pillStyle = rec.status === 'Asistencia'
                    ? 'bg-purple-50 text-purple-700 border-purple-200'
                    : (rec.status === 'Ausente' ? 'bg-amber-50 text-amber-700 border-amber-200' : 'bg-slate-100 text-slate-700 border-slate-200');
                  return `
                    <div class="py-2.5 flex items-center justify-between gap-2">
                      <div class="flex items-center gap-3 min-w-0">
                        <span class="font-mono text-slate-400 w-4">${idx + 1}</span>
                        <span class="font-normal text-slate-900 truncate">${rcNamesMap[rec.id]}</span>
                      </div>
                      <div class="flex items-center gap-2 shrink-0 relative">
                        <button type="button" onclick="event.stopPropagation(); m2SimState.rtRollCallOpenMenuId=(m2SimState.rtRollCallOpenMenuId==='${rec.id}' ? null : '${rec.id}'); renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'))"
                                class="px-3 py-1 rounded-lg border text-[11px] font-semibold flex items-center gap-1.5 cursor-pointer ${pillStyle}">
                          <span>${rec.status}</span>
                          <i class="fa-solid fa-chevron-down text-[9px]"></i>
                        </button>
                        ${isMenuOpen ? `
                          <div onclick="event.stopPropagation()" style="background-color:#FFFFFF;" class="absolute right-8 ${idx >= rcVisibleRecords.length - 2 ? 'bottom-8' : 'top-8'} z-50 w-36 bg-white rounded-xl border border-slate-200 shadow-xl py-1 text-xs">
                            <button type="button" onclick="event.stopPropagation(); setM2StudentAttendanceStatus('${rec.id}', 'Ausente'); m2SimState.rtRollCallOpenMenuId=null; renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'))" class="w-full px-3 py-1.5 text-left hover:bg-amber-50 text-amber-700 font-semibold flex items-center gap-2 cursor-pointer"><span class="w-2 h-2 rounded-full bg-amber-500"></span>Ausente</button>
                            <button type="button" onclick="event.stopPropagation(); setM2StudentAttendanceStatus('${rec.id}', 'Asistencia'); m2SimState.rtRollCallOpenMenuId=null; renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'))" class="w-full px-3 py-1.5 text-left hover:bg-purple-50 text-purple-700 font-semibold flex items-center gap-2 cursor-pointer"><span class="w-2 h-2 rounded-full bg-purple-600"></span>Asistencia</button>
                            <button type="button" onclick="event.stopPropagation(); setM2StudentAttendanceStatus('${rec.id}', 'Comprobar'); m2SimState.rtRollCallOpenMenuId=null; renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'))" class="w-full px-3 py-1.5 text-left hover:bg-slate-50 text-slate-700 font-semibold flex items-center gap-2 cursor-pointer"><span class="w-2 h-2 rounded-full bg-slate-400"></span>Comprobar</button>
                          </div>
                        ` : ''}
                        <button type="button" onclick="event.stopPropagation(); toggleM2StudentDeviceIssue('${rec.id}')" class="w-7 h-7 rounded-lg border flex items-center justify-center text-xs cursor-pointer ${rec.deviceIssue ? 'bg-rose-50 border-rose-300 text-rose-600' : 'border-slate-200 text-slate-400'}">
                          <i class="fa-solid fa-tablet-screen-button"></i>
                        </button>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>

              <div class="px-5 py-3 border-t border-slate-100 bg-white space-y-1.5 shrink-0 text-xs">
                <div class="font-bold text-slate-800">Nota</div>
                <textarea rows="2" oninput="m2SimState.rtRollCallNote=this.value" placeholder="Por favor, escribe el contenido aquí." class="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-700 resize-none focus:outline-none focus:border-slate-400">${m2SimState.rtRollCallNote || ''}</textarea>
              </div>

              <div class="px-5 py-3 border-t border-slate-100 flex justify-end shrink-0">
                <button type="button" onclick="m2SimState.rtRollCallModalOpen=false; m2SimState.rtRollCallOpenMenuId=null; renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'))"
                        class="px-4 py-1.5 rounded-xl border border-slate-200 text-slate-700 font-semibold text-xs hover:bg-slate-50 cursor-pointer">
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        ` : '';

        // Split Screen Logic: Two completely independent viewports side-by-side (`Vista de docente` | `Vista de estudiante`)
        const showSplitStudent = !m4SimState.fullscreenOn && (
          m4SimState.syncOn ||
          m4SimState.lockOn ||
          (m4SimState.refSaved && m4SimState.refDrawerOpen)
        );

        const zoomScaleMap = { 100: 1, 125: 1.07, 150: 1.14, 75: 0.88 };
        const curZoomScale = zoomScaleMap[m4SimState.zoomLevel] || 1;

        const renderM4TeacherSlideContent = (slideNum) => {
          if (slideNum === 3) {
            return `
              <div class="space-y-4">
                <div class="text-xs sm:text-sm font-extrabold text-slate-900">Selecciona las palabras correctas para completar la tabla.</div>
                <div class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-3">
                  <div id="m4HorarioDeportesTitle" class="text-center font-extrabold text-xl sm:text-2xl text-slate-900 tracking-tight py-1">Horario de deportes</div>
                  <div class="grid grid-cols-4 text-center text-xl select-none">
                    <span>⚾</span><span>🏐</span><span>🏀</span><span>⚽</span>
                  </div>
                  <table class="w-full text-center text-xs sm:text-[13px] border-2 border-slate-800 border-collapse">
                    <thead>
                      <tr class="font-extrabold text-slate-900">
                        <th style="background-color:#C7D2FE;" class="p-2.5 border border-slate-700">Hora</th>
                        <th style="background-color:#FED7AA;" class="p-2.5 border border-slate-700">Miércoles</th>
                        <th style="background-color:#FED7AA;" class="p-2.5 border border-slate-700">Viernes</th>
                        <th style="background-color:#FED7AA;" class="p-2.5 border border-slate-700">(C)</th>
                      </tr>
                    </thead>
                    <tbody class="font-bold text-slate-800">
                      <tr>
                        <td style="background-color:#E0E7FF;" class="p-2.5 border border-slate-700">(A)</td>
                        <td class="p-2.5 border border-slate-700">Fútbol</td>
                        <td class="p-2.5 border border-slate-700">Baloncesto</td>
                        <td class="p-2.5 border border-slate-700">Natación</td>
                      </tr>
                      <tr>
                        <td style="background-color:#E0E7FF;" class="p-2.5 border border-slate-700">3:00 PM</td>
                        <td class="p-2.5 border border-slate-700">Baloncesto</td>
                        <td class="p-2.5 border border-slate-700">(B)</td>
                        <td class="p-2.5 border border-slate-700">Fútbol</td>
                      </tr>
                      <tr>
                        <td style="background-color:#E0E7FF;" class="p-2.5 border border-slate-700">4:00 PM</td>
                        <td class="p-2.5 border border-slate-700">Voleibol</td>
                        <td class="p-2.5 border border-slate-700">Fútbol</td>
                        <td class="p-2.5 border border-slate-700">Baloncesto</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div class="grid grid-cols-3 gap-4 max-w-md mx-auto text-center text-xs">
                  <div class="space-y-1.5">
                    <span class="inline-block px-2 py-0.5 rounded bg-[#E0E7FF] text-[#4338CA] font-extrabold">(A)</span>
                    <div class="h-10 rounded-xl border border-dashed border-slate-300 bg-slate-50"></div>
                  </div>
                  <div class="space-y-1.5">
                    <span class="inline-block px-2 py-0.5 rounded bg-[#FEF3C7] text-[#B45309] font-extrabold">(B)</span>
                    <div class="h-10 rounded-xl border border-dashed border-slate-300 bg-slate-50"></div>
                  </div>
                  <div class="space-y-1.5">
                    <span class="inline-block px-2 py-0.5 rounded bg-[#FFEDD5] text-[#C2410C] font-extrabold">(C)</span>
                    <div class="h-10 rounded-xl border border-dashed border-slate-300 bg-slate-50"></div>
                  </div>
                </div>

                <div class="text-[11px] text-slate-400 text-center">ⓘ Si hay varios espacios, elige los bloques en orden. Para cancelar, vuelve a elegir el bloque.</div>

                <div class="flex items-center justify-center gap-3">
                  <span class="px-5 py-2 rounded-2xl border border-slate-200 bg-white shadow-2xs text-xs font-extrabold text-slate-900">Voleibol</span>
                  <span class="px-5 py-2 rounded-2xl border border-slate-200 bg-white shadow-2xs text-xs font-extrabold text-slate-900">Sábado</span>
                  <span class="px-5 py-2 rounded-2xl border border-slate-200 bg-white shadow-2xs text-xs font-extrabold text-slate-900">2:00 PM</span>
                </div>
              </div>
            `;
          }
          return renderSharedLanguageSlideHTML(1, slideNum, false, slideNum === 1 ? 'C' : '', false, '');
        };

        // Independent Student Screen (Right Window when Dual Screen is Active)
        const stuActiveNum = m4SimState.syncOn ? sIdx : (m4SimState.stuSlideNum || sIdx);
        const stuSlidesList = [
          { num: 1, stage: "Repaso y anticipación", title: "Detectives de información", time: "01:35", done: false },
          { num: 2, stage: "Comprensión", title: "¡Entendamos las tablas! (1)", time: "00:00", done: false },
          { num: 3, stage: "Comprensión", title: "¡Entendamos las tablas! (2)", time: "00:04", done: false },
          { num: 4, stage: "Ejercitación modelada y guiada", title: "La tabla del recreo", time: "00:01", done: true },
          { num: 5, stage: "Ejercitación modelada y guiada", title: "P1", time: "00:00", done: false },
          { num: 6, stage: "Ejercitación modelada y guiada", title: "P2", time: "00:00", done: false },
          { num: 7, stage: "Ejercitación modelada y guiada", title: "P3", time: "00:00", done: false },
          { num: 8, stage: "Ejercitación modelada y guiada", title: "P4", time: "00:00", done: false }
        ];
        const slideHasSharedRef = m4SimState.refSaved && stuActiveNum === 3;

        const independentStudentWindowHTML = `
          <div class="xl:col-span-6 flex flex-col h-full overflow-hidden rounded-xl border border-slate-300 shadow-sm bg-white relative">
            <div class="px-3 py-1.5 bg-[#064E3B] text-white text-[10.5px] font-bold flex items-center justify-between shrink-0">
              <span><i class="fa-solid fa-user-graduate text-[#34D399] mr-1.5"></i>Vista de estudiante</span>
              <span class="text-emerald-200 font-mono">Carlos Hernández Aguilar (CH)</span>
            </div>

            ${m4SimState.syncOn ? `
              <div class="py-1.5 px-3 bg-[#16A34A] text-white text-[11px] font-bold text-center flex items-center justify-center gap-1.5 shrink-0">
                <i class="fa-solid fa-rotate text-[10px]"></i>
                <span>Modo de clase sincronizada</span>
              </div>
            ` : ''}

            <!-- Student Top Bar -->
            <div class="px-3.5 py-2 bg-white border-b border-slate-200 flex items-center justify-between text-[11px] shrink-0">
              <div class="flex items-center gap-2 min-w-0">
                <span class="text-slate-500 font-semibold">‹ Lista de clases regulares</span>
                <span class="font-extrabold text-slate-900">Aprender</span>
                <span class="text-slate-500 truncate hidden sm:inline">Clase de Lenguaje – Clase de Lenguaje 6° grado</span>
              </div>
              <span class="w-6 h-6 rounded-full bg-[#F97316] text-white font-bold text-[10px] flex items-center justify-center shrink-0">CH</span>
            </div>

            <!-- Student Body -->
            <div class="flex-1 flex overflow-hidden relative">
              <div class="w-12 bg-white border-r border-slate-200 p-1.5 overflow-y-auto custom-scroll space-y-1.5 text-[10px] shrink-0 flex flex-col items-center" title="Panel lateral contraído">
                <div class="w-8 h-7 rounded-lg border border-slate-200 text-slate-700 font-bold flex items-center justify-center text-[9.5px]" title="Lista de clases: 1 / 1">
                  <i class="fa-solid fa-list"></i>
                </div>
                <div class="space-y-1 pt-1 border-t border-slate-100 w-full">
                  ${stuSlidesList.map(st => `
                    <button type="button" onclick="handleM4StudentSlideClick(${st.num})"
                            title="${st.num}. ${st.title}"
                            class="w-full py-1.5 rounded-lg text-center flex flex-col items-center justify-center gap-0.5 transition cursor-pointer ${stuActiveNum===st.num ? 'bg-blue-50 border border-blue-300 font-extrabold text-[#2563EB]' : 'text-slate-600 hover:bg-slate-50'}">
                      <span class="font-mono text-[9.5px]">${st.num}</span>
                      ${st.done ? '<span class="text-emerald-600 text-[8px] leading-none">✓</span>' : ''}
                    </button>
                  `).join('')}
                </div>
              </div>
              <div class="hidden">
                <div class="px-2 py-1 rounded-full border border-slate-200 text-slate-700 font-bold text-center">
                  <i class="fa-solid fa-list mr-1"></i>Lista de clases: 1 / 1
                </div>
                <div class="space-y-0.5">
                  <span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 font-bold text-[9px]"><i class="fa-solid fa-lock-open text-[8px]"></i>En público</span>
                  <div class="font-extrabold text-slate-900 text-[11px] leading-snug">(1) Construcción - Producto: Un texto instructivo</div>
                  <div class="text-slate-400 text-[9.5px]">Repaso</div>
                </div>
                <div class="space-y-1 pt-1 border-t border-slate-100">
                  ${stuSlidesList.map(st => `
                    <button type="button" onclick="handleM4StudentSlideClick(${st.num})"
                            class="w-full px-2 py-1.5 rounded-lg text-left flex items-center gap-1.5 transition cursor-pointer ${stuActiveNum===st.num ? 'bg-blue-50 border border-blue-200 font-bold text-slate-900' : 'text-slate-600 hover:bg-slate-50'}">
                      ${st.done ? '<span class="text-emerald-600 font-bold">✓</span>' : '<span class="w-2.5 h-2.5 rounded-full border border-dashed border-slate-300 shrink-0"></span>'}
                      <span class="font-mono text-[9px] text-slate-400">${st.time}</span>
                      <span class="truncate">· ${st.title}</span>
                    </button>
                  `).join('')}
                </div>
              </div>

              <div class="flex-1 min-w-0 p-3 bg-white overflow-y-auto custom-scroll flex flex-col justify-between relative">
                <div class="flex items-center justify-between pb-2">
                  <span class="w-7 h-7 rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-700 flex items-center justify-center text-xs"><i class="fa-solid fa-layer-group"></i></span>
                  <div class="flex items-center gap-1.5">
                    <span class="w-7 h-7 rounded-lg border border-slate-200 bg-white text-slate-500 flex items-center justify-center text-xs"><i class="fa-solid fa-pen"></i></span>
                    <button type="button" onclick="m4SimState.stuRefOpen=!m4SimState.stuRefOpen; if(m4SimState.refSaved && m4SimState.stuRefOpen){m4SimState.stuRefVerified=true;} renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'))"
                            title="Material de referencia"
                            class="w-7 h-7 rounded-lg border flex items-center justify-center text-xs cursor-pointer ${m4SimState.stuRefOpen ? 'border-emerald-400 bg-emerald-50 text-emerald-700' : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'}">
                      <i class="fa-solid fa-puzzle-piece"></i>
                    </button>
                  </div>
                </div>

                <div class="my-auto">
                  ${stuActiveNum === 3 ? renderM4TeacherSlideContent(3) : renderSharedLanguageSlideHTML(1, stuActiveNum, true, '', false, '')}
                </div>

                <div class="pt-2 flex justify-end">
                  <span class="px-3 py-1 rounded-full bg-white border border-slate-200 shadow-xs text-[10px] font-bold text-slate-700 flex items-center gap-1">
                    <i class="fa-solid fa-robot text-[#2563EB]"></i> Tutor AI
                  </span>
                </div>
              </div>

              ${m4SimState.stuRefOpen ? `
                <div class="w-44 bg-white border-l border-slate-200 p-3 flex flex-col justify-between text-xs shrink-0">
                  <div class="space-y-2.5">
                    <div class="flex items-center justify-between border-b border-slate-100 pb-1.5">
                      <span class="font-extrabold text-slate-900">Material de referencia</span>
                      <button type="button" onclick="m4SimState.stuRefOpen=false; renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'))" class="text-slate-400 hover:text-slate-800 cursor-pointer">×</button>
                    </div>
                    ${slideHasSharedRef ? `
                      <div class="p-2 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                        <div class="font-extrabold text-slate-900 truncate">${m4SimState.refTitle || 'Ejemplo'}</div>
                        ${m4SimState.refImageDataUrl
                          ? `<img src="${m4SimState.refImageDataUrl}" alt="${m4SimState.refTitle}" class="w-full max-h-28 object-contain rounded-lg bg-white border border-slate-100">`
                          : `<div class="h-20 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 text-xl"><i class="fa-regular fa-image"></i></div>`}
                        <button type="button" onclick="triggerM4StudentImageDownload()"
                                class="w-full py-1.5 px-2 rounded-lg bg-[#0B0F17] hover:bg-[#1A64FF] text-white text-[10.5px] font-bold flex items-center justify-center gap-1.5 cursor-pointer">
                          <i class="fa-solid fa-download text-[9px]"></i>
                          <span>Guardar imagen como...</span>
                        </button>
                      </div>
                    ` : `
                      <div class="py-10 text-center space-y-1.5 text-[10.5px] text-slate-400">
                        <i class="fa-solid fa-magnifying-glass text-base"></i>
                        <div>No se han añadido materiales de referencia en esta actividad.</div>
                      </div>
                    `}
                  </div>
                  <span></span>
                </div>
              ` : ''}
            </div>

            ${m4SimState.lockOn ? `
              <div class="absolute inset-0 bg-slate-950/75 backdrop-blur-[2px] text-white flex flex-col items-center justify-center p-6 text-center space-y-2.5 z-30 select-none">
                <i class="fa-solid fa-lock text-2xl"></i>
                <div class="text-sm font-extrabold">Pantalla bloqueada. Presta atención a la pantalla del profesor.</div>
              </div>
            ` : ''}
          </div>
        `;

        // Identical "Material de referencia" drawer matching Clase regular en tiempo real (Point 4)
        const refListSorted = m4SimState.refSortOrder === 'az'
          ? [...(m4SimState.refItems || [])].sort((a, b) => (a.title || '').localeCompare(b.title || ''))
          : (m4SimState.refItems || []);
        const canSaveM4Ref = !!(m4SimState.refTitle || '').trim() && (!!m4SimState.refImageName || !!(m4SimState.refBody || '').trim());

        const identicalRefDrawerHTML = (!m4SimState.fullscreenOn && m4SimState.refDrawerOpen) ? `
          <div class="w-[275px] xl:w-[295px] shrink-0 bg-white border-l border-slate-200 p-4 flex flex-col justify-between overflow-hidden">
            <div class="space-y-2.5 shrink-0">
              <div class="flex items-center justify-between">
                <span class="text-sm font-extrabold text-slate-900">Material de referencia</span>
                <button type="button" onclick="toggleM4RefDrawer()" title="Cerrar Material de referencia" class="w-6 h-6 rounded hover:bg-slate-100 text-slate-400 hover:text-slate-800 flex items-center justify-center text-base cursor-pointer">×</button>
              </div>

              <div class="border-b border-slate-200 flex items-center gap-4 text-xs font-bold">
                <span class="pb-2 border-b-2 border-[#2563EB] text-[#2563EB]">Mi material</span>
              </div>

              ${refListSorted.length > 0 ? `
                <div class="pt-0.5">
                  <select onchange="m4SimState.refSortOrder=this.value; renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'))"
                          class="px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-[11px] font-semibold text-slate-700 cursor-pointer">
                    <option value="newest" ${m4SimState.refSortOrder==='newest' ? 'selected' : ''}>Ordena... (Reciente)</option>
                    <option value="az" ${m4SimState.refSortOrder==='az' ? 'selected' : ''}>Ordena... (A - Z)</option>
                  </select>
                </div>
              ` : ''}
            </div>

            <div class="flex-1 overflow-y-auto custom-scroll my-2.5 pr-0.5 flex flex-col">
              ${refListSorted.length === 0 ? `
                <div class="flex-1 rounded-2xl border border-dashed border-slate-200 bg-white p-4 flex flex-col items-center justify-center text-center space-y-2.5">
                  <div class="relative w-14 h-14 flex items-center justify-center text-slate-300">
                    <i class="fa-regular fa-file-lines text-4xl text-slate-200"></i>
                    <i class="fa-solid fa-magnifying-glass text-2xl text-slate-400 absolute -left-0.5 top-2"></i>
                  </div>
                  <p class="text-[11px] text-slate-500 leading-relaxed max-w-[205px]">
                    No se han añadido materiales de referencias.<br>
                    <strong class="font-semibold text-slate-600">[Agregar material de referencia]</strong> Presiona el botón para registrar.
                  </p>
                </div>
              ` : `
                <div class="space-y-3">
                  ${refListSorted.map(item => `
                    <div class="p-3 rounded-2xl border border-slate-200/90 bg-white hover:border-slate-300 transition space-y-2 text-xs relative shadow-2xs">
                      <div class="flex items-center justify-between gap-2">
                        <div class="font-extrabold text-slate-900 truncate">${item.title}</div>
                        <span class="w-6 h-6 rounded-lg text-slate-500 flex items-center justify-center font-bold shrink-0">•••</span>
                      </div>
                      ${item.dataUrl ? `
                        <div class="rounded-xl border border-slate-100 bg-[#FAFAFA] p-1.5 flex items-center justify-center">
                          <img src="${item.dataUrl}" alt="${item.title}" class="w-full max-h-36 object-contain rounded-lg">
                        </div>
                      ` : ''}
                      ${item.body ? `<p class="text-[11px] text-slate-600 leading-snug">${item.body}</p>` : ''}
                    </div>
                  `).join('')}
                </div>
              `}
            </div>

            <div class="shrink-0">
              ${m4SimState.refAddingForm ? `
                <div class="space-y-2.5 text-xs bg-white pt-1">
                  <input type="text" id="m4RefTitleInput" value="${m4SimState.refTitle || ''}" oninput="m4SimState.refTitle=this.value; updateM4RefSaveBtnState()"
                         placeholder="Ingrese título"
                         class="w-full px-3.5 py-2 rounded-xl border border-slate-900 bg-white text-slate-900 font-medium placeholder:text-slate-400 focus:outline-none">

                  <div class="rounded-xl border border-slate-300 bg-white p-2.5 space-y-2">
                    ${m4SimState.refImageName ? `
                      <div class="relative rounded-xl border border-slate-200 bg-[#FAFAFA] p-2 flex flex-col items-center justify-center">
                        <button type="button" onclick="m4SimState.refImageName=''; m4SimState.refImageDataUrl=''; renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'))"
                                title="Quitar archivo" class="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-slate-800/75 text-white text-[10px] flex items-center justify-center cursor-pointer">×</button>
                        ${m4SimState.refImageDataUrl ? `<img src="${m4SimState.refImageDataUrl}" alt="Vista previa" class="w-full max-h-28 object-contain rounded-lg">` : ''}
                        <span class="text-[10px] text-slate-500 mt-1 truncate max-w-full">${m4SimState.refImageName}</span>
                      </div>
                    ` : `
                      <textarea rows="2" oninput="m4SimState.refBody=this.value"
                                placeholder="Por favor, ingrese el contenido."
                                class="w-full text-xs text-slate-800 placeholder:text-slate-400 resize-none focus:outline-none">${m4SimState.refBody || ''}</textarea>
                    `}

                    <div class="flex items-center justify-between gap-2 pt-1 text-[11px] font-semibold text-slate-600">
                      <label class="flex items-center gap-1.5 hover:text-slate-900 cursor-pointer">
                        <input type="file" accept="image/*" onchange="handleM4RefImageFileSelect(this)" class="hidden">
                        <i class="fa-regular fa-image text-slate-500"></i>
                        <span>Agregar imagen</span>
                      </label>
                      <button type="button" onclick="loadM4SampleRefImage()" class="text-[10px] font-bold text-[#2563EB] hover:underline cursor-pointer">
                        Imagen ejemplo
                      </button>
                    </div>
                  </div>

                  <div class="flex items-center justify-end gap-3 pt-0.5">
                    <button type="button" onclick="m4SimState.refAddingForm=false; m4SimState.refTitle=''; m4SimState.refBody=''; m4SimState.refImageName=''; m4SimState.refImageDataUrl=''; renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'))"
                            class="px-3 py-2 text-xs font-semibold text-slate-700 hover:text-slate-950 cursor-pointer">
                      Cancelar
                    </button>
                    <button type="button" id="btnSaveM4RefMat" ${canSaveM4Ref ? '' : 'disabled'} onclick="saveM4RefMaterial()"
                            style="background-color:${canSaveM4Ref ? '#10B981' : '#B8D4FE'};"
                            class="px-4 py-2 rounded-xl text-white font-bold text-xs transition ${canSaveM4Ref ? 'shadow-2xs cursor-pointer' : 'cursor-not-allowed'}">
                      Guardar
                    </button>
                  </div>
                </div>
              ` : `
                <button type="button" onclick="m4SimState.refAddingForm=true; m4SimState.refTitle=''; m4SimState.refBody=''; m4SimState.refImageName=''; m4SimState.refImageDataUrl=''; renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'))"
                        style="background-color:#2563EB;"
                        class="w-full py-2.5 px-3 rounded-xl hover:opacity-95 text-white font-bold text-xs shadow-2xs transition flex items-center justify-center gap-1.5 cursor-pointer">
                  <i class="fa-solid fa-plus text-[11px]"></i>
                  <span>Agregar material de referencia</span>
                </button>
              `}
            </div>
          </div>
        ` : '';

        const selDetailStuM4 = m4StudentRows.find(s => s.id === m2SimState.rtSelectedStudentId) || null;

        // Teacher Screen Body (with literal edge-to-edge fullscreen when m4SimState.fullscreenOn is true)
        const teacherLiveWindowHTML = `
          <div class="flex flex-col flex-1 h-full bg-white select-none overflow-hidden relative ${m4SimState.fullscreenOn ? '' : 'rounded-none'}">
            ${m4SimState.fullscreenOn ? `
              <!-- Literal 100% Edge-to-Edge Fullscreen Overlay Controls: Top-Center Close X + Auto-dismissing Esc Toast -->
              <div id="m4FullscreenEscHintToast" style="background-color:rgba(17,24,39,0.92);" class="absolute top-14 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-lg text-white text-xs font-medium shadow-2xl flex items-center gap-2 pointer-events-none transition-opacity duration-300">
                <span>Para salir de la pantalla completa, presiona</span>
                <kbd class="px-1.5 py-0.5 rounded border border-slate-400 bg-slate-800 font-mono text-[11px] font-bold">Esc</kbd>
              </div>
              <button type="button" onclick="exitM4Fullscreen()" title="Salir de pantalla completa (Esc)"
                      class="absolute top-3 left-1/2 -translate-x-1/2 z-50 w-10 h-10 rounded-full bg-slate-900/85 hover:bg-slate-800 text-white border border-white/25 flex items-center justify-center text-lg shadow-2xl cursor-pointer">
                ×
              </button>
            ` : `
              <!-- Dark Modo Clase Top Toolbar (#181C24 — Icon-only compact single row in Dual Split View) -->
              <div class="px-3 py-2 bg-[#181C24] text-white flex flex-nowrap items-center justify-between gap-1.5 text-[11px] shrink-0 overflow-x-auto">
                <div class="flex items-center gap-2 min-w-0 shrink">
                  <span class="font-extrabold text-slate-100 truncate">Clase de Lenguaje</span>
                </div>

                <div class="flex flex-nowrap items-center gap-1.5 shrink-0">
                  <button type="button" onclick="toggleM4Lock()" title="Bloqueo de pantalla:${m4SimState.lockOn ? 'ON' : 'OFF'}"
                          class="${showSplitStudent ? 'w-8 h-8 justify-center' : 'px-3 py-1.5 gap-1.5'} rounded-lg font-bold flex items-center transition cursor-pointer ${m4SimState.lockOn ? 'bg-white text-slate-900 ring-2 ring-[#10B981]' : 'bg-white/10 hover:bg-white/20 text-slate-200'}">
                    <i class="fa-solid fa-lock text-xs"></i>
                    <span class="${showSplitStudent ? 'hidden' : ''}">Bloqueo de pantalla:${m4SimState.lockOn ? 'ON' : 'OFF'}</span>
                  </button>

                  <button type="button" onclick="toggleM4Sync()" title="Sincronización:${m4SimState.syncOn ? 'ON' : 'OFF'}"
                          class="${showSplitStudent ? 'w-8 h-8 justify-center' : 'px-3 py-1.5 gap-1.5'} rounded-lg font-bold flex items-center transition cursor-pointer ${m4SimState.syncOn ? 'bg-white text-slate-900 ring-2 ring-[#10B981]' : 'bg-white/10 hover:bg-white/20 text-slate-200'}">
                    <i class="fa-solid fa-rotate text-xs"></i>
                    <span class="${showSplitStudent ? 'hidden' : ''}">Sincronización:${m4SimState.syncOn ? 'ON' : 'OFF'}</span>
                  </button>

                  <button type="button" onclick="toggleM4Whiteboard()" title="Pizarra:${m4SimState.whiteboardOn ? 'ON' : 'OFF'}"
                          class="${showSplitStudent ? 'w-8 h-8 justify-center' : 'px-3 py-1.5 gap-1.5'} rounded-lg font-bold flex items-center transition cursor-pointer ${m4SimState.whiteboardOn ? 'bg-white text-slate-900 ring-2 ring-[#10B981]' : 'bg-white/10 hover:bg-white/20 text-slate-200'}">
                    <i class="fa-solid fa-pen text-xs"></i>
                    <span class="${showSplitStudent ? 'hidden' : ''}">Pizarra:${m4SimState.whiteboardOn ? 'ON' : 'OFF'}</span>
                  </button>

                  <button type="button" onclick="toggleM4RefDrawer()" title="Material de referencia"
                          class="w-8 h-8 rounded-lg flex items-center justify-center transition cursor-pointer ${m4SimState.refDrawerOpen ? 'bg-white text-slate-900 ring-2 ring-[#10B981]' : 'bg-white/10 hover:bg-white/20 text-slate-200'}">
                    <i class="fa-solid fa-puzzle-piece text-xs"></i>
                  </button>

                  <div class="h-4 w-px bg-slate-700 mx-0.5"></div>

                  <button type="button" onclick="toggleM4Fullscreen()" title="Pantalla completa"
                          class="w-8 h-8 rounded-lg flex items-center justify-center transition cursor-pointer ${m4SimState.fullscreenOn ? 'bg-white text-slate-900 ring-2 ring-[#10B981]' : 'bg-white/10 hover:bg-white/20 text-slate-200'}">
                    <i class="fa-solid fa-expand text-xs"></i>
                  </button>

                  <button type="button" onclick="cycleM4Zoom()" title="Zoom (${m4SimState.zoomLevel}%)"
                          class="${showSplitStudent ? 'w-8 h-8 justify-center' : 'px-2.5 py-1.5 gap-1'} rounded-lg font-mono font-bold flex items-center transition cursor-pointer ${m4SimState.zoomLevel !== 100 ? 'bg-white text-slate-900 ring-2 ring-[#10B981]' : 'bg-white/10 hover:bg-white/20 text-slate-200'}">
                    <i class="fa-solid fa-magnifying-glass-plus text-xs"></i>
                    <span class="${showSplitStudent ? 'hidden' : ''}">${m4SimState.zoomLevel}%</span>
                  </button>

                  <button type="button" onclick="m2SimState.rtRollCallModalOpen=true; renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'))" title="Pasar lista"
                          class="${showSplitStudent ? 'w-8 h-8 justify-center' : 'px-3 py-1.5 gap-1.5'} rounded-lg bg-[#2563EB] hover:bg-blue-600 text-white font-bold flex items-center cursor-pointer">
                    <i class="fa-regular fa-id-card text-xs"></i>
                    <span class="${showSplitStudent ? 'hidden' : ''}">Pasar lista</span>
                  </button>

                  <button type="button" onclick="m2SimState.rtStudentDetailOpen=!m2SimState.rtStudentDetailOpen; if(m2SimState.rtStudentDetailOpen){m4SimState.refDrawerOpen=false;} renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'))"
                          title="Detalle por estudiante (6/10)"
                          class="${showSplitStudent ? 'w-8 h-8 justify-center' : 'px-2.5 py-1.5 gap-1'} rounded-lg font-bold flex items-center transition cursor-pointer ${m2SimState.rtStudentDetailOpen ? 'bg-white text-slate-900' : 'bg-white/10 hover:bg-white/20 text-slate-200'}">
                    <i class="fa-solid fa-user-group text-xs"></i>
                    <span class="${showSplitStudent ? 'hidden' : ''}">6/10</span>
                  </button>
                </div>
              </div>
            `}

            <!-- Flex Workspace inside Teacher Live Window (Balanced Proportions on Any Monitor) -->
            <div class="flex-1 flex relative overflow-hidden">
              <!-- Left Dark Slide Sidebar with Mini-Replicated Class Thumbnails (Auto-collapsed in Dual Split View for balanced proportions) -->
              ${!m4SimState.fullscreenOn ? (showSplitStudent ? `
                <div id="m4LeftSlidesScroll" class="w-14 shrink-0 bg-[#1E232D] text-white p-1.5 space-y-1.5 border-r border-slate-700 overflow-y-auto custom-scroll flex flex-col items-center">
                  <div class="text-[9px] font-mono text-slate-400 py-1 border-b border-slate-700 w-full text-center">6A</div>
                  ${m4SlidesCatalog.map(sl => `
                    <button type="button" onclick="selectM4Slide(${sl.num})" title="${sl.num}. ${sl.title}"
                            class="w-full py-1.5 px-1 rounded-lg border text-center transition cursor-pointer flex flex-col items-center gap-0.5 ${sIdx === sl.num ? 'border-[#3B82F6] bg-white text-slate-900 font-extrabold shadow-xs' : 'border-slate-700 bg-slate-800/80 text-slate-200 hover:bg-slate-700'}">
                      <span class="font-mono text-[10px]">${sl.num}</span>
                      <span class="text-[7px] leading-none opacity-75">6/10</span>
                    </button>
                  `).join('')}
                </div>
              ` : `
                <div id="m4LeftSlidesScroll" class="w-[165px] lg:w-[195px] shrink-0 bg-[#1E232D] text-white p-2.5 space-y-2.5 border-r border-slate-700 overflow-y-auto custom-scroll">
                  <div class="text-[10px] text-slate-400">Clase de Lenguaje 6° grado</div>
                  <div class="text-[11px] font-bold leading-snug">(1) Construcción - Producto: Un texto instructivo</div>
                  <div class="space-y-2 pt-1">
                    ${m4SlidesCatalog.map(sl => `
                      <div class="space-y-1">
                        ${sl.num === 1 ? `<div class="text-[10px] text-emerald-400 font-bold">● Repaso y anticipación</div>` : ''}
                        ${sl.num === 2 ? `<div class="text-[10px] text-emerald-400 font-bold pt-1">● Comprensión</div>` : ''}
                        ${sl.num === 4 ? `<div class="text-[10px] text-emerald-400 font-bold pt-1">● Ejercitación modelada y guiada</div>` : ''}
                        <div onclick="selectM4Slide(${sl.num})"
                             class="p-2 rounded-lg border-2 transition cursor-pointer ${sIdx === sl.num ? 'border-[#3B82F6] bg-white text-slate-900 shadow-sm' : 'border-slate-700 bg-white/95 text-slate-700 opacity-85 hover:opacity-100'}">
                          <div class="flex items-center justify-between text-[9px] font-bold mb-1">
                            <span>${sl.num}</span>
                            <span class="px-1.5 py-0.2 rounded bg-blue-50 text-[#2563EB] font-mono">👥 6/10</span>
                          </div>
                          ${renderSlideMiniThumbHTML(sl.num)}
                          <div class="text-[9.5px] font-extrabold mt-1 truncate">${sl.title}</div>
                        </div>
                      </div>
                    `).join('')}
                  </div>
                </div>
              `) : ''}

              <!-- Center Teacher Canvas (Proportional Max-Width Container so it never stretches wide on large monitors) -->
              <div id="m4CenterSlideScroll" class="flex-1 min-w-0 p-5 sm:p-6 bg-white relative flex flex-col justify-between overflow-y-auto custom-scroll">
                <div class="max-w-[780px] w-full mx-auto flex-1 flex flex-col justify-between space-y-3">
                  <!-- Floating 7-Tool Whiteboard Palette -->
                  ${m4SimState.whiteboardOn && !m4SimState.fullscreenOn ? `
                    <div class="mx-auto mb-2 px-3.5 py-2 rounded-2xl bg-white border border-slate-200 shadow-xl flex flex-wrap items-center gap-2 z-20 text-xs">
                      <button type="button" onclick="m4SimState.wbTool='hand'; renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'))" title="1. Mano"
                              class="px-2 py-1 rounded-lg flex items-center gap-0.5 cursor-pointer ${m4SimState.wbTool==='hand'?'bg-slate-900 text-white':'text-slate-600 hover:bg-slate-100'}">
                        <i class="fa-regular fa-hand"></i><sup class="text-[8px]">1</sup>
                      </button>
                      <button type="button" onclick="m4SimState.wbTool='pointer'; renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'))" title="2. Puntero"
                              class="px-2 py-1 rounded-lg flex items-center gap-0.5 cursor-pointer ${m4SimState.wbTool==='pointer'?'bg-slate-900 text-white':'text-slate-600 hover:bg-slate-100'}">
                        <i class="fa-solid fa-arrow-pointer"></i><sup class="text-[8px]">2</sup>
                      </button>
                      <button type="button" onclick="m4SimState.wbTool='pencil'; renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'))" title="3. Lápiz"
                              class="px-2 py-1 rounded-lg flex items-center gap-0.5 cursor-pointer ${m4SimState.wbTool==='pencil'?'bg-slate-900 text-white':'text-slate-600 hover:bg-slate-100'}">
                        <i class="fa-solid fa-pencil"></i><sup class="text-[8px]">3</sup>
                      </button>
                      <button type="button" onclick="m4SimState.wbTool='eraser'; renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'))" title="4. Borrador"
                              class="px-2 py-1 rounded-lg flex items-center gap-0.5 cursor-pointer ${m4SimState.wbTool==='eraser'?'bg-slate-900 text-white':'text-slate-600 hover:bg-slate-100'}">
                        <i class="fa-solid fa-eraser"></i><sup class="text-[8px]">4</sup>
                      </button>
                      <button type="button" onclick="m4SimState.wbTool='text'; renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'))" title="5. Texto"
                              class="px-2 py-1 rounded-lg flex items-center gap-0.5 font-serif font-extrabold cursor-pointer ${m4SimState.wbTool==='text'?'bg-slate-900 text-white':'text-slate-600 hover:bg-slate-100'}">
                        <span>T</span><sup class="text-[8px] font-sans">5</sup>
                      </button>
                      <button type="button" onclick="m4SimState.wbTool='line'; renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'))" title="6. Línea"
                              class="px-2 py-1 rounded-lg flex items-center gap-0.5 cursor-pointer ${m4SimState.wbTool==='line'?'bg-slate-900 text-white':'text-slate-600 hover:bg-slate-100'}">
                        <i class="fa-solid fa-slash"></i><sup class="text-[8px]">6</sup>
                      </button>
                      <label title="7. Imagen" class="px-2 py-1 rounded-lg flex items-center gap-0.5 text-slate-600 hover:bg-slate-100 cursor-pointer">
                        <input type="file" accept="image/*" onchange="handleM4WbImageUpload(this)" class="hidden">
                        <i class="fa-regular fa-image"></i><sup class="text-[8px]">7</sup>
                      </label>
                      <div class="h-4 w-px bg-slate-200"></div>
                      ${['#0F172A','#2563EB','#10B981','#FACC15','#EF4444','#EC4899','#F97316'].map(col => `
                        <button type="button" onclick="m4SimState.wbColor='${col}'; renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'))"
                                class="w-4 h-4 rounded-full cursor-pointer ${m4SimState.wbColor===col?'ring-2 ring-offset-1 ring-slate-900':''}" style="background:${col};"></button>
                      `).join('')}
                      <button type="button" onclick="clearM4TeacherWhiteboard()" class="px-2 py-0.5 rounded bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-600 font-bold text-[10px] cursor-pointer">Limpiar</button>
                    </div>
                  ` : ''}

                  <!-- Slide Stage with Interactive Freehand Canvas Overlay -->
                  <div id="m4TeacherSlideStage" class="space-y-3 transition-transform origin-top relative ${m4SimState.whiteboardOn && !m4SimState.fullscreenOn ? 'rounded-2xl border-2 border-[#3B82F6] p-3' : ''}"
                       style="transform: scale(${curZoomScale});">
                    <div class="flex items-center justify-between text-xs text-slate-400">
                      <span class="font-bold text-slate-500">${curSlideMeta.title}</span>
                      ${selDetailStuM4 ? `<span class="px-2 py-0.5 rounded bg-blue-50 text-[#2563EB] font-bold">Viendo respuesta de: ${selDetailStuM4.fullName}</span>` : ''}
                    </div>
                    ${renderM4TeacherSlideContent(sIdx)}
                    ${(m4SimState.whiteboardOn || (m4SimState.wbObjects && m4SimState.wbObjects.length > 0)) ? `
                      <canvas id="m4TeacherWhiteboardCanvas"
                              class="absolute inset-0 w-full h-full z-10 ${!m4SimState.whiteboardOn || m4SimState.wbTool==='pointer' ? 'pointer-events-none' : (m4SimState.wbTool==='hand' ? 'cursor-grab active:cursor-grabbing' : (m4SimState.wbTool==='text' ? 'cursor-text' : 'cursor-crosshair'))}"></canvas>
                    ` : ''}
                  </div>

                  <div class="pt-4 flex items-center justify-between text-[11px] text-slate-400 shrink-0">
                    <span>🏷️ Construcción - Producto: Un texto instructivo</span>
                    <span class="px-4 py-1.5 rounded-xl bg-slate-200 text-slate-500 font-bold">Ver resultados</span>
                  </div>
                </div>
              </div>

              <!-- Identical Material de referencia Right Drawer -->
              ${identicalRefDrawerHTML}

              <!-- Detalle por estudiante 10 Right Drawer -->
              ${!m4SimState.fullscreenOn && !m4SimState.refDrawerOpen && m2SimState.rtStudentDetailOpen ? `
                <div class="w-[265px] xl:w-[285px] shrink-0 bg-white border-l border-slate-200 p-3.5 flex flex-col overflow-hidden">
                  <div class="space-y-2.5 shrink-0">
                    <div class="flex items-center justify-between">
                      <span class="text-xs font-extrabold text-slate-900">Detalle por estudiante <span class="text-[#10B981]">10</span></span>
                      <button type="button" onclick="m2SimState.rtStudentDetailOpen=false; renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'))" class="text-slate-400 hover:text-slate-700 text-xs cursor-pointer">×</button>
                    </div>

                    <div class="grid grid-cols-2 gap-2 pt-0.5">
                      <div>
                        <div class="text-[9.5px] font-bold text-slate-600 leading-tight">Tasa de finalización de entrega de clase</div>
                        <div class="text-[9px] text-slate-400 mt-0.5">De 10 estudiantes 6 personas</div>
                        <div class="text-lg font-extrabold text-slate-900 mt-0.5">60<span class="text-[10px] font-bold">%</span></div>
                      </div>
                      <div>
                        <div class="text-[9.5px] font-bold text-slate-600 leading-tight">Tasa de respuesta correcta de la clase</div>
                        <div class="text-[9px] text-slate-400 mt-0.5">6 personas Promedio</div>
                        <div class="text-lg font-extrabold text-slate-900 mt-0.5">83<span class="text-[10px] font-bold">%</span></div>
                      </div>
                    </div>

                    <div class="grid grid-cols-12 text-[9.5px] font-semibold text-slate-400 border-b border-slate-100 pb-1">
                      <div class="col-span-5">Nombre</div>
                      <div class="col-span-4 text-center">Estado</div>
                      <div class="col-span-3 text-right leading-tight">Tiempo de<br>aprendizaje</div>
                    </div>

                    <div onclick="m2SimState.rtSelectedStudentId=null; renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'))"
                         class="px-2.5 py-2 rounded-xl border transition cursor-pointer flex items-center justify-between text-[11px] font-bold ${!m2SimState.rtSelectedStudentId ? 'bg-[#ECFDF5] border-[#A7F3D0] text-slate-900' : 'bg-slate-50 border-slate-200/70 text-slate-600 hover:bg-slate-100'}">
                      <div class="flex items-center gap-2">
                        <span class="text-slate-400 font-mono">#</span>
                        <span>Pantalla del profesor</span>
                      </div>
                      <i class="fa-solid fa-desktop text-[#059669]"></i>
                    </div>
                  </div>

                  <div id="m4StuDetailListScroll" class="divide-y divide-slate-100 text-[10.5px] flex-1 overflow-y-auto custom-scroll mt-1.5 pr-0.5">
                    ${m4StudentRows.map(sr => {
                      const isSel = m2SimState.rtSelectedStudentId === sr.id;
                      return `
                        <div onclick="m2SimState.rtSelectedStudentId='${sr.id}'; renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'))"
                             title="${sr.fullName}"
                             class="py-2 px-1 grid grid-cols-12 items-center transition cursor-pointer rounded-lg ${isSel ? 'bg-blue-50/90 ring-1 ring-blue-300' : 'hover:bg-slate-50'}">
                          <div class="col-span-5 flex items-center gap-1 min-w-0">
                            <span class="text-slate-400 font-mono w-3.5 text-[10px] shrink-0">${sr.n}</span>
                            <span class="w-2 h-2 rounded-full ${sr.dot} shrink-0"></span>
                            <span class="truncate text-slate-800">${sr.name}</span>
                          </div>
                          <div class="col-span-4 text-center font-mono text-[9.5px] font-bold truncate ${sr.status.includes('×') ? 'text-rose-500' : 'text-[#2563EB]'}">${sr.status}</div>
                          <div class="col-span-3 text-right font-mono text-[9.5px] text-slate-500">${sr.time}</div>
                        </div>
                      `;
                    }).join('')}
                  </div>
                </div>
              ` : ''}
            </div>
            ${rollCallModalHTML}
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
                ${teacherLiveWindowHTML}
              </div>
              ${independentStudentWindowHTML}
            </div>
          `;
        } else {
          viewportHTML = teacherLiveWindowHTML;
        }
      }

      if (container) {
        if (m4SimState.step >= 4) {
          container.classList.remove('overflow-y-scroll');
          container.classList.add('overflow-hidden');
        } else {
          container.classList.remove('overflow-hidden');
          container.classList.add('overflow-y-scroll');
        }
      }

      container.innerHTML = renderSimulatorShell(mod, pct, urlMap[m4SimState.step], viewportHTML);
      const newRightScroll = document.getElementById('m2RightScrollArea');
      if (newRightScroll && prevRightScrollTop > 0) newRightScroll.scrollTop = prevRightScrollTop;
      const newLeftSlideScroll = document.getElementById('m4LeftSlidesScroll');
      if (newLeftSlideScroll && prevLeftSlideScrollTop > 0) newLeftSlideScroll.scrollTop = prevLeftSlideScrollTop;
      const newCenterSlideScroll = document.getElementById('m4CenterSlideScroll');
      if (newCenterSlideScroll && prevCenterSlideScrollTop > 0) newCenterSlideScroll.scrollTop = prevCenterSlideScrollTop;
      const newStuDetailScroll = document.getElementById('m4StuDetailListScroll');
      if (newStuDetailScroll && prevStuDetailScrollTop > 0) newStuDetailScroll.scrollTop = prevStuDetailScrollTop;
      const newRcScroll = document.getElementById('m2RollCallStudentsScroll');
      if (newRcScroll && prevRcScrollTop > 0) newRcScroll.scrollTop = prevRcScrollTop;

      if (m4SimState.step === 6 && m4SimState.browserTab === 'modo_clase') {
        requestAnimationFrame(initM4TeacherWhiteboardCanvas);
      }
    }

    // ==================== M4 INTERACTIVE HANDLERS & FREEHAND WHITEBOARD ====================
    let m4WbActiveAction = false;
    let m4WbStartPt = { x: 0, y: 0 };
    let m4WbCurrentObj = null;
    let m4WbPanOrigin = { x: 0, y: 0 };

    function ensureM4WbObjects() {
      if (!Array.isArray(m4SimState.wbObjects)) m4SimState.wbObjects = [];
      if (!m4SimState.wbPan) m4SimState.wbPan = { x: 0, y: 0 };
    }

    function redrawM4TeacherWhiteboard() {
      const canvas = document.getElementById('m4TeacherWhiteboardCanvas');
      if (!canvas) return;
      ensureM4WbObjects();
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.translate(m4SimState.wbPan.x, m4SimState.wbPan.y);

      const renderItem = (obj) => {
        if (!obj) return;
        if (obj.type === 'stroke' && obj.points && obj.points.length > 0) {
          ctx.beginPath();
          ctx.strokeStyle = obj.color || '#EF4444';
          ctx.lineWidth = 3.5;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.moveTo(obj.points[0].x, obj.points[0].y);
          for (let i = 1; i < obj.points.length; i++) {
            ctx.lineTo(obj.points[i].x, obj.points[i].y);
          }
          if (obj.points.length === 1) ctx.lineTo(obj.points[0].x + 0.5, obj.points[0].y + 0.5);
          ctx.stroke();
        } else if (obj.type === 'line') {
          ctx.beginPath();
          ctx.strokeStyle = obj.color || '#EF4444';
          ctx.lineWidth = 3.5;
          ctx.lineCap = 'round';
          ctx.moveTo(obj.x1, obj.y1);
          ctx.lineTo(obj.x2, obj.y2);
          ctx.stroke();
        } else if (obj.type === 'text' && obj.text) {
          ctx.fillStyle = obj.color || '#0F172A';
          ctx.font = 'bold 16px Inter, sans-serif';
          ctx.textBaseline = 'top';
          ctx.fillText(obj.text, obj.x, obj.y);
        } else if (obj.type === 'image' && obj._imgEl && obj._imgEl.complete) {
          ctx.drawImage(obj._imgEl, obj.x, obj.y, obj.w, obj.h);
        }
      };

      m4SimState.wbObjects.forEach(renderItem);
      if (m4WbCurrentObj) renderItem(m4WbCurrentObj);
      ctx.restore();
    }

    function eraseM4WbObjectAt(worldX, worldY) {
      ensureM4WbObjects();
      const hitRadius = 14;
      for (let i = m4SimState.wbObjects.length - 1; i >= 0; i--) {
        const obj = m4SimState.wbObjects[i];
        let hit = false;
        if (obj.type === 'stroke' && obj.points) {
          for (let j = 0; j < obj.points.length; j++) {
            const p1 = obj.points[j];
            const p2 = obj.points[Math.min(obj.points.length - 1, j + 1)];
            if (distToSegment(worldX, worldY, p1.x, p1.y, p2.x, p2.y) <= hitRadius) {
              hit = true;
              break;
            }
          }
        } else if (obj.type === 'line') {
          hit = distToSegment(worldX, worldY, obj.x1, obj.y1, obj.x2, obj.y2) <= hitRadius;
        } else if (obj.type === 'text') {
          const approxW = Math.max(40, (obj.text || '').length * 9.5);
          hit = worldX >= obj.x - 6 && worldX <= obj.x + approxW + 6 && worldY >= obj.y - 6 && worldY <= obj.y + 24;
        } else if (obj.type === 'image') {
          hit = worldX >= obj.x && worldX <= obj.x + obj.w && worldY >= obj.y && worldY <= obj.y + obj.h;
        }
        if (hit) {
          m4SimState.wbObjects.splice(i, 1);
          redrawM4TeacherWhiteboard();
          return;
        }
      }
    }

    function openM4InlineTextEditor(canvasX, canvasY, worldX, worldY) {
      const stage = document.getElementById('m4TeacherSlideStage');
      if (!stage) return;
      const existing = document.getElementById('m4WbInlineTextInput');
      if (existing) existing.remove();

      const inp = document.createElement('input');
      inp.id = 'm4WbInlineTextInput';
      inp.type = 'text';
      inp.placeholder = 'Escribe aquí...';
      inp.style.position = 'absolute';
      inp.style.left = `${Math.max(8, Math.min(stage.clientWidth - 170, canvasX))}px`;
      inp.style.top = `${Math.max(8, Math.min(stage.clientHeight - 36, canvasY))}px`;
      inp.style.color = m4SimState.wbColor || '#0F172A';
      inp.className = 'z-30 px-2 py-0.5 rounded bg-white/95 border-2 border-[#2563EB] text-sm font-bold shadow-md outline-none min-w-[140px]';

      const commitText = () => {
        const val = inp.value.trim();
        if (val) {
          ensureM4WbObjects();
          m4SimState.wbObjects.push({
            type: 'text',
            text: val,
            x: worldX,
            y: worldY,
            color: m4SimState.wbColor || '#0F172A'
          });
          redrawM4TeacherWhiteboard();
        }
        if (inp.parentNode) inp.remove();
      };

      inp.onkeydown = (e) => {
        if (e.key === 'Enter') { e.preventDefault(); commitText(); }
        else if (e.key === 'Escape') { if (inp.parentNode) inp.remove(); }
      };
      inp.onblur = commitText;
      stage.appendChild(inp);
      setTimeout(() => inp.focus(), 10);
    }

    function handleM4WbImageUpload(inputEl) {
      const file = inputEl && inputEl.files && inputEl.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          ensureM4WbObjects();
          const maxW = 200;
          const scale = img.width > maxW ? (maxW / img.width) : 1;
          m4SimState.wbObjects.push({
            type: 'image',
            x: 40 - m4SimState.wbPan.x,
            y: 40 - m4SimState.wbPan.y,
            w: Math.round(img.width * scale),
            h: Math.round(img.height * scale),
            _imgEl: img
          });
          redrawM4TeacherWhiteboard();
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
      inputEl.value = '';
    }

    function initM4TeacherWhiteboardCanvas() {
      const canvas = document.getElementById('m4TeacherWhiteboardCanvas');
      if (!canvas) return;
      const parent = canvas.parentElement;
      if (!parent) return;
      ensureM4WbObjects();
      canvas.width = parent.clientWidth || 640;
      canvas.height = parent.clientHeight || 420;
      redrawM4TeacherWhiteboard();

      if (!m4SimState.whiteboardOn) return;

      const getCanvasPos = (ev) => {
        const rect = canvas.getBoundingClientRect();
        const clientX = ev.touches ? ev.touches[0].clientX : ev.clientX;
        const clientY = ev.touches ? ev.touches[0].clientY : ev.clientY;
        return {
          x: (clientX - rect.left) * (canvas.width / rect.width),
          y: (clientY - rect.top) * (canvas.height / rect.height)
        };
      };

      canvas.onpointerdown = (ev) => {
        const tool = m4SimState.wbTool || 'pencil';
        if (tool === 'pointer') return;
        const cPos = getCanvasPos(ev);
        const wPos = { x: cPos.x - m4SimState.wbPan.x, y: cPos.y - m4SimState.wbPan.y };

        if (tool === 'hand') {
          m4WbActiveAction = true;
          m4WbStartPt = cPos;
          m4WbPanOrigin = { x: m4SimState.wbPan.x, y: m4SimState.wbPan.y };
          return;
        }
        if (tool === 'eraser') {
          m4WbActiveAction = true;
          eraseM4WbObjectAt(wPos.x, wPos.y);
          return;
        }
        if (tool === 'text') {
          openM4InlineTextEditor(cPos.x, cPos.y, wPos.x, wPos.y);
          return;
        }
        if (tool === 'line') {
          m4WbActiveAction = true;
          m4WbCurrentObj = {
            type: 'line',
            x1: wPos.x, y1: wPos.y, x2: wPos.x, y2: wPos.y,
            color: m4SimState.wbColor || '#EF4444'
          };
          redrawM4TeacherWhiteboard();
          return;
        }
        m4WbActiveAction = true;
        m4WbCurrentObj = {
          type: 'stroke',
          color: m4SimState.wbColor || '#EF4444',
          points: [wPos]
        };
        redrawM4TeacherWhiteboard();
      };

      canvas.onpointermove = (ev) => {
        if (!m4WbActiveAction) return;
        const tool = m4SimState.wbTool || 'pencil';
        const cPos = getCanvasPos(ev);
        const wPos = { x: cPos.x - m4SimState.wbPan.x, y: cPos.y - m4SimState.wbPan.y };

        if (tool === 'hand') {
          m4SimState.wbPan.x = m4WbPanOrigin.x + (cPos.x - m4WbStartPt.x);
          m4SimState.wbPan.y = m4WbPanOrigin.y + (cPos.y - m4WbStartPt.y);
          redrawM4TeacherWhiteboard();
          return;
        }
        if (tool === 'eraser') {
          eraseM4WbObjectAt(wPos.x, wPos.y);
          return;
        }
        if (tool === 'line' && m4WbCurrentObj) {
          m4WbCurrentObj.x2 = wPos.x;
          m4WbCurrentObj.y2 = wPos.y;
          redrawM4TeacherWhiteboard();
          return;
        }
        if (m4WbCurrentObj && m4WbCurrentObj.type === 'stroke') {
          m4WbCurrentObj.points.push(wPos);
          redrawM4TeacherWhiteboard();
        }
      };

      const finishM4WbAction = () => {
        if (!m4WbActiveAction) return;
        m4WbActiveAction = false;
        if (m4WbCurrentObj) {
          ensureM4WbObjects();
          m4SimState.wbObjects.push(m4WbCurrentObj);
          if (m4WbCurrentObj.type === 'stroke' && m4WbCurrentObj.points.length >= 6) {
            if (m4SimState.selectedSlide !== 3) {
              showSimMistakeToast('Activa «Sincronización: ON» y luego dirígete a la Actividad 3.');
            } else if ((m4SimState.wbColor || '').toUpperCase() !== '#EF4444') {
              showSimMistakeToast('Activa «Pizarra: ON», elige el lápiz en color rojo y traza un círculo alrededor del título «Horario de deportes».');
            } else {
              clearSimMistakeToast();
              m4SimState.wbCircleDrawn = true;
              renderLeftRailProgressiveChecklist('M4');
            }
          }
          m4WbCurrentObj = null;
          redrawM4TeacherWhiteboard();
        }
      };
      canvas.onpointerup = finishM4WbAction;
      canvas.onpointerleave = finishM4WbAction;
    }

    function clearM4TeacherWhiteboard() {
      m4SimState.wbObjects = [];
      m4SimState.wbPan = { x: 0, y: 0 };
      m4WbCurrentObj = null;
      redrawM4TeacherWhiteboard();
    }

        function getM4StageWrongToolToast(stg) {
      if (stg === 1) {
        return !m4SimState.slide3Synced
          ? 'Activa «Sincronización: ON» y luego dirígete a la Actividad 3.'
          : 'Desactiva «Sincronización: OFF» antes de continuar.';
      }
      if (stg === 2) {
        return !m4SimState.lockActivatedOnce
          ? 'Activa «Bloqueo de pantalla: ON» y observa el cambio en la pantalla del estudiante.'
          : 'Desactiva «Bloqueo de pantalla: OFF» antes de continuar.';
      }
      if (stg === 3) {
        return !m4SimState.wbCircleDrawn
          ? 'Activa «Pizarra: ON», elige el lápiz en color rojo y traza un círculo alrededor del título «Horario de deportes».'
          : 'Desactiva «Pizarra: OFF» antes de continuar.';
      }
      if (stg === 4) {
        if (!m4SimState.refSaved) return 'Abre «Material de referencia», coloca «Ejemplo» en el título, añade una imagen desde tu equipo y presiona «Guardar».';
        if (!m4SimState.stuRefVerified) return 'Haz clic en el ícono de Material de referencia en la Vista de estudiante para comprobar que recibió el archivo.';
        return 'Cierra el menú de «Material de referencia» haciendo clic en la ×.';
      }
      if (stg === 5) {
        return !m4SimState.fullscreenActivatedOnce
          ? 'Activa el ícono de «Pantalla completa» en la barra superior.'
          : 'Presiona la tecla Esc o haz clic en la × superior para salir de la pantalla completa.';
      }
      return !(m4SimState.zoomReached150 || m4SimState.zoomReturned100)
        ? 'Haz clic en el control de Zoom hasta llevar la Actividad actual al 150%.'
        : 'Regresa el Zoom de la pantalla al 100% antes de finalizar.';
    }

    function getM4ActiveStageIndex() {
      if (!m4SimState.syncDeactivatedAfterSlide3) return 1; // Sincronización ON -> Slide 3 -> OFF
      if (!m4SimState.lockDeactivatedAfterOn) return 2;    // Bloqueo ON -> OFF
      if (!m4SimState.wbDeactivatedAfterDraw) return 3;    // Pizarra ON -> Círculo rojo -> OFF
      if (!m4SimState.refClosedAfterSave) return 4;        // Material de referencia -> Guardar -> Cerrar
      if (!m4SimState.fullscreenExitedAfterOn) return 5;   // Pantalla completa -> Salir
      return 6;                                            // Zoom 125% -> 150% -> 75% -> 100%
    }

    function startM4TodayClass() {
      clearSimMistakeToast();
      m2SimState.rtStudentDetailOpen = true;
      m2SimState.realtimeLessonNum = 2;
      m2SimState.realtimeSlideIdx = 1;
      m4SimState.activeNav = 'realtime';
      if (m4SimState.step === 4) m4SimState.step = 5;
      renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'));
    }

    function onM4SidebarNav(key) {
      if (!isPracticeAt100('M4') && m4SimState.step === 4 && key !== 'hoy' && key !== 'realtime') {
        showSimMistakeToast('En «Clase de hoy», haz clic en el botón «Iniciar clase ›».');
        return;
      }
      if (!isPracticeAt100('M4') && m4SimState.step === 5 && key !== 'realtime') {
        showSimMistakeToast('Haz clic en el botón «Modo Clase» para ingresar.');
        return;
      }
      clearSimMistakeToast();
      m4SimState.activeNav = key;
      if (key === 'realtime') {
        m2SimState.rtStudentDetailOpen = true;
        if (m4SimState.step === 4) {
          m2SimState.realtimeLessonNum = 1;
          m2SimState.realtimeSlideIdx = 1;
          m4SimState.step = 5;
        }
      }
      renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'));
    }

    function toggleM4Sync() {
      if (!isPracticeAt100('M4') && getM4ActiveStageIndex() !== 1) {
        showSimMistakeToast(getM4StageWrongToolToast(getM4ActiveStageIndex()));
        return;
      }
      if (!m4SimState.syncOn) {
        clearSimMistakeToast();
        m4SimState.syncOn = true;
        m4SimState.syncActivatedOnce = true;
        m4SimState.lockOn = false;
        m4SimState.stuSlideNum = m4SimState.selectedSlide || 1;
        if (m4SimState.selectedSlide === 3) {
          m4SimState.slide3Synced = true;
        }
      } else {
        if (!m4SimState.slide3Synced) {
          showSimMistakeToast('Activa «Sincronización: ON» y luego dirígete a la Actividad 3.');
          return;
        }
        clearSimMistakeToast();
        m4SimState.syncOn = false;
        m4SimState.syncDeactivatedAfterSlide3 = true;
      }
      renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'));
    }

    function selectM4Slide(sNum) {
      const stg = getM4ActiveStageIndex();
      if (stg === 1 && !m4SimState.syncOn) {
        showSimMistakeToast('Activa «Sincronización: ON» y luego dirígete a la Actividad 3.');
        return;
      }
      if (stg !== 1 && stg !== 3) {
        showSimMistakeToast('Activa «Sincronización: ON» y luego dirígete a la Actividad 3.');
        return;
      }
      clearSimMistakeToast();
      m4SimState.selectedSlide = sNum;
      if (m4SimState.syncOn) {
        m4SimState.stuSlideNum = sNum;
        if (sNum === 3) {
          m4SimState.slide3Synced = true;
        }
      }
      renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'));
    }

    function handleM4StudentSlideClick(num) {
      if (m4SimState.lockOn) {
        showSimMistakeToast('Desactiva «Bloqueo de pantalla: OFF» antes de continuar.');
        return;
      }
      if (m4SimState.syncOn) {
        showSimMistakeToast('Desactiva «Sincronización: OFF» antes de continuar.');
        return;
      }
      clearSimMistakeToast();
      m4SimState.stuSlideNum = num;
      renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'));
    }

    function toggleM4Lock() {
      if (!isPracticeAt100('M4') && getM4ActiveStageIndex() !== 2) {
        showSimMistakeToast(getM4StageWrongToolToast(getM4ActiveStageIndex()));
        return;
      }
      clearSimMistakeToast();
      if (!m4SimState.lockOn) {
        m4SimState.lockOn = true;
        m4SimState.lockActivatedOnce = true;
        m4SimState.syncOn = false;
        m4SimState.whiteboardOn = false;
      } else {
        m4SimState.lockOn = false;
        if (m4SimState.lockActivatedOnce) {
          m4SimState.lockDeactivatedAfterOn = true;
        }
      }
      renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'));
    }

    function toggleM4Whiteboard() {
      if (!isPracticeAt100('M4') && getM4ActiveStageIndex() !== 3) {
        showSimMistakeToast(getM4StageWrongToolToast(getM4ActiveStageIndex()));
        return;
      }
      if (!m4SimState.whiteboardOn) {
        clearSimMistakeToast();
        m4SimState.whiteboardOn = true;
        m4SimState.lockOn = false;
      } else {
        if (!m4SimState.wbCircleDrawn) {
          showSimMistakeToast('Activa «Pizarra: ON», elige el lápiz en color rojo y traza un círculo alrededor del título «Horario de deportes».');
          return;
        }
        clearSimMistakeToast();
        m4SimState.whiteboardOn = false;
        m4SimState.wbObjects = [];
        m4SimState.wbDeactivatedAfterDraw = true;
      }
      renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'));
    }

    function toggleM4RefDrawer() {
      if (!isPracticeAt100('M4') && getM4ActiveStageIndex() !== 4) {
        showSimMistakeToast(getM4StageWrongToolToast(getM4ActiveStageIndex()));
        return;
      }
      if (m4SimState.refDrawerOpen && !m4SimState.refSaved) {
        showSimMistakeToast('Abre «Material de referencia», coloca «Ejemplo» en el título, añade una imagen desde tu equipo y presiona «Guardar».');
        return;
      }
      if (m4SimState.refDrawerOpen && m4SimState.refSaved && !m4SimState.stuRefVerified) {
        showSimMistakeToast('Haz clic en el ícono de Material de referencia en la Vista de estudiante para comprobar que recibió el archivo.');
        return;
      }
      clearSimMistakeToast();
      m4SimState.whiteboardOn = false;
      m2SimState.rtStudentDetailOpen = false;
      m4SimState.refDrawerOpen = !m4SimState.refDrawerOpen;
      if (!m4SimState.refDrawerOpen && m4SimState.refSaved && m4SimState.stuRefVerified) {
        m4SimState.refClosedAfterSave = true;
      }
      renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'));
    }

    function handleM4RefImageFileSelect(inputEl) {
      const file = inputEl && inputEl.files && inputEl.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        m4SimState.refImageDataUrl = ev.target.result;
        m4SimState.refImageName = file.name;
        if (!m4SimState.refTitle.trim()) m4SimState.refTitle = 'Ejemplo';
        renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'));
      };
      reader.readAsDataURL(file);
    }

    function loadM4SampleRefImage() {
      m4SimState.refImageDataUrl = PLATFORM_MASCOTS_IMG;
      m4SimState.refImageName = 'Ejemplo.png';
      if (!m4SimState.refTitle.trim()) m4SimState.refTitle = 'Ejemplo';
      renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'));
    }

    function updateM4RefSaveBtnState() {
      const btn = document.getElementById('btnSaveM4RefMat');
      if (!btn) return;
      const ok = !!(m4SimState.refTitle || '').trim() && (!!m4SimState.refImageName || !!(m4SimState.refBody || '').trim());
      btn.disabled = !ok;
      btn.style.backgroundColor = ok ? '#10B981' : '#B8D4FE';
      btn.className = ok
        ? 'px-4 py-2 rounded-xl text-white font-bold text-xs transition shadow-2xs cursor-pointer'
        : 'px-4 py-2 rounded-xl text-white font-bold text-xs transition cursor-not-allowed';
    }

    function saveM4RefMaterial() {
      if (!m4SimState.refTitle.trim()) {
        showSimMistakeToast('Abre «Material de referencia», coloca «Ejemplo» en el título, añade una imagen desde tu equipo y presiona «Guardar».');
        return;
      }
      if (!m4SimState.refImageName) {
        showSimMistakeToast('Abre «Material de referencia», coloca «Ejemplo» en el título, añade una imagen desde tu equipo y presiona «Guardar».');
        return;
      }
      clearSimMistakeToast();
      const newItem = {
        id: 'm4ref_' + Date.now(),
        title: m4SimState.refTitle.trim(),
        body: m4SimState.refBody || '',
        dataUrl: m4SimState.refImageDataUrl || PLATFORM_MASCOTS_IMG,
        fileName: m4SimState.refImageName || 'Ejemplo.png'
      };
      m4SimState.refItems = [newItem, ...(m4SimState.refItems || [])];
      m4SimState.refSaved = true;
      m4SimState.refAddingForm = false;
      m4SimState.stuSlideNum = m4SimState.selectedSlide || 3;
      m4SimState.stuRefOpen = false;
      m4SimState.stuRefVerified = false;
      renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'));
    }

    function triggerM4StudentImageDownload() {
      const bubble = document.getElementById('studioChromeDownloadBubble');
      const nameEl = document.getElementById('studioChromeDownloadFileName');
      if (bubble && nameEl) {
        nameEl.textContent = `${m4SimState.refTitle || 'descarga (1)'}.png`;
        bubble.classList.remove('hidden');
        setTimeout(() => { bubble.classList.add('hidden'); }, 4500);
      }
    }

    function toggleM4Fullscreen() {
      if (getM4ActiveStageIndex() !== 5) {
        showSimMistakeToast('Activa el ícono de «Pantalla completa» en la barra superior.');
        return;
      }
      clearSimMistakeToast();
      if (!m4SimState.fullscreenOn) {
        m4SimState.fullscreenOn = true;
        m4SimState.fullscreenActivatedOnce = true;
      } else {
        m4SimState.fullscreenOn = false;
        if (m4SimState.fullscreenActivatedOnce) {
          m4SimState.fullscreenExitedAfterOn = true;
        }
      }
      renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'));
      if (m4SimState.fullscreenOn) {
        setTimeout(() => {
          const hint = document.getElementById('m4FullscreenEscHintToast');
          if (hint) hint.style.opacity = '0';
        }, 2800);
      }
    }

    document.addEventListener('keydown', function(ev) {
      if (ev.key === 'Escape' && currentSelectedModuleId === 'M4' && m4SimState && m4SimState.fullscreenOn) {
        ev.preventDefault();
        exitM4Fullscreen();
      }
    });

    function exitM4Fullscreen() {
      if (!m4SimState.fullscreenOn) return;
      clearSimMistakeToast();
      m4SimState.fullscreenOn = false;
      if (m4SimState.fullscreenActivatedOnce) {
        m4SimState.fullscreenExitedAfterOn = true;
      }
      renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'));
    }

    function cycleM4Zoom() {
      if (!isPracticeAt100('M4') && getM4ActiveStageIndex() !== 6) {
        showSimMistakeToast(getM4StageWrongToolToast(getM4ActiveStageIndex()));
        return;
      }
      clearSimMistakeToast();
      const cur = m4SimState.zoomLevel || 100;
      if (cur === 100) {
        m4SimState.zoomLevel = 125;
        m4SimState.zoomVisited125 = true;
      } else if (cur === 125) {
        m4SimState.zoomLevel = 150;
        m4SimState.zoomVisited150 = true;
        m4SimState.zoomReached150 = true;
      } else if (cur === 150) {
        m4SimState.zoomLevel = 75;
        m4SimState.zoomVisited75 = true;
      } else {
        m4SimState.zoomLevel = 100;
        if (m4SimState.zoomVisited150) {
          m4SimState.zoomReturned100 = true;
        }
      }
      renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'));
    }

    function validateM4FinalComplete() {
      if (m4SimState.step !== 6) {
        showSimMistakeToast('Haz clic en el botón «Modo Clase» para ingresar.');
        return;
      }
      if (!m4SimState.slide3Synced || !m4SimState.syncDeactivatedAfterSlide3) {
        showSimMistakeToast('Desactiva «Sincronización: OFF» antes de continuar.');
        return;
      }
      if (!m4SimState.lockActivatedOnce || !m4SimState.lockDeactivatedAfterOn) {
        showSimMistakeToast('Desactiva «Bloqueo de pantalla: OFF» antes de continuar.');
        return;
      }
      if (!m4SimState.wbCircleDrawn || !m4SimState.wbDeactivatedAfterDraw) {
        showSimMistakeToast('Desactiva «Pizarra: OFF» antes de continuar.');
        return;
      }
      if (!m4SimState.refSaved || !m4SimState.refClosedAfterSave) {
        showSimMistakeToast('Cierra el menú de «Material de referencia» haciendo clic en la ×.');
        return;
      }
      if (!m4SimState.fullscreenExitedAfterOn) {
        showSimMistakeToast('Presiona la tecla Esc o haz clic en la × superior para salir de la pantalla completa.');
        return;
      }
      if (!m4SimState.zoomReturned100) {
        showSimMistakeToast('Regresa el Zoom de la pantalla al 100% antes de finalizar.');
        return;
      }
      clearSimMistakeToast();
      completePracticeAndUnlockQuiz('M4');
    }

    document.addEventListener('keydown', function(ev) {
      if (ev.key === 'Escape' && currentSelectedModuleId === 'M4' && m4SimState && m4SimState.fullscreenOn) {
        ev.preventDefault();
        exitM4Fullscreen();
      }
    });

        // =================================================================================================
    // PRÁCTICA M5: MONITOREO Y MÉTRICAS DEL AULA (100% CLONADA SOBRE LA PLATAFORMA AIDT)
    // =================================================================================================

    window.__aidtModuleRenderers['M4'] = renderM4ClassModeToolsSimulator;
    window.__aidtModuleHooks['M4'] = {
      enableClassModeBtn: true,
      onHoyStartClass: () => startM4TodayClass(),
      onHoyContinueClass: () => { if (!isPracticeAt100('M4')) showSimMistakeToast('En «Clase de hoy», haz clic en el botón «Iniciar clase ›».'); },
      onHoyProgressLink: () => onM4SidebarNav('progreso'),
      onHoyScatterClick: () => {},
      onHoyPerfStudentClick: () => {},
      onOpenRealtimeSlide: () => { m4SimState.activeNav = 'realtime'; },
      onEnterClassMode: () => {
        if (!isPracticeAt100('M4') && m2SimState.realtimeLessonNum !== 2) {
          showSimMistakeToast('Selecciona en lista de clases la del día (2) Las tablas de doble entrada.');
          return;
        }
        clearSimMistakeToast();
        if (m4SimState.step === 6) m4SimState.browserTab = 'modo_clase';
        m4SimState.confirmModalOpen = true;
        renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'));
      }
    };
