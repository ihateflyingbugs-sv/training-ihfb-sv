    function resetStudentTransientSubPanels() {
      if (typeof m3SimState === 'undefined' || !m3SimState) return;
      m3SimState.stuRefOpen = false;
      m3SimState.stuWhiteboardOpen = false;
      m3SimState.stuTutorAiOpen = false;
      m3SimState.stuClassDropdownOpen = false;
      m3SimState.stuLessonSwitcherOpen = false;
      m3SimState.stuProfileMenuOpen = false;
      m3SimState.stuAprenderDrawerOpen = true;
    }


    function getStudentIndependentBrowserUrl() {
      if (typeof m3SimState === 'undefined' || !m3SimState) return 'https://aidt.app/student';
      if (m3SimState.stuBrowserTab === 'new_tab') return 'chrome://newtab';
      if (m3SimState.stuLoggedOut || m3SimState.stuAuthStep === 1) return 'https://aidt.app';
      if (m3SimState.stuAuthStep === 2) return 'https://accounts.google.com/v3/signin/accountchooser';
      const yr = m3SimState.stuYear || '2026';
      if (m3SimState.stuInListaAulas) return `https://aidt.app/class-room?year=${yr}`;
      const cid = m3SimState.stuClassId || '6A-lang';
      const v = m3SimState.stuView || 'lista_clases';
      const vMap = {
        lista_clases: 'regular-classes',
        aprender: 'learn',
        progreso: 'progress',
        tareas: 'tasks',
        autonomo: 'self-learning',
        fallos: 'mistake-notebook'
      };
      return `https://aidt.app/student/${cid}/${vMap[v] || 'regular-classes'}`;
    }

    function renderDualPaneBrowserAddressBarHTML(urlStr, isStudent) {
      const isGoogleNewTab = urlStr === 'chrome://newtab';
      if (isGoogleNewTab) {
        return `
          <div class="px-2.5 py-1.5 bg-[#F1F3F4] border-b border-slate-200 flex items-center gap-2 shrink-0 select-none">
            <div class="flex items-center gap-1.5 text-slate-400 text-[10px] shrink-0">
              <i class="fa-solid fa-arrow-left"></i>
              <i class="fa-solid fa-arrow-right"></i>
              <i class="fa-solid fa-rotate-right text-slate-600"></i>
            </div>
            <div class="flex-1 bg-white border border-slate-200 rounded-full px-3 py-0.5 text-[10.5px] text-slate-400 flex items-center gap-2 truncate shadow-2xs">
              <svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"/><path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"/></svg>
              <span class="truncate">Pregúntale a Google o escribe una URL</span>
            </div>
            <span class="px-2.5 py-0.5 rounded-full bg-[#1A73E8] text-white text-[10px] font-bold shrink-0">Ir</span>
          </div>
        `;
      }
      return `
        <div class="px-2.5 py-1.5 bg-[#E8EAED] border-b border-slate-300 flex items-center gap-2 shrink-0 select-none">
          <div class="flex items-center gap-1.5 text-slate-500 text-[10px] shrink-0">
            <i class="fa-solid fa-arrow-left"></i>
            <i class="fa-solid fa-arrow-right"></i>
            <i class="fa-solid fa-rotate-right"></i>
          </div>
          <div class="flex-1 bg-white border border-slate-300/80 rounded-full px-2.5 py-0.5 font-mono text-[10.5px] text-slate-700 flex items-center gap-1.5 truncate shadow-2xs">
            <i class="fa-solid fa-lock ${isStudent ? 'text-[#059669]' : 'text-emerald-600'} text-[9px] shrink-0"></i>
            <span class="truncate">${urlStr}</span>
          </div>
        </div>
      `;
    }

    function getAidtFileExtMeta(fileName, dataUrl) {
      const name = String(fileName || '').trim();
      const extMatch = name.toLowerCase().match(/\.([a-z0-9]+)$/);
      const ext = extMatch ? extMatch[1] : '';
      const isImg = ['png', 'jpg', 'jpeg', 'gif', 'webp', 'svg', 'bmp'].includes(ext) ||
                    (typeof dataUrl === 'string' && dataUrl.startsWith('data:image/'));
      if (isImg) {
        return { isImage: true, ext: (ext || 'IMG').toUpperCase(), icon: 'fa-regular fa-image', badgeBg: 'bg-blue-50 text-[#2563EB] border-blue-200', label: 'Imagen' };
      }
      if (ext === 'pdf') {
        return { isImage: false, ext: 'PDF', icon: 'fa-solid fa-file-pdf', badgeBg: 'bg-rose-50 text-rose-600 border-rose-200', label: 'Documento PDF' };
      }
      if (['doc', 'docx', 'odt', 'rtf'].includes(ext)) {
        return { isImage: false, ext: ext.toUpperCase(), icon: 'fa-solid fa-file-word', badgeBg: 'bg-blue-50 text-blue-700 border-blue-200', label: 'Documento Word' };
      }
      if (['xls', 'xlsx', 'csv', 'ods'].includes(ext)) {
        return { isImage: false, ext: ext.toUpperCase(), icon: 'fa-solid fa-file-excel', badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200', label: 'Hoja de cálculo' };
      }
      if (['ppt', 'pptx', 'odp'].includes(ext)) {
        return { isImage: false, ext: ext.toUpperCase(), icon: 'fa-solid fa-file-powerpoint', badgeBg: 'bg-amber-50 text-amber-700 border-amber-200', label: 'Presentación' };
      }
      return { isImage: false, ext: (ext || 'ARCHIVO').toUpperCase(), icon: 'fa-solid fa-file-lines', badgeBg: 'bg-slate-100 text-slate-700 border-slate-200', label: 'Archivo adjunto' };
    }

// ==================== STEP 2: PRÁCTICAS INTERACTIVAS (ESTUDIO AMPLIO + CHECKLIST PROGRESIVO 1 A 1) ====================
    function goToModulePractice(modId) {
      const p = ensureProgressEntry(modId);
      if (!p.materialConfirmed) {
        currentSelectedModuleId = modId;
        switchTab('modulos');
        showProAlert("Paso 1 Requerido", "Debes confirmar primero que revisaste los videos y manuales antes de iniciar la práctica.", false);
        return;
      }
      currentSelectedModuleId = modId;
      document.getElementById('selectPracticeModule').value = modId;
      loadPracticeByModule(modId);
      switchTab('practicas');
    }

    window.__aidtPracticeConfigs = window.__aidtPracticeConfigs || {};
    window.__aidtSession = window.__aidtSession || {};
    window.__aidtLastToastTick = 0;

    function getPracticeSession(modId) {
      const m = modId || currentSelectedModuleId;
      if (!m) return { completedStepIds: new Set(), maxPct: 0, reached100: false };
      if (!window.__aidtSession[m]) {
        window.__aidtSession[m] = { completedStepIds: new Set(), maxPct: 0, reached100: false };
      }
      return window.__aidtSession[m];
    }

    function resetPracticeSession(modId) {
      const m = modId || currentSelectedModuleId;
      if (!m) return;
      window.__aidtSession[m] = { completedStepIds: new Set(), maxPct: 0, reached100: false };
      simMaxPctByModule[m] = 0;
      if (typeof m2SimState !== 'undefined' && m2SimState) {
        m2SimState.rtSelectedStudentId = null;
        m2SimState.rtSelectedStudentIds = []; m2SimState.rtSelectedStudentId = null;
      }
    }

    function isPracticeAt100(modId) {
      const m = modId || currentSelectedModuleId;
      const sess = getPracticeSession(m);
      return !!(sess.reached100 || sess.maxPct >= 100 || (simMaxPctByModule[m] || 0) >= 100);
    }

    function getActiveStepRule(modId) {
      const m = modId || currentSelectedModuleId;
      if (isPracticeAt100(m)) return null;
      const cfg = window.__aidtPracticeConfigs[m];
      if (!cfg || !Array.isArray(cfg.steps)) return null;
      const sess = getPracticeSession(m);
      for (const s of cfg.steps) {
        if (sess.completedStepIds.has(s.id)) continue;
        if (s.isDone()) {
          sess.completedStepIds.add(s.id);
          continue;
        }
        return s;
      }
      return null;
    }

    function getActiveStepDefaultToast(modId) {
      const rule = getActiveStepRule(modId);
      return rule ? (rule.revisionDefault || '') : '';
    }

    function showSimMistakeToast(reasonText) {
      const modId = currentSelectedModuleId;
      if (isPracticeAt100(modId)) {
        clearSimMistakeToast();
        return;
      }
      const msg = reasonText || getActiveStepDefaultToast(modId);
      if (!msg) return;
      window.__aidtLastToastTick = Date.now();
      const errBanner = document.getElementById('simMistakeBanner');
      const errMsg = document.getElementById('simMistakeText');
      if (!errBanner || !errMsg) return;
      errMsg.textContent = msg;
      errBanner.classList.remove('hidden');
      errBanner.classList.remove('sim-shake');
      void errBanner.offsetWidth;
      errBanner.classList.add('sim-shake');
    }

    function clearSimMistakeToast() {
      window.__aidtClearToastTick = Date.now();
      window.__aidtLastToastTick = Date.now();
      const errBanner = document.getElementById('simMistakeBanner');
      if (errBanner) errBanner.classList.add('hidden');
    }

    // Universal fallback guard: if user clicks any interactive control inside the simulator
    // that does NOT advance the active step and did NOT already emit a specific toast,
    // show the active step's official "Revisión de acción" message automatically!
    function installUniversalOutOfOrderGuard() {
      if (window.__aidtOutOfOrderGuardInstalled) return;
      window.__aidtOutOfOrderGuardInstalled = true;
      document.addEventListener('click', function(ev) {
        const vp = document.getElementById('practiceStudioViewport');
        if (!vp || !vp.contains(ev.target)) return;
        const modId = currentSelectedModuleId;
        if (!modId || isPracticeAt100(modId)) return;
        const interactive = ev.target.closest('button, a, [role="button"], select, [onclick]');
        if (!interactive) return;
        const beforeRule = getActiveStepRule(modId);
        const beforeStepId = beforeRule ? beforeRule.id : null;
        const clickStart = Date.now();
        setTimeout(() => {
          if (isPracticeAt100(modId)) { clearSimMistakeToast(); return; }
          if ((window.__aidtLastToastTick || 0) >= clickStart || (window.__aidtClearToastTick || 0) >= clickStart) return;
          const afterRule = getActiveStepRule(modId);
          const afterStepId = afterRule ? afterRule.id : null;
          if (beforeStepId !== null && beforeStepId === afterStepId) {
            const banner = document.getElementById('simMistakeBanner');
            const isHidden = !banner || banner.classList.contains('hidden');
            if (isHidden && interactive.matches('button, a, [role="button"], [onclick]')) {
              const fallbackMsg = getActiveStepDefaultToast(modId);
              if (fallbackMsg) showSimMistakeToast(fallbackMsg);
            }
          }
        }, 40);
      }, false);
    }
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', installUniversalOutOfOrderGuard);
    } else {
      installUniversalOutOfOrderGuard();
    }

    function resetAllPracticeStatesForModule(modId) {
      if (window.__aidtAiToastTimer) { clearTimeout(window.__aidtAiToastTimer); window.__aidtAiToastTimer = null; }
      m2SimState.aiToastVisible = false;
      m2SimState.rtRefToastType = null;
      m2SimState.classroomYear = '2026';
      m2SimState.classDropdownOpen = false;
      m2SimState.profileMenuOpen = false;
      m2SimState.openConfigDropdown = null;
      m2SimState.openRowStatusMenu = null;
      m2SimState.calendarOpen = false;
      m2SimState.rtRollCallModalOpen = false;
      m2SimState.rtRollCallOpenMenuId = null;
      if (modId === "M1") {
        m1SimStep = 1;
        m2SimState.activeClassId = '6A-math';
      }
      if (modId === "M2") { m3SimState.m2StuInitialized = false; m3SimState.stuInListaAulas = false; m3SimState.stuView = 'lista_clases'; m2SimState = {
        step: 1, classroomYear: '2026', activeClassId: '6A-lang', classDropdownOpen: false, activeNav: 'hoy', sidebarCollapsed: false, profileMenuOpen: false, visitedHoy: false,
        lowestScatterClicked: false, continuedPrevClassClicked: false, editarClaseFromEmptyClicked: false, viewedClass1InRealtime: false, selectedObsTab: 'revisión', lowestEvalStudentClicked: false,
        realtimeLessonNum: 1, realtimeSlideIdx: 1, rtStage1Open: true, rtStage2Open: true, rtStage3Open: true, rtStage4Open: true,
        rtSelectedStudentId: null, rtRecreoTableOpen: true, rtRefMaterialOpen: false, rtStudentDetailOpen: true,
        rtLessonDrawerOpen: false, rtDrawerUnit1Open: true, rtDrawerUnit2Open: true, rtDrawerConfigDropdown: null,
        rtRefAddingMode: false, rtRefDraftTitle: '', rtRefDraftBody: '', rtRefDraftFileName: '', rtRefDraftFileSize: '', rtRefDraftFileType: '', rtRefDraftDataUrl: '', rtRefMaterialsList: [],
        rtRefSortOrder: 'newest', rtRefOpenMenuId: null, rtRefEditingId: null, rtRefDeleteConfirmId: null, rtRefToastType: null, rtAudioProgressPct: 0,
        rtAudioPlaying: false, rtTranscriptOpen: false,
        rtRollCallModalOpen: false, rtRollCallActive: false, rtRollCallFilter: 'todo', rtRollCallOpenMenuId: null, rtRollCallNote: '',
        progressStudentFilter: 'Toda la clase', progressUnitSelected: 'Repaso', progressLesson1Open: true, progressLesson2Open: true,
        stuLesson1Open: true, stuLesson2Open: true, stuChartMetric: 'Clases completadas', stuResultsTab: 'etapa',
        stuOnlyAccuracyToggle: false, stuKnowledgeFilter: 'Adquisición completada', stuMapZoom: 100,
        aiModalOpen: false, aiModalContextLesson: '(2) Las tablas de doble entrada', aiModalTargetStudent: null,
        aiConfigDetailsOpen: false, aiTaskTitle: '[Refuerzo] Aprendizaje personalizado', aiTaskStartDate: '2026-11-29', aiTaskNoEndDate: true, aiToastVisible: false,
        regularClassesTab: 'editar', unit1Open: true, unit2Open: true, openConfigDropdown: null, classCoverPreviewDataUrl: '',
        lessonVisibility: { u1l1: 'Privado', u1l2: 'Privado', u2l1: 'Privado', u2l2: 'Privado' },
        taskPage: 1, taskContentChoice: 'u1l1', taskTitleDraft: '', taskAudienceMode: 'all', taskSelectedStudentIds: ['hernandez'],
        taskStartDate: '2026-11-29', taskEndDate: '', taskNoEndDate: false, deletedTaskIndices: [], extraCreatedTasks: [],
        infoSubTab: 'basica', classroomTheme: 'basico',
        attendanceDate: '2026-11-29', calendarOpen: false, attendanceFilterTab: 'todo', openRowStatusMenu: null,
        attendanceByDate: {
          '2026-11-29': [
            { id: 'hernandez', status: 'Comprobar', deviceIssue: false },
            { id: 'alvarado', status: 'Comprobar', deviceIssue: false },
            { id: 'bonilla', status: 'Comprobar', deviceIssue: false },
            { id: 'cruz', status: 'Comprobar', deviceIssue: false },
            { id: 'escobar', status: 'Comprobar', deviceIssue: false },
            { id: 'flores', status: 'Comprobar', deviceIssue: false },
            { id: 'garcia', status: 'Comprobar', deviceIssue: false },
            { id: 'henriquez', status: 'Comprobar', deviceIssue: false },
            { id: 'iraheta', status: 'Comprobar', deviceIssue: false },
            { id: 'juarez', status: 'Comprobar', deviceIssue: false }
          ],
          '2026-11-27': [
            { id: 'hernandez', status: 'Asistencia', deviceIssue: false },
            { id: 'alvarado', status: 'Asistencia', deviceIssue: false },
            { id: 'bonilla', status: 'Asistencia', deviceIssue: false },
            { id: 'cruz', status: 'Asistencia', deviceIssue: false },
            { id: 'escobar', status: 'Asistencia', deviceIssue: false },
            { id: 'flores', status: 'Ausente', deviceIssue: false },
            { id: 'garcia', status: 'Asistencia', deviceIssue: false },
            { id: 'henriquez', status: 'Asistencia', deviceIssue: false },
            { id: 'iraheta', status: 'Ausente', deviceIssue: false },
            { id: 'juarez', status: 'Asistencia', deviceIssue: false }
          ],
          '2026-11-24': [
            { id: 'hernandez', status: 'Asistencia', deviceIssue: false },
            { id: 'alvarado', status: 'Asistencia', deviceIssue: false },
            { id: 'bonilla', status: 'Asistencia', deviceIssue: false },
            { id: 'cruz', status: 'Asistencia', deviceIssue: false },
            { id: 'escobar', status: 'Asistencia', deviceIssue: false },
            { id: 'flores', status: 'Asistencia', deviceIssue: false },
            { id: 'garcia', status: 'Asistencia', deviceIssue: false },
            { id: 'henriquez', status: 'Asistencia', deviceIssue: true },
            { id: 'iraheta', status: 'Asistencia', deviceIssue: false },
            { id: 'juarez', status: 'Asistencia', deviceIssue: false }
          ]
        },
        attendanceDownloadedFile: ''
      }; }
      if (modId === "M3") {
        if (m3StudentTimerInterval) { clearInterval(m3StudentTimerInterval); m3StudentTimerInterval = null; }
        m2SimState.activeClassId = '6A-math';
        m2SimState.lessonVisibility = { u1l1: 'Privado', u1l2: 'Privado', u2l1: 'Privado', u2l2: 'Privado', u1l5: 'Privado' };
        m2SimState.openConfigDropdown = null;
        m3SimState = {
          step: 1, activeNav: 'hoy', sidebarCollapsed: false, rtLessonNum: 2, rtSlideIdx: 1, rtStageOpen: true,
          attendanceModalOpen: false, attendanceOn: false, attendanceHasStarted: false, attendanceTurnedOffAfterOn: false, attendanceClosedAfterOn: false,
          attendanceFilter: 'todo', luisStatus: 'Comprobar', luisMenuOpen: false,
          deviceReported: false, notesWritten: false, notesText: "",
          stuView: 'aprender', stuLessonNum: 2, stuSlideIdx: 1,
          stuSlideTimers: { 1: 57, 2: 0, 3: 2, 4: 3, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 },
          stuSelectedAnswers: { 2: 'A' }, stuShowResults: { 2: true },
          stuRefOpen: false, stuWhiteboardOpen: false, stuWbTool: 'pencil', stuWbColor: '#0F172A', stuWbSize: 2, stuWbGrid: false, stuWbStrokes: [],
          stuAutoCards: [
            { id: 'au1', date: '2026-10-09', pct: 0, title: 'Repaso y anticipación · (1) 2.8.2.1 Comparemos la capacidad de recipientes', slides: [1, 2, 3, 4] },
            { id: 'au2', date: '2026-10-08', pct: 0, title: 'Comprensión · (2) 2.8.2.2 Conozcamos el litro como unidad de medida', slides: [1, 2] },
            { id: 'au3', date: '2026-09-18', pct: 50, title: 'Práctica · (1) 2.8.2.1 Comparemos la capacidad de recipientes', slides: [1, 2, 3, 4] },
            { id: 'au4', date: '2026-09-11', pct: 80, title: 'Repaso y anticipación · (1) 2.8.2.1 Comparemos la capacidad de recipientes', slides: [1, 2, 3, 4, 5] }
          ],
          stuActiveAutoId: null, stuSendingAiOverlay: false,
          stuFallosCards: [
            { id: 'fa1', date: '2026-10-10', pct: 0, title: 'Repaso y anticipación · (1) 2.8.2.1 Comparemos la capacidad de recipientes', wrongSlides: [1, 5, 8] },
            { id: 'fa2', date: '2026-10-07', pct: 0, title: 'Práctica · (2) 2.8.2.2 Conozcamos el litro como unidad de medida', wrongSlides: [2, 4] },
            { id: 'fa3', date: '2026-10-02', pct: 0, title: 'Repaso y anticipación · (1) 2.8.2.1 Comparemos la capacidad de recipientes', wrongSlides: [1, 3] }
          ],
          stuActiveFalloId: null
        };
      }
      if (modId === "M4") {
        m2SimState.activeClassId = '6A-lang';
        m2SimState.lessonVisibility = { u1l1: 'En público', u1l2: 'En público', u2l1: 'Privado', u2l2: 'Privado' };
        m2SimState.realtimeLessonNum = 1;
        m2SimState.realtimeSlideIdx = 1;
        m4SimState = {
          step: 1, activeNav: 'hoy', sidebarCollapsed: false, confirmModalOpen: false, browserTab: 'modo_clase',
          syncOn: false, syncActivatedOnce: false, syncDeactivatedAfterSlide3: false,
          selectedSlide: 1, slide3Synced: false,
          lockOn: false, lockActivatedOnce: false, lockDeactivatedAfterOn: false, unlockBannerVisible: false,
          whiteboardOn: false, wbTool: 'pencil', wbColor: '#0F172A', wbGrid: false, wbPan: { x: 0, y: 0 }, wbObjects: [],
          wbCircleDrawn: false, wbDeactivatedAfterDraw: false,
          refDrawerOpen: false, refAddingForm: false, refTitle: '', refBody: '', refImageDataUrl: '', refImageName: '', refSortOrder: 'newest', refItems: [],
          refSaved: false, refClosedAfterSave: false,
          fullscreenOn: false, fullscreenEscBanner: false, fullscreenActivatedOnce: false, fullscreenExitedAfterOn: false,
          zoomLevel: 100, zoomVisited125: false, zoomVisited150: false, zoomVisited75: false, zoomReturned100: false,
          stuSlideNum: 1, stuRefOpen: false, stuRefDownloadedToast: false, stuWbOpen: false, stuTutorAiOpen: false, stuTab: 'lista_clases'
        };
      }
      if (modId === "M5") {
        if (typeof m5Store !== 'undefined' && m5Store && typeof m5Store.reset === 'function') {
          m5IsolatedState = m5Store.reset();
        } else if (typeof createInitialM5IsolatedState === 'function') {
          m5IsolatedState = createInitialM5IsolatedState();
        }
        m2SimState.activeClassId = '6A-lang';
        m2SimState.activeNav = 'hoy';
        m2SimState.lessonVisibility = { u1l1: 'En público', u1l2: 'En público', u2l1: 'En público', u2l2: 'En público' };
        m2SimState.realtimeLessonNum = 2;
        m2SimState.realtimeSlideIdx = 1;
        m2SimState.rtStudentDetailOpen = true;
        m2SimState.rtRefMaterialOpen = false;
        m2SimState.rtSelectedStudentId = null;
        m2SimState.rtSelectedStudentIds = []; m2SimState.rtSelectedStudentId = null;
        m2SimState.progressStudentFilter = 'Toda la clase';
        m2SimState.progressLesson1Open = false;
        m2SimState.progressLesson2Open = false;
        m2SimState.aiModalOpen = false;
        m2SimState.extraCreatedTasks = [];
        m3SimState = Object.assign(m3SimState || {}, {
          stuLoggedOut: true,
          stuAuthStep: 1,
          stuInListaAulas: false,
          stuYear: '2026',
          stuClassId: '6A-lang',
          stuLessonNum: 2,
          stuView: 'lista_clases',
          stuSlideIdx: 1,
          stuBrowserTab: 'aidt',
          stuHasNewTab: false,
          stuRefOpen: false,
          stuWhiteboardOpen: false,
          stuProfileMenuOpen: false
        });
      }
      if (modId === "M6") {
        if (typeof m6Store !== 'undefined' && m6Store && typeof m6Store.reset === 'function') {
          m6IsolatedState = m6Store.reset();
        } else if (typeof createInitialM6IsolatedState === 'function') {
          m6IsolatedState = createInitialM6IsolatedState();
        }
        m2SimState.activeClassId = '6A-math';
        m2SimState.activeNav = 'hoy';
        m2SimState.lessonVisibility = { u1l1: 'Privado', u1l2: 'Privado', u1l3: 'Privado', u1l4: 'Privado', u1l5: 'Privado', u2l1: 'Privado', u2l2: 'Privado' };
        m2SimState.realtimeLessonNum = 1;
        m2SimState.realtimeSlideIdx = 1;
        m2SimState.rtStage1Open = true;
        m2SimState.rtStage2Open = true;
        m2SimState.rtStage3Open = false;
        m2SimState.rtStage4Open = false;
        m2SimState.rtStudentDetailOpen = true;
        m2SimState.rtRefMaterialOpen = false;
        m2SimState.rtSelectedStudentId = null;
        m2SimState.rtRollCallModalOpen = false;
        m2SimState.rtRollCallActive = false;
        m2SimState.rtRollCallFilter = 'todo';
        m2SimState.rtRollCallNote = '';
        m2SimState.attendanceDate = '2026-11-29';
        m2SimState.attendanceByDate['2026-11-29'] = [
          { id: 'hernandez', status: 'Comprobar', deviceIssue: false },
          { id: 'alvarado', status: 'Comprobar', deviceIssue: false },
          { id: 'bonilla', status: 'Comprobar', deviceIssue: false },
          { id: 'cruz', status: 'Comprobar', deviceIssue: false },
          { id: 'escobar', status: 'Comprobar', deviceIssue: false },
          { id: 'flores', status: 'Comprobar', deviceIssue: false },
          { id: 'garcia', status: 'Comprobar', deviceIssue: false },
          { id: 'henriquez', status: 'Comprobar', deviceIssue: false },
          { id: 'iraheta', status: 'Comprobar', deviceIssue: false },
          { id: 'juarez', status: 'Comprobar', deviceIssue: false }
        ];
      }
      if (modId === "M7") {
        if (typeof m7Store !== 'undefined' && m7Store && typeof m7Store.reset === 'function') {
          m7IsolatedState = m7Store.reset();
        } else if (typeof createInitialM7IsolatedState === 'function') {
          m7IsolatedState = createInitialM7IsolatedState();
        }
      }
    }

    function _computeRawChecklistItems(modId) {
      const cfg = window.__aidtPracticeConfigs && window.__aidtPracticeConfigs[modId];
      if (cfg && Array.isArray(cfg.steps)) {
        const sess = getPracticeSession(modId);
        const actionSteps = cfg.steps.filter(s => !/finalizar pr[aá]ctica/i.test(s.instruccion));
        let prevAllDone = true;
        return actionSteps.map(s => {
          if (sess.completedStepIds.has(s.id) || sess.reached100) {
            return { text: s.instruccion, role: s.role || '', done: true };
          }
          const nowDone = prevAllDone && !!s.isDone();
          if (nowDone) {
            sess.completedStepIds.add(s.id);
          } else {
            prevAllDone = false;
          }
          return { text: s.instruccion, role: s.role || '', done: nowDone };
        });
      }
      if (modId === "M1") {
        return [
          { text: "Abre el navegador Google Chrome.", done: m1SimStep > 1 },
          { text: "Escribe la dirección URL para ingresar a la plataforma.", done: m1SimStep > 2 },
          { text: "Inicia sesión.", done: m1SimStep > 3 },
          { text: "Elige la cuenta institucional.", done: m1SimStep > 4 },
          { text: "Ingresa al aula 6A Clase de Matemática (del año 2026).", done: m1SimStep > 5 }
        ];
      }
      if (modId === "M2") {
        const onlyClass1Public = (
          m2SimState.lessonVisibility.u1l1 === 'En público' &&
          m2SimState.lessonVisibility.u1l2 === 'Privado' &&
          m2SimState.lessonVisibility.u2l1 === 'Privado' &&
          m2SimState.lessonVisibility.u2l2 === 'Privado'
        );
        return [
          { text: "Inicia sesión en la plataforma.", done: m2SimState.step > 1 },
          { text: "En la ventana de selección, elige la cuenta institucional para acceder a la plataforma.", done: m2SimState.step > 2 },
          { text: "Ingresa al aula 6A Clase de Lenguaje", done: m2SimState.step >= 4 && m2SimState.activeClassId === '6A-lang' },
          { text: "Revisa el «Progreso de los estudiantes» y haz clic sobre el círculo del estudiante con el porcentaje de aciertos más bajo.", done: m2SimState.step >= 4 && m2SimState.lowestScatterClicked },
          { text: "Dirígete a «Desempeño de los estudiantes», selecciona «Evaluación en espera» y haz clic sobre el nombre del estudiante con menor porcentaje en «Tasa de finalización de clases».", done: m2SimState.step >= 4 && m2SimState.lowestEvalStudentClicked },
          { text: "Revisa las demás secciones de Clase de hoy y, si hay una clase pendiente, continúa con ella.", done: m2SimState.step >= 4 && !!m2SimState.continuedPrevClassClicked },
          { text: "Ya que la clase está en privado debes cambiar la configuración de visualización.", done: m2SimState.step >= 4 && (!!m2SimState.editarClaseFromEmptyClicked || m2SimState.activeNav === "lista_clases" || onlyClass1Public) },
          { text: "Cambia la visibilidad de la lección (1) Construcción - Producto: Un texto instructivo a «público›» y accede a la clase.", done: m2SimState.step >= 4 && onlyClass1Public && !!m2SimState.viewedClass1InRealtime },
          { text: "Antes de dar inicio con la clase dirigete a Información de aula y cambia el tema por el color Morado.", done: m2SimState.step >= 4 && m2SimState.classroomTheme === 'morado' },
          { text: "Por último, dirigete al Control de asistencia y descarga en formato Excel la asistencia con la fecha Viernes 27 de noviembre.", done: m2SimState.step >= 4 && (m2SimState.attendanceDownloadedFile || '').startsWith('20261127-') }
        ];
      }
      if (modId === "M3") {
        return [
          { text: "Inicia sesión.", done: m3SimState.step > 1 },
          { text: "Elige la cuenta institucional.", done: m3SimState.step > 2 },
          { text: "Ingresa al aula 6A Clase de Matemática.", done: m3SimState.step > 3 },
          { text: "Previsualiza «Clase de hoy» y dirígete a «Lista de clases regulares».", done: m3SimState.step >= 4 && (m3SimState.activeNav === 'lista_clases' || m3SimState.step === 5) },
          { text: "Cambia la configuración de visualización de la Clase 2 «(2) 2.8.2.2 Conozcamos el litro como unidad de medida» para que sea visible.", done: m3SimState.step >= 4 && m2SimState.lessonVisibility.u1l2 === 'En público' },
          { text: "Ingresa a la clase.", done: m3SimState.step === 5 },
          { text: "Activa la función «Pasar lista» antes de continuar.", done: m3SimState.step === 5 && (m3SimState.attendanceModalOpen || m3SimState.attendanceClosedAfterOn) },
          { text: "Enciende el botón para pasar lista.", done: m3SimState.step === 5 && m3SimState.attendanceHasStarted },
          { text: "Actualiza el registro que aún aparece en «Comprobar», indicando que el estudiante presenta problemas con su dispositivo y escribe el detalle en «Notas».", done: m3SimState.step === 5 && m3SimState.luisStatus === 'Asistencia' && m3SimState.deviceReported && m3SimState.notesWritten },
          { text: "Apaga el botón de pasar lista y cierra la ventana.", done: m3SimState.step === 5 && m3SimState.attendanceTurnedOffAfterOn && m3SimState.attendanceClosedAfterOn }
        ];
      }
      if (modId === "M4") {
        return [
          { text: "Inicia sesión en la plataforma.", done: m4SimState.step > 1 },
          { text: "En la ventana de selección, elige la cuenta institucional para acceder a la plataforma.", done: m4SimState.step > 2 },
          { text: "Ingresa al aula 6A Clase de Lenguaje", done: m4SimState.step > 3 },
          { text: "En el menú clase de hoy inicia la sesión de este día.", done: m4SimState.step > 4 },
          { text: "Ingresa al modo clase.", done: m4SimState.step === 6 },
          { text: "Activa la sincronización y luego dirigete a la Actividad 3.", done: m4SimState.step === 6 && m4SimState.slide3Synced },
          { text: "Desactiva la sincronización.", done: m4SimState.step === 6 && m4SimState.slide3Synced && m4SimState.syncDeactivatedAfterSlide3 },
          { text: "Luego activa el bloqueo de pantalla y observa el cambio en la pantalla del estudiante.", done: m4SimState.step === 6 && m4SimState.lockActivatedOnce },
          { text: "Desactiva el bloqueo.", done: m4SimState.step === 6 && m4SimState.lockActivatedOnce && m4SimState.lockDeactivatedAfterOn },
          { text: "Con la herramienta pizarra elige el lápiz en color rojo y traza un círculo alrededor del título de la tabla que se presenta en pantalla.", done: m4SimState.step === 6 && m4SimState.wbCircleDrawn },
          { text: "Desactiva la pizarra.", done: m4SimState.step === 6 && m4SimState.wbCircleDrawn && m4SimState.wbDeactivatedAfterDraw },
          { text: "Agrega y guarda un material de referencia en la Actividad actual. En título coloca “Ejemplo” y añade una imagen desde tu equipo.", done: m4SimState.step === 6 && m4SimState.refSaved },
          { text: "Revisa que el estudiante haya recibido el material de referencia", done: m4SimState.step === 6 && m4SimState.refSaved && !!m4SimState.stuRefVerified },
          { text: "Cierra el menú de Material de referencia", done: m4SimState.step === 6 && m4SimState.refSaved && m4SimState.refClosedAfterSave },
          { text: "Activa la pantalla completa y observa el cambio generado.", done: m4SimState.step === 6 && m4SimState.fullscreenActivatedOnce },
          { text: "Utiliza la tecla Esc de tu teclado o la X que aparece en la esquina derecha para cerrar la pantalla completa.", done: m4SimState.step === 6 && m4SimState.fullscreenExitedAfterOn },
          { text: "Haz Zoom al 150% en la Actividad actual.", done: m4SimState.step === 6 && (m4SimState.zoomReached150 || m4SimState.zoomReturned100) },
          { text: "Regresa el Zoom de la pantalla al 100%", done: m4SimState.step === 6 && m4SimState.zoomReturned100 }
        ];
      }



      return [{ text: "Completa los pasos operativos indicados en el área de trabajo.", done: false }];
    }

        function getProgressiveChecklistItems(modId) {
      const rawItems = _computeRawChecklistItems(modId);
      if ((simMaxPctByModule[modId] || 0) >= 100) {
        return rawItems.map(it => ({ text: it.text, done: true }));
      }
      return rawItems;
    }

function formatInstructionVisualHTML(rawText, explicitRole) {
      const txt = String(rawText || '').trim();
      const lower = txt.toLowerCase();
      const roleKey = String(explicitRole || '').toLowerCase();
      let roleBadge = '';
      if (roleKey === 'cierre' || lower.includes('finalizar práctica')) {
        roleBadge = '<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-[9.5px] font-bold tracking-wide"><i class="fa-solid fa-flag-checkered text-[8.5px]"></i>Cierre</span>';
      } else if (roleKey === 'supervisor' || currentSelectedModuleId === 'M7') {
        roleBadge = '<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-purple-500/20 border border-purple-400/40 text-purple-200 text-[9.5px] font-bold tracking-wide"><i class="fa-solid fa-user-shield text-[8.5px]"></i>Vista de supervisor</span>';
      } else if (
        roleKey === 'estudiante' ||
        lower.includes('vista de estudiante') ||
        lower.includes('navegador del estudiante') ||
        lower.includes('navegador de la vista de estudiante') ||
        lower.includes('sesión del estudiante')
      ) {
        roleBadge = '<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-[9.5px] font-bold tracking-wide"><i class="fa-solid fa-user-graduate text-[8.5px]"></i>Vista de estudiante</span>';
      } else {
        roleBadge = '<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-sky-500/20 border border-sky-400/40 text-sky-200 text-[9.5px] font-bold tracking-wide"><i class="fa-solid fa-chalkboard-user text-[8.5px]"></i>Vista de docente</span>';
      }

      const highlightTerms = (s) => s
        .replace(/(«[^»]+»|“[^”]+”|"[^"]+")/g, '<strong class="text-white font-extrabold">$1</strong>');

      const parts = txt
        .split(/(?<=\.)\s+|\n+/)
        .map(p => p.trim())
        .filter(Boolean);

      if (parts.length > 1) {
        return `
          <div class="space-y-1.5 flex-1 min-w-0">
            <div>${roleBadge}</div>
            <ul class="space-y-1 text-[11.5px] text-slate-200 font-normal leading-snug">
              ${parts.map(p => `
                <li class="flex items-start gap-1.5">
                  <span class="text-[#60A5FA] font-bold mt-0.5">•</span>
                  <span>${highlightTerms(p)}</span>
                </li>
              `).join('')}
            </ul>
          </div>
        `;
      }

      return `
        <div class="space-y-1.5 flex-1 min-w-0">
          <div>${roleBadge}</div>
          <div class="text-[11.5px] text-slate-200 font-normal leading-snug">${highlightTerms(txt)}</div>
        </div>
      `;
    }

    function renderLeftRailProgressiveChecklist(modId) {
      const box = document.getElementById('studioProgressiveChecklist');
      const countEl = document.getElementById('studioStepCountBadge');
      if (!box) return;
      const items = getProgressiveChecklistItems(modId);
      const doneCount = items.filter(it => it.done).length;
      if (countEl) countEl.textContent = `${doneCount}/${items.length}`;

      let activeShown = false;
      box.innerHTML = items.map((it, idx) => {
        if (it.done) {
          return `
            <div class="px-2.5 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-start gap-2 text-[11px]">
              <span class="w-4 h-4 rounded-full bg-[#10B981] text-white flex items-center justify-center text-[8.5px] font-extrabold shrink-0 mt-0.5">
                <i class="fa-solid fa-check"></i>
              </span>
              <span class="text-emerald-200/90 line-through decoration-emerald-400/50 leading-snug">${it.text}</span>
            </div>
          `;
        }
        if (!activeShown) {
          activeShown = true;
          return `
            <div id="studioActiveStepCard" class="p-3 rounded-xl bg-[#0F254A] border-2 border-[#60A5FA] flex items-start gap-2.5 text-xs shadow-md">
              <span class="w-5 h-5 rounded-full bg-[#1A64FF] text-white font-mono text-[10px] font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                ${idx + 1}
              </span>
              ${formatInstructionVisualHTML(it.text, it.role)}
            </div>
          `;
        }
        return '';
      }).join('');
      requestAnimationFrame(() => {
        const activeEl = document.getElementById('studioActiveStepCard');
        if (activeEl) {
          box.scrollTop = Math.max(0, activeEl.offsetTop - 8);
        }
      });
    }

    function openPracticeStudioModal(modId, forceReplay = false) {
      currentSelectedModuleId = modId;
      const topTabs = document.getElementById('studioBrowserTabsTopBar');
      if (topTabs) { topTabs.classList.add('hidden'); topTabs.innerHTML = ''; }
      m2SimState.aiModalOpen = false;
      m2SimState.aiSummaryMode = false;
      m2SimState.aiCartDropdownKey = null;
      m2SimState.aiCalendarOpen = false;
      m2SimState.rtRollCallModalOpen = false;
      m2SimState.rtLessonDrawerOpen = false;
      m4SimState.confirmModalOpen = false;
      m4SimState.fullscreenOn = false;
      // ALWAYS start from Step 1 when opening the practice window (single-sitting requirement!)
      resetPracticeSession(modId);
      resetAllPracticeStatesForModule(modId);

      const mod = ALL_MODULES_MASTER.find(m => m.id === modId) || ALL_MODULES_MASTER[0];
      const spec = PRACTICE_MISSION_SPECS[mod.id] || {
        estTime: "5 min",
        objective: mod.desc,
        mission: mod.desc
      };

      document.getElementById('studioModBadge').textContent = mod.code;
      document.getElementById('studioModTitle').textContent = mod.title;
      document.getElementById('studioModTime').textContent = `Tiempo estimado: ${spec.estTime}`;
      clearSimMistakeToast();

      const modal = document.getElementById('practiceFullStudioModal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');

      const viewport = document.getElementById('practiceStudioViewport');
      if (viewport) {
        viewport.classList.remove('overflow-hidden');
        viewport.classList.add('overflow-y-scroll');
      }
      if (modId === "M1") { renderM1PlatformSimulator(viewport); return; }
      if (modId === "M2") { renderM2NavigationSimulator(viewport); return; }
      if (modId === "M3") { renderM3RealtimeAttendanceSimulator(viewport); return; }
      if (modId === "M4") { renderM4ClassModeToolsSimulator(viewport); return; }
      if (modId === "M5") { renderM5MonitoringMetricsSimulator(viewport); return; }
      if (modId === "M6") { renderM6ClassFlowSimulator(viewport); return; }
      if (modId === "M7") { renderM7SupervisorSimulator(viewport); return; }
      renderCustomModulePractice(viewport, mod);
    }

    function showMustFinalizeOverlayToast(msgText) {
      let toast = document.getElementById('studioMustFinalizeToast');
      if (!toast) {
        const host = document.getElementById('practiceFullStudioModal');
        if (!host) return;
        toast = document.createElement('div');
        toast.id = 'studioMustFinalizeToast';
        toast.className = 'fixed top-5 left-1/2 -translate-x-1/2 z-[90] max-w-md w-[92vw] bg-[#0B0F17] text-white border-2 border-[#10B981] rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.65)] p-4 flex items-start gap-3 sim-shake';
        toast.innerHTML = `
          <div class="w-9 h-9 rounded-xl bg-[#10B981]/20 border border-[#10B981]/50 text-[#34D399] flex items-center justify-center shrink-0 mt-0.5">
            <i class="fa-solid fa-circle-check text-base"></i>
          </div>
          <div class="flex-1 text-xs space-y-1">
            <div class="font-extrabold text-[#34D399] text-sm">¡Práctica completada al 100%!</div>
            <p id="studioMustFinalizeToastText" class="text-slate-200 leading-relaxed"></p>
          </div>
          <button type="button" onclick="this.parentElement.remove()" class="text-slate-400 hover:text-white text-sm font-bold cursor-pointer">×</button>
        `;
        host.appendChild(toast);
      }
      const txtEl = document.getElementById('studioMustFinalizeToastText');
      if (txtEl) txtEl.textContent = msgText;
      toast.classList.remove('sim-shake');
      void toast.offsetWidth;
      toast.classList.add('sim-shake');
    }

    function closePracticeStudioModal(fromFinalizeBtn = false) {
      const modId = currentSelectedModuleId;
      const curMaxPct = modId ? (simMaxPctByModule[modId] || 0) : 0;
      const finBtn = document.getElementById('btnStudioFinalizePractice');
      const isReadyToFinalize = finBtn && finBtn.getAttribute('aria-disabled') === 'false';

      // Block closing from × or "Volver a Vista Resumen" whenever 100% / all steps are completed and the user has NOT clicked "Finalizar práctica"!
      if (!fromFinalizeBtn && (curMaxPct >= 100 || isReadyToFinalize)) {
        const noticeMsg = 'Ya finalizaste al 100% la práctica. Tienes que dar clic en el botón «Finalizar práctica» para que se registre la práctica.';
        showSimMistakeToast(noticeMsg);
        showMustFinalizeOverlayToast(noticeMsg);
        const rail = document.getElementById('studioLeftRailScroll');
        if (rail) rail.scrollTop = rail.scrollHeight;
        if (finBtn) finBtn.focus();
        return;
      }

      const oldToast = document.getElementById('studioMustFinalizeToast');
      if (oldToast) oldToast.remove();

      // If user closes window mid-way without finishing, discard partial progress and reset to initial state!
      // If the module was ALREADY completed (100% captured on first finish), preserve `p.practiceCompleted = true` untouched!
      if (modId) resetPracticeSession(modId);
      resetAllPracticeStatesForModule(currentSelectedModuleId);

      const modal = document.getElementById('practiceFullStudioModal');
      if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
      clearSimMistakeToast();
      loadPracticeByModule(currentSelectedModuleId);
    }

    function resetPracticeSimulator(modId) {
      const dlB = document.getElementById('studioChromeDownloadBubble');
      const dlI = document.getElementById('studioChromeDownloadIcon');
      if (dlB) dlB.classList.add('hidden');
      if (dlI) { dlI.classList.add('hidden'); dlI.classList.remove('flex'); }
      resetPracticeSession(modId);
      openPracticeStudioModal(modId, true);
    }

    function loadPracticeByModule(modId, forceReplay = false) {
      const roleMods = currentUser ? getRoleModulesList(currentUser.role) : ALL_MODULES_MASTER;
      if (roleMods.length && !isModuleUnlockedForRole(modId, roleMods)) {
        const fallbackMod = roleMods.find(m => !ensureProgressEntry(m.id).quizCompleted && isModuleUnlockedForRole(m.id, roleMods)) || roleMods[0];
        currentSelectedModuleId = fallbackMod.id;
        const pSel = document.getElementById('selectPracticeModule');
        if (pSel) pSel.value = fallbackMod.id;
        showProAlert("Módulo Bloqueado", `Debes completar y aprobar el módulo anterior antes de acceder a ${modId}.`, false);
        switchTab('modulos');
        return;
      }
      currentSelectedModuleId = modId;
      const pSel = document.getElementById('selectPracticeModule');
      if (pSel && pSel.value !== modId) pSel.value = modId;
      const mod = ALL_MODULES_MASTER.find(m => m.id === modId) || ALL_MODULES_MASTER[0];
      const p = ensureProgressEntry(mod.id);
      document.getElementById('practiceStepTrackerBanner').innerHTML = renderStepTrackerHTML(mod.id, 2);

      const container = document.getElementById('practiceContentContainer');

      if (!p.materialConfirmed) {
        container.innerHTML = `
          <div class="p-8 text-center space-y-3">
            <div class="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 mx-auto flex items-center justify-center text-xl"><i class="fa-solid fa-lock"></i></div>
            <h4 class="text-base font-bold text-slate-900">Práctica Bloqueada (Completa el Paso 1)</h4>
            <p class="text-xs text-slate-500 max-w-md mx-auto">Ve a Módulos y Videos, revisa el material de ${mod.code} y confirma tu lectura.</p>
            <button type="button" onclick="switchTab('modulos')" class="px-5 py-2.5 rounded-xl bg-[#0B0F17] text-white text-xs font-bold cursor-pointer">Volver al Paso 1</button>
          </div>
        `;
        return;
      }

      const spec = PRACTICE_MISSION_SPECS[mod.id] || {
        estTime: "5 min",
        objective: mod.desc,
        mission: mod.desc
      };

      if (p.practiceCompleted && !forceReplay) {
        const capturedPct = p.practiceCapturedPct || 100;
        container.innerHTML = `
          <div class="p-6 sm:p-10 text-center space-y-5 max-w-xl mx-auto">
            <div class="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-200 text-[#10B981] mx-auto flex items-center justify-center text-3xl shadow-sm">
              <i class="fa-solid fa-circle-check"></i>
            </div>
            <div class="space-y-2">
              <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest bg-emerald-50 text-emerald-700">
                Práctica Completada • Nota Capturada: ${capturedPct}%
              </span>
              <h3 class="text-xl sm:text-2xl font-extrabold text-slate-900">¡Práctica de ${mod.code} Finalizada al ${capturedPct}%!</h3>
              <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Tu calificación oficial de esta práctica (${capturedPct}%) ya quedó registrada. Si deseas repasar, puedes volver a abrir la simulación sin afectar tu porcentaje ya capturado.
              </p>
            </div>
            <div class="pt-2 flex flex-wrap items-center justify-center gap-3">
              <button type="button" onclick="openPracticeStudioModal('${mod.id}', true)" class="px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold cursor-pointer">
                <i class="fa-solid fa-rotate-right mr-1"></i> Repetir en Ventana Amplia
              </button>
              ${p.quizCompleted
                ? `<button type="button" onclick="goToSequentialNextModule('${mod.id}')" class="px-6 py-3 rounded-xl bg-[#10B981] hover:bg-emerald-600 text-white text-xs font-bold shadow-md cursor-pointer">Ir al Siguiente Módulo →</button>`
                : `<button type="button" onclick="goToModuleQuiz('${mod.id}')" class="px-6 py-3 rounded-xl bg-[#0B0F17] hover:bg-[#1A64FF] text-white text-xs font-bold shadow-md flex items-center gap-2 cursor-pointer"><span>Ir a Quiz (Paso 3)</span><i class="fa-solid fa-arrow-right"></i></button>`
              }
            </div>
          </div>
        `;
        return;
      }

      const previewStepsList = getProgressiveChecklistItems(mod.id);
      const VISIBLE_LIMIT = 5;
      const visibleSteps = previewStepsList.slice(0, VISIBLE_LIMIT);
      const hiddenSteps = previewStepsList.slice(VISIBLE_LIMIT);
      const renderPreviewRow = (st, idx) => `
        <li class="flex items-start gap-2.5 p-2 rounded-xl bg-white border border-slate-200/80 shadow-2xs">
          <span class="w-5 h-5 rounded-md bg-[#1A64FF]/10 text-[#1A64FF] font-mono text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5">
            ${idx + 1}
          </span>
          <span class="text-xs sm:text-[13px] font-medium text-slate-800 leading-snug">${st.text}</span>
        </li>
      `;
      const visibleStepsHTML = visibleSteps.map((st, idx) => renderPreviewRow(st, idx)).join('');
      const hiddenStepsHTML = hiddenSteps.length > 0 ? `
        <div id="previewHiddenStepsBox_${mod.id}" class="hidden space-y-2 pt-1">
          ${hiddenSteps.map((st, idx) => renderPreviewRow(st, VISIBLE_LIMIT + idx)).join('')}
        </div>
        <button type="button"
                onclick="const box=document.getElementById('previewHiddenStepsBox_${mod.id}'); const lbl=this.querySelector('span'); const ic=this.querySelector('i'); if(box){ const isHidden=box.classList.contains('hidden'); box.classList.toggle('hidden'); if(lbl) lbl.textContent = isHidden ? 'Ocultar pasos adicionales' : 'Ver los ${hiddenSteps.length} pasos restantes'; if(ic) ic.className = isHidden ? 'fa-solid fa-chevron-up text-[10px]' : 'fa-solid fa-chevron-down text-[10px]'; }"
                class="w-full py-2 px-3 rounded-xl border border-slate-200/90 bg-white hover:bg-slate-100/80 text-slate-600 text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer">
          <span>Ver los ${hiddenSteps.length} pasos restantes</span>
          <i class="fa-solid fa-chevron-down text-[10px]"></i>
        </button>
      ` : '';
      const previewStepsHTML = visibleStepsHTML + hiddenStepsHTML;

      // Clean Executive Practice Launch Card (Header full-width; Objetivo + 5 Steps aligned level with Lab Card)
      container.innerHTML = `
        <div class="p-2 sm:p-4 space-y-4">
          <div class="space-y-2">
            <div class="flex items-center gap-2 flex-wrap">
              <span class="px-2.5 py-0.5 rounded-lg bg-[#0B0F17] text-white font-mono text-[11px] font-extrabold">${mod.code}</span>
              <span class="px-2.5 py-0.5 rounded-full bg-blue-50 text-[#1A64FF] text-[10.5px] font-bold"><i class="fa-regular fa-clock mr-1"></i>Tiempo estimado: ${spec.estTime}</span>
              <span class="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 text-[10.5px] font-bold"><i class="fa-solid fa-bolt mr-1"></i>Sesión continua única</span>
            </div>
            <h3 class="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">${mod.title}</h3>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div class="lg:col-span-8 flex flex-col space-y-3.5">
              <!-- Compact, Clean Objetivo Card -->
              <div class="p-3.5 sm:p-4 rounded-2xl bg-blue-50/60 border border-blue-200/80 space-y-1">
                <div class="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-widest text-[#1A64FF]">
                  <i class="fa-solid fa-bullseye"></i>
                  <span>Objetivo de la Práctica</span>
                </div>
                <p class="font-display text-xs sm:text-[13.5px] font-semibold text-slate-800 leading-relaxed">
                  ${spec.objective}
                </p>
              </div>

              <!-- Compact Numbered Step-by-Step Instrucciones -->
              <div class="p-3.5 sm:p-4 rounded-2xl bg-slate-50 border border-slate-200/90 space-y-2.5">
                <div class="flex items-center justify-between">
                  <div class="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-widest text-slate-700">
                    <i class="fa-solid fa-list-ol text-[#EC4899]"></i>
                    <span>Instrucciones</span>
                  </div>
                  <span class="font-mono text-[10.5px] font-bold text-slate-500">${previewStepsList.length} pasos</span>
                </div>
                <ol class="space-y-1.5">
                  ${previewStepsHTML}
                </ol>
              </div>
            </div>

            <!-- Right Launch Card aligned at the exact top level of Objetivo & spanning cleanly -->
            <div class="lg:col-span-4 h-full p-5 sm:p-6 rounded-2xl bg-[#0B0F17] text-white flex flex-col items-center text-center justify-center space-y-4 shadow-lg">
              <div class="w-14 h-14 rounded-2xl bg-[#1A64FF]/20 border border-[#1A64FF]/40 text-[#60A5FA] flex items-center justify-center text-2xl">
                <i class="fa-solid fa-desktop"></i>
              </div>
              <div class="space-y-1.5">
                <div class="text-sm sm:text-base font-extrabold">Laboratorio a Pantalla Amplia</div>
                <p class="text-[11.5px] text-slate-400 leading-relaxed">Completa la práctica en una sola sesión; si cierras la ventana antes de finalizar, iniciará desde cero.</p>
              </div>
              <button type="button" onclick="openPracticeStudioModal('${mod.id}', ${forceReplay ? 'true' : 'false'})"
                      class="w-full py-3 px-4 rounded-xl bg-[#1A64FF] hover:bg-blue-500 text-white text-xs font-extrabold shadow-md transition flex items-center justify-center gap-2 cursor-pointer">
                <i class="fa-solid fa-play"></i>
                <span>Hacer Práctica</span>
              </button>
            </div>
          </div>
        </div>
      `;
    }

    function renderCustomModulePractice(container, mod) {
      const steps = mod.practiceSteps && mod.practiceSteps.length ? mod.practiceSteps : [
        "Paso 1: Verifica los parámetros iniciales del módulo.",
        "Paso 2: Ejecuta la operación principal en la plataforma.",
        "Paso 3: Confirma el guardado y finaliza la práctica."
      ];
      const viewportHTML = `
        <div class="p-6 sm:p-8 bg-white space-y-4 flex-1">
          <div class="text-sm font-extrabold text-slate-900">Checklist Operativo — ${mod.title}</div>
          <div class="space-y-3">
            ${steps.map(st => `
              <label class="p-4 rounded-xl border border-slate-200 hover:border-[#1A64FF] bg-slate-50/60 flex items-center gap-3 cursor-pointer">
                <input type="checkbox" onchange="checkCustomPracDone('${mod.id}', ${steps.length})" class="custom-prac-chk w-4 h-4 accent-[#10B981]">
                <span class="text-xs sm:text-sm font-medium text-slate-800">${st}</span>
              </label>
            `).join('')}
          </div>
        </div>
      `;
      container.innerHTML = renderSimulatorShell(mod, 0, "https://aidt.app", viewportHTML, "Ejecuta los pasos operativos indicados.");
    }

    function checkCustomPracDone(modId, total) {
      const checked = document.querySelectorAll('.custom-prac-chk:checked').length;
      const pct = Math.round((checked / total) * 100);
      const pctEl = document.getElementById('simLivePctText');
      if (pctEl) pctEl.textContent = `${pct}%`;
      const pctBar = document.getElementById('simLivePctBar');
      if (pctBar) pctBar.style.width = `${pct}%`;
      if (checked === total) {
        setTimeout(() => completePracticeAndUnlockQuiz(modId), 400);
      }
    }

    // ==================== NON-OBVIOUS MISSION BRIEFING + EXACT AIDT.APP BROWSER SHELL ====================
    const PRACTICE_MISSION_SPECS = {
      M1: {
        estTime: "De 3 a 5 minutos",
        objective: "Autenticarse de forma segura en la plataforma Global AIDT mediante una cuenta de Google para acceder al panel principal de aulas.",
        mission: "Ingresa a la plataforma de manera correcta utilizando tu cuenta institucional y accede al grupo 6A Clase de Matemática."
      },
      M2: {
        estTime: "10 min",
        objective: "Al finalizar la actividad, el participante será capaz de acceder al tablero «Clase de hoy», navegar por las opciones del aula, interpretar el progreso general y analizar el desempeño de los estudiantes.",
        mission: "Accede al aula de Lenguaje, analiza los indicadores de progreso y desempeño de tus estudiantes en «Clase de hoy» y determina si debes iniciar la sesión programada o retomar una clase pendiente."
      },
      M3: {
        estTime: "5 - 7 min",
        objective: "Previsualizar los contenidos planificados en 'Clase regular en tiempo real' y gestionar el registro de asistencia e incidencias técnicas.",
        mission: "Ingresa al aula 6A Clase de Matemática, abre 'Clase regular en tiempo real', activa el pase de lista en tiempo real, reporta la incidencia técnica en el dispositivo de Alvarado Guerrero, Jake Santiago y registra una observación en Notas."
      },
      M4: {
        estTime: "15 - 20 min",
        objective: "Dominar el 'Modo Clase' y las herramientas en vivo (sincronización, bloqueo de pantalla, pizarra, material de referencia y zoom).",
        mission: "Inicia la sesión de 6A Clase de Matemática en 'Modo Clase', sincroniza la diapositiva T4 con los estudiantes, prueba el bloqueo de pantalla, marca el recipiente de mayor capacidad en la pizarra, comparte un material de referencia con imagen y ajusta el zoom al 150%."
      },
      M5: {
        estTime: "5 - 8 min",
        objective: "Supervisar en tiempo real la conectividad y respuestas de los estudiantes, y asignar actividades de refuerzo personalizado con IA.",
        mission: "Ingresa a 6A Clase de Lenguaje, audita el panel 'Detalle por estudiante' y la matriz 'Resumen de aprendizaje', luego abre 'Mi progreso', consulta el desempeño individual de Cruz Hernández, Diego Alejandro y envíale actividades recomendadas mediante IA."
      },
      M6: {
        estTime: "15 - 20 min",
        objective: "Ejecutar de inicio a fin la secuencia metodológica completa de una sesión de aprendizaje en plataforma.",
        mission: "En 6A Clase de Lenguaje, habilita la visibilidad pública de la lección '(1) Construcción - Producto: Un texto instructivo', ingresa a la clase, toma asistencia, activa el 'Modo Clase' sincronizando la diapositiva 3, aplica bloqueo de pantalla y verifica los indicadores en tiempo real."
      },
      M7: {
        estTime: "6 - 9 min",
        objective: "Monitorear los indicadores diarios y acumulados de implementación escolar, auditar grupos y revisar el desempeño individual desde la consola de supervisión.",
        mission: "Accede al portal de supervisión, compara 'Gestión diaria' y 'Gestión de implementación', localiza el centro educativo CEIP Rosalía de Castro (código 10011), inspecciona el grupo 3A Clase de Lenguaje y consulta el tablero individual de Gil Torres, Elena."
      }
    };

    let simMaxPctByModule = {};

    function goToSequentialNextModule(curModId) {
      const roleMods = (typeof getRoleModulesList === 'function' && currentUser)
        ? getRoleModulesList(currentUser.role)
        : ALL_MODULES_MASTER;
      const idx = roleMods.findIndex(m => m.id === curModId);
      const nextMod = (idx >= 0 && idx + 1 < roleMods.length) ? roleMods[idx + 1] : null;
      if (!nextMod) {
        if (typeof switchTab === 'function') switchTab('progreso');
        return;
      }
      currentSelectedModuleId = nextMod.id;
      if (typeof switchTab === 'function') switchTab('modulos');
    }

    function handleStudioFinalizePracticeClick() {
      const modId = currentSelectedModuleId;
      if (!modId) return;
      const items = getProgressiveChecklistItems(modId);
      const allChecklistDone = items.length > 0 && items.every(it => it.done);
      if (allChecklistDone) {
        simMaxPctByModule[modId] = 100;
        const sess = getPracticeSession(modId);
        sess.maxPct = 100;
        sess.reached100 = true;
      }
      const curPct = simMaxPctByModule[modId] || 0;
      const allReady = curPct >= 100 && (items.length === 0 || allChecklistDone);
      if (!allReady) {
        showSimMistakeToast('Aún no puedes finalizar la práctica. Completa todas las indicaciones paso a paso hasta llegar al 100%.');
        return;
      }
      if (modId === 'M4') { validateM4FinalComplete(); return; }
      completePracticeAndUnlockQuiz(modId);
    }

    function renderSimulatorShell(mod, pct, urlText, innerHTML, customMission) {
      const sess = getPracticeSession(mod.id);
      const prevMax = Math.max(simMaxPctByModule[mod.id] || 0, sess.maxPct || 0);
      const safePct = sess.reached100 ? 100 : Math.max(prevMax, Math.min(100, Number(pct) || 0));
      simMaxPctByModule[mod.id] = safePct;
      sess.maxPct = safePct;
      if (safePct >= 100) {
        sess.reached100 = true;
        clearSimMistakeToast();
      }

      const pctTxt = document.getElementById('simLivePctText');
      if (pctTxt) pctTxt.textContent = `${safePct}%`;
      const pctBar = document.getElementById('simLivePctBar');
      if (pctBar) pctBar.style.width = `${safePct}%`;

      // Update progressive 1-by-1 checklist with green checkmarks on left rail
      renderLeftRailProgressiveChecklist(mod.id);

      // Activate "Finalizar práctica" button strictly when all steps / 100% are reached
      const items = getProgressiveChecklistItems(mod.id);
      const allStepsReady = safePct >= 100 && (items.length === 0 || items.every(it => it.done));
      const finBtn = document.getElementById('btnStudioFinalizePractice');
      if (finBtn) {
        if (allStepsReady) {
          finBtn.disabled = false;
          finBtn.setAttribute('aria-disabled', 'false');
          finBtn.className = 'w-full py-3.5 px-4 rounded-xl bg-[#10B981] hover:bg-emerald-500 text-white border-2 border-emerald-300 text-sm font-extrabold tracking-wide shadow-xl transition flex items-center justify-center gap-2.5 cursor-pointer btn-finish-practice-prominent';
        } else {
          finBtn.disabled = false;
          finBtn.setAttribute('aria-disabled', 'true');
          finBtn.className = 'w-full py-3.5 px-4 rounded-xl bg-slate-800 text-slate-500 border border-slate-700 text-sm font-extrabold tracking-wide transition flex items-center justify-center gap-2.5 cursor-not-allowed';
        }
      }

      const modHook = (window.__aidtModuleHooks && window.__aidtModuleHooks[mod.id]) || {};
      const hookKeepsTopTabs = typeof modHook.keepTopBrowserTabs === 'function' ? !!modHook.keepTopBrowserTabs() : false;
      const hookIsDualActive = typeof modHook.isDualPaneActive === 'function' ? !!modHook.isDualPaneActive() : false;

      const isDualActiveNow = hookIsDualActive || (
        (mod.id === 'M2' && m2SimState.step >= 4 && m2SimState.activeNav === 'lista_clases') ||
        (mod.id === 'M3' && m3SimState.step >= 4 && (m3SimState.activeNav === 'lista_clases' || m3SimState.activeNav === 'realtime')) ||
        (mod.id === 'M4' && m4SimState.step === 6 && m4SimState.browserTab === 'modo_clase' && !m4SimState.fullscreenOn && (m4SimState.syncOn || m4SimState.lockOn || (m4SimState.refSaved && m4SimState.refDrawerOpen)))
      );
      const tabsTopBar = document.getElementById('studioBrowserTabsTopBar');
      if (tabsTopBar && (isDualActiveNow || (!(mod.id === 'M4' && m4SimState.step === 6 && !m4SimState.fullscreenOn) && !hookKeepsTopTabs))) {
        tabsTopBar.classList.add('hidden');
      }
      const chromeBar = document.getElementById('studioBrowserChromeBar');
      const urlEl = document.getElementById('studioBrowserUrlText');
      if (chromeBar && urlEl) {
        if (urlText && !isDualActiveNow && !(mod.id === 'M4' && m4SimState.step === 6 && m4SimState.fullscreenOn)) {
          chromeBar.classList.remove('hidden');
          urlEl.textContent = urlText;
        } else {
          chromeBar.classList.add('hidden');
        }
      }
      const dlBubbleEl = document.getElementById('studioChromeDownloadBubble');
      if (dlBubbleEl && typeof m2SimState !== 'undefined' && m2SimState) {
        const isInAsistencia = (m2SimState.activeNav === 'asistencia') && (
          (mod.id === 'M2' && m2SimState.step >= 4) ||
          (mod.id === 'M3' && m3SimState.step >= 4) ||
          (mod.id === 'M4' && m4SimState.step >= 4) ||
          (mod.id === 'M5' && m5SimState.step >= 4) ||
          (mod.id === 'M6' && typeof m6IsolatedState !== 'undefined' && m6IsolatedState.step >= 4)
        );
        if (!isInAsistencia || !m2SimState.attendanceDownloadedFile || m2SimState.attendanceBubbleDismissed) {
          dlBubbleEl.classList.add('hidden');
        }
      }

      return `<div class="flex-1 min-h-full flex flex-col">${innerHTML}</div>`;
    }

    // ==================== SHARED CLONED SCREENS (WELCOME, GOOGLE CHOOSER, LISTA DE AULAS) ====================
    function renderSharedAidtLoginScreen(onGoogleClickJs, wrongLoginMsg) {
      const badLoginToast = wrongLoginMsg || 'Utiliza el método de inicio de sesión recomendado.';
      return `
        <div class="grid grid-cols-1 lg:grid-cols-2 flex-1 min-h-full bg-white">
          <!-- Left Split (#F7F8FA): Exact Clone of aidt.app Welcome -->
          <div class="bg-[#F7F8FA] p-8 sm:p-12 flex flex-col justify-center items-center text-center space-y-6">
            <div class="space-y-2 max-w-sm">
              <div class="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">UN MUNDO POR DESCUBRIR</div>
              <h4 class="text-3xl sm:text-[34px] font-extrabold text-slate-900 leading-[1.15] tracking-tight">Aprender sin fronteras.<br>Crecer juntos</h4>
              <p class="text-xs sm:text-sm text-slate-500 pt-1">Juntos, en cada paso del camino.</p>
            </div>
            <div class="pt-4 pb-1 flex items-center justify-center w-full">
              <img id="aidtSimMascotsImg" src="${PLATFORM_MASCOTS_IMG}" alt="Mascotas AIDT" style="width:280px;height:196px;object-fit:contain;display:block;margin:0 auto;">
            </div>
          </div>

          <!-- Right Split (#FFFFFF): Exact Clone of "¡Comencemos!" -->
          <div class="p-8 sm:p-12 flex flex-col items-center justify-center bg-white">
            <div class="w-full max-w-[330px] space-y-4">
              <div class="w-9 h-9 rounded-xl bg-[#27272A] text-white mx-auto flex items-center justify-center shadow-sm"><svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z"/></svg></div>
              <div class="text-2xl font-extrabold text-slate-900 text-center tracking-tight">¡Comencemos!</div>

              <button type="button" onclick="clearSimMistakeToast(); ${onGoogleClickJs}" class="w-full py-2.5 px-4 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold flex items-center justify-center gap-2.5 shadow-2xs transition cursor-pointer">
                <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"/><path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"/></svg>
                <span>Iniciar sesión con <span class="notranslate">Google</span></span>
              </button>

              <div class="flex items-center gap-2 py-0.5">
                <div class="flex-1 h-px bg-slate-200"></div>
                <span class="text-[11px] text-slate-400">O continúa con</span>
                <div class="flex-1 h-px bg-slate-200"></div>
              </div>

              <div class="space-y-3" autocomplete="off">
                <div>
                  <label class="block text-[11px] font-semibold text-slate-700 mb-1">Correo electrónico <span class="text-rose-500">*</span></label>
                  <input type="text" name="aidt_sim_user_entry" value="" readonly onfocus="this.removeAttribute('readonly');" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Ingresa tu correo electrónico" class="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white focus:outline-none focus:border-slate-900">
                </div>
                <div>
                  <label class="block text-[11px] font-semibold text-slate-700 mb-1">Contraseña <span class="text-rose-500">*</span></label>
                  <input type="text" name="aidt_sim_secret_field" value="" readonly onfocus="this.removeAttribute('readonly'); const img=document.getElementById('aidtSimMascotsImg'); if(img) img.src=PLATFORM_MASCOTS_EYES_CLOSED_IMG;"
                         onclick="this.removeAttribute('readonly'); const img=document.getElementById('aidtSimMascotsImg'); if(img) img.src=PLATFORM_MASCOTS_EYES_CLOSED_IMG;"
                         oninput="const img=document.getElementById('aidtSimMascotsImg'); if(img) img.src=PLATFORM_MASCOTS_EYES_CLOSED_IMG;"
                         onblur="const img=document.getElementById('aidtSimMascotsImg'); if(img) img.src=PLATFORM_MASCOTS_IMG;"
                         autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" data-lpignore="true" data-form-type="other"
                         style="-webkit-text-security: disc;"
                         placeholder="Ingresa tu contraseña"
                         class="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white focus:outline-none focus:border-slate-900">
                </div>
                <button type="button" onclick="showSimMistakeToast('${badLoginToast.replace(/'/g, "\\'")}')" class="w-full py-2.5 rounded-lg bg-[#18181B] hover:bg-slate-800 text-white text-xs font-bold cursor-pointer">Iniciar sesión</button>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    function renderSharedGoogleAccountChooser(onAccountClickJs, wrongAccountMsg) {
      const badAccToast = wrongAccountMsg || 'Selecciona tu cuenta institucional registrada para continuar.';
      const userName = (currentUser && currentUser.name) ? currentUser.name : "Participante Institucional";
      const userEmail = (currentUser && currentUser.email) ? currentUser.email : "docente@institucion.edu.sv";
      const localPart = userEmail.includes("@") ? userEmail.split("@")[0] : "usuario";
      const personalGmail = `${localPart}@gmail.com`;
      const initial = userName.trim().charAt(0).toUpperCase();
      return `
        <div class="bg-[#F0F4F9] p-6 sm:p-12 flex-1 min-h-full flex items-center justify-center">
          <div class="bg-white rounded-[28px] border border-slate-200/90 shadow-sm max-w-2xl w-full p-8 sm:p-10 space-y-6">
            <div class="flex items-center gap-2 text-xs font-semibold text-slate-600 border-b border-slate-100 pb-4">
              <svg class="w-4 h-4" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"/><path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"/></svg>
              <span>Acceder con Google</span>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              <div class="md:col-span-5 space-y-2">
                <h4 class="text-2xl font-normal text-slate-900">Elige una cuenta</h4>
                <p class="text-xs text-slate-600">Ir a <span class="text-[#1A64FF] font-semibold">schoolpt.info</span></p>
              </div>
              <div class="md:col-span-7 divide-y divide-slate-200 border-b border-slate-200">
                <button type="button" onclick="clearSimMistakeToast(); ${onAccountClickJs}" class="w-full py-3.5 px-2 hover:bg-slate-50 flex items-center gap-3 text-left transition cursor-pointer">
                  <span class="w-8 h-8 rounded-full bg-purple-700 text-white font-bold text-xs flex items-center justify-center shrink-0">${initial}</span>
                  <div class="min-w-0">
                    <div class="text-xs font-semibold text-slate-900 truncate">${userName}</div>
                    <div class="text-[11px] text-slate-500 truncate">${userEmail}</div>
                  </div>
                </button>
                <button type="button" onclick="showSimMistakeToast('${badAccToast.replace(/'/g, "\\'")}')" class="w-full py-3.5 px-2 hover:bg-slate-50 flex items-center gap-3 text-left transition cursor-pointer">
                  <span class="w-8 h-8 rounded-full bg-slate-600 text-white font-bold text-xs flex items-center justify-center shrink-0">${initial}</span>
                  <div class="min-w-0">
                    <div class="text-xs font-semibold text-slate-900 truncate">${userName}</div>
                    <div class="text-[11px] text-slate-500 truncate">${personalGmail}</div>
                  </div>
                </button>
                <button type="button" onclick="showSimMistakeToast('${badAccToast.replace(/'/g, "\\'")}')" class="w-full py-3.5 px-2 hover:bg-slate-50 flex items-center gap-3 text-left text-xs font-semibold text-slate-700 cursor-pointer">
                  <span class="w-8 h-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center shrink-0"><i class="fa-regular fa-circle-user"></i></span>
                  <span>Usar otra cuenta</span>
                </button>
              </div>
            </div>
            <div class="flex items-center justify-between text-[11px] text-slate-500 pt-2">
              <span>Español (Latinoamérica) ▾</span>
              <div class="flex gap-4"><span>Ayuda</span><span>Privacidad</span><span>Condiciones</span></div>
            </div>
          </div>
        </div>
      `;
    }

    function logoutTeacherFromListaAulas() {
      m2SimState.profileMenuOpen = false;
      m2SimState.activeNav = 'hoy';
      const vp = document.getElementById('practiceStudioViewport');
      if (currentSelectedModuleId === 'M1') {
        m1SimStep = 3;
        renderM1PlatformSimulator(vp);
      } else if (currentSelectedModuleId === 'M2') {
        m2SimState.step = 1;
        renderM2NavigationSimulator(vp);
      } else if (currentSelectedModuleId === 'M3') {
        m3SimState.attendanceModalOpen = false;
        m3SimState.step = 1;
        m3SimState.activeNav = 'hoy';
        renderM3RealtimeAttendanceSimulator(vp);
      } else if (currentSelectedModuleId === 'M4') {
        m4SimState.step = 1;
        m4SimState.activeNav = 'hoy';
        renderM4ClassModeToolsSimulator(vp);
      } else if (currentSelectedModuleId === 'M5') {
        resetAllPracticeStatesForModule('M5');
        renderM5MonitoringMetricsSimulator(vp);
      } else if (currentSelectedModuleId === 'M6') {
        resetAllPracticeStatesForModule('M6');
        renderM6ClassFlowSimulator(vp);
      } else {
        m2SimState.step = 1;
        rerenderActiveClassroomSim();
      }
    }

    function renderSharedListaDeAulas(targetClassId, onTargetClickJs, wrongMsg) {
      const yr = m2SimState.classroomYear || '2026';
      const classes = yr === '2025' ? [
        { id: "5A-math", title: "5A Clase de Matemática", meta: "5 / - / - / A / Matemática / Clase", color: "bg-[#F43F5E]" },
        { id: "5A-lang", title: "5A Clase de Lenguaje", meta: "5 / - / - / A / Lenguaje / Clase", color: "bg-[#2563EB]" }
      ] : [
        { id: "6A-math", title: "6A Clase de Matemática", meta: "6 / - / - / A / Matemática / Clase", color: "bg-[#F43F5E]" },
        { id: "6A-lang", title: "6A Clase de Lenguaje", meta: "6 / - / - / A / Lenguaje / Clase", color: "bg-[#2563EB]" },
        { id: "2A-math", title: "2A Clase de Matemática", meta: "2 / - / - / A / Matemática / Clase", color: "bg-[#F43F5E]" },
        { id: "2A-lang", title: "2A Clase de Lenguaje", meta: "2 / - / - / A / Lenguaje / Clase", color: "bg-[#2563EB]" }
      ];
      return `
        <div onclick="if(m2SimState.profileMenuOpen){m2SimState.profileMenuOpen=false; rerenderActiveClassroomSim();}" class="bg-white flex-1 min-h-full flex flex-col">
          <!-- Top Breadcrumb Header matching Screenshot -->
          <div class="px-6 py-3 border-b border-slate-200/80 flex items-center justify-between text-xs sticky top-0 bg-white z-20">
            <div class="flex items-center gap-2">
              <span class="w-6 h-6 rounded-md bg-[#0B0F17] text-white flex items-center justify-center"><svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z"/></svg></span>
              <span class="font-extrabold text-slate-900">Escuela</span>
              <span class="text-slate-400">Gestión de Aula / <strong class="text-slate-800">Lista de Aula</strong></span>
            </div>
            ${renderM2ProfileAvatarMenu("logoutTeacherFromListaAulas()", "m2SimState.profileMenuOpen=!m2SimState.profileMenuOpen; rerenderActiveClassroomSim()")}
          </div>

          <!-- Centered Classroom Directory -->
          <div class="max-w-3xl w-full mx-auto px-6 py-6 space-y-4">
            <div class="flex items-end justify-between">
              <div class="space-y-1">
                <div class="text-xs font-semibold text-slate-500">${yr}</div>
                <h4 class="text-2xl font-extrabold text-slate-900 tracking-tight">${yr === '2025' ? 'mar, 2 de diciembre' : 'mié, 2 de diciembre'}</h4>
              </div>
              <div class="flex items-center justify-center shrink-0">
                <img src="${MODULE_MASCOT_ART_MAP.M1}" alt="Mascota AIDT" class="w-16 h-16 object-contain">
              </div>
            </div>

            <div class="flex items-center gap-6 border-b border-slate-200 text-xs font-bold">
              <span class="pb-2.5 border-b-2 border-slate-900 text-slate-900">Aulas con clases <span class="text-emerald-600 ml-0.5">${classes.length}</span></span>
              <span class="pb-2.5 text-slate-400">Todo ${classes.length}</span>
            </div>

            <div class="flex items-center gap-3">
              <select onchange="m2SimState.classroomYear=this.value; rerenderActiveClassroomSim()" class="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-800 bg-white cursor-pointer outline-none focus:border-[#2563EB]">
                <option value="2026" ${yr==='2026'?'selected':''}>2026</option>
                <option value="2025" ${yr==='2025'?'selected':''}>2025</option>
              </select>
              <i class="fa-solid fa-bars-staggered text-slate-400 text-xs"></i>
            </div>

            <div class="space-y-3">
              ${classes.map(c => {
                const isTarget = (targetClassId === 'ANY_6A' && (c.id === '6A-lang' || c.id === '6A-math')) || (c.id === targetClassId);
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
                    <button type="button" onclick="${isTarget ? `clearSimMistakeToast(); ${onTargetClickJs}` : `showSimMistakeToast('${wrongMsg.replace(/'/g, "\\'")}')`}"
                            class="px-4 py-2 rounded-xl border border-slate-300 hover:border-slate-900 hover:bg-slate-900 hover:text-white text-xs font-bold text-slate-800 transition shrink-0 cursor-pointer">
                      Ir al aula &nbsp;›
                    </button>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      `;
    }

    // =================================================================================================
    // PRÁCTICA M1: ACCESO E INICIO DE SESIÓN (CLON 100% FIEL AL PDF OFICIAL)
    // =================================================================================================
