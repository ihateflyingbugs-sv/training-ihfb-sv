// =================================================================================================
// CONFIGURACIÓN EDITABLE DE ADMINISTRADOR — PRÁCTICA 1 (M1)
// Edita aquí los textos de "instruccion" o "revisionDefault" sin tocar la lógica interna.
// =================================================================================================
window.__aidtPracticeConfigs = window.__aidtPracticeConfigs || {};
window.__aidtPracticeConfigs.M1 = {
  id: 'M1',
  title: 'Acceso e Inicio de Sesión',
  steps: [
    {
      id: 1,
      instruccion: 'Abre el navegador Google Chrome.',
      revisionDefault: 'Abre el navegador indicado.',
      isDone: () => m1SimStep > 1
    },
    {
      id: 2,
      instruccion: 'Escribe la dirección URL para ingresar a la plataforma.',
      revisionDefault: 'Escribe la dirección URL correcta y presiona Enter o "Ir".',
      isDone: () => m1SimStep > 2
    },
    {
      id: 3,
      instruccion: 'Inicia sesión.',
      revisionDefault: 'Utiliza el método de inicio de sesión recomendado.',
      isDone: () => m1SimStep > 3
    },
    {
      id: 4,
      instruccion: 'Elige la cuenta institucional.',
      revisionDefault: 'Selecciona tu cuenta institucional registrada para continuar.',
      isDone: () => m1SimStep > 4
    },
    {
      id: 5,
      instruccion: 'Ingresa al aula 6A Clase de Matemática (del año 2026).',
      revisionDefault: 'Asegúrate de tener seleccionado el año 2026 e ingresa únicamente al aula "6A Clase de Matemática".',
      isDone: () => m1SimStep > 5
    },
    {
      id: 6,
      instruccion: 'Haz clic en «Finalizar práctica».',
      revisionDefault: 'Haz clic en el botón "Finalizar práctica" para registrar tu avance.',
      isDone: () => isPracticeAt100('M1') && !!ensureProgressEntry('M1').practiceCompleted
    }
  ]
};

// =================================================================================================
// PRÁCTICA 1 (M1): ACCESO E INICIO DE SESIÓN (100% AISLADA — PLAN 17)
// =================================================================================================
function onM1DoneClassroomNav(key) {
      if (isPracticeAt100('M1')) {
        clearSimMistakeToast();
        m2SimState.activeNav = key || 'hoy';
        renderM1PlatformSimulator(document.getElementById('practiceStudioViewport'));
        return;
      }
      showSimMistakeToast('Haz clic en el botón «Finalizar práctica» para registrar tu avance.');
    }

    function submitM1ChromeUrl(sourceId = 'm1ChromeUrlInput') {
      const inp = document.getElementById(sourceId) || document.getElementById('m1ChromeUrlInput') || document.getElementById('m1GoogleSearchInput');
      const v = (inp ? inp.value : '').trim().toLowerCase().replace(/^https?:\/\//, '').replace(/\/$/, '');
      if (v === 'aidt.app' || v === 'www.aidt.app') {
        clearSimMistakeToast();
        m1SimStep = 3;
        renderM1PlatformSimulator(document.getElementById('practiceStudioViewport'));
      } else {
        showSimMistakeToast('Escribe la dirección URL correcta y presiona Enter o «Ir».');
      }
    }

    function renderM1PlatformSimulator(container) {
      const mod = ALL_MODULES_MASTER.find(m => m.id === "M1");
      const pctMap = { 1: 0, 2: 20, 3: 45, 4: 70, 5: 90, 6: 100 };
      const urlMap = {
        1: "",
        2: "",
        3: "https://aidt.app",
        4: "https://accounts.google.com/v3/signin/accountchooser",
        5: "https://aidt.app/class-room?year=2026",
        6: "https://aidt.app/class-room/6A-math/today"
      };

      let viewportHTML = "";
      if (m1SimStep === 1) {
        // Paso 1 (PDF Pág. 2): Escritorio Windows 11 azul oscuro con ondas abstractas + Ícono Google Chrome + Barra de tareas inferior
        viewportHTML = `
          <div onclick="showSimMistakeToast('Abre el navegador indicado.')" class="relative flex-1 min-h-full bg-[#0A1E3F] flex flex-col justify-between overflow-hidden select-none">
            <!-- Abstract Blue Wave Wallpaper matching PDF Page 2 -->
            <svg class="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1440 810" preserveAspectRatio="xMidYMid slice">
              <defs>
                <linearGradient id="win11Bg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stop-color="#0A1D3D"/>
                  <stop offset="50%" stop-color="#1A3E72"/>
                  <stop offset="100%" stop-color="#0C2348"/>
                </linearGradient>
                <linearGradient id="win11Ribbon" x1="0" y1="0" x2="1" y2="0.8">
                  <stop offset="0%" stop-color="#60A5FA" stop-opacity="0.28"/>
                  <stop offset="50%" stop-color="#93C5FD" stop-opacity="0.16"/>
                  <stop offset="100%" stop-color="#1E40AF" stop-opacity="0.05"/>
                </linearGradient>
              </defs>
              <rect width="1440" height="810" fill="url(#win11Bg)"/>
              <path d="M-120,620 C240,260 560,720 960,340 C1180,130 1340,220 1560,80 L1560,810 L-120,810 Z" fill="url(#win11Ribbon)"/>
              <path d="M-80,480 C300,140 620,600 1040,220 C1240,40 1390,140 1540,20" fill="none" stroke="#93C5FD" stroke-opacity="0.22" stroke-width="2"/>
              <path d="M-80,510 C300,170 620,630 1040,250 C1240,70 1390,170 1540,50" fill="none" stroke="#93C5FD" stroke-opacity="0.18" stroke-width="1.5"/>
              <path d="M-80,540 C300,200 620,660 1040,280 C1240,100 1390,200 1540,80" fill="none" stroke="#93C5FD" stroke-opacity="0.14" stroke-width="1.2"/>
              <path d="M-80,570 C300,230 620,690 1040,310 C1240,130 1390,230 1540,110" fill="none" stroke="#93C5FD" stroke-opacity="0.10" stroke-width="1"/>
            </svg>

            <!-- Desktop Shortcut Area -->
            <div class="relative z-10 p-8 sm:p-12 flex-1 flex items-center">
              <button type="button" onclick="event.stopPropagation(); clearSimMistakeToast(); m1SimStep=2; renderM1PlatformSimulator(document.getElementById('practiceStudioViewport'))"
                      class="group flex flex-col items-center gap-1.5 p-3 rounded-xl hover:bg-white/15 border border-transparent hover:border-white/25 transition cursor-pointer">
                <div class="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center relative">
                  <svg class="w-8 h-8" viewBox="0 0 48 48"><circle cx="24" cy="24" r="22" fill="#fff"/><path fill="#EA4335" d="M24 2C15.1 2 7.4 7.3 4 15l9.4 16.3L24 24h20C41.7 11.5 33.8 2 24 2z"/><path fill="#34A853" d="M4 15C2.7 17.8 2 20.8 2 24c0 11.4 8.7 20.8 19.8 21.9l9.6-16.6L24 24 13.4 31.3 4 15z"/><path fill="#FBBC05" d="M24 24l7.4 5.3-9.6 16.6c.7.1 1.5.1 2.2.1 12.2 0 22-9.8 22-22 0-3.3-.7-6.4-2-9.2H24V24z"/><circle cx="24" cy="24" r="9.5" fill="#4285F4" stroke="#fff" stroke-width="2.5"/></svg>
                  <span class="absolute -bottom-0.5 -left-0.5 w-4 h-4 rounded-xs bg-white text-[#1A64FF] text-[8px] flex items-center justify-center shadow-2xs border border-slate-200"><i class="fa-solid fa-arrow-up-right-from-square"></i></span>
                </div>
                <span class="text-[11px] font-semibold text-white drop-shadow">Google Chrome</span>
              </button>
            </div>

            <!-- Windows 11 Taskbar matching PDF Page 2 -->
            <div class="relative z-10 h-11 bg-black border-t border-white/10 px-4 flex items-center justify-between text-[10.5px] text-slate-200">
              <div class="flex items-center gap-2">
                <i class="fa-solid fa-sun text-amber-400 text-sm"></i>
                <div class="leading-tight">
                  <div class="font-semibold text-white">25°C</div>
                  <div class="text-[9.5px] text-slate-300">Soleado</div>
                </div>
              </div>
              <div class="flex items-center gap-2.5">
                <span class="text-[#38BDF8]"><i class="fa-brands fa-windows text-base"></i></span>
                <span class="px-3.5 py-1 rounded-full bg-white/10 border border-white/10 text-slate-200 text-[10.5px] flex items-center gap-1.5"><i class="fa-solid fa-magnifying-glass text-[9px]"></i>Buscar</span>
                <span class="w-6 h-6 rounded bg-amber-400/20 text-amber-300 flex items-center justify-center text-xs"><i class="fa-solid fa-folder"></i></span>
                <button type="button" onclick="event.stopPropagation(); clearSimMistakeToast(); m1SimStep=2; renderM1PlatformSimulator(document.getElementById('practiceStudioViewport'))" title="Abrir Google Chrome" class="w-6 h-6 rounded-full bg-white flex items-center justify-center cursor-pointer">
                  <svg class="w-4 h-4" viewBox="0 0 48 48"><circle cx="24" cy="24" r="22" fill="#fff"/><path fill="#EA4335" d="M24 2C15.1 2 7.4 7.3 4 15l9.4 16.3L24 24h20C41.7 11.5 33.8 2 24 2z"/><path fill="#34A853" d="M4 15C2.7 17.8 2 20.8 2 24c0 11.4 8.7 20.8 19.8 21.9l9.6-16.6L24 24 13.4 31.3 4 15z"/><path fill="#FBBC05" d="M24 24l7.4 5.3-9.6 16.6c.7.1 1.5.1 2.2.1 12.2 0 22-9.8 22-22 0-3.3-.7-6.4-2-9.2H24V24z"/><circle cx="24" cy="24" r="9.5" fill="#4285F4" stroke="#fff" stroke-width="2.5"/></svg>
                </button>
              </div>
              <div class="text-right leading-tight font-mono text-[10px]">
                <div class="text-white">6:56</div>
                <div class="text-slate-400">03/11/2026</div>
              </div>
            </div>
          </div>
        `;
      } else if (m1SimStep === 2) {
        // Paso 2 (PDF Pág. 3): Nueva pestaña de Google Chrome con barra de direcciones + logo Google en sus 4 colores característicos
        viewportHTML = `
          <div onclick="showSimMistakeToast('Escribe la dirección URL correcta y presiona Enter o «Ir».')" class="flex-1 min-h-full bg-white flex flex-col">
            <!-- Chrome Address Bar -->
            <div class="px-4 py-2.5 bg-[#F1F3F4] border-b border-slate-200 flex items-center gap-3">
              <div class="flex items-center gap-2 text-slate-400 text-xs shrink-0">
                <i class="fa-solid fa-arrow-left"></i>
                <i class="fa-solid fa-arrow-right"></i>
                <i class="fa-solid fa-rotate-right"></i>
              </div>
              <div class="flex-1 flex items-center gap-2">
                <div onclick="event.stopPropagation(); document.getElementById('m1ChromeUrlInput').focus()" class="flex-1 bg-white border border-slate-300 focus-within:border-2 focus-within:border-[#1A64FF] rounded-full px-4 py-1.5 flex items-center gap-2 shadow-2xs cursor-text">
                  <svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"/><path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"/></svg>
                  <input id="m1ChromeUrlInput" type="text" autocomplete="off" spellcheck="false" onkeydown="if(event.key==='Enter'){ event.preventDefault(); event.stopPropagation(); submitM1ChromeUrl('m1ChromeUrlInput'); }" class="w-full text-xs font-mono text-slate-900 outline-none bg-transparent">
                </div>
                <button type="button" onclick="event.stopPropagation(); submitM1ChromeUrl('m1ChromeUrlInput')" class="px-4 py-1.5 rounded-full bg-[#1A64FF] hover:bg-blue-600 text-white text-xs font-bold cursor-pointer">Ir</button>
              </div>
            </div>

            <!-- Top-right Gmail / Imágenes links -->
            <div class="px-6 py-3 flex items-center justify-end gap-4 text-xs text-slate-600">
              <span>Gmail</span>
              <span>Imágenes</span>
              <span class="w-7 h-7 rounded-full hover:bg-slate-100 flex items-center justify-center"><i class="fa-solid fa-grip"></i></span>
              <span class="w-7 h-7 rounded-full bg-[#1A64FF] text-white font-bold text-[11px] flex items-center justify-center">${(currentUser?.name || 'U').charAt(0).toUpperCase()}</span>
            </div>

            <!-- Center Google 4-Color Logo + Interactive Search Box + Shortcuts matching PDF Page 3 -->
            <div class="flex-1 flex flex-col items-center justify-center px-6 pb-12 space-y-6">
              <div class="text-6xl sm:text-7xl font-bold tracking-tight select-none" style="font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
                <span class="text-[#4285F4]">G</span><span class="text-[#EA4335]">o</span><span class="text-[#FBBC05]">o</span><span class="text-[#4285F4]">g</span><span class="text-[#34A853]">l</span><span class="text-[#EA4335]">e</span>
              </div>

              <div onclick="event.stopPropagation(); document.getElementById('m1GoogleSearchInput').focus()" class="w-full max-w-xl rounded-3xl border border-slate-200 focus-within:border-[#1A64FF] shadow-md p-4 bg-white space-y-3 cursor-text transition">
                <div class="flex items-center gap-2.5 text-xs text-slate-600">
                  <i class="fa-solid fa-plus text-slate-500"></i>
                  <input id="m1GoogleSearchInput" type="text" placeholder="Pregúntale a Google" autocomplete="off" spellcheck="false" onkeydown="if(event.key==='Enter'){ event.preventDefault(); event.stopPropagation(); submitM1ChromeUrl('m1GoogleSearchInput'); }" class="w-full text-xs text-slate-900 placeholder-slate-400 outline-none bg-transparent">
                </div>
                <div class="flex items-center justify-between pt-1">
                  <span class="text-[11px] text-slate-400">Haz más cosas con el Modo IA • Crea, resume y planifica</span>
                  <div class="flex items-center gap-2">
                    <i class="fa-solid fa-microphone text-slate-400 text-xs"></i>
                    <button type="button" disabled aria-disabled="true" class="px-3 py-1 rounded-full bg-slate-100 text-slate-500 font-semibold text-[11px] flex items-center gap-1.5 cursor-default select-none pointer-events-none">
                      <i class="fa-solid fa-magnifying-glass text-[10px]"></i> Modo IA
                    </button>
                  </div>
                </div>
              </div>

              <!-- 2 Shortcut Tiles matching PDF Page 3 -->
              <div class="flex items-center justify-center gap-6 pt-1">
                <div class="flex flex-col items-center gap-2 text-center w-28">
                  <div class="w-11 h-11 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center text-sm">
                    <i class="fa-solid fa-plus"></i>
                  </div>
                  <span class="text-[11px] font-medium text-slate-700">Acceso directo</span>
                </div>
                <div class="flex flex-col items-center gap-2 text-center w-36">
                  <div class="w-11 h-11 rounded-full bg-blue-50 text-[#4285F4] flex items-center justify-center text-sm">
                    <i class="fa-regular fa-image"></i>
                  </div>
                  <div class="leading-tight">
                    <div class="text-[11px] font-semibold text-slate-800">Crear imágenes</div>
                    <div class="text-[9.5px] text-slate-400">Reimagina, ilustra y edita</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        `;
      } else if (m1SimStep === 3) {
        // Paso 3 (PDF Pág. 4): Pantalla de inicio aidt.app -> Clic en "Iniciar sesión con Google"
        viewportHTML = renderSharedAidtLoginScreen("m1SimStep=4; renderM1PlatformSimulator(document.getElementById('practiceStudioViewport'))", "Utiliza el método de inicio de sesión recomendado.");
      } else if (m1SimStep === 4) {
        // Paso 4 (PDF Pág. 5): Selector de cuenta Google (usar la del usuario)
        viewportHTML = renderSharedGoogleAccountChooser("m1SimStep=5; renderM1PlatformSimulator(document.getElementById('practiceStudioViewport'))", "Selecciona tu cuenta institucional registrada para continuar.");
      } else if (m1SimStep === 5) {
        // Paso 5 (PDF Pág. 6): Lista de Aula -> Clic en "Ir al aula >" de "6A Clase de Matemática"
        viewportHTML = renderSharedListaDeAulas("6A-math", "clearSimMistakeToast(); m1SimStep=6; m2SimState.activeClassId='6A-math'; m2SimState.activeNav='hoy'; renderM1PlatformSimulator(document.getElementById('practiceStudioViewport'))", "Asegúrate de tener seleccionado el año 2026 e ingresa únicamente al aula «6A Clase de Matemática».");
      } else {
        viewportHTML = renderClonedAidtClassroomFrame({
          classId: '6A-math',
          activeNav: m2SimState.activeNav || 'hoy',
          sidebarCollapsed: false,
          onNavFn: 'onM1DoneClassroomNav',
          onToggleCollapseJs: "showSimMistakeToast('Haz clic en el botón «Finalizar práctica» para registrar tu avance.')",
          onBackToClassesJs: "m1SimStep=5; renderM1PlatformSimulator(document.getElementById('practiceStudioViewport'))",
          onLogoutJs: "m1SimStep=3; renderM1PlatformSimulator(document.getElementById('practiceStudioViewport'))",
          bodyHTML: (m2SimState.activeNav && m2SimState.activeNav !== 'hoy') ? (m2SimState.activeNav === 'realtime' ? renderM2RealtimeClassroomWorkspace() : renderM2SecondarySubViewHTML(m2SimState.activeNav)) : renderSharedClaseDeHoyHTML('M1')
        });
      }

      container.innerHTML = renderSimulatorShell(mod, pctMap[m1SimStep] || 0, urlMap[m1SimStep], viewportHTML);
    }

    // =================================================================================================
    // PRÁCTICA M2: NAVEGACIÓN Y GESTIÓN DE CLASES (CLON EXACTO PÁGINAS 149–158)
    // =================================================================================================

    window.__aidtModuleRenderers['M1'] = renderM1PlatformSimulator;
    window.__aidtModuleHooks['M1'] = {
      onHoyStartClass: () => { if (!isPracticeAt100('M1')) showSimMistakeToast('Haz clic en el botón «Finalizar práctica» para registrar tu avance.'); },
      onHoyContinueClass: () => { if (!isPracticeAt100('M1')) showSimMistakeToast('Haz clic en el botón «Finalizar práctica» para registrar tu avance.'); },
      onHoyProgressLink: () => { if (isPracticeAt100('M1')) { m2SimState.activeNav = 'progreso'; rerenderActiveClassroomSim(); } else { showSimMistakeToast('Haz clic en el botón «Finalizar práctica» para registrar tu avance.'); } },
      onHoyScatterClick: () => { if (!isPracticeAt100('M1')) showSimMistakeToast('Haz clic en el botón «Finalizar práctica» para registrar tu avance.'); },
      onHoyPerfStudentClick: () => { if (!isPracticeAt100('M1')) showSimMistakeToast('Haz clic en el botón «Finalizar práctica» para registrar tu avance.'); }
    };
