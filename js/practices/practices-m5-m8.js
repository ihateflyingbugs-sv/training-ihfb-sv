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

    window.__aidtModuleRenderers['M7'] = renderM7SupervisorSimulator;
