function renderM5MonitoringMetricsSimulator(container) {
      const prevRightScrollTop = (document.getElementById('m2RightScrollArea') || {}).scrollTop || 0;
      const mod = ALL_MODULES_MASTER.find(m => m.id === "M5");
      let pct = 0;
      if (m5SimState.step === 2) pct = 10;
      else if (m5SimState.step === 3) pct = 20;
      else if (m5SimState.step === 4) pct = 30;
      else if (m5SimState.step === 5) pct = 40;
      else if (m5SimState.step === 6) {
        pct = 45
          + (m5SimState.stuChangedTabOnce ? 10 : 0)
          + (m5SimState.stuReturnedToAidtOnce ? 10 : 0)
          + (m5SimState.stuLoggedOutOnce ? 10 : 0)
          + (m5SimState.resumenWorstStudentClicked ? 10 : 0);
      } else if (m5SimState.step === 7) {
        pct = 85
          + (m5SimState.selectedStudent === 'Escobar Mejía, Valeria Sofía' ? 5 : 0)
          + (m5SimState.aiModalOpen ? 5 : 0)
          + (m5SimState.aiSent ? 15 : 0);
      }
      pct = Math.min(100, pct);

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
        4: navUrlMap[m5SimState.activeNav || 'hoy'],
        5: navUrlMap[m5SimState.activeNav || 'realtime'],
        6: "https://aidt.app/class-room/6A-lang/live-mode",
        7: navUrlMap[m5SimState.activeNav || 'progreso']
      };

      // Estado dinámico de conexión del estudiante #1 (Hernández Aguilar, Carlos)
      let stu1Dot = "bg-emerald-500";
      let stu1Label = "Activo en clase (Verde)";
      let stu1Badge = `<span class="px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 font-bold text-[9.5px]">En línea</span>`;
      if (m5SimState.stuLoggedOut) {
        stu1Dot = "bg-rose-500";
        stu1Label = "Sesión cerrada / Desconectado (Rojo)";
        stu1Badge = `<span class="px-1.5 py-0.5 rounded bg-rose-50 text-rose-700 font-bold text-[9.5px]">Desconectado</span>`;
      } else if (m5SimState.stuBrowserTab === 'new_tab') {
        stu1Dot = "bg-amber-400";
        stu1Label = "En otra pestaña (Anaranjado)";
        stu1Badge = `<span class="px-1.5 py-0.5 rounded bg-amber-50 text-amber-700 font-bold text-[9.5px]">Otra pestaña</span>`;
      }

      const studentMonitorRows = [
        { id: "hernandez", num: 1, name: "Hernández Aguilar, Carlos", shortName: "Hernández A...", dot: stu1Dot, dotLabel: stu1Label, badgeHTML: stu1Badge, state: m5SimState.stuLoggedOut ? "" : "○ C", time: m5SimState.stuLoggedOut ? "00:00:00" : "00:01:35", matrix: ["ok","chk","prog","empty","empty","empty","empty","empty","empty","empty"] },
        { id: "alvarado", num: 2, name: "Alvarado Guerrero, Jake Santiago", shortName: "Alvarado Gu...", dot: "bg-emerald-500", dotLabel: "Activo en clase", badgeHTML: "", state: "○ C", time: "00:01:29", matrix: ["ok","chk","ok","chk","err","ok","ok","ok","ok","ok"] },
        { id: "bonilla", num: 3, name: "Bonilla Castro, María Fernanda", shortName: "Bonilla Castr...", dot: "bg-slate-300", dotLabel: "Inactivo", badgeHTML: "", state: "", time: "00:00:00", matrix: ["empty","empty","empty","empty","empty","empty","empty","empty","empty","empty"] },
        { id: "cruz", num: 4, name: "Cruz Hernández, Diego Alejandro", shortName: "Cruz Hernán...", dot: "bg-emerald-500", dotLabel: "Activo en clase", badgeHTML: "", state: "○ C", time: "00:01:16", matrix: ["ok","chk","ok","chk","ok","ok","err","ok","ok","ok"] },
        { id: "escobar", num: 5, name: "Escobar Mejía, Valeria Sofía", shortName: "Escobar Mejí...", dot: "bg-rose-500", dotLabel: "Perdió conexión / Mayor cantidad de errores", badgeHTML: "", state: "× B", time: "00:01:13", matrix: ["err","chk","err","chk","err","err","err","err","ok","err"] },
        { id: "flores", num: 6, name: "Flores Ramírez, José Daniel", shortName: "Flores Ramír...", dot: "bg-slate-300", dotLabel: "Inactivo", badgeHTML: "", state: "", time: "00:00:00", matrix: ["empty","empty","empty","empty","empty","empty","empty","empty","empty","empty"] },
        { id: "garcia", num: 7, name: "García López, Camila Andrea", shortName: "García López...", dot: "bg-emerald-500", dotLabel: "Activo en clase", badgeHTML: "", state: "○ C", time: "00:01:00", matrix: ["ok","chk","ok","chk","ok","ok","ok","ok","ok","ok"] },
        { id: "henriquez", num: 8, name: "Henríquez Portillo, Luis Fernando", shortName: "Henríquez Po...", dot: "bg-emerald-500", dotLabel: "Activo en clase", badgeHTML: "", state: "○ C", time: "00:01:38", matrix: ["ok","chk","ok","chk","ok","ok","ok","ok","err","ok"] },
        { id: "iraheta", num: 9, name: "Iraheta Molina, Ana Gabriela", shortName: "Iraheta Molin...", dot: "bg-slate-300", dotLabel: "Inactivo", badgeHTML: "", state: "", time: "00:00:00", matrix: ["empty","empty","empty","empty","empty","empty","empty","empty","empty","empty"] },
        { id: "juarez", num: 10, name: "Juárez Rivas, Carlos Eduardo", shortName: "Juárez Rivas,...", dot: "bg-emerald-500", dotLabel: "Activo en clase", badgeHTML: "", state: "○ C", time: "00:00:40", matrix: ["ok","chk","ok","chk","ok","err","ok","ok","ok","ok"] }
      ];

      let viewportHTML = "";
      if (m5SimState.step === 1) {
        viewportHTML = renderSharedAidtLoginScreen("m5SimState.step=2; renderM5MonitoringMetricsSimulator(document.getElementById('practiceStudioViewport'))");
      } else if (m5SimState.step === 2) {
        viewportHTML = renderSharedGoogleAccountChooser("m5SimState.step=3; renderM5MonitoringMetricsSimulator(document.getElementById('practiceStudioViewport'))");
      } else if (m5SimState.step === 3) {
        viewportHTML = renderSharedListaDeAulas("6A-lang", "m2SimState.activeClassId='6A-lang'; m5SimState.step=4; m5SimState.activeNav='hoy'; renderM5MonitoringMetricsSimulator(document.getElementById('practiceStudioViewport'))", "Ingresa al aula 6A Clase de Lenguaje.");
      } else if (m5SimState.step === 6) {
        // =========================================================================
        // PASO 6: VISTA DUAL (DOCENTE EN MODO CLASE + ESTUDIANTE CON PESTAÑAS/URL)
        // =========================================================================
        const sIdx = m5SimState.selectedSlide || 1;
        const slideList = [
          { num: 1, stage: "Repaso y anticipación", title: "Detectives de información", count: "6 / 10" },
          { num: 2, stage: "Comprensión", title: "¡Entendamos las tablas! (1)", count: "6 / 10" },
          { num: 3, stage: "Comprensión", title: "¡Entendamos las tablas! (2)", count: "6 / 10" },
          { num: 4, stage: "Ejercitación modelada y guiada", title: "La tabla del recreo", count: "6 / 10" },
          { num: 5, stage: "Ejercitación modelada y guiada", title: "P1", count: "6 / 10" },
          { num: 6, stage: "Ejercitación modelada y guiada", title: "P2", count: "6 / 10" }
        ];
        const curSlide = slideList.find(s => s.num === sIdx) || slideList[0];

        const renderMatrixCell = (code) => {
          if (code === 'ok') return `<span class="inline-block w-2.5 h-2.5 rounded-full border-[1.8px] border-[#2563EB]"></span>`;
          if (code === 'chk') return `<i class="fa-solid fa-check text-[#16A34A] text-[10px]"></i>`;
          if (code === 'err') return `<i class="fa-solid fa-xmark text-[#EF4444] text-[10px]"></i>`;
          if (code === 'prog') return `<span class="inline-block w-2.5 h-2.5 rounded-full border-[1.8px] border-dashed border-[#22C55E]"></span>`;
          return `<span class="inline-block w-2.5 h-2.5 rounded-full border-[1.6px] border-dashed border-slate-300"></span>`;
        };

        const teacherCenterHTML = m5SimState.subView === 'resumen' ? `
          <div class="space-y-3">
            <div class="flex items-center justify-between flex-wrap gap-2">
              <div>
                <h4 class="text-sm font-extrabold text-slate-900">Resumen de aprendizaje</h4>
                <p class="text-[10.5px] text-slate-500">Haz clic sobre el nombre del estudiante con más respuestas incorrectas (<span class="text-rose-600 font-bold">×</span>).</p>
              </div>
              <div class="flex items-center gap-2.5 text-[10px] text-slate-500">
                <span><strong class="text-[#16A34A]">✓</strong> No calificable</span>
                <span><strong class="text-[#2563EB]">○</strong> Correcta</span>
                <span><strong class="text-rose-500">×</strong> Incorrecta</span>
              </div>
            </div>

            <div class="overflow-x-auto rounded-xl border border-slate-200 bg-white">
              <table class="w-full text-[10px] border-collapse">
                <thead>
                  <tr class="bg-[#F8FAFC] text-slate-600 font-bold border-b border-slate-200">
                    <th class="p-2 border-r border-slate-200 text-left min-w-[155px]">Estudiante</th>
                    <th class="p-1.5 border-r border-slate-200 text-center">1</th>
                    <th class="p-1.5 border-r border-slate-200 text-center">2-1</th>
                    <th class="p-1.5 border-r border-slate-200 text-center">2-2</th>
                    <th class="p-1.5 border-r border-slate-200 text-center">3-1</th>
                    <th class="p-1.5 border-r border-slate-200 text-center">3-2</th>
                    <th class="p-1.5 border-r border-slate-200 text-center">3-3</th>
                    <th class="p-1.5 border-r border-slate-200 text-center">3-4</th>
                    <th class="p-1.5 border-r border-slate-200 text-center">3-5</th>
                    <th class="p-1.5 border-r border-slate-200 text-center">3-6</th>
                    <th class="p-1.5 text-center">3-7</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-200">
                  ${studentMonitorRows.map(st => {
                    const errCount = st.matrix.filter(c => c === 'err').length;
                    const isWorst = st.id === 'escobar';
                    return `
                      <tr class="hover:bg-slate-50/80 ${isWorst && m5SimState.resumenWorstStudentClicked ? 'bg-rose-50/60' : ''}">
                        <td class="px-2 py-2 border-r border-slate-200">
                          <button type="button" onclick="handleM5SummaryStudentClick('${st.id}', '${st.name}')"
                                  class="text-left font-semibold hover:text-[#2563EB] hover:underline flex items-center justify-between w-full gap-1 cursor-pointer ${isWorst ? 'text-slate-900 font-extrabold' : 'text-slate-800'}">
                            <span class="truncate">${st.name}</span>
                            ${errCount > 0 ? `<span class="px-1.5 py-0.5 rounded bg-rose-50 text-rose-600 font-mono text-[9px] font-bold shrink-0">${errCount} ×</span>` : ''}
                          </button>
                        </td>
                        ${st.matrix.map(code => `<td class="py-2 px-1 border-r border-slate-100 text-center">${renderMatrixCell(code)}</td>`).join('')}
                      </tr>
                    `;
                  }).join('')}
                </tbody>
              </table>
            </div>

            ${m5SimState.resumenWorstStudentClicked ? `
              <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-300 flex items-center justify-between gap-2 text-xs">
                <span class="text-emerald-900"><strong>Identificado:</strong> <strong>Escobar Mejía, Valeria Sofía</strong> tiene 7 respuestas incorrectas.</span>
                <button type="button" onclick="m5SimState.step=7; m5SimState.activeNav='progreso'; m5SimState.selectedStudent='Escobar Mejía, Valeria Sofía'; renderM5MonitoringMetricsSimulator(document.getElementById('practiceStudioViewport'))"
                        class="px-3.5 py-1.5 rounded-lg bg-[#2563EB] hover:bg-blue-700 text-white text-[11px] font-bold shrink-0 cursor-pointer">
                  Ir a Mi progreso →
                </button>
              </div>
            ` : ''}
          </div>
        ` : renderSharedLanguageSlideHTML(1, sIdx, false, sIdx === 1 ? 'C' : '', false, '');

        const teacherModeWindowHTML = `
          <div class="xl:col-span-6 flex flex-col h-full overflow-hidden rounded-xl border border-slate-300 shadow-sm bg-white">
            <div class="px-3 py-1.5 bg-[#0F172A] text-white text-[10.5px] font-bold flex items-center justify-between shrink-0">
              <span><i class="fa-solid fa-chalkboard-user text-[#38BDF8] mr-1.5"></i>Vista de docente (Modo Clase)</span>
              <span class="text-slate-400 font-mono">6A Clase de Lenguaje</span>
            </div>

            <!-- Barra oscura superior del Modo Clase -->
            <div class="bg-[#181C24] text-white px-2.5 py-1.5 flex items-center justify-between gap-1.5 border-b border-slate-800 shrink-0 text-[10.5px]">
              <div class="flex items-center gap-1.5 min-w-0">
                <button type="button" onclick="m5SimState.step=5; m5SimState.activeNav='realtime'; renderM5MonitoringMetricsSimulator(document.getElementById('practiceStudioViewport'))"
                        class="px-2 py-1 rounded-lg bg-[#262C38] hover:bg-slate-700 text-slate-200 font-semibold flex items-center gap-1 cursor-pointer shrink-0">
                  <i class="fa-solid fa-arrow-right-from-bracket text-[9.5px]"></i>
                  <span>Salir</span>
                </button>
                <span class="font-bold text-slate-100 truncate">(1) Construcción - Producto: Un texto instructivo</span>
              </div>
              <div class="flex items-center gap-1.5 shrink-0">
                <button type="button" onclick="m5SimState.subView='resumen'; m5SimState.resumenVisited=true; clearSimMistakeToast(); renderM5MonitoringMetricsSimulator(document.getElementById('practiceStudioViewport'))"
                        class="px-2.5 py-1 rounded-lg font-bold transition cursor-pointer ${m5SimState.subView==='resumen' ? 'bg-[#10B981] text-white' : 'bg-[#262C38] hover:bg-slate-700 text-slate-200'}">
                  Resumen de aprendizaje
                </button>
                <button type="button" onclick="m5SimState.subView='detalle'; m5SimState.rtStudentDetailOpen=true; renderM5MonitoringMetricsSimulator(document.getElementById('practiceStudioViewport'))"
                        class="px-2 py-1 rounded-lg font-bold flex items-center gap-1 cursor-pointer ${m5SimState.subView==='detalle' ? 'bg-[#2563EB] text-white' : 'bg-[#262C38] text-slate-200'}">
                  <i class="fa-solid fa-user-group text-[9.5px]"></i>
                  <span>Detalle</span>
                </button>
              </div>
            </div>

            <!-- Cuerpo del Modo Clase -->
            <div class="flex-1 flex overflow-hidden bg-[#F5F7FA] p-2 gap-2">
              <!-- Sidebar izquierdo de lección -->
              <div class="w-40 bg-white rounded-xl border border-slate-200/90 p-2 flex flex-col justify-between overflow-hidden shrink-0 text-[10px]">
                <div class="space-y-1.5 overflow-y-auto custom-scroll pr-0.5">
                  <div class="font-extrabold text-slate-900 leading-snug">(1) Construcción - Producto: Un texto instructivo</div>
                  <div class="text-[9px] text-slate-400">Repaso</div>
                  <div class="space-y-1 pt-1 border-t border-slate-100">
                    ${slideList.map(sl => `
                      <button type="button" onclick="m5SimState.subView='detalle'; m5SimState.selectedSlide=${sl.num}; renderM5MonitoringMetricsSimulator(document.getElementById('practiceStudioViewport'))"
                              class="w-full px-2 py-1.5 rounded-lg text-left flex items-center gap-1.5 cursor-pointer ${m5SimState.subView==='detalle' && sIdx===sl.num ? 'bg-[#ECFDF5] font-bold text-slate-900 border border-[#A7F3D0]' : 'text-slate-600 hover:bg-slate-50'}">
                        <span class="font-mono text-[9px] text-slate-400">${sl.count}</span>
                        <span class="truncate">${sl.title}</span>
                      </button>
                    `).join('')}
                    <button type="button" onclick="m5SimState.subView='resumen'; m5SimState.resumenVisited=true; clearSimMistakeToast(); renderM5MonitoringMetricsSimulator(document.getElementById('practiceStudioViewport'))"
                            class="w-full px-2 py-1.5 rounded-lg text-left font-bold mt-1 border cursor-pointer ${m5SimState.subView==='resumen' ? 'bg-emerald-50 border-emerald-300 text-emerald-900' : 'bg-blue-50/70 border-blue-200 text-[#1A64FF] hover:bg-blue-100'}">
                      Resumen de aprendizaje
                    </button>
                  </div>
                </div>
                <button type="button" onclick="onM5SidebarNav('progreso')"
                        class="w-full py-1.5 px-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-bold text-[10px] text-center cursor-pointer shrink-0">
                  Ir a Mi progreso →
                </button>
              </div>

              <!-- Área central del docente -->
              <div class="flex-1 bg-white rounded-xl border border-slate-200/90 p-3 flex flex-col overflow-y-auto custom-scroll">
                <div class="text-[10.5px] text-slate-500 flex items-center gap-1 pb-2 border-b border-slate-100 mb-2 shrink-0">
                  <i class="fa-solid fa-user-group text-[#2563EB] text-[9.5px]"></i>
                  <span>${curSlide.stage}</span>
                  <span>/</span>
                  <strong class="text-slate-900">${m5SimState.subView === 'resumen' ? 'Resumen de aprendizaje' : curSlide.title}</strong>
                </div>
                ${teacherCenterHTML}
              </div>

              <!-- Panel derecho: Detalle por estudiante (Siempre visible en vista detalle) -->
              ${m5SimState.subView === 'detalle' ? `
                <div class="w-52 bg-white rounded-xl border border-slate-200/90 p-2.5 flex flex-col overflow-hidden shrink-0">
                  <div class="flex items-center justify-between pb-1.5 border-b border-slate-100 shrink-0">
                    <span class="text-[11px] font-extrabold text-slate-900">Detalle por estudiante <span class="text-[#10B981]">10</span></span>
                  </div>
                  <div class="grid grid-cols-2 gap-1.5 py-1.5 border-b border-slate-100 text-center shrink-0">
                    <div class="p-1 rounded bg-slate-50">
                      <div class="text-[8.5px] text-slate-500">Entrega</div>
                      <div class="text-xs font-extrabold text-slate-900">60%</div>
                    </div>
                    <div class="p-1 rounded bg-slate-50">
                      <div class="text-[8.5px] text-slate-500">Aciertos</div>
                      <div class="text-xs font-extrabold text-slate-900">83%</div>
                    </div>
                  </div>
                  <div class="text-[9px] text-slate-400 font-semibold py-1 flex justify-between shrink-0">
                    <span>Estudiante</span>
                    <span>Estado</span>
                  </div>
                  <div class="flex-1 overflow-y-auto custom-scroll divide-y divide-slate-100 text-[10px]">
                    ${studentMonitorRows.map(st => `
                      <div title="${st.dotLabel}" class="py-1.5 px-1 rounded-lg flex items-center justify-between gap-1 ${st.num === 1 ? 'bg-slate-50 ring-1 ring-slate-200' : ''}">
                        <div class="flex items-center gap-1.5 min-w-0">
                          <span class="font-mono text-[9px] text-slate-400">${st.num}</span>
                          <span class="w-2.5 h-2.5 rounded-full ${st.dot} shrink-0 shadow-2xs"></span>
                          <span class="truncate ${st.num === 1 ? 'font-bold text-slate-900' : 'text-slate-700'}">${st.shortName}</span>
                        </div>
                        <div class="shrink-0">
                          ${st.badgeHTML || `<span class="font-mono text-[9.5px] font-bold ${st.state.includes('×') ? 'text-rose-500' : 'text-[#2563EB]'}">${st.state}</span>`}
                        </div>
                      </div>
                    `).join('')}
                  </div>
                </div>
              ` : ''}
            </div>
          </div>
        `;

        // =========================================================================
        // COLUMNA DERECHA: NAVEGADOR DEL ESTUDIANTE #1 CON PESTAÑAS (+), URL Y SESIÓN
        // =========================================================================
        const stuCurrentUrl = m5SimState.stuBrowserTab === 'new_tab'
          ? 'chrome://newtab'
          : (m5SimState.stuLoggedOut ? 'https://aidt.app/' : 'https://aidt.app/student/6A-lang/learn/lesson-1');

        const studentBrowserWindowHTML = `
          <div class="xl:col-span-6 flex flex-col h-full overflow-hidden rounded-xl border border-slate-300 shadow-sm bg-white relative">
            <div class="px-3 py-1.5 bg-[#064E3B] text-white text-[10.5px] font-bold flex items-center justify-between shrink-0">
              <span><i class="fa-solid fa-user-graduate text-[#34D399] mr-1.5"></i>Vista de estudiante (Navegador)</span>
              <span class="text-emerald-200 font-mono">1. Carlos Hernández Aguilar (CH)</span>
            </div>

            <!-- Barra de pestañas del navegador del estudiante (con botón + para abrir pestaña y cambiar) -->
            <div class="bg-[#DFE1E5] px-2 pt-1.5 flex items-end gap-1 border-b border-slate-300 shrink-0 text-[10.5px] select-none">
              <!-- Pestaña 1: Plataforma AIDT -->
              <div onclick="switchM5StudentTab('aidt')"
                   class="px-3 py-1.5 rounded-t-lg flex items-center gap-2 max-w-[215px] transition cursor-pointer ${m5SimState.stuBrowserTab==='aidt' ? 'bg-white text-slate-900 font-bold shadow-2xs' : 'bg-[#CFD3D9] hover:bg-white/70 text-slate-700 font-medium'}">
                <span class="w-3.5 h-3.5 rounded bg-[#1E293B] text-white text-[8px] flex items-center justify-center shrink-0"><i class="fa-solid fa-cube"></i></span>
                <span class="truncate">${m5SimState.stuLoggedOut ? 'AIDT · Iniciar sesión' : 'Modo Clase · (1) Construcción - ...'}</span>
                <span class="text-slate-400 text-xs leading-none ml-1">×</span>
              </div>

              <!-- Pestaña 2 (si se abrió con +) -->
              ${m5SimState.stuHasNewTab ? `
                <div onclick="switchM5StudentTab('new_tab')"
                     class="px-3 py-1.5 rounded-t-lg flex items-center gap-2 max-w-[165px] transition cursor-pointer ${m5SimState.stuBrowserTab==='new_tab' ? 'bg-white text-slate-900 font-bold shadow-2xs' : 'bg-[#CFD3D9] hover:bg-white/70 text-slate-700 font-medium'}">
                  <i class="fa-brands fa-google text-[#2563EB] text-[10px] shrink-0"></i>
                  <span class="truncate">Nueva pestaña</span>
                  <button type="button" onclick="event.stopPropagation(); closeM5StudentNewTab()" class="text-slate-400 hover:text-slate-800 text-xs leading-none ml-1 cursor-pointer">×</button>
                </div>
              ` : ''}

              <!-- Botón + para generar otra pestaña -->
              <button type="button" onclick="openM5StudentNewTab()" title="Nueva pestaña (comprobar cambio de color a anaranjado)"
                      class="w-6 h-6 mb-0.5 rounded-full hover:bg-slate-300/80 text-slate-700 font-bold text-sm flex items-center justify-center transition cursor-pointer shrink-0">
                +
              </button>
            </div>

            <!-- Barra de direcciones del navegador del estudiante -->
            <div class="bg-white px-2.5 py-1.5 border-b border-slate-200 flex items-center gap-2 text-[11px] shrink-0">
              <div class="flex items-center gap-1.5 text-slate-400 shrink-0">
                <i class="fa-solid fa-arrow-left text-[10px]"></i>
                <i class="fa-solid fa-arrow-right text-[10px]"></i>
                <i class="fa-solid fa-rotate-right text-[10px]"></i>
              </div>
              <div class="flex-1 px-3 py-1 rounded-full bg-[#F1F3F4] text-slate-700 font-mono text-[10.5px] flex items-center justify-between gap-2 truncate">
                <div class="flex items-center gap-1.5 truncate">
                  <i class="fa-solid ${m5SimState.stuBrowserTab==='new_tab' ? 'fa-magnifying-glass text-slate-400' : 'fa-lock text-emerald-600'} text-[9.5px]"></i>
                  <span class="truncate">${stuCurrentUrl}</span>
                </div>
                <i class="fa-regular fa-star text-slate-400 text-[10px] shrink-0"></i>
              </div>
              <i class="fa-solid fa-puzzle-piece text-slate-400 text-[11px] shrink-0"></i>
            </div>

            <!-- Contenido de la pestaña activa del estudiante -->
            ${m5SimState.stuBrowserTab === 'new_tab' ? `
              <div class="flex-1 bg-[#F8FAFC] flex flex-col items-center justify-center p-6 text-center space-y-4">
                <div class="text-3xl font-extrabold tracking-tight text-slate-800">
                  <span class="text-[#4285F4]">G</span><span class="text-[#EA4335]">o</span><span class="text-[#FBBC05]">o</span><span class="text-[#4285F4]">g</span><span class="text-[#34A853]">l</span><span class="text-[#EA4335]">e</span>
                </div>
                <div class="w-full max-w-sm px-4 py-2.5 rounded-full bg-white border border-slate-300 shadow-2xs flex items-center gap-2.5 text-xs text-slate-400">
                  <i class="fa-solid fa-magnifying-glass"></i>
                  <span>Buscar en Google o escribir una URL</span>
                </div>
                <div class="p-3 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 text-xs max-w-sm">
                  <strong>Estado del estudiante cambiado a Anaranjado:</strong> El estudiante abrió otra pestaña fuera de la plataforma. Haz clic en la pestaña <strong>«Modo Clase · (1) Construcción...»</strong> arriba para regresar y comprobar que vuelve a <strong>Verde</strong>.
                </div>
              </div>
            ` : (m5SimState.stuLoggedOut ? `
              <div class="flex-1 bg-[#F7F8FA] flex flex-col items-center justify-center p-6 text-center space-y-4">
                <div class="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center text-xl">
                  <i class="fa-solid fa-right-from-bracket"></i>
                </div>
                <div class="space-y-1 max-w-sm">
                  <h5 class="text-base font-extrabold text-slate-900">Sesión cerrada del estudiante</h5>
                  <p class="text-xs text-slate-500">El indicador de <strong>Hernández Aguilar, Carlos</strong> en el panel del docente ahora se muestra en <strong>Rojo (Desconectado)</strong>.</p>
                </div>
                <button type="button" onclick="m5SimState.stuLoggedOut=false; m5SimState.stuProfileOpen=false; renderM5MonitoringMetricsSimulator(document.getElementById('practiceStudioViewport'))"
                        class="px-4 py-2 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-bold shadow-xs cursor-pointer">
                  Volver a iniciar sesión como estudiante
                </button>
              </div>
            ` : `
              <!-- Cabecera de la plataforma del estudiante -->
              <div class="px-3.5 py-2 bg-white border-b border-slate-200 flex items-center justify-between text-[11px] shrink-0 relative">
                <div class="flex items-center gap-2 min-w-0">
                  <span class="text-slate-500 font-semibold">‹ Lista de clases regulares</span>
                  <span class="font-extrabold text-slate-900">Aprender</span>
                  <span class="text-slate-500 truncate hidden sm:inline">Clase de Lenguaje 6° grado</span>
                </div>
                <div class="flex items-center gap-2 shrink-0">
                  <button type="button" onclick="logoutM5StudentSession()"
                          class="px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-[10px] font-bold flex items-center gap-1 cursor-pointer">
                    <i class="fa-solid fa-right-from-bracket text-[9px]"></i>
                    <span>Cerrar sesión</span>
                  </button>
                  <button type="button" onclick="m5SimState.stuProfileOpen=!m5SimState.stuProfileOpen; renderM5MonitoringMetricsSimulator(document.getElementById('practiceStudioViewport'))"
                          class="w-6 h-6 rounded-full bg-[#F97316] text-white font-bold text-[10px] flex items-center justify-center cursor-pointer">
                    CH
                  </button>
                </div>
                ${m5SimState.stuProfileOpen ? `
                  <div style="background-color:#FFFFFF;" class="absolute right-3 top-10 z-30 w-52 bg-white rounded-xl border border-slate-200 shadow-xl p-3 text-xs space-y-2">
                    <div>
                      <div class="font-extrabold text-slate-900">Hernández Aguilar, Carlos</div>
                      <div class="text-[10px] text-slate-400">student1@demo.aidt</div>
                    </div>
                    <button type="button" onclick="logoutM5StudentSession()"
                            class="w-full py-1.5 px-2.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-left flex items-center gap-2 cursor-pointer">
                      <i class="fa-solid fa-right-from-bracket"></i>
                      <span>Cerrar sesión</span>
                    </button>
                  </div>
                ` : ''}
              </div>

              <!-- Primera actividad de 6A Clase de Lenguaje -->
              <div class="flex-1 overflow-y-auto custom-scroll p-3.5 space-y-3 bg-white">
                <div class="flex items-center justify-between text-[10.5px] text-slate-500">
                  <span>Repaso y anticipación / <strong class="text-slate-900">Actividad 1: Detectives de información</strong></span>
                  <span class="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold">1 / 14</span>
                </div>
                ${renderSharedLanguageSlideHTML(1, 1, true, m5SimState.stuSelectedOpt || '', false, 'onM5StudentSelectOption')}
              </div>
            `)}
          </div>
        `;

        viewportHTML = `
          <div class="flex-1 h-full grid grid-cols-1 xl:grid-cols-12 gap-2.5 p-2.5 bg-[#E2E8F0] overflow-hidden">
            ${teacherModeWindowHTML}
            ${studentBrowserWindowHTML}
          </div>
        `;
      } else {
        // =========================================================================
        // PASOS 4, 5 y 7: MARCO CLONADO DE AULA AIDT (Clase de hoy, Clase regular, Mi progreso)
        // =========================================================================
        const curNav = m5SimState.activeNav || (m5SimState.step === 4 ? 'hoy' : (m5SimState.step === 5 ? 'realtime' : 'progreso'));
        let bodyHTML = '';
        let overlayHTML = '';

        if (curNav === 'hoy') {
          bodyHTML = renderSharedClaseDeHoyHTML('M3').replace("onM3SidebarNav('realtime')", "onM5SidebarNav('realtime')");
        } else if (curNav === 'realtime') {
          m2SimState.activeClassId = '6A-lang';
          m2SimState.rtStudentDetailOpen = true;
          bodyHTML = renderM2RealtimeClassroomWorkspace();

          if (m5SimState.confirmModalOpen) {
            overlayHTML = `
              <div class="absolute inset-0 bg-slate-950/50 backdrop-blur-[1px] z-50 flex items-center justify-center p-4">
                <div style="background-color:#FFFFFF;" class="w-full max-w-sm bg-white rounded-2xl border border-slate-200 shadow-2xl p-5 space-y-4">
                  <div class="flex items-center gap-2.5">
                    <span class="w-8 h-8 rounded-xl bg-blue-50 text-[#2563EB] flex items-center justify-center"><i class="fa-solid fa-display"></i></span>
                    <h4 class="text-sm font-extrabold text-slate-900">¿Deseas activar el Modo Clase?</h4>
                  </div>
                  <p class="text-xs text-slate-600 leading-relaxed">Se abrirá la vista de monitoreo en vivo junto con la pantalla del estudiante para observar su estado de conexión y progreso.</p>
                  <div class="flex justify-end gap-2 pt-1">
                    <button type="button" onclick="m5SimState.confirmModalOpen=false; renderM5MonitoringMetricsSimulator(document.getElementById('practiceStudioViewport'))" class="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 cursor-pointer">Cancelar</button>
                    <button type="button" onclick="clearSimMistakeToast(); m5SimState.confirmModalOpen=false; m5SimState.step=6; m5SimState.subView='detalle'; renderM5MonitoringMetricsSimulator(document.getElementById('practiceStudioViewport'))"
                            class="px-4 py-2 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-bold shadow-xs cursor-pointer">
                      Abrir Modo Clase
                    </button>
                  </div>
                </div>
              </div>
            `;
          }
        } else if (curNav === 'progreso') {
          const isValeria = m5SimState.selectedStudent === 'Escobar Mejía, Valeria Sofía';
          const stageRows = [
            { n: 1, stage: 'Repaso y anticipación', unit: 'Repaso / (1) Construcción - Producto: Un texto instructivo', content: 'Problemas 6 / Actividades 2', fin: 83, acc: 50, tag: 'Construcción de textos' },
            { n: 2, stage: 'Comprensión', unit: 'Repaso / (2) Las tablas de doble entrada', content: 'Problemas 8 / Actividades 3', fin: 62, acc: 42, tag: 'Tablas de doble entrada' },
            { n: 3, stage: 'Ejercitación modelada y guiada', unit: 'Repaso / (2) Las tablas de doble entrada', content: 'Problemas 10 / Actividades 4', fin: 50, acc: 30, tag: 'Lectura de filas y columnas' },
            { n: 4, stage: 'Refuerzo posterior', unit: 'Repaso / (2) Las tablas de doble entrada', content: 'Problemas 6 / Actividades 2', fin: 33, acc: 40, tag: 'Consolidación' }
          ];

          bodyHTML = `
            <div class="space-y-5">
              <div class="flex items-center justify-between flex-wrap gap-3">
                <div class="flex items-center gap-3">
                  <div class="w-9 h-9 rounded-xl bg-[#65A30D] text-white flex items-center justify-center text-[10px] font-mono font-extrabold">○=<br>×≡</div>
                  <h4 class="text-base sm:text-lg font-extrabold text-slate-900">Tablero de Clase de Lenguaje</h4>
                  <select onchange="m5SimState.selectedStudent=this.value; clearSimMistakeToast(); renderM5MonitoringMetricsSimulator(document.getElementById('practiceStudioViewport'))"
                          class="px-3.5 py-1.5 rounded-xl border-2 border-[#2563EB] bg-white text-xs font-bold text-slate-900 cursor-pointer">
                    <option value="Toda la clase" ${!isValeria ? 'selected' : ''}>Toda la clase</option>
                    <option value="Hernández Aguilar, Carlos">Hernández Aguilar, Carlos</option>
                    <option value="Alvarado Guerrero, Jake Santiago">Alvarado Guerrero, Jake Santiago</option>
                    <option value="Bonilla Castro, María Fernanda">Bonilla Castro, María Fernanda</option>
                    <option value="Cruz Hernández, Diego Alejandro">Cruz Hernández, Diego Alejandro</option>
                    <option value="Escobar Mejía, Valeria Sofía" ${isValeria ? 'selected' : ''}>Escobar Mejía, Valeria Sofía</option>
                  </select>
                </div>

                ${isValeria ? `
                  <button type="button" onclick="clearSimMistakeToast(); m5SimState.aiModalOpen=true; renderM5MonitoringMetricsSimulator(document.getElementById('practiceStudioViewport'))"
                          class="px-4 py-2 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-bold shadow-sm flex items-center gap-2 cursor-pointer">
                    <i class="fa-solid fa-wand-magic-sparkles"></i>
                    <span>Aprendizaje recomendado</span>
                  </button>
                ` : ''}
              </div>

              ${!isValeria ? `
                <div class="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-center justify-between gap-3">
                  <span>Selecciona a <strong>Escobar Mejía, Valeria Sofía</strong> en el selector superior para revisar la etapa de la clase y enviarle aprendizaje personalizado.</span>
                  <button type="button" onclick="m5SimState.selectedStudent='Escobar Mejía, Valeria Sofía'; renderM5MonitoringMetricsSimulator(document.getElementById('practiceStudioViewport'))"
                          class="px-3.5 py-1.5 rounded-lg bg-[#2563EB] text-white font-bold text-[11px] shrink-0 cursor-pointer">
                    Seleccionar estudiante
                  </button>
                </div>
              ` : `
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
                  <div class="lg:col-span-4 p-5 rounded-2xl bg-white border border-slate-200 flex flex-col items-center justify-center text-center space-y-2">
                    <div class="w-14 h-14 rounded-full bg-[#2563EB] text-white font-extrabold text-sm flex items-center justify-center">Valeria</div>
                    <h5 class="text-sm font-extrabold text-slate-900">Escobar Mejía, Valeria Sofía</h5>
                    <div class="text-[10.5px] text-slate-400">Aprendizaje reciente: Ejercitación modelada y guiada</div>
                  </div>
                  <div class="lg:col-span-8 grid grid-cols-2 gap-3">
                    <div class="p-4 rounded-2xl bg-white border border-slate-200">
                      <div class="text-[11px] font-bold text-slate-500">Clases completadas</div>
                      <div class="text-2xl font-extrabold text-slate-900 mt-1">56.3<span class="text-xs">%</span></div>
                      <div class="text-[10px] text-slate-400">49 de 87 actividades completadas</div>
                    </div>
                    <div class="p-4 rounded-2xl bg-white border border-slate-200">
                      <div class="text-[11px] font-bold text-slate-500">Promedio de tasa de respuestas correctas</div>
                      <div class="text-2xl font-extrabold text-rose-600 mt-1">57<span class="text-xs">%</span></div>
                      <div class="text-[10px] text-rose-600 font-semibold">Correctas 13 • Incorrectas 7 (Mayor cantidad)</div>
                    </div>
                    <div class="col-span-2 p-4 rounded-2xl bg-white border border-slate-200 space-y-2">
                      <div class="text-xs font-extrabold text-slate-900">Estado de logro de conocimiento (Tasa de adquisición: 25%)</div>
                      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                        <div class="p-2 rounded-lg bg-emerald-50 border border-emerald-200 flex justify-between font-bold text-emerald-900"><span>✓ Construcción - Texto instructivo</span><span>Adquirido</span></div>
                        <div class="p-2 rounded-lg bg-rose-50 border border-rose-200 flex justify-between font-bold text-rose-800"><span>× Las tablas de doble entrada</span><span>Requiere refuerzo</span></div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Tabla de etapa de la clase con envío de aprendizaje personalizado -->
                <div class="p-5 rounded-2xl bg-white border border-slate-200 space-y-3">
                  <div class="flex items-center justify-between">
                    <h5 class="text-sm font-extrabold text-slate-900">Lista de resultados de aprendizaje • Ver por etapa</h5>
                    <span class="text-[11px] text-slate-500">Haz clic en el ícono de envío (<i class="fa-regular fa-paper-plane"></i>) de la etapa con menor acierto</span>
                  </div>
                  <div class="overflow-x-auto">
                    <table class="w-full text-left text-xs">
                      <thead>
                        <tr class="border-b border-slate-200 text-slate-400 text-[10.5px]">
                          <th class="py-2 pr-2">#</th>
                          <th class="py-2 pr-3">Etapa de la clase</th>
                          <th class="py-2 px-2">Contenido</th>
                          <th class="py-2 px-2">Finalización</th>
                          <th class="py-2 px-2">Tasa de aciertos</th>
                          <th class="py-2 pl-2 text-right">Aprendizaje personalizado</th>
                        </tr>
                      </thead>
                      <tbody class="divide-y divide-slate-100">
                        ${stageRows.map(r => `
                          <tr class="hover:bg-slate-50">
                            <td class="py-2.5 pr-2 font-mono text-slate-400">${r.n}</td>
                            <td class="py-2.5 pr-3">
                              <div class="font-bold text-slate-900">${r.stage}</div>
                              <div class="text-[10px] text-slate-400">${r.unit}</div>
                            </td>
                            <td class="py-2.5 px-2 text-slate-600">${r.content}</td>
                            <td class="py-2.5 px-2 font-bold text-slate-800">${r.fin}%</td>
                            <td class="py-2.5 px-2">
                              <span class="px-2 py-0.5 rounded font-bold text-[10.5px] ${r.acc >= 50 ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-600'}">${r.acc}%</span>
                            </td>
                            <td class="py-2.5 pl-2 text-right">
                              <button type="button" onclick="clearSimMistakeToast(); m5SimState.aiModalOpen=true; renderM5MonitoringMetricsSimulator(document.getElementById('practiceStudioViewport'))"
                                      title="Enviar aprendizaje personalizado para ${r.stage}"
                                      class="px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-[#2563EB] text-[#2563EB] hover:text-white font-bold text-[11px] inline-flex items-center gap-1.5 transition cursor-pointer">
                                <i class="fa-regular fa-paper-plane"></i>
                                <span>Enviar</span>
                              </button>
                            </td>
                          </tr>
                        `).join('')}
                      </tbody>
                    </table>
                  </div>
                </div>
              `}

              ${m5SimState.aiSent ? `
                <div class="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 flex items-center justify-between gap-3">
                  <div class="text-xs text-emerald-900"><strong>¡Aprendizaje personalizado enviado!</strong> Se asignaron actividades de refuerzo a <strong>Escobar Mejía, Valeria Sofía</strong>.</div>
                  <button type="button" onclick="completePracticeAndUnlockQuiz('M5')" class="btn-finish-practice-subtle px-3 py-1.5 rounded-lg bg-[#10B981] hover:bg-emerald-600 text-white text-xs font-bold transition flex items-center gap-1.5 shrink-0 cursor-pointer"><i class="fa-regular fa-circle-check"></i><span>Finalizar práctica</span></button>
                </div>
              ` : ''}
            </div>
          `;

          overlayHTML = m5SimState.aiModalOpen ? `
            <div class="absolute inset-0 bg-slate-950/55 backdrop-blur-[2px] z-30 flex items-center justify-center p-4">
              <div style="background-color:#FFFFFF;" class="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4">
                <div class="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h4 class="text-base font-extrabold text-slate-900">Enviar aprendizaje personalizado con IA</h4>
                  <button type="button" onclick="m5SimState.aiModalOpen=false; renderM5MonitoringMetricsSimulator(document.getElementById('practiceStudioViewport'))" class="text-slate-400 hover:text-slate-700 cursor-pointer">×</button>
                </div>

                <div class="space-y-2.5 text-xs">
                  <div class="p-3.5 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                    <div class="flex items-center justify-between">
                      <span class="font-bold text-slate-800">Objetivo: Escobar Mejía, Valeria Sofía</span>
                      <span class="px-2 py-0.5 rounded bg-rose-50 text-rose-700 font-bold text-[10.5px]">7 errores detectados</span>
                    </div>
                    <div class="divide-y divide-slate-200 bg-white rounded-lg border border-slate-200 px-3">
                      <div class="py-2 flex items-center justify-between">
                        <span><strong class="text-rose-500 mr-1.5">×</strong>Etapa: Ejercitación modelada y guiada (P1 - P4)</span>
                        <span class="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[10.5px] font-bold">Repaso IA ✓</span>
                      </div>
                      <div class="py-2 flex items-center justify-between">
                        <span><strong class="text-rose-500 mr-1.5">×</strong>Etapa: Comprensión (Las tablas de doble entrada)</span>
                        <span class="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[10.5px] font-bold">Repaso IA ✓</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="flex justify-end gap-2.5 pt-2">
                  <button type="button" onclick="m5SimState.aiModalOpen=false; renderM5MonitoringMetricsSimulator(document.getElementById('practiceStudioViewport'))" class="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-600 cursor-pointer">Cancelar</button>
                  <button type="button" onclick="clearSimMistakeToast(); m5SimState.aiSent=true; m5SimState.aiModalOpen=false; renderM5MonitoringMetricsSimulator(document.getElementById('practiceStudioViewport'))"
                          class="px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-bold shadow-sm flex items-center gap-1.5 cursor-pointer">
                    <span class="px-1.5 py-0.5 rounded bg-white/20 text-[10px] font-extrabold">AI</span>
                    <span>Enviar aprendizaje personalizado</span>
                    <i class="fa-regular fa-paper-plane"></i>
                  </button>
                </div>
              </div>
            </div>
          ` : '';
        } else {
          bodyHTML = renderM2SecondarySubViewHTML(curNav);
        }

        viewportHTML = renderClonedAidtClassroomFrame({
          classId: '6A-lang',
          activeNav: curNav,
          sidebarCollapsed: m5SimState.sidebarCollapsed,
          onNavFn: 'onM5SidebarNav',
          onToggleCollapseJs: "m5SimState.sidebarCollapsed=!m5SimState.sidebarCollapsed; renderM5MonitoringMetricsSimulator(document.getElementById('practiceStudioViewport'))",
          onBackToClassesJs: "m5SimState.step=3; renderM5MonitoringMetricsSimulator(document.getElementById('practiceStudioViewport'))",
          onLogoutJs: "m2SimState.profileMenuOpen=false; m5SimState.step=1; m5SimState.activeNav='hoy'; renderM5MonitoringMetricsSimulator(document.getElementById('practiceStudioViewport'))",
          topRightExtraHTML: curNav === 'realtime' ? `<button type="button" onclick="m2SimState.rtRollCallModalOpen=true; rerenderActiveClassroomSim()" style="background:linear-gradient(90deg,#A855F7 0%,#3B82F6 100%);" class="px-3.5 py-1.5 rounded-xl text-white text-xs font-bold cursor-pointer">Pasar lista</button>` : '',
          bodyHTML,
          overlayHTML
        });
      }

      if (container) {
        if (m5SimState.step >= 4) {
          container.classList.remove('overflow-y-scroll');
          container.classList.add('overflow-hidden');
        } else {
          container.classList.remove('overflow-hidden');
          container.classList.add('overflow-y-scroll');
        }
      }

      container.innerHTML = renderSimulatorShell(mod, pct, urlMap[m5SimState.step], viewportHTML);
      const newRightScroll = document.getElementById('m2RightScrollArea');
      if (newRightScroll && prevRightScrollTop > 0) newRightScroll.scrollTop = prevRightScrollTop;
    }

    function openM5StudentNewTab() {
      clearSimMistakeToast();
      m5SimState.stuHasNewTab = true;
      m5SimState.stuBrowserTab = 'new_tab';
      m5SimState.stuChangedTabOnce = true;
      renderM5MonitoringMetricsSimulator(document.getElementById('practiceStudioViewport'));
    }

    function switchM5StudentTab(tabKey) {
      clearSimMistakeToast();
      if (tabKey === 'aidt' && m5SimState.stuBrowserTab === 'new_tab') {
        m5SimState.stuReturnedToAidtOnce = true;
      } else if (tabKey === 'new_tab') {
        m5SimState.stuChangedTabOnce = true;
      }
      m5SimState.stuBrowserTab = tabKey;
      renderM5MonitoringMetricsSimulator(document.getElementById('practiceStudioViewport'));
    }

    function closeM5StudentNewTab() {
      clearSimMistakeToast();
      if (m5SimState.stuBrowserTab === 'new_tab') {
        m5SimState.stuReturnedToAidtOnce = true;
      }
      m5SimState.stuHasNewTab = false;
      m5SimState.stuBrowserTab = 'aidt';
      renderM5MonitoringMetricsSimulator(document.getElementById('practiceStudioViewport'));
    }

    function logoutM5StudentSession() {
      clearSimMistakeToast();
      m5SimState.stuLoggedOut = true;
      m5SimState.stuProfileOpen = false;
      m5SimState.stuLoggedOutOnce = true;
      renderM5MonitoringMetricsSimulator(document.getElementById('practiceStudioViewport'));
    }

    function onM5StudentSelectOption(opt) {
      m5SimState.stuSelectedOpt = opt;
      renderM5MonitoringMetricsSimulator(document.getElementById('practiceStudioViewport'));
    }

    function handleM5SummaryStudentClick(stuId, stuName) {
      if (stuId !== 'escobar') {
        showSimMistakeToast('Observa las marcas × en la matriz: Escobar Mejía, Valeria Sofía es quien tiene más respuestas incorrectas (7 ×). Haz clic sobre su nombre.');
        return;
      }
      clearSimMistakeToast();
      m5SimState.resumenWorstStudentClicked = true;
      m5SimState.selectedStudent = stuName;
      renderM5MonitoringMetricsSimulator(document.getElementById('practiceStudioViewport'));
    }

    function onM5SidebarNav(key) {
      clearSimMistakeToast();
      if (key === 'progreso' && m5SimState.step === 6 && !m5SimState.resumenWorstStudentClicked) {
        showSimMistakeToast('Antes de ir a «Mi progreso», abre «Resumen de aprendizaje» y haz clic en el estudiante con más respuestas incorrectas (Escobar Mejía, Valeria Sofía).');
        return;
      }
      m5SimState.activeNav = key;
      if (key === 'realtime' && m5SimState.step === 4) m5SimState.step = 5;
      if (key === 'progreso' && (m5SimState.step === 5 || m5SimState.step === 6)) {
        m5SimState.step = 7;
        m5SimState.selectedStudent = 'Escobar Mejía, Valeria Sofía';
      }
      renderM5MonitoringMetricsSimulator(document.getElementById('practiceStudioViewport'));
    }

    // =================================================================================================
    // PRÁCTICA M6: FLUJO COMPLETO DE CLASE (100% CLONADA SOBRE LA PLATAFORMA AIDT)
    // =================================================================================================
    function renderM6ClassFlowSimulator(container) {
      const prevRightScrollTop = (document.getElementById('m2RightScrollArea') || {}).scrollTop || 0;
      const mod = ALL_MODULES_MASTER.find(m => m.id === "M6");
      let pct = 0;
      if (m6SimState.step === 2) pct = 10;
      else if (m6SimState.step === 3) pct = 20;
      else if (m6SimState.step === 4) pct = 30;
      else if (m6SimState.step === 5) pct = m6SimState.lessonPublic ? 45 : 35;
      else if (m6SimState.step === 6) pct = m6SimState.attendanceClosed ? 60 : 50;
      else if (m6SimState.step === 7) {
        pct = 65
          + (m6SimState.syncOn && m6SimState.slide3Selected ? 10 : 0)
          + (m6SimState.lockOn ? 10 : 0)
          + (m6SimState.detailPanelOpen ? 5 : 0)
          + (m6SimState.q1Done && m6SimState.q2Done && m6SimState.q3Done && m6SimState.q4Done ? 10 : 0);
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
        4: navUrlMap[m6SimState.activeNav || 'hoy'],
        5: navUrlMap[m6SimState.activeNav || 'lista_clases'],
        6: navUrlMap[m6SimState.activeNav || 'realtime'],
        7: "https://aidt.app/class-room/6A-lang/live-mode"
      };

      let viewportHTML = "";
      if (m6SimState.step === 1) {
        viewportHTML = renderSharedAidtLoginScreen("m6SimState.step=2; renderM6ClassFlowSimulator(document.getElementById('practiceStudioViewport'))");
      } else if (m6SimState.step === 2) {
        viewportHTML = renderSharedGoogleAccountChooser("m6SimState.step=3; renderM6ClassFlowSimulator(document.getElementById('practiceStudioViewport'))");
      } else if (m6SimState.step === 3) {
        viewportHTML = renderSharedListaDeAulas("6A-lang", "m2SimState.activeClassId='6A-lang'; m6SimState.step=4; m6SimState.activeNav='hoy'; renderM6ClassFlowSimulator(document.getElementById('practiceStudioViewport'))", "Ingresa al aula 6A Clase de Lenguaje.");
      } else if (m6SimState.step >= 4 && m6SimState.step <= 6) {
        const curNav = m6SimState.activeNav || (m6SimState.step === 4 ? 'hoy' : (m6SimState.step === 5 ? 'lista_clases' : 'realtime'));
        let bodyHTML = '';
        let overlayHTML = '';

        if (curNav === 'hoy') {
          bodyHTML = renderSharedClaseDeHoyHTML('M3').replace("onM3SidebarNav('realtime')", "onM6SidebarNav('lista_clases')");
        } else if (curNav === 'lista_clases') {
          bodyHTML = `
            <div class="space-y-5">
              <div class="flex items-center gap-4 border-b border-slate-200 pb-2 text-xs font-bold">
                <span class="border-b-2 border-slate-900 pb-2 text-slate-900">Editar clase</span>
                <span class="text-slate-400 pb-2">Mapa de aprendizaje personalizado</span>
              </div>

              <div class="max-w-3xl mx-auto space-y-4">
                <div>
                  <span class="px-2 py-0.5 rounded bg-blue-50 text-[#1A64FF] text-[10px] font-bold">Clase</span>
                  <h4 class="text-xl font-extrabold text-slate-900 mt-1">Clase de Lenguaje 6° grado</h4>
                </div>

                <div class="rounded-2xl border border-slate-200 bg-white overflow-visible">
                  <div class="p-4 border-b border-slate-100">
                    <div class="text-[11px] text-slate-400">📖 01 · Cambiar configuración ▾</div>
                    <div class="text-sm font-extrabold text-slate-900 mt-0.5">Repaso</div>
                  </div>

                  <div class="p-4 border-b border-slate-100 space-y-2 relative">
                    <div class="relative inline-block">
                      <button type="button" onclick="clearSimMistakeToast(); m6SimState.visibilityMenuOpen=!m6SimState.visibilityMenuOpen; renderM6ClassFlowSimulator(document.getElementById('practiceStudioViewport'))"
                              class="px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1.5 cursor-pointer ${m6SimState.lessonPublic ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-slate-100 text-slate-600 border border-slate-200'}">
                        <i class="fa-solid ${m6SimState.lessonPublic ? 'fa-lock-open' : 'fa-lock'} text-[10px]"></i>
                        <span>${m6SimState.lessonPublic ? 'En público' : 'Privado'} ▾</span>
                      </button>

                      ${m6SimState.visibilityMenuOpen ? `
                        <div style="background-color:#FFFFFF;" class="absolute left-0 top-8 z-20 w-36 bg-white rounded-xl border border-slate-200 shadow-xl py-1 text-xs">
                          <button type="button" onclick="clearSimMistakeToast(); m6SimState.lessonPublic=true; m6SimState.visibilityMenuOpen=false; renderM6ClassFlowSimulator(document.getElementById('practiceStudioViewport'))" class="w-full px-3 py-2 text-left hover:bg-emerald-50 text-emerald-700 font-bold flex items-center gap-2 cursor-pointer">
                            <i class="fa-solid fa-lock-open text-[10px]"></i> En público
                          </button>
                          <button type="button" onclick="m6SimState.lessonPublic=false; m6SimState.visibilityMenuOpen=false; renderM6ClassFlowSimulator(document.getElementById('practiceStudioViewport'))" class="w-full px-3 py-2 text-left hover:bg-slate-50 text-slate-600 font-semibold flex items-center gap-2 cursor-pointer">
                            <i class="fa-solid fa-lock text-[10px]"></i> Privado
                          </button>
                        </div>
                      ` : ''}
                    </div>

                    <div>
                      <button type="button" onclick="if(!m6SimState.lessonPublic){showSimMistakeToast('Cambia primero la visibilidad de Privado a En público antes de abrir la clase.');}else{clearSimMistakeToast(); m6SimState.step=6; m6SimState.activeNav='realtime'; renderM6ClassFlowSimulator(document.getElementById('practiceStudioViewport'));}"
                              class="text-sm font-extrabold ${m6SimState.lessonPublic ? 'text-[#2563EB] hover:underline' : 'text-slate-900'} cursor-pointer text-left">
                        (1) Construcción - Producto: Un texto instructivo
                      </button>
                    </div>
                  </div>

                  <div class="p-4 space-y-1.5 opacity-75">
                    <span class="px-2.5 py-0.5 rounded-lg bg-slate-100 text-slate-500 text-[10.5px] font-bold"><i class="fa-solid fa-lock mr-1"></i>Privado ▾</span>
                    <div class="text-sm font-bold text-slate-800">(2) Las tablas de doble entrada</div>
                  </div>
                </div>
              </div>
            </div>
          `;
        } else if (curNav === 'realtime') {
          bodyHTML = `
            <div class="p-3.5 rounded-2xl bg-white border border-slate-200 flex items-center justify-between gap-3">
              <span class="text-xs text-slate-600">Completa el pase de lista en <strong>Pasar lista</strong> y luego activa <strong>Modo Clase</strong>.</span>
              <button type="button" onclick="if(!m6SimState.attendanceClosed){showSimMistakeToast('Registra primero la asistencia del grupo en Pasar lista.');}else{clearSimMistakeToast(); m6SimState.modeConfirmOpen=true; renderM6ClassFlowSimulator(document.getElementById('practiceStudioViewport'));}"
                      class="px-4 py-1.5 rounded-xl border-2 border-[#1A64FF] bg-blue-50/70 hover:bg-[#1A64FF] text-[#1A64FF] hover:text-white text-xs font-extrabold cursor-pointer shrink-0">
                Modo Clase
              </button>
            </div>
            ${renderM2RealtimeClassroomWorkspace()}
          `;

          overlayHTML = `
            ${m6SimState.attendanceModalOpen ? `
              <div class="absolute inset-0 bg-slate-950/55 backdrop-blur-[2px] z-30 flex items-center justify-center p-4">
                <div style="background-color:#FFFFFF;" class="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
                  <div class="flex items-center justify-between">
                    <h4 class="text-base font-extrabold text-slate-900">Lista de asistencia</h4>
                    <button type="button" onclick="clearSimMistakeToast(); m6SimState.attendanceOn=true; renderM6ClassFlowSimulator(document.getElementById('practiceStudioViewport'))"
                            class="px-3.5 py-2 rounded-full ${m6SimState.attendanceOn ? 'bg-[#16A34A] text-white' : 'bg-[#2563EB] text-white'} text-xs font-bold cursor-pointer">
                      ${m6SimState.attendanceOn ? 'Pasar lista: ENCENDIDO' : 'Pasar lista: APAGADO'}
                    </button>
                  </div>
                  <div class="text-xs text-slate-600 divide-y divide-slate-100">
                    <div class="py-2 flex justify-between"><span>1. Hernández Aguilar, Carlos</span><span class="font-bold text-[#7E22CE]">${m6SimState.attendanceOn ? 'Asistencia' : 'Comprobar'}</span></div>
                    <div class="py-2 flex justify-between"><span>2. Alvarado Guerrero, Jake Santiago</span><span class="font-bold text-amber-700">${m6SimState.attendanceOn ? 'Ausente' : 'Comprobar'}</span></div>
                    <div class="py-2 flex justify-between"><span>3. Bonilla Castro, María Fernanda</span><span class="font-bold text-[#7E22CE]">${m6SimState.attendanceOn ? 'Asistencia' : 'Comprobar'}</span></div>
                  </div>
                  <div class="flex justify-end">
                    <button type="button" onclick="if(!m6SimState.attendanceOn){showSimMistakeToast('Enciende Pasar lista antes de cerrar.');}else{clearSimMistakeToast(); m6SimState.attendanceModalOpen=false; m6SimState.attendanceClosed=true; renderM6ClassFlowSimulator(document.getElementById('practiceStudioViewport'));}"
                            class="px-5 py-2 rounded-xl border border-slate-300 text-xs font-bold cursor-pointer">Cerrar</button>
                  </div>
                </div>
              </div>
            ` : ''}

            ${m6SimState.modeConfirmOpen ? `
              <div class="absolute inset-0 bg-slate-950/55 backdrop-blur-[2px] z-30 flex items-center justify-center p-4">
                <div style="background-color:#FFFFFF;" class="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
                  <h4 class="text-base font-extrabold text-slate-900">¿Deseas activar el Modo Clase?</h4>
                  <p class="text-xs text-slate-600">Activa el Modo Clase al iniciar una sesión en tiempo real con tus estudiantes para registrar tu asistencia y la ejecución de la clase.</p>
                  <div class="flex justify-end gap-2">
                    <button type="button" onclick="m6SimState.modeConfirmOpen=false; renderM6ClassFlowSimulator(document.getElementById('practiceStudioViewport'))" class="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold cursor-pointer">Cancelar</button>
                    <button type="button" onclick="clearSimMistakeToast(); m6SimState.modeConfirmOpen=false; m6SimState.step=7; renderM6ClassFlowSimulator(document.getElementById('practiceStudioViewport'))" class="px-5 py-2 rounded-xl bg-[#2563EB] text-white text-xs font-bold cursor-pointer">Activar Modo Clase</button>
                  </div>
                </div>
              </div>
            ` : ''}
          `;
        } else {
          bodyHTML = renderM2SecondarySubViewHTML(curNav);
        }

        const pasarListaM6Btn = curNav === 'realtime' ? `
          <button type="button" onclick="clearSimMistakeToast(); m6SimState.attendanceModalOpen=true; renderM6ClassFlowSimulator(document.getElementById('practiceStudioViewport'))"
                  style="background:linear-gradient(90deg,#A855F7 0%,#3B82F6 100%);"
                  class="px-3.5 py-1.5 rounded-xl text-white text-xs font-bold cursor-pointer">
            Pasar lista ${m6SimState.attendanceOn ? '✓' : ''}
          </button>
        ` : '';

        viewportHTML = renderClonedAidtClassroomFrame({
          classId: '6A-lang',
          activeNav: curNav,
          sidebarCollapsed: m6SimState.sidebarCollapsed,
          onNavFn: 'onM6SidebarNav',
          onToggleCollapseJs: "m6SimState.sidebarCollapsed=!m6SimState.sidebarCollapsed; renderM6ClassFlowSimulator(document.getElementById('practiceStudioViewport'))",
          onBackToClassesJs: "m6SimState.step=3; renderM6ClassFlowSimulator(document.getElementById('practiceStudioViewport'))",
          onLogoutJs: "m2SimState.profileMenuOpen=false; m6SimState.step=1; m6SimState.activeNav='hoy'; renderM6ClassFlowSimulator(document.getElementById('practiceStudioViewport'))",
          topRightExtraHTML: pasarListaM6Btn,
          bodyHTML,
          overlayHTML
        });
      } else {
        viewportHTML = `
          <div class="flex flex-col flex-1 h-full bg-white overflow-hidden">
            <div class="px-4 py-2.5 bg-[#181C24] text-white flex flex-wrap items-center justify-between gap-2 text-[11px] shrink-0">
              <div class="flex items-center gap-2">
                <button type="button" onclick="m6SimState.step=6; m6SimState.activeNav='realtime'; renderM6ClassFlowSimulator(document.getElementById('practiceStudioViewport'))" class="px-2 py-1 rounded bg-white/10 hover:bg-white/20 text-slate-200 cursor-pointer">‹ Salir Modo Clase</button>
                <span class="font-bold">Clase de Lenguaje</span>
              </div>
              <div class="flex flex-wrap items-center gap-2">
                <button type="button" onclick="clearSimMistakeToast(); m6SimState.lockOn=!m6SimState.lockOn; if(m6SimState.lockOn) m6SimState.syncOn=false; renderM6ClassFlowSimulator(document.getElementById('practiceStudioViewport'))"
                        class="px-3 py-1.5 rounded-lg font-bold cursor-pointer ${m6SimState.lockOn ? 'bg-white text-slate-900 ring-2 ring-[#10B981]' : 'bg-white/10 text-slate-200'}">
                  🔒 Bloqueo de pantalla:${m6SimState.lockOn ? 'ON' : 'OFF'}
                </button>
                <button type="button" onclick="clearSimMistakeToast(); m6SimState.syncOn=!m6SimState.syncOn; if(m6SimState.syncOn) m6SimState.lockOn=false; renderM6ClassFlowSimulator(document.getElementById('practiceStudioViewport'))"
                        class="px-3 py-1.5 rounded-lg font-bold cursor-pointer ${m6SimState.syncOn ? 'bg-white text-slate-900 ring-2 ring-[#10B981]' : 'bg-white/10 text-slate-200'}">
                  🔄 Sincronización:${m6SimState.syncOn ? 'ON' : 'OFF'}
                </button>
              </div>
              <button type="button" onclick="clearSimMistakeToast(); m6SimState.detailPanelOpen=!m6SimState.detailPanelOpen; renderM6ClassFlowSimulator(document.getElementById('practiceStudioViewport'))"
                      class="px-3 py-1.5 rounded-lg ${m6SimState.detailPanelOpen ? 'bg-[#10B981] text-white' : 'bg-white/15 hover:bg-white/25 text-white'} font-bold cursor-pointer">
                <i class="fa-solid fa-user-group mr-1"></i>6/10
              </button>
            </div>

            <div class="grid grid-cols-12 flex-1 overflow-hidden">
              <div class="col-span-3 sm:col-span-2 bg-[#1E232D] text-white p-2.5 space-y-2 border-r border-slate-700 overflow-y-auto custom-scroll">
                <div class="text-[10px] text-emerald-400 font-bold">● Comprensión</div>
                ${[
                  { n: 1, title: "Detectives de información" },
                  { n: 2, title: "¡Entendamos las tablas! (1)" },
                  { n: 3, title: "¡Entendamos las tablas! (2)" }
                ].map(sl => `
                  <div onclick="clearSimMistakeToast(); if(sl.n===3) m6SimState.slide3Selected=true; renderM6ClassFlowSimulator(document.getElementById('practiceStudioViewport'))"
                       class="p-2 rounded-lg border-2 ${(sl.n===3 && m6SimState.slide3Selected) ? 'border-[#3B82F6] bg-white text-slate-900' : 'border-slate-700 bg-white/90 text-slate-700'} cursor-pointer">
                    <div class="text-[9.5px] font-bold">${sl.n} · 6/10</div>
                    <div class="text-[10px] font-extrabold mt-0.5 leading-tight">${sl.title}</div>
                  </div>
                `).join('')}
              </div>

              <div class="${m6SimState.detailPanelOpen ? 'col-span-9 sm:col-span-6 border-r border-slate-200' : 'col-span-9 sm:col-span-10'} p-5 space-y-4 overflow-y-auto custom-scroll">
                <div class="flex items-center justify-between flex-wrap gap-2">
                  <h5 class="text-sm font-extrabold text-slate-900">¡Entendamos las tablas! (2) — Horario de deportes</h5>
                  ${m6SimState.syncOn ? `<span class="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">● Modo de clase sincronizada</span>` : ''}
                  ${m6SimState.lockOn ? `<span class="px-2.5 py-0.5 rounded-full bg-slate-900 text-white text-[10px] font-bold">🔒 Pantalla bloqueada en estudiante</span>` : ''}
                </div>

                <div class="overflow-x-auto rounded-xl border border-slate-300">
                  <table class="w-full text-center text-xs">
                    <thead class="bg-amber-100/80 font-extrabold text-slate-800 border-b border-slate-300">
                      <tr><th class="py-2 bg-indigo-100">Hora</th><th class="py-2">Miércoles</th><th class="py-2">Viernes</th><th class="py-2">(C)</th></tr>
                    </thead>
                    <tbody class="divide-y divide-slate-200">
                      <tr><td class="py-2 font-bold bg-indigo-50/60">(A)</td><td>Fútbol</td><td>Baloncesto</td><td>Natación</td></tr>
                      <tr><td class="py-2 font-bold bg-indigo-50/60">3:00 PM</td><td>Baloncesto</td><td>(B)</td><td>Fútbol</td></tr>
                      <tr><td class="py-2 font-bold bg-indigo-50/60">4:00 PM</td><td>Voleibol</td><td>Fútbol</td><td>Baloncesto</td></tr>
                    </tbody>
                  </table>
                </div>

                <div class="p-4 rounded-2xl bg-slate-900 text-white space-y-3 text-xs">
                  <div class="text-[11px] font-bold uppercase tracking-wider text-[#60A5FA]">Monitoreo en Vivo (Abre "Detalle por estudiante" 6/10 arriba a la derecha)</div>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div class="p-3 rounded-xl bg-white/10 space-y-1.5">
                      <div>1. ¿Cuál es el estado de las actividades de <strong>Hernández Aguilar, Carlos</strong>?</div>
                      <select onchange="if(this.value==='curso'){clearSimMistakeToast(); m6SimState.q1Done=true;}else if(this.value){showSimMistakeToast('Revisa el panel Detalle por estudiante (6/10).');}" class="w-full px-2.5 py-1.5 rounded-lg bg-slate-800 border border-slate-600 text-white font-semibold">
                        <option value="">Selecciona...</option>
                        <option value="curso" ${m6SimState.q1Done ? 'selected' : ''}>En curso (00:29:14)</option>
                        <option value="finalizado">Finalizado 100%</option>
                      </select>
                    </div>
                    <div class="p-3 rounded-xl bg-white/10 space-y-1.5">
                      <div>2. ¿Qué tiempo de aprendizaje tiene <strong>Alvarado Guerrero, Jake Santiago</strong>?</div>
                      <select onchange="if(this.value==='0159'){clearSimMistakeToast(); m6SimState.q2Done=true;}else if(this.value){showSimMistakeToast('Consulta la fila #8 en Detalle por estudiante.');}" class="w-full px-2.5 py-1.5 rounded-lg bg-slate-800 border border-slate-600 text-white font-semibold">
                        <option value="">Selecciona...</option>
                        <option value="0159" ${m6SimState.q2Done ? 'selected' : ''}>00:01:59</option>
                        <option value="0000">00:00:00</option>
                      </select>
                    </div>
                    <div class="p-3 rounded-xl bg-white/10 space-y-1.5">
                      <div>3. En Resumen de aprendizaje, ¿quién finalizó todas las actividades correctamente?</div>
                      <select onchange="if(this.value==='camila'){clearSimMistakeToast(); m6SimState.q3Done=true;}else if(this.value){showSimMistakeToast('Revisa la fila sin equis rojas ni círculos vacíos.');}" class="w-full px-2.5 py-1.5 rounded-lg bg-slate-800 border border-slate-600 text-white font-semibold">
                        <option value="">Selecciona...</option>
                        <option value="camila" ${m6SimState.q3Done ? 'selected' : ''}>García López, Camila Andrea</option>
                        <option value="carlos">Hernández Aguilar, Carlos</option>
                      </select>
                    </div>
                    <div class="p-3 rounded-xl bg-white/10 space-y-1.5">
                      <div>4. ¿Qué significa el círculo punteado de color gris en Resumen de aprendizaje?</div>
                      <select onchange="if(this.value==='sin_iniciar'){clearSimMistakeToast(); m6SimState.q4Done=true;}else if(this.value){showSimMistakeToast('Observa los estudiantes con tiempo 00:00:00.');}" class="w-full px-2.5 py-1.5 rounded-lg bg-slate-800 border border-slate-600 text-white font-semibold">
                        <option value="">Selecciona...</option>
                        <option value="sin_iniciar" ${m6SimState.q4Done ? 'selected' : ''}>Actividad no iniciada / sin comenzar</option>
                        <option value="correcta">Respuesta correcta</option>
                      </select>
                    </div>
                  </div>
                  <div class="flex justify-end pt-1">
                    <button type="button" onclick="validateM6FinalComplete()" class="px-5 py-2.5 rounded-xl bg-[#10B981] hover:bg-emerald-600 text-white font-bold cursor-pointer">
                      Finalizar Flujo Completo de Clase →
                    </button>
                  </div>
                </div>
              </div>

              ${m6SimState.detailPanelOpen ? `
                <div class="col-span-12 sm:col-span-4 p-4 bg-white space-y-2.5 text-xs overflow-y-auto custom-scroll">
                  <div class="font-extrabold text-slate-900 border-b border-slate-100 pb-2">Detalle por estudiante 10</div>
                  <div class="divide-y divide-slate-100 text-[11px]">
                    <div class="py-1.5 flex justify-between"><span>1. Hernández Aguilar, Carlos</span><span class="font-mono text-emerald-600 font-bold">En curso · 00:29:14</span></div>
                    <div class="py-1.5 flex justify-between"><span>2. Alvarado Guerrero, Jake</span><span class="font-mono text-slate-500">00:02:00</span></div>
                    <div class="py-1.5 flex justify-between"><span>3. Bonilla Castro, María</span><span class="font-mono text-slate-400">00:00:00</span></div>
                    <div class="py-1.5 flex justify-between"><span>7. García López, Camila Andrea</span><span class="font-mono text-[#1A64FF] font-bold">100% · 00:00:46</span></div>
                    <div class="py-1.5 flex justify-between bg-blue-50/60 px-1.5 rounded"><span>8. Henríquez Portillo, Luis</span><span class="font-mono font-bold text-slate-900">00:01:59</span></div>
                  </div>
                </div>
              ` : ''}
            </div>
          </div>
        `;
      }

      if (container) {
        if (m6SimState.step >= 4) {
          container.classList.remove('overflow-y-scroll');
          container.classList.add('overflow-hidden');
        } else {
          container.classList.remove('overflow-hidden');
          container.classList.add('overflow-y-scroll');
        }
      }

      container.innerHTML = renderSimulatorShell(mod, pct, urlMap[m6SimState.step], viewportHTML);
      const newRightScroll = document.getElementById('m2RightScrollArea');
      if (newRightScroll && prevRightScrollTop > 0) newRightScroll.scrollTop = prevRightScrollTop;
    }

    function onM6SidebarNav(key) {
      clearSimMistakeToast();
      m6SimState.activeNav = key;
      if (m6SimState.step === 4 && key === 'lista_clases') {
        m6SimState.step = 5;
      }
      renderM6ClassFlowSimulator(document.getElementById('practiceStudioViewport'));
    }

    function validateM6FinalComplete() {
      if (!m6SimState.syncOn || !m6SimState.slide3Selected) {
        showSimMistakeToast('Activa "Sincronización: ON" y selecciona la diapositiva 3 en el panel izquierdo.');
        return;
      }
      if (!m6SimState.detailPanelOpen) {
        showSimMistakeToast('Abre el panel "Detalle por estudiante" (botón 6/10 arriba a la derecha).');
        return;
      }
      if (!m6SimState.q1Done || !m6SimState.q2Done || !m6SimState.q3Done || !m6SimState.q4Done) {
        showSimMistakeToast('Responde correctamente las 4 preguntas de monitoreo en vivo antes de finalizar.');
        return;
      }
      clearSimMistakeToast();
      completePracticeAndUnlockQuiz('M6');
    }

    // =================================================================================================
    // PRÁCTICA M7: SUPERVISIÓN Y SEGUIMIENTO (CLON EXACTO PÁGINAS 225–238)
    // =================================================================================================
    function renderM7SupervisorSimulator(container) {
      const mod = ALL_MODULES_MASTER.find(m => m.id === "M7");
      let pct = 0;
      if (m7SimState.step === 2) pct = 15;
      else if (m7SimState.step === 3) {
        pct = 30
          + (m7SimState.visitedImpl ? 15 : 0)
          + (m7SimState.selectedSchool === '10011' ? 15 : 0)
          + (m7SimState.selectedGroup === '3A' ? 15 : 0)
          + (m7SimState.inGroupPanel ? 10 : 0)
          + (m7SimState.inspectedElena ? 15 : 0);
      }

      const urlMap = {
        1: "https://aidt.app",
        2: "https://accounts.google.com/v3/signin/accountchooser",
        3: "https://aidt.app/supervisor"
      };

      const schoolsList = [
        { code: "10002", name: "CEIP Miguel de Cervantes", status: "Automatizada", att: "91%", usage: "88%", dev: "2%" },
        { code: "10008", name: "Centro Escolar Gabriela Mistral", status: "En implementación", att: "79%", usage: "74%", dev: "5%" },
        { code: "10011", name: "CEIP Rosalía de Castro", status: "Automatizada", att: "94%", usage: "92%", dev: "1%" },
        { code: "10019", name: "Instituto Técnico Rubén Darío", status: "Nueva", att: "65%", usage: "58%", dev: "8%" }
      ];

      let viewportHTML = "";
      if (m7SimState.step === 1) {
        viewportHTML = renderSharedAidtLoginScreen("m7SimState.step=2; renderM7SupervisorSimulator(document.getElementById('practiceStudioViewport'))");
      } else if (m7SimState.step === 2) {
        viewportHTML = renderSharedGoogleAccountChooser("m7SimState.step=3; renderM7SupervisorSimulator(document.getElementById('practiceStudioViewport'))");
      } else {
        // Step 3: Exact Supervisor Console (Pages 228–238)
        const filteredSchools = schoolsList.filter(s =>
          !m7SimState.searchQuery.trim()
          || s.name.toLowerCase().includes(m7SimState.searchQuery.toLowerCase())
          || s.code.includes(m7SimState.searchQuery.trim())
        );

        let rightBodyHTML = "";
        if (m7SimState.inGroupPanel) {
          // Steps 8–10: Tablero de Clase 3A Clase de Lenguaje + Dropdown "Toda la clase" -> "Gil Torres, Elena"
          const isElena = m7SimState.panelStudent === 'Gil Torres, Elena';
          rightBodyHTML = `
            <div class="space-y-4">
              <div class="flex items-center justify-between flex-wrap gap-2">
                <div class="flex items-center gap-2 text-xs">
                  <button type="button" onclick="m7SimState.inGroupPanel=false; renderM7SupervisorSimulator(document.getElementById('practiceStudioViewport'))" class="text-slate-500 hover:text-slate-900 font-bold cursor-pointer">‹ Volver al grupo 3A</button>
                  <span class="text-slate-300">|</span>
                  <span class="font-extrabold text-slate-900">Tablero de Clase — 3A Clase de Lenguaje</span>
                </div>
                <select onchange="m7SimState.panelStudent=this.value; if(this.value==='Gil Torres, Elena'){m7SimState.inspectedElena=true; clearSimMistakeToast();} renderM7SupervisorSimulator(document.getElementById('practiceStudioViewport'))"
                        class="px-3.5 py-1.5 rounded-xl border-2 border-[#1A64FF] bg-white text-xs font-bold text-slate-900 cursor-pointer">
                  <option value="Toda la clase" ${!isElena ? 'selected' : ''}>Toda la clase</option>
                  <option value="Castro Morales, Mateo">Castro Morales, Mateo</option>
                  <option value="Gil Torres, Elena" ${isElena ? 'selected' : ''}>Gil Torres, Elena</option>
                  <option value="Rojas Paredes, Sofía">Rojas Paredes, Sofía</option>
                </select>
              </div>

              ${!isElena ? `
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div class="p-4 rounded-2xl bg-white border border-slate-200"><div class="text-slate-500">Estudiantes inscritos</div><div class="text-2xl font-extrabold mt-1">24</div></div>
                  <div class="p-4 rounded-2xl bg-white border border-slate-200"><div class="text-slate-500">Aciertos promedio</div><div class="text-2xl font-extrabold text-emerald-600 mt-1">84.5%</div></div>
                  <div class="p-4 rounded-2xl bg-white border border-slate-200"><div class="text-slate-500">Progreso curricular</div><div class="text-2xl font-extrabold text-[#1A64FF] mt-1">78%</div></div>
                </div>
                <div class="p-4 rounded-xl bg-blue-50/70 border border-blue-200 text-xs text-slate-700">
                  Despliega el menú superior <strong>Toda la clase</strong> y selecciona a <strong>Gil Torres, Elena</strong> para auditar su tablero individual.
                </div>
              ` : `
                <div class="p-5 rounded-2xl bg-white border border-slate-200 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                  <div class="md:col-span-4 text-center space-y-1.5 border-b md:border-b-0 md:border-r border-slate-100 pb-3 md:pb-0">
                    <div class="w-12 h-12 rounded-full bg-[#1A64FF] text-white font-extrabold text-sm mx-auto flex items-center justify-center">EG</div>
                    <div class="text-sm font-extrabold text-slate-900">Gil Torres, Elena</div>
                    <div class="text-[11px] text-slate-400">CEIP Rosalía de Castro (10011) • 3A Lenguaje</div>
                  </div>
                  <div class="md:col-span-8 grid grid-cols-3 gap-3 text-center text-xs">
                    <div class="p-3 rounded-xl bg-slate-50 border border-slate-200"><div class="text-slate-500 text-[10.5px]">Clases completadas</div><div class="text-xl font-extrabold text-slate-900 mt-1">88%</div></div>
                    <div class="p-3 rounded-xl bg-slate-50 border border-slate-200"><div class="text-slate-500 text-[10.5px]">Tasa de aciertos</div><div class="text-xl font-extrabold text-emerald-600 mt-1">91%</div></div>
                    <div class="p-3 rounded-xl bg-slate-50 border border-slate-200"><div class="text-slate-500 text-[10.5px]">Conocimientos</div><div class="text-xl font-extrabold text-[#1A64FF] mt-1">14/16</div></div>
                  </div>
                </div>
                <div class="flex justify-end">
                  <button type="button" onclick="completePracticeAndUnlockQuiz('M7')" class="btn-finish-practice-subtle px-2.5 py-1 rounded-md bg-[#ECFDF5] hover:bg-[#10B981] text-[#047857] hover:text-white border border-[#A7F3D0] text-[10.5px] font-semibold transition flex items-center gap-1 cursor-pointer">
                    <i class="fa-regular fa-circle-check text-[10px]"></i>
                    <span>Finalizar práctica</span>
                  </button>
                </div>
              `}
            </div>
          `;
        } else if (m7SimState.selectedGroup === '3A') {
          // Step 7–8: Detalle por profesor + Lista de estudiantes (Gil Torres, Elena) + Botón "Panel"
          rightBodyHTML = `
            <div class="space-y-4">
              <div class="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <button type="button" onclick="m7SimState.selectedGroup=null; renderM7SupervisorSimulator(document.getElementById('practiceStudioViewport'))" class="text-xs text-slate-500 hover:text-slate-900 font-bold cursor-pointer">‹ Volver a CEIP Rosalía de Castro (10011)</button>
                  <h4 class="text-base font-extrabold text-slate-900 mt-1">3A Clase de Lenguaje • Detalle por profesor y Lista de estudiantes</h4>
                </div>
                <button type="button" onclick="clearSimMistakeToast(); m7SimState.inGroupPanel=true; renderM7SupervisorSimulator(document.getElementById('practiceStudioViewport'))"
                        class="px-4 py-2 rounded-xl bg-[#1A64FF] hover:bg-blue-600 text-white text-xs font-bold shadow-sm flex items-center gap-1.5 cursor-pointer">
                  <i class="fa-solid fa-chart-column"></i>
                  <span>Panel</span>
                </button>
              </div>

              <div class="p-4 rounded-2xl bg-white border border-slate-200 flex items-center justify-between text-xs">
                <div><span class="text-slate-400">Detalle por profesor:</span> <strong class="text-slate-900 ml-1">Prof. Valeria Mendoza</strong></div>
                <div class="flex items-center gap-4">
                  <span>Uso de plataforma: <strong class="text-[#1A64FF]">○ 92%</strong></span>
                  <span>Asistencia tomada: <strong class="text-emerald-600">○ Sí</strong></span>
                </div>
              </div>

              <div class="rounded-2xl bg-white border border-slate-200 overflow-hidden text-xs">
                <div class="px-4 py-2.5 bg-slate-50 border-b border-slate-200 font-extrabold text-slate-800">Lista de estudiantes (24)</div>
                <div class="divide-y divide-slate-100">
                  <div class="px-4 py-2.5 flex justify-between"><span>1. Castro Morales, Mateo</span><span class="font-mono text-slate-500">Asistencia · 86%</span></div>
                  <div class="px-4 py-2.5 flex justify-between bg-blue-50/60 font-bold text-slate-900"><span>2. Gil Torres, Elena</span><span class="font-mono text-[#1A64FF]">Asistencia · 91%</span></div>
                  <div class="px-4 py-2.5 flex justify-between"><span>3. Rojas Paredes, Sofía</span><span class="font-mono text-slate-500">Asistencia · 82%</span></div>
                </div>
              </div>
            </div>
          `;
        } else if (m7SimState.selectedSchool === '10011') {
          // Step 6: Vista de CEIP Rosalía de Castro (10011) + Buscador "Buscar clase" -> 3A Clase de Lenguaje
          const groups = [
            { id: "1A", name: "1A Clase de Matemática", prof: "Prof. Carlos Gómez", att: "○", usage: "89%" },
            { id: "3A", name: "3A Clase de Lenguaje", prof: "Prof. Valeria Mendoza", att: "○", usage: "92%" },
            { id: "5B", name: "5B Clase de Matemática", prof: "Prof. Luis Ramos", att: "○", usage: "85%" }
          ].filter(g => !m7SimState.classSearch.trim() || g.name.toLowerCase().includes(m7SimState.classSearch.toLowerCase()));

          rightBodyHTML = `
            <div class="space-y-4">
              <div class="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <button type="button" onclick="m7SimState.selectedSchool=null; renderM7SupervisorSimulator(document.getElementById('practiceStudioViewport'))" class="text-xs text-slate-500 hover:text-slate-900 font-bold cursor-pointer">‹ Volver a Gestión diaria</button>
                  <h4 class="text-base font-extrabold text-slate-900 mt-1">CEIP Rosalía de Castro <span class="font-mono text-xs text-[#1A64FF]">(Código 10011)</span></h4>
                </div>
                <span class="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">Estado: Automatizada</span>
              </div>

              <div class="p-4 rounded-2xl bg-white border border-slate-200 space-y-3">
                <div class="flex items-center justify-between gap-3 flex-wrap">
                  <div class="text-xs font-extrabold text-slate-900">Clases del centro escolar</div>
                  <input type="text" value="${m7SimState.classSearch}" oninput="m7SimState.classSearch=this.value; renderM7SupervisorSimulator(document.getElementById('practiceStudioViewport'))"
                         placeholder="Buscar clase (ej. 3A Clase de Lenguaje)..." class="px-3 py-1.5 rounded-xl border border-slate-300 text-xs w-64">
                </div>
                <div class="divide-y divide-slate-100 text-xs">
                  ${groups.map(g => `
                    <div onclick="if(g.id==='3A'){clearSimMistakeToast(); m7SimState.selectedGroup='3A'; renderM7SupervisorSimulator(document.getElementById('practiceStudioViewport'));}else{showSimMistakeToast('Selecciona el grupo 3A Clase de Lenguaje.');}"
                         class="py-3 px-2 hover:bg-blue-50/60 flex items-center justify-between cursor-pointer transition">
                      <div>
                        <div class="font-extrabold text-slate-900">${g.name}</div>
                        <div class="text-[11px] text-slate-500">${g.prof}</div>
                      </div>
                      <div class="flex items-center gap-4">
                        <span>Asistencia tomada: <strong class="text-[#1A64FF]">${g.att}</strong></span>
                        <span>Uso de plataforma: <strong>${g.usage}</strong></span>
                        <span class="text-[#1A64FF] font-bold">Ver detalle ›</span>
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>
          `;
        } else if (m7SimState.navTab === 'implementacion') {
          // Step 4: Gestión de implementación (Estadísticas acumuladas)
          rightBodyHTML = `
            <div class="space-y-4">
              <div class="flex items-center justify-between">
                <h4 class="text-base font-extrabold text-slate-900">Gestión de implementación (Datos Acumulados)</h4>
                <button type="button" onclick="m7SimState.navTab='diaria'; renderM7SupervisorSimulator(document.getElementById('practiceStudioViewport'))" class="px-3.5 py-1.5 rounded-xl bg-[#0B0F17] text-white text-xs font-bold cursor-pointer">Regresar a Gestión diaria ›</button>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div class="p-4 rounded-2xl bg-white border border-slate-200"><div class="text-slate-500">Uso de Modo Clase</div><div class="text-2xl font-extrabold text-[#1A64FF] mt-1">86.4%</div></div>
                <div class="p-4 rounded-2xl bg-white border border-slate-200"><div class="text-slate-500">Lecciones completadas</div><div class="text-2xl font-extrabold text-emerald-600 mt-1">1,420</div></div>
                <div class="p-4 rounded-2xl bg-white border border-slate-200"><div class="text-slate-500">Tasa de intentos de aprendizaje</div><div class="text-2xl font-extrabold text-slate-900 mt-1">89.2%</div></div>
              </div>
              <div class="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900">
                Estadísticas históricas verificadas. Regresa a <strong>Gestión diaria</strong> para auditar el centro educativo <strong>CEIP Rosalía de Castro (10011)</strong>.
              </div>
            </div>
          `;
        } else {
          // Steps 3 & 5: Gestión diaria (Escuelas en operación / Estado de aprendizaje + Detalle por escuela)
          rightBodyHTML = `
            <div class="space-y-4">
              <div class="flex items-center justify-between flex-wrap gap-2">
                <div class="flex items-center gap-2 text-xs font-bold">
                  <button type="button" onclick="m7SimState.diariaSubTab='escuelas'; renderM7SupervisorSimulator(document.getElementById('practiceStudioViewport'))" class="px-3 py-1.5 rounded-xl ${m7SimState.diariaSubTab==='escuelas' ? 'bg-[#0B0F17] text-white' : 'bg-white border border-slate-200 text-slate-600'} cursor-pointer">Escuelas en operación</button>
                  <button type="button" onclick="m7SimState.diariaSubTab='aprendizaje'; renderM7SupervisorSimulator(document.getElementById('practiceStudioViewport'))" class="px-3 py-1.5 rounded-xl ${m7SimState.diariaSubTab==='aprendizaje' ? 'bg-[#0B0F17] text-white' : 'bg-white border border-slate-200 text-slate-600'} cursor-pointer">Estado de aprendizaje</button>
                </div>
                <span class="text-xs font-mono text-slate-500">Fecha: 2026-11-24</span>
              </div>

              <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div class="p-3.5 rounded-2xl bg-white border border-slate-200"><div class="text-slate-400 text-[10.5px]">Escuelas activas</div><div class="text-xl font-extrabold mt-0.5">42</div></div>
                <div class="p-3.5 rounded-2xl bg-white border border-slate-200"><div class="text-slate-400 text-[10.5px]">Total de clases</div><div class="text-xl font-extrabold mt-0.5">318</div></div>
                <div class="p-3.5 rounded-2xl bg-white border border-slate-200"><div class="text-slate-400 text-[10.5px]">Docentes</div><div class="text-xl font-extrabold mt-0.5">295</div></div>
                <div class="p-3.5 rounded-2xl bg-white border border-slate-200"><div class="text-slate-400 text-[10.5px]">Estudiantes</div><div class="text-xl font-extrabold mt-0.5">7,840</div></div>
              </div>

              <div class="p-4 rounded-2xl bg-white border border-slate-200 space-y-3">
                <div class="flex items-center justify-between gap-3 flex-wrap">
                  <div class="text-xs font-extrabold text-slate-900">Detalle por escuela</div>
                  <input type="text" value="${m7SimState.searchQuery}" oninput="m7SimState.searchQuery=this.value; renderM7SupervisorSimulator(document.getElementById('practiceStudioViewport'))"
                         placeholder="Buscar por nombre o código (ej. 10011)..." class="px-3 py-1.5 rounded-xl border border-slate-300 text-xs w-64">
                </div>
                <div class="overflow-x-auto">
                  <table class="w-full text-left text-xs">
                    <thead class="bg-slate-50 text-slate-500 border-b border-slate-200 text-[11px]">
                      <tr>
                        <th class="px-3 py-2">Código</th>
                        <th class="px-3 py-2">Centro Educativo</th>
                        <th class="px-3 py-2">Estado</th>
                        <th class="px-3 py-2">Asistencia</th>
                        <th class="px-3 py-2">Uso Plataforma</th>
                        <th class="px-3 py-2">Incidencias</th>
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100">
                      ${filteredSchools.map(sc => `
                        <tr onclick="selectM7School('${sc.code}')" class="hover:bg-blue-50/70 cursor-pointer transition">
                          <td class="px-3 py-2.5 font-mono font-bold text-[#1A64FF]">${sc.code}</td>
                          <td class="px-3 py-2.5 font-extrabold text-slate-900">${sc.name}</td>
                          <td class="px-3 py-2.5"><span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${sc.status==='Automatizada'?'bg-emerald-50 text-emerald-700':(sc.status==='Nueva'?'bg-blue-50 text-blue-700':'bg-amber-50 text-amber-800')}">${sc.status}</span></td>
                          <td class="px-3 py-2.5 font-mono">${sc.att}</td>
                          <td class="px-3 py-2.5 font-mono">${sc.usage}</td>
                          <td class="px-3 py-2.5 font-mono">${sc.dev}</td>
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
            <!-- Left Supervisor Menu -->
            <div class="w-56 bg-[#F8F9FA] border-r border-slate-200 p-3.5 space-y-2 shrink-0">
              <div class="px-2 py-1 text-xs font-extrabold text-slate-900">Página de Supervisor</div>
              <button type="button" onclick="clearSimMistakeToast(); m7SimState.navTab='diaria'; m7SimState.selectedSchool=null; m7SimState.selectedGroup=null; m7SimState.inGroupPanel=false; renderM7SupervisorSimulator(document.getElementById('practiceStudioViewport'))"
                      class="w-full px-3 py-2 rounded-xl text-left text-xs font-bold flex items-center gap-2 cursor-pointer ${m7SimState.navTab==='diaria' ? 'bg-slate-200/80 text-slate-900' : 'text-slate-600 hover:bg-slate-200/40'}">
                <i class="fa-solid fa-calendar-day text-[#1A64FF]"></i>
                <span>Gestión diaria</span>
              </button>
              <button type="button" onclick="clearSimMistakeToast(); m7SimState.navTab='implementacion'; m7SimState.visitedImpl=true; m7SimState.selectedSchool=null; m7SimState.selectedGroup=null; m7SimState.inGroupPanel=false; renderM7SupervisorSimulator(document.getElementById('practiceStudioViewport'))"
                      class="w-full px-3 py-2 rounded-xl text-left text-xs font-bold flex items-center gap-2 cursor-pointer ${m7SimState.navTab==='implementacion' ? 'bg-slate-200/80 text-slate-900' : 'text-slate-600 hover:bg-slate-200/40'}">
                <i class="fa-solid fa-chart-area text-[#10B981]"></i>
                <span>Gestión de implementación</span>
              </button>
            </div>

            <div class="flex-1 p-5 sm:p-6 bg-[#FBFBFD] overflow-y-auto">
              ${rightBodyHTML}
            </div>
          </div>
        `;
      }

      container.innerHTML = renderSimulatorShell(mod, pct, urlMap[m7SimState.step], viewportHTML);
    }

    function selectM7School(code) {
      if (!m7SimState.visitedImpl) {
        showSimMistakeToast('Consulta primero "Gestión de implementación" en el menú lateral para revisar las estadísticas acumuladas.');
        return;
      }
      if (code !== '10011') {
        showSimMistakeToast('Selecciona el centro educativo CEIP Rosalía de Castro (código 10011).');
        return;
      }
      clearSimMistakeToast();
      m7SimState.selectedSchool = '10011';
      renderM7SupervisorSimulator(document.getElementById('practiceStudioViewport'));
    }

    function completePracticeAndUnlockQuiz(modId) {
      const p = ensureProgressEntry(modId);
      const isFirstCompletion = !p.practiceCompleted;
      p.practiceCompleted = true;
      if (isFirstCompletion || !p.practiceCapturedPct) {
        p.practiceCapturedPct = 100;
      }
      saveProgressMap();
      refreshAllWorkspaceUI();
      if (isFirstCompletion) {
        syncToGoogleSheetsWebhook(currentUser, `Práctica 100%: ${modId}`);
      }
      closePracticeStudioModal(true);
    }

    window.__aidtModuleRenderers['M5'] = renderM5MonitoringMetricsSimulator;
    window.__aidtModuleHooks['M5'] = {
      enableClassModeBtn: true,
      onOpenRealtimeSlide: () => { m5SimState.activeNav = 'realtime'; },
      onEnterClassMode: () => {
        clearSimMistakeToast();
        if (m5SimState.step === 6) m5SimState.browserTab = 'modo_clase';
        m5SimState.confirmModalOpen = true;
        renderM5MonitoringMetricsSimulator(document.getElementById('practiceStudioViewport'));
      }
    };
    window.__aidtModuleRenderers['M6'] = renderM6ClassFlowSimulator;
    window.__aidtModuleHooks['M6'] = {
      onOpenRealtimeSlide: () => { m6SimState.activeNav = 'realtime'; }
    };
    window.__aidtModuleRenderers['M7'] = renderM7SupervisorSimulator;
