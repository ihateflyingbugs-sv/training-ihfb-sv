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

        window.__aidtModuleRenderers['M6'] = renderM6ClassFlowSimulator;
    window.__aidtModuleHooks['M6'] = {
      onOpenRealtimeSlide: () => { m6SimState.activeNav = 'realtime'; }
    };
    window.__aidtModuleRenderers['M7'] = renderM7SupervisorSimulator;
