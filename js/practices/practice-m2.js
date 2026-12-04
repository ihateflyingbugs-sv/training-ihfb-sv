function renderM2ProfileAvatarMenu(logoutActionJs, toggleActionJs) {
      const uName = (currentUser && currentUser.name) ? currentUser.name : "María López";
      const uEmail = (currentUser && currentUser.email) ? currentUser.email : "teacher@demo.aidt";
      const parts = uName.trim().split(/\s+/);
      const initials = parts.length >= 2
        ? (parts[0][0] + parts[1][0]).toLowerCase()
        : uName.trim().slice(0, 2).toLowerCase();

      return `
        <div class="relative shrink-0 z-[80]">
          <button type="button" onclick="event.stopPropagation(); ${toggleActionJs}" title="Cuenta docente / Cerrar sesión" class="flex items-center gap-1.5 cursor-pointer group focus:outline-none">
            <span class="w-8 h-8 rounded-full bg-[#3B5BDB] group-hover:bg-[#2B4ACB] text-white font-bold text-xs flex items-center justify-center shadow-2xs transition">${initials}</span>
            <i class="fa-solid fa-chevron-down text-[10px] text-slate-500 group-hover:text-slate-800 transition"></i>
          </button>
          ${m2SimState.profileMenuOpen ? `
            <div onclick="event.stopPropagation()" style="background-color:#FFFFFF;" class="absolute right-0 top-10 z-[95] w-64 rounded-2xl bg-white border border-slate-200/90 shadow-[0_14px_34px_rgba(15,23,42,0.22)] overflow-hidden text-left">
              <div class="px-4 py-3.5 space-y-0.5">
                <div class="text-sm font-bold text-slate-900 truncate">${uName}</div>
                <div class="text-xs text-slate-500 truncate">Profesor · ${uEmail}</div>
              </div>
              <div class="border-t border-slate-100">
                <button type="button" onclick="event.stopPropagation(); ${logoutActionJs}" class="w-full px-4 py-3 text-left text-xs sm:text-[13px] font-bold text-rose-600 hover:bg-rose-50 transition flex items-center gap-2 cursor-pointer">
                  <i class="fa-solid fa-right-from-bracket text-xs"></i>
                  <span>Cerrar sesión</span>
                </button>
              </div>
            </div>
          ` : ''}
        </div>
      `;
    }

    function getM2AttendanceRecords(dateStr) {
      if (!m2SimState.attendanceByDate[dateStr]) {
        m2SimState.attendanceByDate[dateStr] = [
          { id: 'hernandez', status: 'Asistencia', deviceIssue: false },
          { id: 'alvarado', status: 'Asistencia', deviceIssue: false },
          { id: 'bonilla', status: 'Asistencia', deviceIssue: false },
          { id: 'cruz', status: 'Asistencia', deviceIssue: false },
          { id: 'escobar', status: 'Asistencia', deviceIssue: false },
          { id: 'flores', status: 'Ausente', deviceIssue: false },
          { id: 'garcia', status: 'Asistencia', deviceIssue: false },
          { id: 'henriquez', status: 'Asistencia', deviceIssue: false },
          { id: 'iraheta', status: 'Asistencia', deviceIssue: false },
          { id: 'juarez', status: 'Asistencia', deviceIssue: false }
        ];
      }
      return m2SimState.attendanceByDate[dateStr];
    }

    function formatM2SpanishDate(dateStr) {
      const map = {
        '2026-11-29': 'dom, 29 de noviembre',
        '2026-11-28': 'sáb, 28 de noviembre',
        '2026-11-27': 'vie, 27 de noviembre',
        '2026-11-26': 'jue, 26 de noviembre',
        '2026-11-25': 'mié, 25 de noviembre',
        '2026-11-24': 'mar, 24 de noviembre',
        '2026-11-23': 'lun, 23 de noviembre'
      };
      if (map[dateStr]) return map[dateStr];
      const parts = dateStr.split('-');
      const day = parseInt(parts[2] || '29', 10);
      const dObj = new Date(2026, 10, day);
      const dias = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
      return `${dias[dObj.getDay()]}, ${day} de noviembre`;
    }

    let m2AudioTimerInterval = null;
    const M2_RECREO_AUDIO_TEXT = "En el recreo, cada grado juega en un lugar diferente. Primer grado juega con pelota en el Patio Central, usa los columpios y el tobogán en el Patio de Recreo, y ve una película en el Salón de Clases. Segundo grado juega al escondite, también usa los columpios y el tobogán, y juega juegos de mesa. Tercer grado juega fútbol, practica tiros libres en la Cancha de Básquet, y juega juegos de mesa. Cuarto grado juega fútbol, un partido corto en la cancha, y ve una película. Quinto grado juega un partido corto en la cancha, y juegos de mesa en el Salón de Clases.";

    function startM2AudioSpeechAtPct(startPct) {
      const clampedPct = Math.max(0, Math.min(100, startPct || 0));
      m2SimState.rtAudioProgressPct = clampedPct;
      if (m2AudioTimerInterval) {
        clearInterval(m2AudioTimerInterval);
        m2AudioTimerInterval = null;
      }
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const startIdx = Math.floor((clampedPct / 100) * M2_RECREO_AUDIO_TEXT.length);
        const sliceText = M2_RECREO_AUDIO_TEXT.slice(startIdx).trim() || M2_RECREO_AUDIO_TEXT;
        const speakNow = () => {
          const voices = window.speechSynthesis.getVoices() || [];
          const esVoices = voices.filter(v => (v.lang || '').toLowerCase().startsWith('es'));
          const preferredVoice =
            esVoices.find(v => /natural|online|sabina|dalia|helena|paulina|monica|laura|google español/i.test(v.name)) ||
            esVoices.find(v => /es-mx|es-us|es-es|es-419/i.test(v.lang)) ||
            esVoices[0] ||
            null;
          const utter = new SpeechSynthesisUtterance(sliceText);
          if (preferredVoice) {
            utter.voice = preferredVoice;
            utter.lang = preferredVoice.lang;
          } else {
            utter.lang = 'es-MX';
          }
          utter.rate = 0.94;
          utter.pitch = 1.04;
          utter.onend = () => {
            m2SimState.rtAudioPlaying = false;
            m2SimState.rtAudioProgressPct = 0;
            if (m2AudioTimerInterval) { clearInterval(m2AudioTimerInterval); m2AudioTimerInterval = null; }
            const vp = document.getElementById('practiceStudioViewport');
            if (vp) renderM2NavigationSimulator(vp);
          };
          m2SimState.rtAudioPlaying = true;
          m2AudioTimerInterval = setInterval(() => {
            if (!m2SimState.rtAudioPlaying) return;
            m2SimState.rtAudioProgressPct = Math.min(99, (m2SimState.rtAudioProgressPct || 0) + 2.8);
            const timeEl = document.getElementById('m2AudioTimeText');
            const rangeEl = document.getElementById('m2AudioSeekRange');
            const secs = Math.floor(((m2SimState.rtAudioProgressPct || 0) / 100) * 34);
            if (rangeEl) rangeEl.value = Math.round(m2SimState.rtAudioProgressPct);
            if (timeEl) timeEl.textContent = `0:${String(secs).padStart(2, '0')} / 0:34`;
          }, 900);
          renderM2NavigationSimulator(document.getElementById('practiceStudioViewport'));
          window.speechSynthesis.speak(utter);
        };
        if ((window.speechSynthesis.getVoices() || []).length === 0) {
          window.speechSynthesis.onvoiceschanged = () => {
            window.speechSynthesis.onvoiceschanged = null;
            speakNow();
          };
        } else {
          speakNow();
        }
      } else {
        m2SimState.rtAudioPlaying = true;
        renderM2NavigationSimulator(document.getElementById('practiceStudioViewport'));
      }
    }

    function playM2RecreosAudio() {
      if (m2SimState.rtAudioPlaying) {
        if ('speechSynthesis' in window) window.speechSynthesis.cancel();
        if (m2AudioTimerInterval) { clearInterval(m2AudioTimerInterval); m2AudioTimerInterval = null; }
        m2SimState.rtAudioPlaying = false;
        renderM2NavigationSimulator(document.getElementById('practiceStudioViewport'));
        return;
      }
      startM2AudioSpeechAtPct(m2SimState.rtAudioProgressPct >= 98 ? 0 : (m2SimState.rtAudioProgressPct || 0));
    }

    function seekM2RecreosAudio(newPct) {
      const target = Math.max(0, Math.min(100, Number(newPct) || 0));
      m2SimState.rtAudioProgressPct = target;
      if (m2SimState.rtAudioPlaying) {
        startM2AudioSpeechAtPct(target);
      } else {
        renderM2NavigationSimulator(document.getElementById('practiceStudioViewport'));
      }
    }

    function skipM2RecreosAudio(deltaPct) {
      seekM2RecreosAudio((m2SimState.rtAudioProgressPct || 0) + deltaPct);
    }

    function handleM2ClassCoverUpload(inputEl) {
      if (!inputEl || !inputEl.files || !inputEl.files[0]) return;
      const file = inputEl.files[0];
      const reader = new FileReader();
      reader.onload = (ev) => {
        m2SimState.classCoverPreviewDataUrl = ev.target.result || '';
        renderM2NavigationSimulator(document.getElementById('practiceStudioViewport'));
      };
      reader.readAsDataURL(file);
    }

    function formatM2FileBytes(bytes) {
      if (!bytes && bytes !== 0) return '';
      if (bytes < 1024) return bytes + ' B';
      if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
      return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
    }

    function handleM2RefFileUpload(inputEl, kind) {
      if (!inputEl || !inputEl.files || !inputEl.files[0]) return;
      const file = inputEl.files[0];
      m2SimState.rtRefDraftFileName = file.name;
      m2SimState.rtRefDraftFileSize = formatM2FileBytes(file.size);
      m2SimState.rtRefDraftFileType = kind || (file.type && file.type.startsWith('image/') ? 'image' : 'file');
      if (!m2SimState.rtRefDraftTitle.trim()) {
        m2SimState.rtRefDraftTitle = file.name.replace(/\.[^/.]+$/, '');
      }
      const reader = new FileReader();
      reader.onload = (ev) => {
        m2SimState.rtRefDraftDataUrl = ev.target.result || '';
        renderM2NavigationSimulator(document.getElementById('practiceStudioViewport'));
      };
      reader.readAsDataURL(file);
    }

    function triggerM2RefToast(typeKey) {
      m2SimState.rtRefToastType = typeKey;
      renderM2NavigationSimulator(document.getElementById('practiceStudioViewport'));
      setTimeout(() => {
        if (m2SimState.rtRefToastType === typeKey) {
          m2SimState.rtRefToastType = null;
          const vp = document.getElementById('practiceStudioViewport');
          if (vp) renderM2NavigationSimulator(vp);
        }
      }, 3600);
    }

    function saveM2ReferenceMaterial() {
      const title = (m2SimState.rtRefDraftTitle || '').trim();
      const hasFile = !!m2SimState.rtRefDraftFileName;
      const hasBody = !!(m2SimState.rtRefDraftBody || '').trim();
      if (!title || (!hasFile && !hasBody)) return;

      const uRole = (currentUser && currentUser.role) ? currentUser.role : 'Docente';
      const dateStamp = '29/11/2026';

      if (m2SimState.rtRefEditingId) {
        m2SimState.rtRefMaterialsList = (m2SimState.rtRefMaterialsList || []).map(it => {
          if (it.id !== m2SimState.rtRefEditingId) return it;
          return {
            ...it,
            title: title,
            body: (m2SimState.rtRefDraftBody || '').trim(),
            fileName: m2SimState.rtRefDraftFileName || it.fileName || '',
            fileSize: m2SimState.rtRefDraftFileSize || it.fileSize || '',
            fileType: m2SimState.rtRefDraftFileType || it.fileType || 'text',
            dataUrl: m2SimState.rtRefDraftDataUrl || it.dataUrl || ''
          };
        });
      } else {
        m2SimState.rtRefMaterialsList.unshift({
          id: 'ref_' + Date.now(),
          createdAt: Date.now(),
          authorRole: uRole,
          dateStr: dateStamp,
          title: title,
          body: (m2SimState.rtRefDraftBody || '').trim(),
          fileName: m2SimState.rtRefDraftFileName || '',
          fileSize: m2SimState.rtRefDraftFileSize || '',
          fileType: m2SimState.rtRefDraftFileType || 'text',
          dataUrl: m2SimState.rtRefDraftDataUrl || ''
        });
      }

      m2SimState.rtRefAddingMode = false;
      m2SimState.rtRefEditingId = null;
      m2SimState.rtRefDraftTitle = '';
      m2SimState.rtRefDraftBody = '';
      m2SimState.rtRefDraftFileName = '';
      m2SimState.rtRefDraftFileSize = '';
      m2SimState.rtRefDraftFileType = '';
      m2SimState.rtRefDraftDataUrl = '';
      triggerM2RefToast('saved');
    }

    function startEditM2ReferenceMaterial(refId) {
      const item = (m2SimState.rtRefMaterialsList || []).find(it => it.id === refId);
      if (!item) return;
      m2SimState.rtRefOpenMenuId = null;
      m2SimState.rtRefEditingId = item.id;
      m2SimState.rtRefAddingMode = true;
      m2SimState.rtRefDraftTitle = item.title || '';
      m2SimState.rtRefDraftBody = item.body || '';
      m2SimState.rtRefDraftFileName = item.fileName || '';
      m2SimState.rtRefDraftFileSize = item.fileSize || '';
      m2SimState.rtRefDraftFileType = item.fileType || '';
      m2SimState.rtRefDraftDataUrl = item.dataUrl || '';
      renderM2NavigationSimulator(document.getElementById('practiceStudioViewport'));
    }

    function confirmDeleteM2ReferenceMaterial() {
      const delId = m2SimState.rtRefDeleteConfirmId;
      if (!delId) return;
      m2SimState.rtRefMaterialsList = (m2SimState.rtRefMaterialsList || []).filter(item => item.id !== delId);
      m2SimState.rtRefDeleteConfirmId = null;
      m2SimState.rtRefOpenMenuId = null;
      triggerM2RefToast('deleted');
    }


    // Shared 100% Cloned Math Capacity Lessons ("Comparemos la capacidad de recipientes" T1..T9 & "Conozcamos el litro como unidad de medida" T1, T2, T5, T6, T14, T15)
    function renderMathBowlsSvg(count, type = 'bowl') {
      const items = [];
      for (let i = 0; i < count; i++) {
        if (type === 'bowl') {
          items.push(`<span class="inline-block w-3.5 h-2 rounded-b-full bg-slate-500 border-t border-slate-700 m-0.5"></span>`);
        } else if (type === 'glass') {
          items.push(`<span class="inline-block w-2 h-3 bg-sky-300 border border-sky-500 rounded-b-xs m-0.5 relative"><span class="block w-full h-1.5 bg-sky-500/60 mt-1"></span></span>`);
        } else if (type === 'barrel') {
          items.push(`<span class="inline-block w-2.5 h-3.5 rounded-xs bg-teal-600 border border-teal-800 m-0.5"></span>`);
        } else if (type === 'pitcher') {
          items.push(`<span class="inline-block w-2.5 h-3 rounded-xs bg-teal-500 border border-teal-700 m-0.5"></span>`);
        } else if (type === 'cup') {
          items.push(`<span class="inline-block w-2.5 h-2.5 rounded-b-md bg-amber-400 border border-amber-600 m-0.5"></span>`);
        } else if (type === 'bottle') {
          items.push(`<span class="inline-block w-2.5 h-5 rounded-t-sm bg-sky-100 border border-sky-500 m-0.5 relative"><span class="block w-1.5 h-1 bg-sky-600 mx-auto -mt-1"></span></span>`);
        } else if (type === 'liter1') {
          items.push(`<span class="inline-flex items-center justify-center w-4 h-5 rounded-t-sm bg-sky-100 border border-sky-600 m-0.5 text-[7px] font-extrabold text-sky-900">1L</span>`);
        }
      }
      return `<div class="inline-flex flex-wrap items-center justify-center max-w-[165px] px-2.5 py-1.5 rounded-xl border border-slate-400 bg-white relative">${items.join('')}<span class="w-2 h-2 bg-white border-r border-b border-slate-400 rotate-45 absolute -bottom-1 left-1/2 -translate-x-1/2"></span></div>`;
    }

    function renderMathObjectIllustration(kind) {
      if (kind === 'thermos') return `<div class="w-11 h-20 mx-auto rounded-t-xl rounded-b-md bg-[#2563EB] relative shadow-xs flex flex-col justify-end"><div class="w-5 h-2 bg-blue-900 mx-auto -mt-2 rounded-t"></div><div class="h-4 bg-sky-300/80 m-1.5 rounded-xs"></div></div>`;
      if (kind === 'tub') return `<div class="w-20 h-12 mx-auto mt-6 rounded-b-2xl bg-[#67C6D9] relative shadow-xs"><div class="w-1.5 h-6 bg-teal-500 absolute -top-6 left-4 rounded-t"></div><div class="w-4 h-1.5 bg-teal-500 absolute -top-6 left-4"></div><div class="w-3 h-2 bg-amber-400 rounded-full absolute -top-5 left-7"></div></div>`;
      if (kind === 'yellow_pot') return `<div class="w-16 h-12 mx-auto mt-6 rounded-b-2xl bg-[#D9E86C] relative shadow-xs"><span class="w-2.5 h-1.5 bg-amber-600 rounded-full absolute top-2 -left-2"></span><span class="w-2.5 h-1.5 bg-amber-600 rounded-full absolute top-2 -right-2"></span></div>`;
      if (kind === 'gray_pot') return `<div class="w-16 h-14 mx-auto mt-4 rounded-b-2xl bg-[#8FA1A6] relative shadow-xs"><div class="w-18 h-1.5 bg-slate-600 -mx-1 rounded-full"></div><span class="w-2.5 h-1.5 bg-slate-600 rounded-full absolute top-3 -left-2"></span><span class="w-2.5 h-1.5 bg-slate-600 rounded-full absolute top-3 -right-2"></span></div>`;
      if (kind === 'tank_truck') return `<div class="flex items-end justify-center gap-0.5 mt-6"><div class="w-6 h-8 bg-[#3B82F6] rounded-tl-md"></div><div class="w-16 h-10 bg-slate-200 border border-slate-300 rounded-xl flex items-center justify-center"><span class="w-3 h-4 rounded-full bg-[#3B82F6]"></span></div></div>`;
      if (kind === 'pool') return `<div class="w-20 h-12 mx-auto mt-6 rounded-b-xl bg-[#10B981] border-t-4 border-teal-700 relative"></div>`;
      if (kind === 'white_jug') return `<div class="w-12 h-20 mx-auto rounded-t-xl rounded-b-md bg-slate-100 border border-slate-300 relative"><div class="w-5 h-2 bg-lime-500 mx-auto -mt-2 rounded-t"></div></div>`;
      if (kind === 'orange_bucket') return `<div class="w-14 h-14 mx-auto mt-4 rounded-b-xl bg-[#F97316] border-t-4 border-amber-300 relative"></div>`;
      if (kind === 'red_kettle') return `<div class="w-14 h-14 mx-auto mt-4 rounded-full bg-[#EF4444] relative"><div class="w-8 h-3 border-2 border-slate-700 rounded-t-full mx-auto -mt-3"></div></div>`;
      if (kind === 'blue_bottle') return `<div class="w-9 h-20 mx-auto rounded-t-lg rounded-b-md bg-[#3B82F6] relative"><div class="w-4 h-2 bg-sky-200 mx-auto -mt-2 rounded-t"></div></div>`;
      if (kind === 'orange_basin') return `<div class="w-20 h-10 mx-auto mt-6 rounded-b-2xl bg-[#F97316] border-t-4 border-amber-500"></div>`;
      if (kind === 'red_pan') return `<div class="w-14 h-10 mx-auto mt-6 rounded-b-xl bg-[#EF4444] relative"><div class="w-8 h-1.5 bg-amber-500 absolute top-1 -left-7 rounded-full"></div></div>`;
      if (kind === 'two_jugs') return `<div class="flex items-center justify-center gap-2 mt-2"><div class="w-9 h-16 rounded-t-lg bg-slate-700 flex items-center justify-center"><span class="w-4 h-4 rounded-full bg-purple-500 text-[6px] text-white flex items-center justify-center font-bold">FULL</span></div><div class="w-9 h-16 rounded-t-lg bg-amber-400 flex items-center justify-center"><span class="w-4 h-4 rounded-full bg-purple-600 text-[6px] text-white flex items-center justify-center font-bold">FULL</span></div></div>`;
      return `<div class="w-12 h-16 mx-auto rounded-xl bg-blue-500"></div>`;
    }

    function renderMathCapacitySlideHTML(lessonNum, slideIdx, isStudentInteractive = false, stuSelectedOpt = null, stuShowResult = false, onSelectJs = '', isTeacherInspectingStudent = false, inspectedStuName = '') {
      if (lessonNum === 2) {
        // Lesson (2) 2.8.2.2 Conozcamos el litro como unidad de medida (T1, T2, T5, T6, T14, T15)
        const l2Slides = {
          1: { q: "Observa y elige la capacidad del recipiente.", bowls: renderMathBowlsSvg(7, 'bottle'), obj: renderMathObjectIllustration('orange_basin'), val: "7", unit: "botellas", exp: "El recipiente se llena con 7 botellas.<br>Por lo tanto, su capacidad es de 7 botellas." },
          2: { q: "Observa y elige la capacidad del recipiente.", bowls: renderMathBowlsSvg(3, 'bottle'), obj: renderMathObjectIllustration('red_pan'), val: "3", unit: "botellas", exp: "El recipiente se llena con 3 botellas.<br>Por lo tanto, su capacidad es de 3 botellas." },
          3: { q: "Observa el recipiente y une con su capacidad correcta.", isMatch: true, bowls: renderMathBowlsSvg(8, 'liter1'), obj: renderMathObjectIllustration('orange_bucket'), opts: ["8 l", "9 l", "10 l", "11 l"], correct: 0, exp: "El recipiente se llena con 8 litros.<br>Por lo tanto, su capacidad es de 8 litros." },
          4: { q: "Observa y escribe la capacidad del recipiente.", bowls: renderMathBowlsSvg(2, 'liter1'), obj: renderMathObjectIllustration('white_jug'), val: "2", unit: "l", exp: "El recipiente se llena con 2 litros.<br>Por lo tanto, su capacidad es de 2 litros." },
          5: { q: "Escribe la capacidad que tiene el recipiente dado.", banner: "3 veces 1", obj: renderMathObjectIllustration('thermos'), val: "3", unit: "litros", exp: "3 veces 1 litro son 3 litros." },
          6: { q: "Escribe la capacidad que tiene el recipiente dado.", banner: "18 veces 1", obj: renderMathObjectIllustration('two_jugs'), val: "18", unit: "litros", exp: "18 veces 1 litro son 18 litros." }
        };
        const s = l2Slides[slideIdx] || l2Slides[1];
        if (s.isMatch) {
          return `
            <div class="space-y-3">
              <div class="text-xs sm:text-sm font-extrabold text-slate-900">${s.q}</div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                <div class="p-4 rounded-2xl border border-slate-200 bg-white text-center space-y-3">
                  ${s.bowls}
                  ${s.obj}
                </div>
                <div class="space-y-2 text-xs">
                  ${s.opts.map((o, idx) => `
                    <div class="p-2.5 rounded-xl border ${idx===0 ? 'border-[#16A34A] bg-[#ECFDF5]/60 font-extrabold text-slate-900' : 'border-slate-200 bg-white text-slate-700'} flex items-center gap-2.5">
                      <span class="w-2.5 h-2.5 rounded-full ${idx===0 ? 'bg-[#16A34A]' : 'border border-slate-400'}"></span>
                      <span>${o}</span>
                    </div>
                  `).join('')}
                </div>
              </div>
              <div class="p-3 rounded-xl bg-[#ECFDF5]/70 border border-[#A7F3D0] text-[11px] text-slate-700 leading-relaxed">
                <strong class="text-slate-900 block mb-0.5">Explicación</strong>
                ${s.exp}
              </div>
            </div>
          `;
        }
        return `
          <div class="space-y-3">
            <div class="text-xs sm:text-sm font-extrabold text-slate-900">${s.q}</div>
            <div class="py-2 text-center space-y-3">
              ${s.banner ? `<div class="inline-block px-6 py-1.5 rounded-lg bg-[#22B8CF] text-slate-900 font-extrabold text-sm shadow-2xs">${s.banner}</div>` : s.bowls}
              ${s.obj}
            </div>
            <div class="p-3 rounded-xl border border-slate-200 bg-[#F9FAFB] flex items-center justify-center gap-2 text-xs">
              <span class="px-6 py-1.5 rounded-lg bg-white border border-slate-300 font-extrabold text-slate-900">${s.val}</span>
              <span class="font-semibold text-slate-700">${s.unit}</span>
            </div>
            <div class="p-3 rounded-xl bg-[#ECFDF5]/70 border border-[#A7F3D0] text-[11px] text-slate-700 leading-relaxed">
              <strong class="text-slate-900 block mb-0.5">Explicación</strong>
              ${s.exp}
            </div>
          </div>
        `;
      }

      // Lesson (1) 2.8.2.1 Comparemos la capacidad de recipientes (T1..T9)
      const tSlides = {
        1: { mode: 'choice', q: "Elige el objeto que tiene mayor capacidad.", bA: renderMathBowlsSvg(9, 'bowl'), oA: renderMathObjectIllustration('thermos'), bB: renderMathBowlsSvg(11, 'bowl'), oB: renderMathObjectIllustration('tub'), correct: 'B', exp: "Ⓐ : 9 huacales<br>Ⓑ : 11 huacales<br>Por lo tanto, Ⓑ tiene mayor capacidad." },
        2: { mode: 'choice', q: "Elige el objeto que tiene mayor capacidad.", bA: renderMathBowlsSvg(14, 'glass'), oA: renderMathObjectIllustration('yellow_pot'), bB: renderMathBowlsSvg(9, 'glass'), oB: renderMathObjectIllustration('gray_pot'), correct: 'A', exp: "Ⓐ : 14 vasos<br>Ⓑ : 9 vasos<br>Por lo tanto, Ⓐ tiene mayor capacidad." },
        3: { mode: 'input', q: "Escribe la capacidad de los objetos dados. Después, escribe cuál tiene mayor capacidad entre las opciones A o B. (Escribe con letras mayúsculas del alfabeto.)", bA: renderMathBowlsSvg(24, 'barrel'), oA: renderMathObjectIllustration('tank_truck'), bB: renderMathBowlsSvg(17, 'barrel'), oB: renderMathObjectIllustration('pool'), vA: '24', vB: '17', unit: 'barriles', correct: 'A', exp: "Ⓐ : 24 barriles<br>Ⓑ : 17 barriles<br>Por lo tanto, Ⓐ tiene mayor capacidad." },
        4: { mode: 'input', q: "Escribe la capacidad de los objetos dados. Después, escribe cuál tiene mayor capacidad entre las opciones A o B. (Escribe con letras mayúsculas del alfabeto.)", bA: renderMathBowlsSvg(21, 'pitcher'), oA: renderMathObjectIllustration('blue_bottle'), bB: renderMathBowlsSvg(24, 'pitcher'), oB: renderMathObjectIllustration('white_jug'), vA: '21', vB: '24', unit: 'picheles', correct: 'B', exp: "Ⓐ : 21 picheles<br>Ⓑ : 24 picheles<br>Por lo tanto, Ⓑ tiene mayor capacidad." },
        5: { mode: 'choice', q: "Elige el objeto que tiene mayor capacidad.", bA: renderMathBowlsSvg(6, 'glass'), oA: renderMathObjectIllustration('orange_bucket'), bB: renderMathBowlsSvg(8, 'glass'), oB: renderMathObjectIllustration('gray_pot'), correct: 'B', exp: "Ⓐ : 6 vasos<br>Ⓑ : 8 vasos<br>Por lo tanto, Ⓑ tiene mayor capacidad." },
        6: { mode: 'choice', q: "Elige el objeto que tiene mayor capacidad.", bA: renderMathBowlsSvg(12, 'pitcher'), oA: renderMathObjectIllustration('tub'), bB: renderMathBowlsSvg(7, 'pitcher'), oB: renderMathObjectIllustration('orange_bucket'), correct: 'A', exp: "Ⓐ : 12 picheles<br>Ⓑ : 7 picheles<br>Por lo tanto, Ⓐ tiene mayor capacidad." },
        7: { mode: 'input', q: "Escribe la capacidad de los objetos dados. Después, escribe cuál tiene mayor capacidad entre las opciones A o B. (Escribe con letras mayúsculas del alfabeto.)", bA: renderMathBowlsSvg(15, 'bowl'), oA: renderMathObjectIllustration('thermos'), bB: renderMathBowlsSvg(19, 'bowl'), oB: renderMathObjectIllustration('pool'), vA: '15', vB: '19', unit: 'huacales', correct: 'B', exp: "Ⓐ : 15 huacales<br>Ⓑ : 19 huacales<br>Por lo tanto, Ⓑ tiene mayor capacidad." },
        8: { mode: 'choice', q: "Elige el objeto que tiene mayor capacidad.", bA: renderMathBowlsSvg(5, 'cup'), oA: renderMathObjectIllustration('red_kettle'), bB: renderMathBowlsSvg(3, 'cup'), oB: renderMathObjectIllustration('blue_bottle'), correct: 'A', exp: "Ⓐ : 5 tazas<br>Ⓑ : 3 tazas<br>Por lo tanto, Ⓐ tiene mayor capacidad." },
        9: { mode: 'input', q: "Escribe la capacidad de los objetos dados. Después, escribe cuál tiene mayor capacidad entre las opciones A o B. (Escribe con letras mayúsculas del alfabeto.)", bA: renderMathBowlsSvg(30, 'pitcher'), oA: renderMathObjectIllustration('tank_truck'), bB: renderMathBowlsSvg(18, 'pitcher'), oB: renderMathObjectIllustration('white_jug'), vA: '30', vB: '18', unit: 'picheles', correct: 'A', exp: "Ⓐ : 30 picheles<br>Ⓑ : 18 picheles<br>Por lo tanto, Ⓐ tiene mayor capacidad." }
      };
      const item = tSlides[slideIdx] || tSlides[1];

      const visualCompare = `
        <div class="grid grid-cols-2 gap-4 items-end text-center py-2">
          <div class="space-y-2">
            ${item.bA}
            ${item.oA}
            <div class="w-6 h-6 rounded-full border-2 border-slate-800 mx-auto text-xs font-extrabold flex items-center justify-center">A</div>
          </div>
          <div class="space-y-2">
            ${item.bB}
            ${item.oB}
            <div class="w-6 h-6 rounded-full border-2 border-slate-800 mx-auto text-xs font-extrabold flex items-center justify-center">B</div>
          </div>
        </div>
      `;

      if (item.mode === 'input') {
        const isStuWrongInput = isTeacherInspectingStudent && stuSelectedOpt && stuSelectedOpt !== item.correct;
        return `
          <div class="space-y-3">
            ${isStuWrongInput ? `
              <div>
                <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#DC2626] text-white text-[11px] font-extrabold">
                  <i class="fa-solid fa-xmark"></i> Incorrecto (${inspectedStuName.split(',')[0]})
                </span>
              </div>
            ` : ''}
            <div class="text-xs sm:text-sm font-extrabold text-slate-900 leading-snug">${item.q}</div>
            ${visualCompare}
            <div class="p-3 rounded-xl border ${isStuWrongInput ? 'border-rose-300 bg-rose-50/40' : 'border-slate-200 bg-[#F9FAFB]'} space-y-2 text-xs text-center">
              <div class="flex items-center justify-center gap-2"><span class="font-bold">Ⓐ :</span><span class="px-4 py-1 rounded bg-white border border-slate-300 font-bold">${isStudentInteractive && !stuShowResult ? (stuSelectedOpt || '') : item.vA}</span><span>${item.unit}</span></div>
              <div class="flex items-center justify-center gap-2"><span class="font-bold">Ⓑ :</span><span class="px-4 py-1 rounded bg-white border border-slate-300 font-bold">${isStudentInteractive && !stuShowResult ? (stuSelectedOpt || '') : item.vB}</span><span>${item.unit}</span></div>
              <div class="flex items-center justify-center gap-2 pt-1 flex-wrap">
                <span>Escribe el que tiene más capacidad (A o B):</span>
                ${isStudentInteractive
                  ? `<button type="button" onclick="${onSelectJs}('${item.correct}')" class="px-4 py-1 rounded bg-white border border-slate-400 font-extrabold cursor-pointer">${stuSelectedOpt || 'Elegir ' + item.correct}</button>`
                  : (isStuWrongInput
                      ? `<span class="px-3 py-1 rounded bg-[#FEE2E2] border border-[#EF4444] text-[#B91C1C] font-extrabold">× ${stuSelectedOpt}</span> <span class="px-2.5 py-1 rounded bg-[#DCFCE7] border border-[#22C55E] text-[#15803D] font-bold">Correcta: ${item.correct}</span>`
                      : `<span class="px-4 py-1 rounded bg-white border border-slate-300 font-extrabold">${item.correct}</span>`)}
              </div>
            </div>
            ${(!isStudentInteractive || stuShowResult) ? `
              <div class="p-3 rounded-xl bg-[#ECFDF5]/70 border border-[#A7F3D0] text-[11px] text-slate-700 leading-relaxed">
                <strong class="text-slate-900 block mb-0.5">Explicación</strong>
                ${item.exp}
              </div>
            ` : ''}
          </div>
        `;
      }

      return `
        <div class="space-y-3">
          <div class="text-xs sm:text-sm font-extrabold text-slate-900">${item.q}</div>
          ${visualCompare}
          <div class="space-y-2 text-xs">
            ${['A', 'B'].map(opt => {
              const isCorr = opt === item.correct;
              const isPicked = stuSelectedOpt === opt;
              let cls = "border-slate-200 bg-white text-slate-800";
              let tag = "";
              if (!isStudentInteractive || stuShowResult) {
                if (isCorr) {
                  cls = "border-[#22C55E] bg-[#ECFDF5]/70 font-bold text-slate-900";
                  tag = `<span class="px-2.5 py-0.5 rounded bg-[#DCFCE7] text-[#15803D] text-[10.5px] font-bold">Respuesta correcta</span>`;
                } else if (isPicked && !isCorr) {
                  cls = "border-[#EF4444] bg-[#FEF2F2] font-bold text-slate-900";
                  tag = `<span class="px-2.5 py-0.5 rounded bg-[#FEE2E2] text-[#B91C1C] text-[10.5px] font-bold">Incorrecto</span>`;
                }
              } else if (isPicked) {
                cls = "border-[#2563EB] bg-blue-50/70 font-bold text-[#2563EB]";
              }
              return `
                <div ${isStudentInteractive ? `onclick="${onSelectJs}('${opt}')"` : ''}
                     class="px-3.5 py-2.5 rounded-xl border ${cls} flex items-center justify-between ${isStudentInteractive ? 'cursor-pointer hover:border-[#2563EB]' : ''}">
                  <span class="w-5 h-5 rounded-full border border-slate-500 text-[10.5px] font-bold flex items-center justify-center">${opt}</span>
                  ${tag}
                </div>
              `;
            }).join('')}
          </div>
          ${(!isStudentInteractive || stuShowResult) ? `
            <div class="p-3 rounded-xl bg-[#ECFDF5]/70 border border-[#A7F3D0] text-[11px] text-slate-700 leading-relaxed">
              <strong class="text-slate-900 block mb-0.5">Explicación</strong>
              ${item.exp}
            </div>
          ` : ''}
        </div>
      `;
    }

    // Shared 100% faithful 3-Column "Clase regular en tiempo real" builder
    function rerenderActiveClassroomSim() {
      const vp = document.getElementById('practiceStudioViewport');
      if (!vp) return;
      if (currentSelectedModuleId === 'M1') {
        renderM1PlatformSimulator(vp);
      } else if (currentSelectedModuleId === 'M3') {
        renderM3RealtimeAttendanceSimulator(vp);
      } else if (currentSelectedModuleId === 'M4') {
        renderM4ClassModeToolsSimulator(vp);
      } else if (currentSelectedModuleId === 'M5') {
        renderM5MonitoringMetricsSimulator(vp);
      } else if (currentSelectedModuleId === 'M6') {
        renderM6ClassFlowSimulator(vp);
      } else {
        renderM2NavigationSimulator(vp);
      }
    }

    function renderM2RealtimeClassroomWorkspace() {
      const isMathClass = (m2SimState.activeClassId === '6A-math' || m2SimState.activeClassId === '2A-math' || m2SimState.activeClassId === '5A-math');
      const rtGradeNum = (m2SimState.activeClassId || '').startsWith('5A') ? '5' : ((m2SimState.activeClassId || '').startsWith('2A') ? '2' : '6');
      const allLessonsCatalog = isMathClass ? [
        { num: 1, title: "(1) 2.8.2.1 Comparemos la capacidad de recipientes", unit: "Repaso", visKey: "u1l1" },
        { num: 2, title: "(2) 2.8.2.2 Conozcamos el litro como unidad de medida", unit: "Repaso", visKey: "u1l2" },
        { num: 3, title: "(3) 2.9.1.1 El tiempo", unit: "Repaso", visKey: "u2l1" },
        { num: 4, title: "(4) 2.9.1.2 La hora", unit: "Repaso", visKey: "u2l2" }
      ] : [
        { num: 1, title: "(1) Construcción - Producto: Un texto instructivo", unit: "Repaso", visKey: "u1l1" },
        { num: 2, title: "(2) Las tablas de doble entrada", unit: "Repaso", visKey: "u1l2" },
        { num: 3, title: "(1) Lectura - Personajes y ambiente", unit: "Unidad 2. El mundo de la novela", visKey: "u2l1" },
        { num: 4, title: "(2) Lectura - Narrador y punto de vista", unit: "Unidad 2. El mundo de la novela", visKey: "u2l2" }
      ];

      // Only lessons marked "En público" are visible in "Clase regular en tiempo real"!
      const publicLessons = allLessonsCatalog.filter(l => (m2SimState.lessonVisibility[l.visKey] || "En público") === "En público");

      // Exact Drawer Overlay when clicking "Lista de clases: X / Y" (image_1befec.png)
      const renderDrawerConfigMenu = (key, fnName) => {
        if (m2SimState.rtDrawerConfigDropdown !== key) return '';
        return `
          <div onclick="event.stopPropagation()" style="background-color:#FFFFFF;" class="absolute left-0 top-6 z-50 w-40 bg-white rounded-xl border border-slate-200 shadow-xl py-1.5 text-xs">
            <button type="button" onclick="${fnName}('En público'); m2SimState.rtDrawerConfigDropdown=null; rerenderActiveClassroomSim()"
                    class="w-full px-3 py-1.5 text-left hover:bg-emerald-50 font-semibold text-[#059669] flex items-center gap-2 cursor-pointer">
              <i class="fa-solid fa-lock-open text-[10px]"></i><span>En público</span>
            </button>
            <button type="button" onclick="${fnName}('En privado'); m2SimState.rtDrawerConfigDropdown=null; rerenderActiveClassroomSim()"
                    class="w-full px-3 py-1.5 text-left hover:bg-slate-100 font-semibold text-slate-600 flex items-center gap-2 cursor-pointer">
              <i class="fa-solid fa-lock text-[10px]"></i><span>En privado</span>
            </button>
          </div>
        `;
      };

      const renderDrawerLessonItem = (lObj) => {
        const isPub = (m2SimState.lessonVisibility[lObj.visKey] || "En público") === "En público";
        return `
          <div onclick="${isPub ? `m2SimState.realtimeLessonNum=${lObj.num}; m2SimState.realtimeSlideIdx=1; m2SimState.rtLessonDrawerOpen=false; m2SimState.rtDrawerConfigDropdown=null; rerenderActiveClassroomSim()` : `showSimMistakeToast('Esta clase está En privado. Cámbiala a En público para visualizarla en Clase regular en tiempo real.')`}"
               class="p-3 rounded-xl border ${isPub ? 'border-slate-200/90 bg-white hover:border-[#2563EB] cursor-pointer' : 'border-slate-200/60 bg-slate-50/80 opacity-75 cursor-not-allowed'} space-y-2 text-xs transition">
            <div class="flex items-center gap-2 relative">
              <span class="w-4 h-4 rounded ${isPub ? 'bg-purple-100 text-purple-600' : 'bg-slate-200 text-slate-500'} flex items-center justify-center text-[9px] shrink-0">
                <i class="fa-solid fa-cube"></i>
              </span>
              <button type="button" onclick="event.stopPropagation(); if(currentSelectedModuleId==='M3' && '${lObj.visKey}'!=='u1l2'){showSimMistakeToast('Cambia únicamente la configuración de visualización de la Clase 2 «(2) 2.8.2.2 Conozcamos el litro como unidad de medida» para que sea visible.'); return;} if(currentSelectedModuleId==='M2' && '${lObj.visKey}'!=='u1l1'){showSimMistakeToast('Cambia únicamente a «En público» la lección «(1) Construcción - Producto: Un texto instructivo».'); return;} m2SimState.rtDrawerConfigDropdown=(m2SimState.rtDrawerConfigDropdown==='${lObj.visKey}' ? null : '${lObj.visKey}'); rerenderActiveClassroomSim()"
                      class="px-2 py-0.5 rounded-full text-[10px] font-bold inline-flex items-center gap-1 cursor-pointer ${isPub ? 'bg-[#ECFDF5] text-[#059669]' : 'bg-slate-200 text-slate-600'}">
                <i class="fa-solid ${isPub ? 'fa-lock-open' : 'fa-lock'} text-[8.5px]"></i>
                <span>${isPub ? 'En público' : 'En privado'}</span>
                <i class="fa-solid fa-caret-down text-[8px]"></i>
              </button>
              ${m2SimState.rtDrawerConfigDropdown === lObj.visKey ? `
                <div onclick="event.stopPropagation()" style="background-color:#FFFFFF;" class="absolute left-0 top-6 z-50 w-36 bg-white rounded-xl border border-slate-200 shadow-xl py-1 text-xs">
                  <button type="button" onclick="setM2LessonVisibility('${lObj.visKey}', 'En público'); m2SimState.rtDrawerConfigDropdown=null;" class="w-full px-3 py-1.5 text-left hover:bg-emerald-50 font-semibold text-[#059669] flex items-center gap-1.5 cursor-pointer"><i class="fa-solid fa-lock-open text-[9px]"></i>En público</button>
                  <button type="button" onclick="setM2LessonVisibility('${lObj.visKey}', 'En privado'); m2SimState.rtDrawerConfigDropdown=null;" class="w-full px-3 py-1.5 text-left hover:bg-slate-100 font-semibold text-slate-600 flex items-center gap-1.5 cursor-pointer"><i class="fa-solid fa-lock text-[9px]"></i>En privado</button>
                </div>
              ` : ''}
            </div>
            <div class="font-bold ${isPub ? 'text-slate-900 hover:text-[#2563EB]' : 'text-slate-500'} text-xs leading-snug whitespace-normal">${lObj.title}</div>
          </div>
        `;
      };

      const lessonDrawerModalHTML = m2SimState.rtLessonDrawerOpen ? `
        <div onclick="m2SimState.rtLessonDrawerOpen=false; m2SimState.rtDrawerConfigDropdown=null; rerenderActiveClassroomSim()"
             class="absolute inset-0 bg-slate-950/35 z-50 flex items-stretch justify-start overflow-hidden">
          <div onclick="event.stopPropagation(); if(m2SimState.rtDrawerConfigDropdown){m2SimState.rtDrawerConfigDropdown=null; rerenderActiveClassroomSim();}"
               style="background-color:#FFFFFF;" class="${m2SimState.rtDrawerJustOpened ? 'aidt-drawer-slide-in' : ''} w-[305px] max-w-[85%] h-full bg-white border-r border-slate-200 shadow-2xl p-4 flex flex-col overflow-hidden">
            <div class="flex items-start justify-between gap-2 pb-3.5 shrink-0">
              <div>
                <div class="text-[10.5px] font-medium text-slate-400">Lista de clases</div>
                <h4 class="text-sm sm:text-[15px] font-extrabold text-slate-900 mt-0.5">${isMathClass ? `Clase de Matemática ${rtGradeNum}° grado` : `Clase de Lenguaje ${rtGradeNum}° grado`}</h4>
              </div>
              <button type="button" onclick="m2SimState.rtLessonDrawerOpen=false; m2SimState.rtDrawerConfigDropdown=null; rerenderActiveClassroomSim()"
                      class="w-6 h-6 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-800 flex items-center justify-center text-sm cursor-pointer">×</button>
            </div>

            <div class="flex-1 overflow-y-auto custom-scroll space-y-2.5 pr-0.5">
              <!-- Card 01: Repaso -->
              <div class="rounded-2xl border border-slate-200/90 bg-white p-3.5 space-y-2.5">
                <div class="flex items-center justify-between gap-2">
                  <div class="space-y-1">
                    <div class="flex items-center gap-2 text-[10.5px] text-slate-500 relative">
                      <span class="flex items-center gap-1 font-medium"><i class="fa-solid fa-book-open text-slate-400"></i>01</span>
                      <button type="button" onclick="event.stopPropagation(); m2SimState.rtDrawerConfigDropdown=(m2SimState.rtDrawerConfigDropdown==='d_unit1' ? null : 'd_unit1'); rerenderActiveClassroomSim()"
                              class="font-semibold text-slate-700 hover:text-slate-950 flex items-center gap-1 cursor-pointer">
                        <span>Cambiar configuración</span>
                        <i class="fa-solid fa-caret-down text-[9.5px] text-slate-500"></i>
                      </button>
                      ${renderDrawerConfigMenu('d_unit1', 'setM2Unit1Visibility')}
                    </div>
                    <div onclick="m2SimState.rtDrawerUnit1Open=!m2SimState.rtDrawerUnit1Open; rerenderActiveClassroomSim()"
                         class="text-xs sm:text-[13.5px] font-extrabold text-slate-900 cursor-pointer">Repaso</div>
                  </div>
                  <button type="button" onclick="m2SimState.rtDrawerUnit1Open=!m2SimState.rtDrawerUnit1Open; rerenderActiveClassroomSim()"
                          class="w-6 h-6 rounded-lg hover:bg-slate-100 text-slate-500 flex items-center justify-center cursor-pointer">
                    <i class="fa-solid fa-chevron-${m2SimState.rtDrawerUnit1Open ? 'up' : 'down'} text-[11px]"></i>
                  </button>
                </div>
                ${m2SimState.rtDrawerUnit1Open ? `
                  <div class="space-y-2 pt-1.5 border-t border-slate-100">
                    ${renderDrawerLessonItem(allLessonsCatalog[0])}
                    ${renderDrawerLessonItem(allLessonsCatalog[1])}
                  </div>
                ` : ''}
              </div>

              <!-- Card 02: Unidad 2. El mundo de la novela -->
              <div class="rounded-2xl border border-slate-200/90 bg-white p-3.5 space-y-2.5">
                <div class="flex items-center justify-between gap-2">
                  <div class="space-y-1">
                    <div class="flex items-center gap-2 text-[10.5px] text-slate-500 relative">
                      <span class="flex items-center gap-1 font-medium"><i class="fa-solid fa-book-open text-slate-400"></i>02</span>
                      <button type="button" onclick="event.stopPropagation(); m2SimState.rtDrawerConfigDropdown=(m2SimState.rtDrawerConfigDropdown==='d_unit2' ? null : 'd_unit2'); rerenderActiveClassroomSim()"
                              class="font-semibold text-slate-700 hover:text-slate-950 flex items-center gap-1 cursor-pointer">
                        <span>Cambiar configuración</span>
                        <i class="fa-solid fa-caret-down text-[9.5px] text-slate-500"></i>
                      </button>
                      ${renderDrawerConfigMenu('d_unit2', 'setM2Unit2Visibility')}
                    </div>
                    <div onclick="m2SimState.rtDrawerUnit2Open=!m2SimState.rtDrawerUnit2Open; rerenderActiveClassroomSim()"
                         class="text-xs sm:text-[13.5px] font-extrabold text-slate-900 leading-snug cursor-pointer">${isMathClass ? 'Unidad 5. Proporcionalidad' : 'Unidad 2. El mundo de la novela'}</div>
                  </div>
                  <button type="button" onclick="m2SimState.rtDrawerUnit2Open=!m2SimState.rtDrawerUnit2Open; rerenderActiveClassroomSim()"
                          class="w-6 h-6 rounded-lg hover:bg-slate-100 text-slate-500 flex items-center justify-center cursor-pointer">
                    <i class="fa-solid fa-chevron-${m2SimState.rtDrawerUnit2Open ? 'up' : 'down'} text-[11px]"></i>
                  </button>
                </div>
                ${m2SimState.rtDrawerUnit2Open ? `
                  <div class="space-y-2 pt-1.5 border-t border-slate-100">
                    ${renderDrawerLessonItem(allLessonsCatalog[2])}
                    ${renderDrawerLessonItem(allLessonsCatalog[3])}
                  </div>
                ` : ''}
              </div>
            </div>
          </div>
        </div>
      ` : '';

      m2SimState.rtDrawerJustOpened = false;

      // If NO public lessons exist, display exact AIDT empty state matching image_399488.png
      if (publicLessons.length === 0) {
        return `
          <div class="bg-white rounded-2xl border border-slate-200/80 p-8 min-h-[calc(100vh-172px)] flex flex-col items-center justify-center text-center space-y-4">
            <svg viewBox="0 0 120 110" class="w-24 h-24 mx-auto" fill="none">
              <path d="M58 14C63 9 72 10 73 16C74 22 65 25 63 20C61 16 68 11 75 18C79 22 77 31 71 36" stroke="#94A3B8" stroke-width="2" stroke-linecap="round"/>
              <polygon points="34,44 62,36 86,44 58,52" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1.5" stroke-linejoin="round"/>
              <polygon points="34,44 58,52 58,84 34,74" fill="#E2E8F0" stroke="#CBD5E1" stroke-width="1.5" stroke-linejoin="round"/>
              <polygon points="58,52 86,44 86,74 58,84" fill="#CBD5E1" stroke="#94A3B8" stroke-width="1.5" stroke-linejoin="round"/>
              <polygon points="22,49 34,44 58,52 46,59" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5" stroke-linejoin="round"/>
              <polygon points="58,52 86,44 98,50 70,59" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5" stroke-linejoin="round"/>
              <polygon points="26,86 35,83 41,89 31,93" fill="#E2E8F0"/>
              <polygon points="82,81 92,78 96,85 86,88" fill="#E2E8F0"/>
            </svg>
            <div class="space-y-1 max-w-md mx-auto text-xs text-slate-500 leading-relaxed">
              <div>No hay contenido de clase pública.</div>
              <div>Edite el contenido de la clase en el menú [Editar clase regular] o cambie el estado público de<br>Clase.</div>
            </div>
            <div class="pt-1">
              <button type="button" onclick="m2SimState.editarClaseFromEmptyClicked=true; onM2SidebarNav('lista_clases')"
                      style="background-color:#2F6FED;"
                      class="px-5 py-2.5 rounded-xl hover:bg-[#1A64FF] text-white text-xs font-bold shadow-xs inline-flex items-center gap-2 transition cursor-pointer">
                <i class="fa-solid fa-pen text-[11px]"></i>
                <span>Editar clase</span>
              </button>
            </div>
          </div>
          ${lessonDrawerModalHTML}
        `;
      }

      // Ensure active lesson is one of the publicLessons!
      let activePubIndex = publicLessons.findIndex(p => p.num === m2SimState.realtimeLessonNum);
      if (activePubIndex === -1) {
        activePubIndex = 0;
        m2SimState.realtimeLessonNum = publicLessons[0].num;
      }
      const curLesson = publicLessons[activePubIndex];
      const lNum = curLesson.num;
      const pubPosDisplay = `${activePubIndex + 1} / ${publicLessons.length}`;
      const prevPubLessonNum = publicLessons[Math.max(0, activePubIndex - 1)].num;
      const nextPubLessonNum = publicLessons[Math.min(publicLessons.length - 1, activePubIndex + 1)].num;
      const rtIdx = m2SimState.realtimeSlideIdx || 1;
      const curVis = "En público";

      const stage1Items = isMathClass
        ? (lNum === 2
            ? [
                { idx: 1, stage: "Repaso y anticipación", label: "T1", score: "6 / 10" },
                { idx: 2, stage: "Repaso y anticipación", label: "T2", score: "6 / 10" },
                { idx: 3, stage: "Repaso y anticipación", label: "T5", score: "6 / 10" },
                { idx: 4, stage: "Repaso y anticipación", label: "T6", score: "5 / 10" },
                { idx: 5, stage: "Repaso y anticipación", label: "T14", score: "4 / 10" },
                { idx: 6, stage: "Repaso y anticipación", label: "T15", score: "4 / 10" },
                { idx: 101, isSummary: true, stageKey: "s1", stage: "Repaso y anticipación", label: "Resumen de aprendizaje", score: "" }
              ]
            : [
                { idx: 1, stage: "Repaso y anticipación", label: "T1", score: "6 / 10" },
                { idx: 2, stage: "Repaso y anticipación", label: "T2", score: "6 / 10" },
                { idx: 3, stage: "Repaso y anticipación", label: "T3", score: "6 / 10" },
                { idx: 4, stage: "Repaso y anticipación", label: "T4", score: "5 / 10" },
                { idx: 5, stage: "Repaso y anticipación", label: "T5", score: "4 / 10" },
                { idx: 6, stage: "Repaso y anticipación", label: "T6", score: "4 / 10" },
                { idx: 7, stage: "Repaso y anticipación", label: "T7", score: "4 / 10" },
                { idx: 8, stage: "Repaso y anticipación", label: "T8", score: "4 / 10" },
                { idx: 9, stage: "Repaso y anticipación", label: "T9", score: "4 / 10" },
                { idx: 101, isSummary: true, stageKey: "s1", stage: "Repaso y anticipación", label: "Resumen de aprendizaje", score: "" }
              ])
        : [
            { idx: 1, stage: "Repaso y anticipación", label: "Detectives de información", score: "6 / 10" },
            { idx: 101, isSummary: true, stageKey: "s1", stage: "Repaso y anticipación", label: "Resumen de aprendizaje", score: "" }
          ];
      const stage2Items = [
        { idx: 2, stage: "Comprensión", label: "¡Entendamos las tablas! (1)", score: "6 / 10" },
        { idx: 3, stage: "Comprensión", label: "¡Entendamos las tablas! (2)", score: "6 / 10" },
        { idx: 102, isSummary: true, stageKey: "s2", stage: "Comprensión", label: "Resumen de aprendizaje", score: "" }
      ];
      const stage3Items = [
        { idx: 4, stage: "Ejercitación modelada y guiada", label: "La tabla del recreo", score: "6 / 10" },
        { idx: 5, stage: "Ejercitación modelada y guiada", label: "P1", score: "6 / 10" },
        { idx: 6, stage: "Ejercitación modelada y guiada", label: "P2", score: "6 / 10" },
        { idx: 7, stage: "Ejercitación modelada y guiada", label: "P3", score: "6 / 10" },
        { idx: 8, stage: "Ejercitación modelada y guiada", label: "P4", score: "6 / 10" },
        { idx: 9, stage: "Ejercitación modelada y guiada", label: "P5", score: "6 / 10" },
        { idx: 10, stage: "Ejercitación modelada y guiada", label: "P6", score: "5 / 10" },
        { idx: 103, isSummary: true, stageKey: "s3", stage: "Ejercitación modelada y guiada", label: "Resumen de aprendizaje", score: "" }
      ];
      const stage4Items = [
        { idx: 11, stage: "Refuerzo posterior", label: "Descubre el mensaje", score: "5 / 10" },
        { idx: 12, stage: "Refuerzo posterior", label: "P1", score: "5 / 10" },
        { idx: 13, stage: "Refuerzo posterior", label: "P2", score: "4 / 10" },
        { idx: 14, stage: "Refuerzo posterior", label: "P3", score: "3 / 10" },
        { idx: 104, isSummary: true, stageKey: "s4", stage: "Refuerzo posterior", label: "Resumen de aprendizaje", score: "" }
      ];
      const allRtItems = [...stage1Items, ...stage2Items, ...stage3Items, ...stage4Items];
      const curSlideObj = allRtItems.find(s => s.idx === rtIdx) || allRtItems[0];

      // Student list in Right Panel (with individual selected answer per student!)
      const rtStudentRows = [
        { id: "hernandez", n: 1, name: "Hernández A...", fullName: "Hernández Aguilar, Carlos", dot: "bg-slate-300", status: "", choiceIdx: -1, p3Choice: -1, ans: "Sin responder", time: "00:00:00" },
        { id: "alvarado", n: 2, name: "Alvarado Gu...", fullName: "Alvarado Guerrero, Jake Santiago", dot: "bg-emerald-500", status: "○ C", choiceIdx: -2, p3Choice: 1, ans: "Correcta", time: "00:01:45" },
        { id: "bonilla", n: 3, name: "Bonilla Castr...", fullName: "Bonilla Castro, María Fernanda", dot: "bg-slate-300", status: "", choiceIdx: -1, p3Choice: -1, ans: "Inactivo", time: "00:00:00" },
        { id: "cruz", n: 4, name: "Cruz Hernán...", fullName: "Cruz Hernández, Diego Alejandro", dot: "bg-emerald-500", status: "○ C", choiceIdx: -2, p3Choice: 1, ans: "Correcta", time: "00:01:15" },
        { id: "escobar", n: 5, name: "Escobar Mejí...", fullName: "Escobar Mejía, Valeria Sofía", dot: "bg-rose-500", status: "× B", choiceIdx: 1, p3Choice: 0, ans: "Incorrecta (B)", time: "00:01:16" },
        { id: "flores", n: 6, name: "Flores Ramír...", fullName: "Flores Ramírez, José Daniel", dot: "bg-slate-300", status: "", choiceIdx: -1, p3Choice: -1, ans: "Sin responder", time: "00:00:00" },
        { id: "garcia", n: 7, name: "García López...", fullName: "García López, Camila Andrea", dot: "bg-emerald-500", status: "○ C", choiceIdx: -2, p3Choice: 1, ans: "Correcta", time: "00:01:17" },
        { id: "henriquez", n: 8, name: "Henríquez Po...", fullName: "Henríquez Portillo, Luis Fernando", dot: "bg-emerald-500", status: "○ C", choiceIdx: -2, p3Choice: 1, ans: "Correcta", time: "00:01:00" },
        { id: "iraheta", n: 9, name: "Iraheta Molin...", fullName: "Iraheta Molina, Ana Gabriela", dot: "bg-slate-300", status: "", choiceIdx: -1, p3Choice: -1, ans: "Sin responder", time: "00:00:00" },
        { id: "juarez", n: 10, name: "Juárez Rivas,...", fullName: "Juárez Rivas, Carlos Eduardo", dot: "bg-emerald-500", status: "○ C", choiceIdx: -2, p3Choice: 1, ans: "Correcta", time: "00:01:10" }
      ];
      const selDetailStu = rtStudentRows.find(s => s.id === m2SimState.rtSelectedStudentId) || null;

      // Collapsible Recreo Table used across slides 4..10
      const recreoTableHTML = `
        <div class="space-y-2">
          <button type="button" onclick="m2SimState.rtRecreoTableOpen=!m2SimState.rtRecreoTableOpen; rerenderActiveClassroomSim()"
                  class="flex items-center gap-2 text-xs font-extrabold text-slate-900 hover:text-slate-700 cursor-pointer focus:outline-none">
            <span class="w-4 h-4 rounded-full border border-slate-400 text-slate-600 flex items-center justify-center text-[9px]">
              <i class="fa-solid fa-chevron-${m2SimState.rtRecreoTableOpen ? 'down' : 'right'}"></i>
            </span>
            <span>La tabla del recreo</span>
          </button>

          ${m2SimState.rtRecreoTableOpen ? `
            <div style="background-color:#FCE7B2;" class="p-3.5 rounded-2xl border border-amber-200/80 space-y-2">
              <div class="text-center font-extrabold text-[#2563EB] text-sm tracking-tight">¿Dónde jugamos en el recreo? <span class="text-pink-500">🎶</span></div>
              <table class="w-full text-center text-[10.5px] bg-white border border-slate-300 border-collapse">
                <thead>
                  <tr class="font-bold">
                    <th style="background-color:#FDE68A;" class="p-1.5 border border-slate-300 text-slate-800">Grado</th>
                    <th style="background-color:#FB923C;" class="p-1.5 border border-slate-300 text-slate-900">Patio Central</th>
                    <th style="background-color:#FB923C;" class="p-1.5 border border-slate-300 text-slate-900">Cancha de Básquet</th>
                    <th style="background-color:#FB923C;" class="p-1.5 border border-slate-300 text-slate-900">Patio de Recreo</th>
                    <th style="background-color:#FB923C;" class="p-1.5 border border-slate-300 text-slate-900">Salón de Clases</th>
                  </tr>
                </thead>
                <tbody class="text-slate-800">
                  <tr>
                    <td style="background-color:#5EEAD4;" class="p-1.5 border border-slate-300 font-bold">1.<sup>er</sup> grado</td>
                    <td class="p-1.5 border border-slate-300">Juegos con pelota</td>
                    <td class="p-1.5 border border-slate-300"></td>
                    <td class="p-1.5 border border-slate-300">Columpios y tobogán</td>
                    <td class="p-1.5 border border-slate-300">Ver una película</td>
                  </tr>
                  <tr>
                    <td style="background-color:#5EEAD4;" class="p-1.5 border border-slate-300 font-bold">2.° grado</td>
                    <td class="p-1.5 border border-slate-300">Escondite</td>
                    <td class="p-1.5 border border-slate-300"></td>
                    <td class="p-1.5 border border-slate-300">Columpios y tobogán</td>
                    <td class="p-1.5 border border-slate-300">Juegos de mesa</td>
                  </tr>
                  <tr>
                    <td style="background-color:#5EEAD4;" class="p-1.5 border border-slate-300 font-bold">3.<sup>er</sup> grado</td>
                    <td class="p-1.5 border border-slate-300">Fútbol</td>
                    <td class="p-1.5 border border-slate-300">Tiros libres</td>
                    <td class="p-1.5 border border-slate-300"></td>
                    <td class="p-1.5 border border-slate-300">Juegos de mesa</td>
                  </tr>
                  <tr>
                    <td style="background-color:#5EEAD4;" class="p-1.5 border border-slate-300 font-bold">4.° grado</td>
                    <td class="p-1.5 border border-slate-300">Fútbol</td>
                    <td class="p-1.5 border border-slate-300">Partido corto</td>
                    <td class="p-1.5 border border-slate-300"></td>
                    <td class="p-1.5 border border-slate-300">Ver una película</td>
                  </tr>
                  <tr>
                    <td style="background-color:#5EEAD4;" class="p-1.5 border border-slate-300 font-bold">5.° grado</td>
                    <td class="p-1.5 border border-slate-300"></td>
                    <td class="p-1.5 border border-slate-300">Partido corto</td>
                    <td class="p-1.5 border border-slate-300"></td>
                    <td class="p-1.5 border border-slate-300">Juegos de mesa</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ` : ''}
        </div>
      `;

      // Builder for "Resumen de aprendizaje" Matrix (Exact screenshots 12–17 + AI Personalized Modal)
      const renderResumenAprendizajeMatrixHTML = (stageObj) => {
        const stuList = [
          { id: 'hernandez', name: 'Hernández Aguilar, Carlos', cells: ['prog','empty','empty','empty','empty','empty','empty','empty','empty','empty','empty','empty','empty','empty','empty','empty','empty'] },
          { id: 'alvarado',  name: 'Alvarado Guerrero, Jake Santiago', cells: ['ok','chk','ok','chk','err','ok','err','ok','err','ok','ok','ok','prog','empty','empty','empty','empty'] },
          { id: 'bonilla',   name: 'Bonilla Castro, María Fernanda', cells: ['empty','empty','empty','empty','empty','empty','empty','empty','empty','empty','empty','empty','empty','empty','empty','empty','empty'] },
          { id: 'cruz',      name: 'Cruz Hernández, Diego Alejandro', cells: ['ok','chk','err','chk','ok','ok','err','ok','ok','ok','ok','err','ok','prog','empty','empty','empty'] },
          { id: 'escobar',   name: 'Escobar Mejía, Valeria Sofía', cells: ['err','chk','err','chk','ok','ok','err','err','err','prog','ok','ok','ok','ok','ok','ok','ok'] },
          { id: 'flores',    name: 'Flores Ramírez, José Daniel', cells: ['empty','empty','empty','empty','empty','empty','empty','empty','empty','empty','empty','empty','empty','empty','empty','empty','empty'] },
          { id: 'garcia',    name: 'García López, Camila Andrea', cells: ['ok','chk','ok','chk','ok','ok','ok','ok','ok','ok','ok','ok','ok','ok','ok','ok','ok'] },
          { id: 'henriquez', name: 'Alvarado Guerrero, Jake Santiago', cells: ['ok','chk','ok','chk','ok','err','err','ok','ok','ok','ok','err','err','err','ok','err','empty'] },
          { id: 'iraheta',   name: 'Iraheta Molina, Ana Gabriela', cells: ['empty','empty','empty','empty','empty','empty','empty','empty','empty','empty','empty','empty','empty','empty','empty','empty','empty'] },
          { id: 'juarez',    name: 'Juárez Rivas, Carlos Eduardo', cells: ['ok','chk','ok','chk','ok','ok','ok','ok','ok','err','ok','ok','ok','ok','err','ok','prog'] }
        ];

        const colsByStage = {
          s1: [
            { grp: '1', sub: '1-1', qLabel: 'T1', slideIdx: 1 },
            { grp: '1', sub: '1-2', qLabel: 'T2', slideIdx: 1 },
            { grp: '1', sub: '1-3', qLabel: 'T3', slideIdx: 1 },
            { grp: '1', sub: '1-4', qLabel: 'T4', slideIdx: 1 },
            { grp: '1', sub: '1-5', qLabel: 'T5', slideIdx: 1 },
            { grp: '1', sub: '1-6', qLabel: 'T6', slideIdx: 1 },
            { grp: '1', sub: '1-7', qLabel: 'T7', slideIdx: 1 },
            { grp: '1', sub: '1-8', qLabel: 'T8', slideIdx: 1 },
            { grp: '1', sub: '1-9', qLabel: 'T9', slideIdx: 1 }
          ],
          s2: [
            { grp: '1', sub: '-',   qLabel: 'Detectives', slideIdx: 1 },
            { grp: '2', sub: '2-1', qLabel: 'Tablas (1)', slideIdx: 2 },
            { grp: '2', sub: '2-2', qLabel: 'Tablas (2)', slideIdx: 3 }
          ],
          s3: [
            { grp: '1', sub: '-',   qLabel: 'Detectives', slideIdx: 1 },
            { grp: '2', sub: '2-1', qLabel: 'Tablas (1)', slideIdx: 2 },
            { grp: '2', sub: '2-2', qLabel: 'Tablas (2)', slideIdx: 3 },
            { grp: '3', sub: '3-1', qLabel: 'Tabla recreo', slideIdx: 4 },
            { grp: '3', sub: '3-2', qLabel: 'P1', slideIdx: 5 },
            { grp: '3', sub: '3-3', qLabel: 'P2', slideIdx: 6 },
            { grp: '3', sub: '3-4', qLabel: 'P3', slideIdx: 7 },
            { grp: '3', sub: '3-5', qLabel: 'P4', slideIdx: 8 },
            { grp: '3', sub: '3-6', qLabel: 'P5', slideIdx: 9 },
            { grp: '3', sub: '3-7', qLabel: 'P6', slideIdx: 10 }
          ],
          s4: [
            { grp: '1', sub: '-',   qLabel: 'Detectives', slideIdx: 1 },
            { grp: '2', sub: '2-1', qLabel: 'Tablas (1)', slideIdx: 2 },
            { grp: '2', sub: '2-2', qLabel: 'Tablas (2)', slideIdx: 3 },
            { grp: '3', sub: '3-1', qLabel: 'Tabla recreo', slideIdx: 4 },
            { grp: '3', sub: '3-2', qLabel: 'P1', slideIdx: 5 },
            { grp: '3', sub: '3-3', qLabel: 'P2', slideIdx: 6 },
            { grp: '3', sub: '3-4', qLabel: 'P3', slideIdx: 7 },
            { grp: '3', sub: '3-5', qLabel: 'P4', slideIdx: 8 },
            { grp: '3', sub: '3-6', qLabel: 'P5', slideIdx: 9 },
            { grp: '3', sub: '3-7', qLabel: 'P6', slideIdx: 10 },
            { grp: '4', sub: '4-1', qLabel: 'Mensaje', slideIdx: 11 },
            { grp: '4', sub: '4-2', qLabel: 'P1', slideIdx: 12 },
            { grp: '4', sub: '4-3', qLabel: 'P2', slideIdx: 13 },
            { grp: '4', sub: '4-4', qLabel: 'P3', slideIdx: 14 }
          ]
        };
        const activeCols = colsByStage[stageObj.stageKey] || colsByStage.s4;
        const grpCounts = {};
        activeCols.forEach(c => { grpCounts[c.grp] = (grpCounts[c.grp] || 0) + 1; });
        const uniqueGroups = [...new Set(activeCols.map(c => c.grp))];
        const highlightSub = stageObj.stageKey === 's3' ? '3-4' : (stageObj.stageKey === 's4' ? '4-5' : '');

        const renderCellIcon = (stateCode) => {
          if (stateCode === 'ok') return `<span class="inline-block w-2.5 h-2.5 rounded-full border-[1.8px] border-[#2563EB]"></span>`;
          if (stateCode === 'chk') return `<i class="fa-solid fa-check text-[#16A34A] text-[10px]"></i>`;
          if (stateCode === 'err') return `<i class="fa-solid fa-xmark text-[#EF4444] text-[10px]"></i>`;
          if (stateCode === 'prog') return `<span class="inline-block w-2.5 h-2.5 rounded-full border-[1.8px] border-dashed border-[#22C55E]"></span>`;
          return `<span class="inline-block w-2.5 h-2.5 rounded-full border-[1.6px] border-dashed border-slate-300"></span>`;
        };

        return `
          <div class="space-y-3">
            <div class="text-base font-extrabold text-slate-900">Resumen de aprendizaje</div>
            <div class="overflow-x-auto rounded-xl border border-slate-200 bg-white">
              <table class="w-full table-fixed text-[10.5px] border-collapse">
                <thead>
                  <tr class="bg-[#F8FAFC] text-slate-700 font-bold border-b border-slate-200">
                    <th rowspan="2" class="p-2.5 border-r border-slate-200 w-[178px] text-left bg-[#F8FAFC] relative overflow-hidden">
                      <svg class="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none" viewBox="0 0 100 100">
                        <line x1="0" y1="0" x2="100" y2="100" stroke="#E2E8F0" stroke-width="1" />
                      </svg>
                    </th>
                    ${uniqueGroups.map(g => `<th colspan="${grpCounts[g]}" class="py-1.5 px-2 border-r border-slate-200 text-left font-extrabold text-slate-800">${g}</th>`).join('')}
                  </tr>
                  <tr class="bg-[#F8FAFC] text-slate-500 font-semibold border-b border-slate-200">
                    ${activeCols.map(c => `<th class="py-1.5 px-1 w-9 border-r border-slate-200 text-center font-mono text-[10px] ${c.sub===highlightSub ? 'bg-[#FFF3E8] text-slate-800' : ''}">${c.sub}</th>`).join('')}
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-200">
                  ${stuList.map((st, sIdx) => `
                    <tr class="hover:bg-slate-50/70">
                      <td class="px-2.5 py-2 border-r border-slate-200 bg-white w-[178px]">
                        <div class="flex items-center justify-between gap-1.5">
                          <span class="text-slate-900 font-medium leading-tight">${st.name}</span>
                          <button type="button" onclick="openM2SummaryAiSenderModal('${st.id}', '${st.name}')"
                                  title="Enviar aprendizaje personalizado con IA a ${st.name}"
                                  class="w-6 h-6 rounded-lg hover:bg-blue-50 text-slate-500 hover:text-[#2563EB] flex items-center justify-center shrink-0 transition cursor-pointer">
                            <i class="fa-regular fa-paper-plane text-[11px]"></i>
                          </button>
                        </div>
                      </td>
                      ${activeCols.map((c, cIdx) => {
                        const code = st.cells[cIdx % st.cells.length];
                        const isHi = c.sub === highlightSub;
                        const statusTxt = code === 'ok' || code === 'chk' ? '○ Correcto' : (code === 'err' ? '× Incorrecto' : (code === 'prog' ? '◌ En curso' : '○ Sin iniciar'));
                        const statusColor = code === 'ok' || code === 'chk' ? 'text-[#2563EB]' : (code === 'err' ? 'text-rose-600' : 'text-slate-500');
                        const isClickable = code === 'ok' || code === 'chk' || code === 'err';
                        return `
                          <td onclick="${isClickable ? `m2SimState.rtSelectedStudentId='${st.id}'; m2SimState.realtimeSlideIdx=${c.slideIdx}; m2SimState.rtStudentDetailOpen=true; m2SimState.rtForcedWrongCell=${code === 'err' ? `{stuId:'${st.id}', slideIdx:${c.slideIdx}, qLabel:'${c.qLabel}'}` : 'null'}; rerenderActiveClassroomSim()` : ''}"
                              class="py-2.5 px-1.5 border-r border-slate-200 text-center relative group ${isHi ? 'bg-[#FFF3E8]/80' : ''} ${isClickable ? 'hover:ring-1 hover:ring-[#2563EB] hover:bg-blue-50/40 cursor-pointer' : ''}">
                            ${renderCellIcon(code)}
                            ${isClickable ? `
                              <div class="hidden group-hover:flex flex-col items-start gap-0.5 absolute z-40 ${sIdx < 2 ? 'top-full mt-1' : 'bottom-full mb-1'} left-1/2 -translate-x-1/2 w-48 p-2.5 rounded-xl bg-white border border-slate-200 shadow-xl text-left pointer-events-none">
                                <div class="flex items-center justify-between w-full gap-1">
                                  <span class="font-extrabold text-slate-900 text-[10.5px] truncate">${st.name.split(',')[0]}, ${st.name.split(',')[1]?.trim().split(' ')[0] || ''}</span>
                                  <span class="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 font-mono text-[9.5px] font-bold">${c.qLabel}</span>
                                </div>
                                <div class="flex items-center justify-between w-full text-[10px] font-bold ${statusColor}">
                                  <span>${statusTxt}</span>
                                  <i class="fa-solid fa-arrow-up-right-from-square text-[9px] text-slate-400"></i>
                                </div>
                              </div>
                            ` : ''}
                          </td>
                        `;
                      }).join('')}
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        `;
      };

      let slideBodyHTML = "";
      if (curSlideObj.isSummary) {
        slideBodyHTML = renderResumenAprendizajeMatrixHTML(curSlideObj);
      } else if (isMathClass) {
        let stuMathChoice = null;
        if (selDetailStu) {
          const hashSeed = (selDetailStu.id.charCodeAt(0) * 7 + selDetailStu.n * 13 + rtIdx * 5) % 4;
          const correctLetter = (rtIdx === 2 || rtIdx === 3 || rtIdx === 6 || rtIdx === 8 || rtIdx === 9) ? 'A' : 'B';
          const wrongLetter = correctLetter === 'A' ? 'B' : 'A';
          stuMathChoice = (selDetailStu.status && selDetailStu.status.includes('×')) || hashSeed !== 0 ? wrongLetter : correctLetter;
        }
        slideBodyHTML = renderMathCapacitySlideHTML(lNum, rtIdx, false, stuMathChoice, true, '', !!selDetailStu, selDetailStu ? selDetailStu.fullName : '');
      } else if (rtIdx === 1) {
        const forcedWrongS1 = selDetailStu && m2SimState.rtForcedWrongCell && m2SimState.rtForcedWrongCell.stuId === selDetailStu.id && m2SimState.rtForcedWrongCell.slideIdx === 1;
        const isStuWrongSlide1 = selDetailStu && (selDetailStu.choiceIdx === 1 || forcedWrongS1);
        const stuChoiceLetter = !selDetailStu
          ? 'C'
          : (isStuWrongSlide1 ? 'B' : (selDetailStu.choiceIdx === -2 ? 'C' : '—'));

        slideBodyHTML = `
          <div class="space-y-2.5">
            <div class="text-sm font-extrabold text-slate-900">Observemos las imágenes.</div>
            <div class="text-xs sm:text-[13px] font-extrabold text-slate-900 leading-snug">
              La opción que me ayuda a saber a qué hora se realiza una actividad en particular es …
            </div>

            <!-- Replicated 3-Card Visual Grid -->
            <div class="rounded-2xl border border-slate-200/90 bg-white p-3">
              <div class="grid grid-cols-3 gap-3 items-stretch">
                <!-- Option A: Invitados para el cumple -->
                <div class="flex flex-col items-center space-y-1.5">
                  <div class="text-[10.5px] font-bold text-slate-800 flex items-center gap-1">
                    <i class="fa-regular fa-circle-play text-slate-600"></i>
                    <span>Escucha</span>
                    <i class="fa-solid fa-headphones text-slate-400"></i>
                  </div>
                  <span style="background-color:#2639D8;" class="px-2.5 py-0.5 rounded text-white text-[10px] font-extrabold shadow-2xs">A</span>
                  <div style="background:linear-gradient(180deg,#FDF2F8 0%,#EEF2FF 100%);" class="w-full flex-1 rounded-lg p-2.5 flex flex-col justify-between border border-slate-100">
                    <div>
                      <div class="text-center font-extrabold italic text-[#F97316] text-[10.5px] tracking-tight drop-shadow-2xs">Invitados para el cumple</div>
                      <div class="mt-2 space-y-1.5 text-[9.5px] text-slate-800 font-medium">
                        <div class="border-b border-slate-400 pb-0.5 flex items-center gap-1.5"><span class="inline-block w-2.5 h-2.5 border border-slate-700 text-[7px] leading-none text-center font-bold">✓</span><span>Marco</span></div>
                        <div class="border-b border-slate-400 pb-0.5 flex items-center gap-1.5"><span class="inline-block w-2.5 h-2.5 border border-slate-700"></span><span>Isabella</span></div>
                        <div class="border-b border-slate-400 pb-0.5 flex items-center gap-1.5"><span class="inline-block w-2.5 h-2.5 border border-slate-700 text-[7px] leading-none text-center font-bold">✓</span><span>Diego</span></div>
                        <div class="border-b border-slate-400 h-3 flex items-center"><span class="inline-block w-2.5 h-2.5 border border-slate-700"></span></div>
                        <div class="border-b border-slate-400 h-3 flex items-center"><span class="inline-block w-2.5 h-2.5 border border-slate-700"></span></div>
                      </div>
                    </div>
                    <div class="text-right text-xs pt-1.5 select-none">🎂 🎈</div>
                  </div>
                </div>

                <!-- Option B: Menú -->
                <div class="flex flex-col items-center space-y-1.5">
                  <div class="text-[10.5px] font-bold text-slate-800 flex items-center gap-1">
                    <i class="fa-regular fa-circle-play text-slate-600"></i>
                    <span>Escucha</span>
                    <i class="fa-solid fa-headphones text-slate-400"></i>
                  </div>
                  <span style="background-color:#2639D8;" class="px-2.5 py-0.5 rounded text-white text-[10px] font-extrabold shadow-2xs">B</span>
                  <div style="background-color:#FEF3C7;" class="w-full flex-1 rounded-lg overflow-hidden flex border ${isStuWrongSlide1 ? 'border-2 border-rose-500' : 'border-amber-200/70'}">
                    <div class="w-3 shrink-0" style="background-image:repeating-conic-gradient(#DC2626 0% 25%, #FFFFFF 0% 50%); background-size:6px 6px;"></div>
                    <div class="flex-1 p-2 space-y-1.5">
                      <div class="text-sm font-extrabold text-[#B91C1C] tracking-tight">Menú</div>
                      <div class="space-y-1 text-[8.5px] font-bold text-[#B91C1C]">
                        <div class="flex items-center justify-between gap-1"><span>🍔 Hamburguesa clásica</span><span class="w-6 h-6 rounded-full bg-[#B91C1C] text-white text-[7.5px] flex items-center justify-center shrink-0">$3.50</span></div>
                        <div class="flex items-center justify-between gap-1"><span>🍔 Con queso</span><span class="w-6 h-6 rounded-full bg-[#B91C1C] text-white text-[7.5px] flex items-center justify-center shrink-0">$4.00</span></div>
                        <div class="flex items-center justify-between gap-1"><span>🍔 Con aguacate</span><span class="w-6 h-6 rounded-full bg-[#B91C1C] text-white text-[7.5px] flex items-center justify-center shrink-0">$5.50</span></div>
                        <div class="flex items-center justify-between gap-1"><span>🍟 Papas fritas</span><span class="w-6 h-6 rounded-full bg-[#B91C1C] text-white text-[7.5px] flex items-center justify-center shrink-0">$1.50</span></div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Option C: Horario de Actividades del Campamento -->
                <div class="flex flex-col items-center space-y-1.5">
                  <div class="text-[10.5px] font-bold text-slate-800 flex items-center gap-1">
                    <i class="fa-regular fa-circle-play text-slate-600"></i>
                    <span>Escucha</span>
                    <i class="fa-solid fa-headphones text-slate-400"></i>
                  </div>
                  <span style="background-color:#2639D8;" class="px-2.5 py-0.5 rounded text-white text-[10px] font-extrabold shadow-2xs">C</span>
                  <div style="background-color:#FFFBEB; border-color:#EAB308;" class="w-full flex-1 rounded-lg border-2 p-2 flex flex-col justify-between">
                    <div class="space-y-1">
                      <div class="text-center text-[9px] select-none">🌲 ⛺ 🌲</div>
                      <div class="text-center text-[9.5px] font-extrabold text-[#B45309] leading-tight">Horario de Actividades del Campamento</div>
                      <table class="w-full text-center text-[8px] bg-white border border-slate-300 border-collapse mt-1">
                        <thead>
                          <tr class="font-bold">
                            <th class="p-1 border border-slate-300 bg-white"></th>
                            <th style="background-color:#78B13F;" class="p-1 border border-slate-300 text-slate-900">Sábado</th>
                            <th style="background-color:#78B13F;" class="p-1 border border-slate-300 text-slate-900">Domingo</th>
                          </tr>
                        </thead>
                        <tbody class="text-slate-800 font-semibold">
                          <tr><td style="background-color:#FACC15;" class="p-1 border border-slate-300 font-bold">9:00 AM</td><td class="p-1 border border-slate-300">Armar carpas</td><td class="p-1 border border-slate-300">Caminata</td></tr>
                          <tr><td style="background-color:#FACC15;" class="p-1 border border-slate-300 font-bold">11:00 AM</td><td class="p-1 border border-slate-300">Juegos</td><td class="p-1 border border-slate-300 bg-slate-100">Tesoro</td></tr>
                          <tr><td style="background-color:#FACC15;" class="p-1 border border-slate-300 font-bold">1:00 PM</td><td class="p-1 border border-slate-300">Almuerzo</td><td class="p-1 border border-slate-300">Almuerzo</td></tr>
                          <tr><td style="background-color:#FACC15;" class="p-1 border border-slate-300 font-bold">3:00 PM</td><td class="p-1 border border-slate-300">Natación</td><td class="p-1 border border-slate-300 bg-slate-100">Salida</td></tr>
                        </tbody>
                      </table>
                    </div>
                    <div class="text-center text-[8.5px] pt-1 select-none">🌰 🍂 🌰 🍁 🌰 🍂</div>
                  </div>
                </div>
              </div>
            </div>

            <div class="p-2.5 rounded-xl border ${isStuWrongSlide1 ? 'border-rose-300 bg-rose-50/60' : 'border-slate-200 bg-[#F9FAFB]'} flex items-center justify-between text-xs">
              <div class="flex items-center gap-2">
                <span class="text-slate-400 font-bold">[</span>
                <span class="px-5 py-0.5 rounded bg-white border ${isStuWrongSlide1 ? 'border-rose-400 text-rose-700' : 'border-slate-200 text-slate-900'} font-extrabold">${stuChoiceLetter}</span>
                <span class="text-slate-400 font-bold">]</span>
              </div>
              ${isStuWrongSlide1 ? `<span class="text-[10.5px] font-bold text-rose-600">× Seleccionada por ${selDetailStu.fullName.split(',')[0]} (Correcta: C)</span>` : ''}
            </div>

            <div class="p-2.5 rounded-xl bg-[#ECFDF5]/80 border border-[#A7F3D0] text-[10.5px] text-slate-700 leading-relaxed">
              <strong class="text-slate-900 block mb-0.5">Explicación</strong>
              La imagen <strong>C</strong> es un horario: las horas están en las filas y los días en las columnas. Donde se cruzan una hora y un día, encontramos la actividad.
            </div>
          </div>
        `;
      } else if (rtIdx === 2) {
        // Exact image_0a0700.png: ¡Entendamos las tablas! (1) — Horario de Actividades del Campamento + Esquema Las tablas de doble entrada
        slideBodyHTML = `
          <div class="space-y-4">
            <div class="text-xs sm:text-sm font-extrabold text-slate-900">Observemos la imagen del horario.</div>

            <div style="background-color:#FFFBEB; border-color:#D97706;" class="max-w-md mx-auto rounded-2xl border-[6px] p-4 shadow-2xs space-y-2.5">
              <div class="text-center text-base select-none">🌲 ⛺ 🌲</div>
              <div class="text-center text-base font-extrabold text-[#B45309] leading-tight">Horario de Actividades del Campamento</div>
              <table class="w-full text-center text-xs bg-white border border-slate-300 border-collapse">
                <thead>
                  <tr class="font-extrabold">
                    <th class="p-2 border border-slate-300 bg-slate-100/70"></th>
                    <th style="background-color:#78B13F;" class="p-2 border border-slate-300 text-slate-900">Sábado</th>
                    <th style="background-color:#78B13F;" class="p-2 border border-slate-300 text-slate-900">Domingo</th>
                  </tr>
                </thead>
                <tbody class="text-slate-800 font-semibold">
                  <tr>
                    <td style="background-color:#FACC15;" class="p-2 border border-slate-300 font-extrabold">9:00 AM</td>
                    <td class="p-2 border border-slate-300">Armar carpas</td>
                    <td class="p-2 border border-slate-300">Caminata</td>
                  </tr>
                  <tr>
                    <td style="background-color:#FACC15;" class="p-2 border border-slate-300 font-extrabold">11:00 AM</td>
                    <td class="p-2 border border-slate-300">Juegos</td>
                    <td class="p-2 border border-slate-300 bg-slate-100/80">Tesoro</td>
                  </tr>
                  <tr>
                    <td style="background-color:#FACC15;" class="p-2 border border-slate-300 font-extrabold">1:00 PM</td>
                    <td class="p-2 border border-slate-300">Almuerzo</td>
                    <td class="p-2 border border-slate-300">Almuerzo</td>
                  </tr>
                  <tr>
                    <td style="background-color:#FACC15;" class="p-2 border border-slate-300 font-extrabold">3:00 PM</td>
                    <td class="p-2 border border-slate-300">Natación</td>
                    <td class="p-2 border border-slate-300 bg-slate-100/80">Salida</td>
                  </tr>
                </tbody>
              </table>
              <div class="text-center text-xs pt-0.5 select-none">🌰 🍂 🌰 🍁 🌰 🍂</div>
            </div>

            <div class="text-xs sm:text-sm font-extrabold text-slate-900 pt-1">Leamos el esquema.</div>

            <div class="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
              <div class="text-center font-extrabold text-base text-slate-900 border-b-2 border-slate-800 pb-2">Las tablas de doble entrada</div>
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <!-- Filas -->
                <div class="rounded-xl overflow-hidden border border-amber-200 flex flex-col">
                  <div style="background-color:#FEF3C7;" class="p-2.5 text-center space-y-1">
                    <span class="inline-block px-4 py-0.5 rounded-full bg-[#F59E0B] text-white font-extrabold">Filas</span>
                    <div class="font-bold text-slate-900 text-[11px]">Las filas van de lado a lado.</div>
                  </div>
                  <div class="p-3 bg-slate-100/80 text-slate-700 text-[11px] leading-relaxed flex-1">
                    Las filas nos ayudan a agrupar información que se parece. Se leen de izquierda a derecha, como cuando lees un renglón en tu cuaderno.
                  </div>
                </div>
                <!-- Columnas -->
                <div class="rounded-xl overflow-hidden border border-emerald-200 flex flex-col">
                  <div style="background-color:#DCFCE7;" class="p-2.5 text-center space-y-1">
                    <span class="inline-block px-4 py-0.5 rounded-full bg-[#65A30D] text-white font-extrabold">Columnas</span>
                    <div class="font-bold text-slate-900 text-[11px]">Las columnas van de arriba a abajo.</div>
                  </div>
                  <div class="p-3 bg-slate-100/80 text-slate-700 text-[11px] leading-relaxed flex-1">
                    Las columnas nos sirven para clasificar la información en diferentes categorías. ¡Son como los pilares de una casa!
                  </div>
                </div>
                <!-- Celdas -->
                <div class="rounded-xl overflow-hidden border border-sky-200 flex flex-col">
                  <div style="background-color:#E0F2FE;" class="p-2.5 text-center space-y-1">
                    <span class="inline-block px-4 py-0.5 rounded-full bg-[#0284C7] text-white font-extrabold">Celdas</span>
                    <div class="font-bold text-slate-900 text-[11px]">Las celdas son los cruces.</div>
                  </div>
                  <div class="p-3 bg-slate-100/80 text-slate-700 text-[11px] leading-relaxed flex-1">
                    Cuando una fila y una columna se encuentran, ¡forman una celda! Dentro de cada celda guardamos un dato específico, como si fuera un pequeño tesoro de información.
                  </div>
                </div>
              </div>
            </div>
          </div>
        `;
      } else if (rtIdx === 3) {
        // Exact image_0a0721.png: ¡Entendamos las tablas! (2) — Horario de deportes
        slideBodyHTML = `
          <div class="space-y-4">
            <div class="text-xs sm:text-sm font-extrabold text-slate-900">Selecciona las palabras correctas para completar la tabla.</div>

            <div class="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
              <div class="text-center font-extrabold text-lg text-slate-900">Horario de deportes</div>
              <div class="grid grid-cols-4 text-center text-lg select-none">
                <span>⚾</span><span>🏐</span><span>🏀</span><span>⚽</span>
              </div>
              <table class="w-full text-center text-xs border-2 border-slate-800 border-collapse">
                <thead>
                  <tr class="font-extrabold text-slate-900">
                    <th style="background-color:#C7D2FE;" class="p-2 border border-slate-700">Hora</th>
                    <th style="background-color:#FED7AA;" class="p-2 border border-slate-700">Miércoles</th>
                    <th style="background-color:#FED7AA;" class="p-2 border border-slate-700">Viernes</th>
                    <th style="background-color:#FED7AA;" class="p-2 border border-slate-700">
                      <span class="px-2.5 py-0.5 rounded-md bg-[#ECFDF5] border border-[#10B981] text-[#047857] font-extrabold">Sábado</span>
                    </th>
                  </tr>
                </thead>
                <tbody class="font-bold text-slate-800">
                  <tr>
                    <td style="background-color:#E0E7FF;" class="p-2 border border-slate-700">
                      <span class="px-2.5 py-0.5 rounded-md bg-[#ECFDF5] border border-[#10B981] text-[#047857] font-extrabold">2:00 PM</span>
                    </td>
                    <td class="p-2 border border-slate-700">Fútbol</td>
                    <td class="p-2 border border-slate-700">Baloncesto</td>
                    <td class="p-2 border border-slate-700">Natación</td>
                  </tr>
                  <tr>
                    <td style="background-color:#E0E7FF;" class="p-2 border border-slate-700">3:00 PM</td>
                    <td class="p-2 border border-slate-700">Baloncesto</td>
                    <td class="p-2 border border-slate-700">
                      <span class="px-2.5 py-0.5 rounded-md bg-[#ECFDF5] border border-[#10B981] text-[#047857] font-extrabold">Voleibol</span>
                    </td>
                    <td class="p-2 border border-slate-700">Fútbol</td>
                  </tr>
                  <tr>
                    <td style="background-color:#E0E7FF;" class="p-2 border border-slate-700">4:00 PM</td>
                    <td class="p-2 border border-slate-700">Voleibol</td>
                    <td class="p-2 border border-slate-700">Fútbol</td>
                    <td class="p-2 border border-slate-700">Baloncesto</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="grid grid-cols-3 gap-3 text-center text-xs">
              <div class="space-y-1.5">
                <span class="inline-block px-2 py-0.5 rounded bg-[#E0E7FF] text-[#4338CA] font-extrabold">(A)</span>
                <div class="py-2 px-3 rounded-xl border border-slate-200 bg-[#F9FAFB] font-bold text-slate-900">2:00 PM</div>
              </div>
              <div class="space-y-1.5">
                <span class="inline-block px-2 py-0.5 rounded bg-[#FEF3C7] text-[#B45309] font-extrabold">(B)</span>
                <div class="py-2 px-3 rounded-xl border border-slate-200 bg-[#F9FAFB] font-bold text-slate-900">Voleibol</div>
              </div>
              <div class="space-y-1.5">
                <span class="inline-block px-2 py-0.5 rounded bg-[#FFEDD5] text-[#C2410C] font-extrabold">(C)</span>
                <div class="py-2 px-3 rounded-xl border border-slate-200 bg-[#F9FAFB] font-bold text-slate-900">Sábado</div>
              </div>
            </div>

            <div class="p-3 rounded-xl bg-[#ECFDF5]/80 border border-[#A7F3D0] text-[11px] text-slate-700 leading-relaxed space-y-1">
              <strong class="text-slate-900 block">Explicación</strong>
              <div>(A) está en la columna «Hora», así que es una hora: 2:00 PM.</div>
              <div>(C) es el título de una columna junto a Miércoles y Viernes, así que es un día: Sábado.</div>
              <div>(B) es una celda, así que es un deporte: Voleibol.</div>
            </div>
          </div>
        `;
      } else if (rtIdx === 4) {
        // Exact image_0a073d.png & image_0a075c.png: La tabla del recreo + Audio + Transcripción desplegable
        const audioPct = Math.round(m2SimState.rtAudioProgressPct || 0);
        const curSec = Math.floor((audioPct / 100) * 34);
        const timeDisplay = (m2SimState.rtAudioPlaying || audioPct > 0)
          ? `0:${String(curSec).padStart(2, '0')} / 0:34`
          : '0:00';

        slideBodyHTML = `
          <div class="space-y-3">
            <div class="text-xs sm:text-sm font-extrabold text-slate-900">Escuchemos el audio.</div>
            <div class="flex items-center gap-2.5">
              <i class="fa-solid fa-headphones text-slate-400 text-base shrink-0"></i>
              <div style="background-color:#EAF7EE;" class="flex-1 px-3.5 py-2.5 rounded-full flex items-center gap-2.5">
                <button type="button" onclick="playM2RecreosAudio()" title="${m2SimState.rtAudioPlaying ? 'Pausar' : 'Reproducir'}" class="text-[#16A34A] hover:text-emerald-700 text-sm cursor-pointer shrink-0">
                  <i class="fa-solid ${m2SimState.rtAudioPlaying ? 'fa-pause' : 'fa-play'}"></i>
                </button>
                <div class="flex-1 flex items-center relative">
                  <input id="m2AudioSeekRange" type="range" min="0" max="100" value="${audioPct}" oninput="seekM2RecreosAudio(this.value)" aria-label="Progreso de audio"
                         class="w-full h-1.5 bg-emerald-200/80 rounded-lg appearance-none cursor-pointer accent-[#16A34A]">
                </div>
                <div class="flex items-center gap-2 text-slate-500 text-[11px] font-mono shrink-0">
                  <span id="m2AudioTimeText">${timeDisplay}</span>
                  <button type="button" onclick="m2SimState.rtTranscriptOpen=!m2SimState.rtTranscriptOpen; rerenderActiveClassroomSim()" title="Ver transcripción" class="hover:text-slate-800 cursor-pointer">•••</button>
                </div>
              </div>
            </div>

            <div class="space-y-2 pl-6">
              <button type="button" onclick="m2SimState.rtTranscriptOpen=!m2SimState.rtTranscriptOpen; rerenderActiveClassroomSim()"
                      class="flex items-center gap-2 text-xs font-extrabold text-slate-900 hover:text-slate-700 cursor-pointer">
                <span class="w-4 h-4 rounded-full border border-slate-400 text-slate-600 flex items-center justify-center text-[9px]">
                  <i class="fa-solid fa-chevron-${m2SimState.rtTranscriptOpen ? 'down' : 'right'}"></i>
                </span>
                <span>Transcripción</span>
              </button>
              ${m2SimState.rtTranscriptOpen ? `
                <div class="p-3.5 rounded-2xl bg-[#F8FAFC] border border-slate-200/90 text-[11.5px] text-slate-700 leading-relaxed">
                  ${M2_RECREO_AUDIO_TEXT}
                </div>
              ` : ''}
            </div>

            <div class="text-xs sm:text-sm font-extrabold text-slate-900 pt-1">Observemos la tabla.</div>
            ${recreoTableHTML}
          </div>
        `;
      } else if (rtIdx >= 5 && rtIdx <= 10) {
        // Exact image_0a0781.png .. image_0a0b48.png: P1..P6 with A/B/C/D options + Explicación + student error view (image_0a44eb.png)
        const pNum = rtIdx - 4;
        const pQuestions = {
          1: {
            q: "¿Qué actividad realiza 1.° grado en el Salón de Clases?",
            opts: ["Juega fútbol.", "Ve una película.", "Juega al escondite.", "Juega juegos de mesa."],
            correctIdx: 1,
            exp: "Busca la fila «1.° grado» y la columna «Salón de Clases».<br>La celda donde se cruzan dice «Ver una película»."
          },
          2: {
            q: "¿En qué lugar juega 3.° grado a «Tiros libres»?",
            opts: ["En el Patio Central.", "En el Patio de Recreo.", "En la Cancha de Básquet.", "En el Salón de Clases."],
            correctIdx: 2,
            exp: "En la fila «3.° grado», «Tiros libres» está en la columna «Cancha de Básquet»."
          },
          3: {
            q: "Si queremos saber todas las actividades asignadas a 4.° grado, ¿qué parte de la tabla debemos leer?",
            opts: ["La columna «Patio Central».", "La fila completa de «4.° grado».", "La celda de «Partido corto».", "La columna «Salón de Clases»."],
            correctIdx: 1,
            exp: "Cada fila agrupa la información de un grado.<br>Por eso leemos la fila completa de izquierda a derecha."
          },
          4: {
            q: "¿Cuál grado no tiene una actividad asignada en el Patio Central?",
            opts: ["2.° grado", "3.° grado", "4.° grado", "5.° grado"],
            correctIdx: 3,
            exp: "En la columna «Patio Central», la celda de 5.° grado está vacía."
          },
          5: {
            q: "¿Qué grados juegan un «Partido corto» en la Cancha de Básquet?",
            opts: ["1.° y 2.° grado.", "3.° y 4.° grado.", "4.° y 5.° grado.", "2.° y 5.° grado."],
            correctIdx: 2,
            exp: "Lee la columna «Cancha de Básquet» de arriba a abajo.<br>«Partido corto» aparece en las filas de 4.° y 5.° grado."
          },
          6: {
            q: "¿Cuál es el propósito principal de esta tabla?",
            opts: ["Mostrar las reglas de los juegos del recreo.", "Organizar los lugares y actividades del recreo por grado.", "Decidir quiénes son los estudiantes de 3.° grado.", "Informar la hora de inicio del partido de fútbol."],
            correctIdx: 1,
            exp: "Las filas son los grados y las columnas son los lugares.<br>Cada celda dice qué juega un grado en cada lugar."
          }
        };
        const pq = pQuestions[pNum] || pQuestions[1];
        const letters = ["A", "B", "C", "D"];
        const forcedWrongHere = selDetailStu && m2SimState.rtForcedWrongCell && m2SimState.rtForcedWrongCell.stuId === selDetailStu.id && m2SimState.rtForcedWrongCell.slideIdx === rtIdx;
        const isStuWrongHere = selDetailStu && (forcedWrongHere || (!m2SimState.rtForcedWrongCell && selDetailStu.id === 'escobar' && pNum === 3));
        const stuWrongOptionByP = { 1: 0, 2: 0, 3: 0, 4: 1, 5: 1, 6: 0 };
        const wrongChosenIdx = isStuWrongHere ? (stuWrongOptionByP[pNum] ?? 0) : -1;

        slideBodyHTML = `
          <div class="space-y-3">
            ${recreoTableHTML}
            ${isStuWrongHere ? `
              <div>
                <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#DC2626] text-white text-[11px] font-extrabold">
                  <i class="fa-solid fa-xmark"></i> Incorrecto
                </span>
              </div>
            ` : ''}
            <div class="text-xs sm:text-[13.5px] font-extrabold text-slate-900 pt-0.5">${pq.q}</div>
            <div class="space-y-2 text-xs">
              ${pq.opts.map((optTxt, oIdx) => {
                const isCorr = oIdx === pq.correctIdx;
                const isWrong = oIdx === wrongChosenIdx;
                let rowCls = "border-slate-200 bg-white text-slate-800";
                let badgeCls = "border-slate-400 text-slate-700";
                let rightTag = "";
                if (isCorr) {
                  rowCls = "border-[#22C55E] bg-[#ECFDF5]/60 text-slate-900 font-semibold";
                  badgeCls = "border-[#16A34A] text-[#16A34A] bg-white";
                  rightTag = `<span class="px-2.5 py-0.5 rounded-md bg-[#DCFCE7] text-[#15803D] text-[10.5px] font-bold">Respuesta correcta</span>`;
                } else if (isWrong) {
                  rowCls = "border-[#EF4444] bg-[#FEF2F2]/70 text-slate-900 font-semibold";
                  badgeCls = "border-[#DC2626] text-[#DC2626] bg-white";
                  rightTag = `<span class="px-2.5 py-0.5 rounded-md bg-[#FEE2E2] text-[#B91C1C] text-[10.5px] font-bold">Incorrecto</span>`;
                }
                return `
                  <div class="px-3.5 py-2.5 rounded-xl border ${rowCls} flex items-center justify-between gap-2">
                    <div class="flex items-center gap-3">
                      <span class="w-5 h-5 rounded-full border ${badgeCls} font-bold text-[10.5px] flex items-center justify-center shrink-0">${letters[oIdx]}</span>
                      <span>${optTxt}</span>
                    </div>
                    ${rightTag}
                  </div>
                `;
              }).join('')}
            </div>

            <div class="p-3 rounded-xl bg-[#ECFDF5]/70 border border-[#A7F3D0] text-[11px] text-slate-700 leading-relaxed space-y-1">
              <strong class="text-slate-900 block">Explicación</strong>
              <div>${pq.exp}</div>
            </div>
          </div>
        `;
      } else {
        const rTitle = rtIdx === 11 ? "Descubre el mensaje" : `Refuerzo P${rtIdx - 11}`;
        slideBodyHTML = `
          <div class="space-y-3">
            <div class="text-sm font-extrabold text-slate-900">${rTitle}: Actividad de consolidación</div>
            <div class="p-4 rounded-2xl border border-slate-200 bg-[#FAFAFA] space-y-2 text-xs text-slate-800 leading-relaxed">
              <p>Aplica lo aprendido leyendo las filas y columnas de doble entrada para descifrar la pista oculta.</p>
              <div class="p-3 rounded-xl bg-white border border-slate-200 flex items-center gap-2">
                <span class="text-slate-400 font-bold">[</span>
                <span class="px-4 py-1 rounded-lg bg-emerald-50 border border-emerald-200 font-extrabold text-emerald-800">Tabla de doble entrada completada</span>
                <span class="text-slate-400 font-bold">]</span>
              </div>
            </div>
          </div>
        `;
      }

      // Roll Call Modal ("Lista de asistencia") triggered by top "Pasar lista" button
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
        <div onclick="m2SimState.rtRollCallModalOpen=false; m2SimState.rtRollCallOpenMenuId=null; rerenderActiveClassroomSim()"
             class="absolute inset-0 bg-slate-950/50 z-50 flex items-center justify-center p-4">
          <div onclick="event.stopPropagation(); if(m2SimState.rtRollCallOpenMenuId){m2SimState.rtRollCallOpenMenuId=null; rerenderActiveClassroomSim();}" style="background-color:#FFFFFF;" class="w-full max-w-lg bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[86vh]">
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
                <button type="button" onclick="event.stopPropagation(); m2SimState.rtRollCallFilter='todo'; rerenderActiveClassroomSim()" class="pb-2 border-b-2 cursor-pointer ${m2SimState.rtRollCallFilter==='todo' ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-400'}">Todo <span class="text-emerald-600">${recordsToday.length}</span></button>
                <button type="button" onclick="event.stopPropagation(); m2SimState.rtRollCallFilter='comprobar'; rerenderActiveClassroomSim()" class="pb-2 border-b-2 cursor-pointer ${m2SimState.rtRollCallFilter==='comprobar' ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-400'}">Comprobar ${rcComprobarCount}</button>
                <button type="button" onclick="event.stopPropagation(); m2SimState.rtRollCallFilter='ausente'; rerenderActiveClassroomSim()" class="pb-2 border-b-2 cursor-pointer ${m2SimState.rtRollCallFilter==='ausente' ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-400'}">Ausente ${rcAusenteCount}</button>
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
                      <button type="button" onclick="event.stopPropagation(); m2SimState.rtRollCallOpenMenuId=(m2SimState.rtRollCallOpenMenuId==='${rec.id}' ? null : '${rec.id}'); rerenderActiveClassroomSim()"
                              class="px-3 py-1 rounded-lg border text-[11px] font-semibold flex items-center gap-1.5 cursor-pointer ${pillStyle}">
                        <span>${rec.status}</span>
                        <i class="fa-solid fa-chevron-down text-[9px]"></i>
                      </button>
                      ${isMenuOpen ? `
                        <div onclick="event.stopPropagation()" style="background-color:#FFFFFF;" class="absolute right-8 ${idx >= rcVisibleRecords.length - 2 ? 'bottom-8' : 'top-8'} z-50 w-36 bg-white rounded-xl border border-slate-200 shadow-xl py-1 text-xs">
                          <button type="button" onclick="event.stopPropagation(); setM2StudentAttendanceStatus('${rec.id}', 'Ausente'); m2SimState.rtRollCallOpenMenuId=null; rerenderActiveClassroomSim()" class="w-full px-3 py-1.5 text-left hover:bg-amber-50 text-amber-700 font-semibold flex items-center gap-2 cursor-pointer"><span class="w-2 h-2 rounded-full bg-amber-500"></span>Ausente</button>
                          <button type="button" onclick="event.stopPropagation(); setM2StudentAttendanceStatus('${rec.id}', 'Asistencia'); m2SimState.rtRollCallOpenMenuId=null; rerenderActiveClassroomSim()" class="w-full px-3 py-1.5 text-left hover:bg-purple-50 text-purple-700 font-semibold flex items-center gap-2 cursor-pointer"><span class="w-2 h-2 rounded-full bg-purple-600"></span>Asistencia</button>
                          <button type="button" onclick="event.stopPropagation(); setM2StudentAttendanceStatus('${rec.id}', 'Comprobar'); m2SimState.rtRollCallOpenMenuId=null; rerenderActiveClassroomSim()" class="w-full px-3 py-1.5 text-left hover:bg-slate-50 text-slate-700 font-semibold flex items-center gap-2 cursor-pointer"><span class="w-2 h-2 rounded-full bg-slate-400"></span>Comprobar</button>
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
              <button type="button" onclick="m2SimState.rtRollCallModalOpen=false; m2SimState.rtRollCallOpenMenuId=null; rerenderActiveClassroomSim()"
                      class="px-4 py-1.5 rounded-xl border border-slate-200 text-slate-700 font-semibold text-xs hover:bg-slate-50 cursor-pointer">
                Cerrar
              </button>
            </div>
          </div>
        </div>
      ` : '';

      const renderStageBox = (stageTitle, openFlagKey, itemsArr) => `
        <div class="rounded-xl border border-slate-200/80 bg-[#F9FAFB] overflow-hidden">
          <button type="button" onclick="m2SimState.${openFlagKey}=!m2SimState.${openFlagKey}; rerenderActiveClassroomSim()"
                  class="w-full p-2.5 flex items-center justify-between text-left hover:bg-slate-100/60 transition cursor-pointer">
            <div class="flex items-center gap-2 min-w-0">
              <span class="w-6 h-6 rounded-lg bg-white border border-slate-200 text-slate-400 flex items-center justify-center text-[10px] shrink-0"><i class="fa-regular fa-file-lines"></i></span>
              <div class="min-w-0">
                <div class="text-[9.5px] text-slate-400">Calificación individual</div>
                <div class="font-extrabold text-slate-900 truncate">${stageTitle}</div>
              </div>
            </div>
            <i class="fa-solid fa-chevron-${m2SimState[openFlagKey] ? 'up' : 'down'} text-[10px] text-slate-400 shrink-0"></i>
          </button>
          ${m2SimState[openFlagKey] ? `
            <div class="px-2 pb-2 space-y-1">
              ${itemsArr.map(s => `
                <button type="button" onclick="m2SimState.realtimeSlideIdx=${s.idx}; rerenderActiveClassroomSim()"
                        class="w-full text-left px-2.5 py-1.5 rounded-lg flex items-center gap-2 transition cursor-pointer ${rtIdx===s.idx ? 'bg-[#ECFDF5] font-bold text-slate-900' : 'text-slate-600 hover:bg-white'} ${s.isSummary ? 'mt-1 border-t border-slate-200/70 pt-2' : ''}">
                  ${s.isSummary ? '' : `<span class="font-mono text-[10px] text-slate-400 shrink-0">${s.score}</span>`}
                  <span class="truncate">${s.label}</span>
                </button>
              `).join('')}
            </div>
          ` : ''}
        </div>
      `;

      const isRightPanelOpen = !curSlideObj.isSummary && (m2SimState.rtStudentDetailOpen || m2SimState.rtRefMaterialOpen);
      const centerColSpanClass = isRightPanelOpen ? 'lg:col-span-6' : 'lg:col-span-9';
      const regularSlides = allRtItems.filter(s => !s.isSummary);
      const curRegularPos = Math.max(1, regularSlides.findIndex(s => s.idx === rtIdx) + 1);
      const prevAnySlide = allRtItems[Math.max(0, allRtItems.findIndex(s => s.idx === rtIdx) - 1)]?.idx || 1;
      const nextAnySlide = allRtItems[Math.min(allRtItems.length - 1, allRtItems.findIndex(s => s.idx === rtIdx) + 1)]?.idx || 1;

      const refToastHTML = m2SimState.rtRefToastType ? `
        <div style="background-color:#ECFDF5;" class="fixed top-14 right-6 z-50 max-w-xs p-3.5 rounded-2xl bg-[#ECFDF5] border border-[#34D399] text-[#065F46] shadow-[0_12px_30px_rgba(6,95,70,0.18)] text-xs flex items-start gap-2.5">
          <i class="fa-solid fa-check text-[#059669] mt-0.5"></i>
          <div class="space-y-0.5">
            <div class="font-extrabold text-[#047857]">${m2SimState.rtRefToastType === 'deleted' ? 'Eliminado' : (m2SimState.rtRefToastType === 'cart_added' ? 'Agregado' : 'Guardar completo')}</div>
            <p class="text-[11.5px] leading-snug text-[#065F46]">${m2SimState.rtRefToastType === 'deleted' ? 'El material de referencia ha sido eliminado.' : (m2SimState.rtRefToastType === 'cart_added' ? 'Agregado a la lista de aprendizaje recomendado.' : 'He guardado su material de referencia.')}</p>
          </div>
        </div>
      ` : '';

      const refDeleteConfirmModalHTML = m2SimState.rtRefDeleteConfirmId ? `
        <div onclick="m2SimState.rtRefDeleteConfirmId=null; rerenderActiveClassroomSim()"
             class="absolute inset-0 bg-slate-950/50 z-50 flex items-center justify-center p-4">
          <div onclick="event.stopPropagation()" style="background-color:#FFFFFF;" class="w-full max-w-xs bg-white rounded-2xl border border-slate-200 shadow-2xl p-5 space-y-4 text-left">
            <h5 class="text-base font-extrabold text-slate-900 leading-snug">Eliminar material de referencia</h5>
            <p class="text-xs text-slate-500 leading-relaxed">
              Una vez eliminado, no se puede cancelar. Materiales de referencia <strong class="text-slate-800">¿Desea</strong> eliminar?
            </p>
            <div class="flex items-center justify-end gap-2 pt-1">
              <button type="button" onclick="m2SimState.rtRefDeleteConfirmId=null; rerenderActiveClassroomSim()"
                      class="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer">
                Cancelar
              </button>
              <button type="button" onclick="confirmDeleteM2ReferenceMaterial()"
                      style="background-color:#F87171;"
                      class="px-4 py-2 rounded-xl hover:opacity-95 text-white text-xs font-bold shadow-2xs cursor-pointer">
                Eliminar
              </button>
            </div>
          </div>
        </div>
      ` : '';

      return `
        <div onclick="if(m2SimState.rtRefOpenMenuId){m2SimState.rtRefOpenMenuId=null; rerenderActiveClassroomSim();}"
             class="grid grid-cols-1 lg:grid-cols-12 gap-3 h-[calc(100vh-172px)] min-h-[460px]">
          <!-- LEFT PANEL (3 Cols): Independent Scrollbar + Clickable "Lista de clases" Drawer -->
          <div class="lg:col-span-3 h-full bg-white rounded-2xl border border-slate-200/80 shadow-[0_2px_10px_rgba(15,23,42,0.03)] p-3.5 flex flex-col overflow-hidden">
            <div class="flex items-center justify-between text-xs border-b border-slate-100 pb-2 shrink-0">
              <button type="button" onclick="m2SimState.realtimeLessonNum=${prevPubLessonNum}; m2SimState.realtimeSlideIdx=1; rerenderActiveClassroomSim()" class="w-6 h-6 rounded hover:bg-slate-100 text-slate-400 hover:text-slate-700 flex items-center justify-center cursor-pointer">‹</button>
              <button type="button" onclick="m2SimState.rtLessonDrawerOpen=true; m2SimState.rtDrawerJustOpened=true; rerenderActiveClassroomSim()"
                      title="Abrir Lista de clases"
                      class="px-2 py-1 rounded-lg hover:bg-slate-100 font-semibold text-slate-700 flex items-center gap-1.5 transition cursor-pointer">
                <i class="fa-solid fa-bars text-slate-400 text-[11px]"></i>
                <span>Lista de clases: <strong class="text-slate-900">${pubPosDisplay}</strong></span>
              </button>
              <button type="button" onclick="m2SimState.realtimeLessonNum=${nextPubLessonNum}; m2SimState.realtimeSlideIdx=1; rerenderActiveClassroomSim()" class="w-6 h-6 rounded hover:bg-slate-100 text-slate-400 hover:text-slate-700 flex items-center justify-center cursor-pointer">›</button>
            </div>

            <div class="space-y-1 py-2.5 shrink-0">
              <div class="flex items-center gap-1.5">
                <span class="w-5 h-5 rounded-md bg-purple-100 text-purple-600 flex items-center justify-center text-[10px]"><i class="fa-solid fa-cube"></i></span>
                <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#ECFDF5] text-[#059669] text-[10.5px] font-semibold">
                  <i class="fa-solid fa-lock-open text-[9px]"></i> ${curVis}
                </span>
              </div>
              <h5 class="text-[13px] font-extrabold text-slate-900 leading-snug pt-0.5">${curLesson.title}</h5>
              <div class="text-[11px] text-slate-400">${curLesson.unit}</div>
            </div>

            <div id="m2RtLeftScroll" class="space-y-2 text-[11px] flex-1 overflow-y-auto custom-scroll pr-1">
              ${renderStageBox('Repaso y anticipación', 'rtStage1Open', stage1Items)}
              ${isMathClass ? '' : renderStageBox('Comprensión', 'rtStage2Open', stage2Items)}
              ${isMathClass ? '' : renderStageBox('Ejercitación modelada y guiada', 'rtStage3Open', stage3Items)}
              ${isMathClass ? '' : renderStageBox('Refuerzo posterior', 'rtStage4Open', stage4Items)}
            </div>
          </div>

          <!-- CENTER PANEL (6 or 9 Cols): Independent Scrollbar + Compact Natural Layout -->
          <div class="${centerColSpanClass} h-full bg-white rounded-2xl border border-slate-200/80 shadow-[0_2px_10px_rgba(15,23,42,0.03)] p-3.5 flex flex-col overflow-hidden relative">
            <div class="flex items-center justify-between border-b border-slate-100 pb-2 text-xs gap-2 flex-wrap shrink-0">
              <div class="flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-slate-200 bg-white font-semibold text-slate-700 shadow-2xs">
                <i class="fa-solid fa-chalkboard-user text-[#10B981]"></i>
                <span>${selDetailStu ? selDetailStu.fullName.split(',')[0] + ' ' + (selDetailStu.fullName.split(',')[1]?.trim().slice(0,4) || '') + '...' : 'Profesor'}</span>
                <button type="button" onclick="const idx=rtStudentRows.findIndex(s=>s.id===m2SimState.rtSelectedStudentId); m2SimState.rtSelectedStudentId = idx<=0 ? rtStudentRows[rtStudentRows.length-1].id : rtStudentRows[idx-1].id; rerenderActiveClassroomSim()" class="text-slate-400 hover:text-slate-700 px-0.5 cursor-pointer">◂</button>
                <button type="button" onclick="const idx=rtStudentRows.findIndex(s=>s.id===m2SimState.rtSelectedStudentId); m2SimState.rtSelectedStudentId = idx>=rtStudentRows.length-1 ? null : rtStudentRows[idx+1].id; rerenderActiveClassroomSim()" class="text-slate-400 hover:text-slate-700 px-0.5 cursor-pointer">▸</button>
              </div>
              <div class="flex items-center gap-1.5 shrink-0">
                ${curSlideObj.isSummary ? '' : `
                  <button type="button" onclick="if(currentSelectedModuleId==='M4'){clearSimMistakeToast(); if(m4SimState.step===6){m4SimState.browserTab='modo_clase';}else{m4SimState.confirmModalOpen=true;} renderM4ClassModeToolsSimulator(document.getElementById('practiceStudioViewport'));} else if(currentSelectedModuleId==='M5'){clearSimMistakeToast(); m5SimState.confirmModalOpen=true; renderM5MonitoringMetricsSimulator(document.getElementById('practiceStudioViewport'));}"
                          class="px-3 py-1 rounded-lg border border-slate-200 bg-white ${(currentSelectedModuleId==='M4' || currentSelectedModuleId==='M5') ? 'hover:border-[#2563EB] hover:bg-blue-50/60 cursor-pointer' : ''} text-slate-700 font-semibold shadow-2xs flex items-center gap-1.5 transition">
                    <i class="fa-solid fa-rotate text-slate-400"></i>
                    <span>Modo Clase</span>
                    <i class="fa-solid fa-arrow-up-right-from-square text-[10px] text-slate-400"></i>
                  </button>
                  <button type="button" onclick="m2SimState.rtRefMaterialOpen=!m2SimState.rtRefMaterialOpen; if(m2SimState.rtRefMaterialOpen){m2SimState.rtStudentDetailOpen=false;} rerenderActiveClassroomSim()"
                          title="Material de referencia"
                          class="w-7 h-7 rounded-lg border flex items-center justify-center text-xs transition cursor-pointer ${m2SimState.rtRefMaterialOpen ? 'bg-[#ECFDF5] border-[#34D399] text-[#059669]' : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'}">
                    <i class="fa-solid fa-puzzle-piece"></i>
                  </button>
                `}
                <button type="button" onclick="m2SimState.rtStudentDetailOpen=!m2SimState.rtStudentDetailOpen; if(m2SimState.rtStudentDetailOpen){m2SimState.rtRefMaterialOpen=false;} rerenderActiveClassroomSim()"
                        title="Mostrar u ocultar Detalle por estudiante"
                        class="w-7 h-7 rounded-lg border flex items-center justify-center text-xs transition cursor-pointer ${m2SimState.rtStudentDetailOpen && !curSlideObj.isSummary ? 'bg-[#ECFDF5] border-[#34D399] text-[#059669]' : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'}">
                  <i class="fa-solid fa-user-group"></i>
                </button>
              </div>
            </div>

            <div id="m2RtCenterScroll" class="space-y-2.5 py-2.5 flex-1 overflow-y-auto custom-scroll pr-1">
              <div class="text-[11px] text-slate-500 flex items-center gap-1">
                <i class="fa-solid fa-user-group text-[#2563EB] text-[10px]"></i>
                <span>Grupo</span>
                <span class="font-semibold text-slate-700">${curSlideObj.stage}</span>
                <span>/</span>
                <i class="fa-solid fa-star text-amber-400 text-[10px]"></i>
                <strong class="text-slate-900">${curSlideObj.label}</strong>
              </div>
              ${slideBodyHTML}
            </div>

            <div class="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 shrink-0">
              <button type="button" onclick="m2SimState.realtimeSlideIdx=${prevAnySlide}; rerenderActiveClassroomSim()" class="px-2.5 py-1 rounded hover:bg-slate-100 cursor-pointer">‹ Anterior</button>
              <span class="font-mono font-bold text-slate-700">${curSlideObj.isSummary ? '18 / 18' : `${curRegularPos} / 14`}</span>
              <button type="button" onclick="m2SimState.realtimeSlideIdx=${nextAnySlide}; rerenderActiveClassroomSim()" class="px-2.5 py-1 rounded hover:bg-slate-100 cursor-pointer">Siguiente ›</button>
            </div>
          </div>

          <!-- RIGHT PANEL (3 Cols): Material de referencia -->
          ${!curSlideObj.isSummary && m2SimState.rtRefMaterialOpen ? (() => {
            const rawList = m2SimState.rtRefMaterialsList || [];
            const refList = m2SimState.rtRefSortOrder === 'az'
              ? [...rawList].sort((a, b) => (a.title || '').localeCompare(b.title || ''))
              : rawList;
            const canSaveRef = !!(m2SimState.rtRefDraftTitle || '').trim() && (!!m2SimState.rtRefDraftFileName || !!(m2SimState.rtRefDraftBody || '').trim());

            return `
              <div class="lg:col-span-3 h-full bg-white rounded-2xl border border-slate-200/80 shadow-[0_2px_10px_rgba(15,23,42,0.03)] p-4 flex flex-col justify-between overflow-hidden">
                <div class="space-y-2.5 shrink-0">
                  <div class="flex items-center justify-between">
                    <span class="text-sm font-extrabold text-slate-900">Material de referencia</span>
                    <button type="button" onclick="m2SimState.rtRefMaterialOpen=false; m2SimState.rtRefAddingMode=false; m2SimState.rtRefEditingId=null; rerenderActiveClassroomSim()" title="Cerrar Material de referencia" class="w-6 h-6 rounded hover:bg-slate-100 text-slate-400 hover:text-slate-800 flex items-center justify-center text-base cursor-pointer">×</button>
                  </div>

                  <div class="border-b border-slate-200 flex items-center gap-4 text-xs font-bold">
                    <span class="pb-2 border-b-2 border-[#2563EB] text-[#2563EB]">Mi material</span>
                  </div>

                  ${refList.length > 0 ? `
                    <div class="pt-0.5">
                      <select onchange="m2SimState.rtRefSortOrder=this.value; rerenderActiveClassroomSim()"
                              class="px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-[11px] font-semibold text-slate-700 cursor-pointer">
                        <option value="newest" ${m2SimState.rtRefSortOrder==='newest' ? 'selected' : ''}>Ordena... (Reciente)</option>
                        <option value="az" ${m2SimState.rtRefSortOrder==='az' ? 'selected' : ''}>Ordena... (A - Z)</option>
                      </select>
                    </div>
                  ` : ''}
                </div>

                <div class="flex-1 overflow-y-auto custom-scroll my-2.5 pr-0.5 flex flex-col">
                  ${refList.length === 0 ? `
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
                      ${refList.map(item => {
                        const isCardMenuOpen = m2SimState.rtRefOpenMenuId === item.id;
                        return `
                          <div class="p-3 rounded-2xl border border-slate-200/90 bg-white hover:border-slate-300 transition space-y-2 text-xs relative shadow-2xs">
                            <div class="flex items-center justify-between gap-2">
                              <div class="font-extrabold text-slate-900 truncate">${item.title}</div>
                              <button type="button" onclick="event.stopPropagation(); m2SimState.rtRefOpenMenuId=(m2SimState.rtRefOpenMenuId==='${item.id}' ? null : '${item.id}'); rerenderActiveClassroomSim()"
                                      class="w-6 h-6 rounded-lg hover:bg-slate-100 text-slate-500 flex items-center justify-center font-bold cursor-pointer shrink-0">
                                •••
                              </button>
                            </div>

                            ${isCardMenuOpen ? `
                              <div onclick="event.stopPropagation()" style="background-color:#FFFFFF;" class="absolute right-3 top-9 z-40 w-36 bg-white rounded-2xl border border-slate-200 shadow-xl py-1.5 text-xs">
                                <button type="button" onclick="startEditM2ReferenceMaterial('${item.id}')" class="w-full px-3.5 py-2 text-left hover:bg-slate-50 font-semibold text-slate-800 cursor-pointer">Editar</button>
                                <button type="button" onclick="m2SimState.rtRefOpenMenuId=null; m2SimState.rtRefDeleteConfirmId='${item.id}'; rerenderActiveClassroomSim()" class="w-full px-3.5 py-2 text-left hover:bg-rose-50 font-semibold text-rose-500 cursor-pointer">Eliminar</button>
                                <div class="my-1 border-t border-slate-100"></div>
                                <div class="px-3.5 py-1.5 text-[10.5px] text-slate-500 leading-snug">
                                  <div class="font-semibold text-slate-700">by.${item.authorRole || 'Docente'}</div>
                                  <div>${item.dateStr || '29/11/2026'}</div>
                                </div>
                              </div>
                            ` : ''}

                            ${item.fileType === 'image' && item.dataUrl ? `
                              <div class="rounded-xl border border-slate-100 bg-[#FAFAFA] p-1.5 flex items-center justify-center">
                                <img src="${item.dataUrl}" alt="${item.title}" class="w-full max-h-36 object-contain rounded-lg">
                              </div>
                            ` : (item.fileName ? `
                              <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center gap-2.5">
                                <span class="w-8 h-8 rounded-lg bg-emerald-100 text-[#059669] flex items-center justify-center shrink-0"><i class="fa-solid fa-file-lines text-sm"></i></span>
                                <div class="min-w-0 flex-1">
                                  <div class="font-bold text-slate-800 truncate text-[11px]">${item.fileName}</div>
                                  <div class="text-[10px] text-slate-400">${item.fileSize || 'Archivo adjunto'}</div>
                                </div>
                              </div>
                            ` : '')}

                            ${item.body ? `<p class="text-[11px] text-slate-600 leading-snug">${item.body}</p>` : ''}

                            ${item.dataUrl ? `
                              <a href="${item.dataUrl}" download="${item.fileName || (item.title + '.png')}" class="inline-flex items-center gap-1.5 text-[10.5px] font-bold text-[#2563EB] hover:underline">
                                <i class="fa-solid fa-arrow-up-right-from-square text-[9px]"></i>
                                <span>Ver / Descargar archivo</span>
                              </a>
                            ` : ''}
                          </div>
                        `;
                      }).join('')}
                    </div>
                  `}
                </div>

                <div class="shrink-0">
                  ${m2SimState.rtRefAddingMode ? `
                    <div class="space-y-2.5 text-xs bg-white pt-1">
                      <input type="text" value="${m2SimState.rtRefDraftTitle || ''}" oninput="m2SimState.rtRefDraftTitle=this.value; const btn=document.getElementById('btnSaveM2RefMat'); if(btn){ const ok=!!this.value.trim() && (!!m2SimState.rtRefDraftFileName || !!(m2SimState.rtRefDraftBody||'').trim()); btn.disabled=!ok; btn.style.backgroundColor=ok?'#10B981':'#B8D4FE'; btn.className=ok?'px-4 py-2 rounded-xl text-white font-bold text-xs shadow-2xs transition cursor-pointer':'px-4 py-2 rounded-xl text-white font-bold text-xs transition cursor-not-allowed'; }"
                             placeholder="Ingrese título"
                             class="w-full px-3.5 py-2 rounded-xl border border-slate-900 bg-white text-slate-900 font-medium placeholder:text-slate-400 focus:outline-none">

                      <div class="rounded-xl border border-slate-300 bg-white p-2.5 space-y-2">
                        ${m2SimState.rtRefDraftFileName ? `
                          <div class="relative rounded-xl border border-slate-200 bg-[#FAFAFA] p-2 flex flex-col items-center justify-center">
                            <button type="button" onclick="m2SimState.rtRefDraftFileName=''; m2SimState.rtRefDraftFileSize=''; m2SimState.rtRefDraftDataUrl=''; rerenderActiveClassroomSim()"
                                    title="Quitar archivo" class="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-slate-800/75 text-white text-[10px] flex items-center justify-center cursor-pointer">×</button>
                            ${m2SimState.rtRefDraftFileType === 'image' && m2SimState.rtRefDraftDataUrl ? `
                              <img src="${m2SimState.rtRefDraftDataUrl}" alt="Vista previa" class="w-full max-h-28 object-contain rounded-lg">
                              <span class="text-[10px] text-slate-500 mt-1 truncate max-w-full">${m2SimState.rtRefDraftFileName}</span>
                            ` : `
                              <div class="py-2 flex items-center gap-2 text-slate-800 font-semibold text-[11px] max-w-full">
                                <i class="fa-solid fa-file-circle-check text-[#10B981] text-base shrink-0"></i>
                                <span class="truncate">${m2SimState.rtRefDraftFileName}</span>
                              </div>
                            `}
                          </div>
                        ` : `
                          <textarea rows="2" oninput="m2SimState.rtRefDraftBody=this.value; const btn=document.getElementById('btnSaveM2RefMat'); if(btn){ const ok=!!(m2SimState.rtRefDraftTitle||'').trim() && (!!m2SimState.rtRefDraftFileName || !!this.value.trim()); btn.disabled=!ok; btn.style.backgroundColor=ok?'#10B981':'#B8D4FE'; btn.className=ok?'px-4 py-2 rounded-xl text-white font-bold text-xs shadow-2xs transition cursor-pointer':'px-4 py-2 rounded-xl text-white font-bold text-xs transition cursor-not-allowed'; }"
                                    placeholder="Por favor, ingrese el contenido."
                                    class="w-full text-xs text-slate-800 placeholder:text-slate-400 resize-none focus:outline-none">${m2SimState.rtRefDraftBody || ''}</textarea>
                        `}

                        <div class="flex items-center gap-4 pt-1 text-[11px] font-semibold text-slate-600">
                          <label class="flex items-center gap-1.5 hover:text-slate-900 cursor-pointer">
                            <input type="file" accept="image/*" onchange="handleM2RefFileUpload(this, 'image')" class="hidden">
                            <i class="fa-regular fa-image text-slate-500"></i>
                            <span>Agregar imagen</span>
                          </label>
                          <label class="flex items-center gap-1.5 hover:text-slate-900 cursor-pointer">
                            <input type="file" onchange="handleM2RefFileUpload(this, 'file')" class="hidden">
                            <i class="fa-solid fa-arrow-up-from-bracket text-slate-500"></i>
                            <span>Subir archivo</span>
                          </label>
                        </div>
                      </div>

                      <div class="flex items-center justify-end gap-3 pt-0.5">
                        <button type="button" onclick="m2SimState.rtRefAddingMode=false; m2SimState.rtRefEditingId=null; m2SimState.rtRefDraftTitle=''; m2SimState.rtRefDraftBody=''; m2SimState.rtRefDraftFileName=''; m2SimState.rtRefDraftDataUrl=''; rerenderActiveClassroomSim()"
                                class="px-3 py-2 text-xs font-semibold text-slate-700 hover:text-slate-950 cursor-pointer">
                          Cancelar
                        </button>
                        <button type="button" id="btnSaveM2RefMat" ${canSaveRef ? '' : 'disabled'} onclick="saveM2ReferenceMaterial()"
                                style="background-color:${canSaveRef ? '#10B981' : '#B8D4FE'};"
                                class="px-4 py-2 rounded-xl text-white font-bold text-xs transition ${canSaveRef ? 'shadow-2xs cursor-pointer' : 'cursor-not-allowed'}">
                          Guardar
                        </button>
                      </div>
                    </div>
                  ` : `
                    <button type="button" onclick="m2SimState.rtRefAddingMode=true; m2SimState.rtRefEditingId=null; m2SimState.rtRefDraftTitle=''; m2SimState.rtRefDraftBody=''; m2SimState.rtRefDraftFileName=''; m2SimState.rtRefDraftDataUrl=''; rerenderActiveClassroomSim()"
                            style="background-color:#2563EB;"
                            class="w-full py-2.5 px-3 rounded-xl hover:opacity-95 text-white font-bold text-xs shadow-2xs transition flex items-center justify-center gap-1.5 cursor-pointer">
                      <i class="fa-solid fa-plus text-[11px]"></i>
                      <span>Agregar material de referencia</span>
                    </button>
                  `}
                </div>
              </div>
            `;
          })() : ''}

          <!-- RIGHT PANEL (3 Cols): Detalle por estudiante -->
          ${!curSlideObj.isSummary && m2SimState.rtStudentDetailOpen ? `
            <div class="lg:col-span-3 h-full bg-white rounded-2xl border border-slate-200/80 shadow-[0_2px_10px_rgba(15,23,42,0.03)] p-3.5 flex flex-col overflow-hidden">
              <div class="space-y-2.5 shrink-0">
                <div class="flex items-center justify-between">
                  <span class="text-xs font-extrabold text-slate-900">Detalle por estudiante <span class="text-[#10B981]">10</span></span>
                  <button type="button" onclick="m2SimState.rtStudentDetailOpen=false; rerenderActiveClassroomSim()" title="Cerrar panel" class="text-slate-400 hover:text-slate-700 text-xs cursor-pointer">×</button>
                </div>

                <div class="grid grid-cols-2 gap-2 pt-0.5">
                  <div>
                    <div class="text-[9.5px] font-bold text-slate-600 leading-tight">Tasa de finalización de entrega de clase</div>
                    <div class="text-[9px] text-slate-400 mt-0.5">De 10 estudiantes 6 personas</div>
                    <div class="text-lg font-extrabold text-slate-900 mt-0.5">60<span class="text-[10px] font-bold">%</span></div>
                  </div>
                  <div>
                    <div class="text-[9.5px] font-bold text-slate-600 leading-tight flex items-center gap-1">Tasa de respuesta correcta de la clase <i class="fa-regular fa-circle-question text-slate-400"></i></div>
                    <div class="text-[9px] text-slate-400 mt-0.5">6 personas Promedio</div>
                    <div class="text-lg font-extrabold text-slate-900 mt-0.5">83<span class="text-[10px] font-bold">%</span></div>
                  </div>
                </div>

                <div class="grid grid-cols-12 text-[9.5px] font-semibold text-slate-400 border-b border-slate-100 pb-1">
                  <div class="col-span-6">Nombre</div>
                  <div class="col-span-3 text-center">Estado</div>
                  <div class="col-span-3 text-right leading-tight">Tiempo de<br>aprendizaje</div>
                </div>

                <div onclick="m2SimState.rtSelectedStudentId=null; rerenderActiveClassroomSim()"
                     class="px-2.5 py-2 rounded-xl border transition cursor-pointer flex items-center justify-between text-[11px] font-bold ${!m2SimState.rtSelectedStudentId ? 'bg-[#ECFDF5] border-[#A7F3D0] text-slate-900' : 'bg-slate-50 border-slate-200/70 text-slate-600 hover:bg-slate-100'}">
                  <div class="flex items-center gap-2.5">
                    <span class="text-slate-400 font-mono">#</span>
                    <span>Pantalla del profesor</span>
                  </div>
                  <i class="fa-solid fa-desktop text-[#059669]"></i>
                </div>
              </div>

              <div id="m2RtRightScroll" class="divide-y divide-slate-100 text-[10.5px] flex-1 overflow-y-auto custom-scroll mt-1.5 pr-0.5">
                ${rtStudentRows.map(sr => {
                  const isStuSel = m2SimState.rtSelectedStudentId === sr.id;
                  const isForcedErrRow = m2SimState.rtForcedWrongCell && m2SimState.rtForcedWrongCell.stuId === sr.id && m2SimState.rtForcedWrongCell.slideIdx === rtIdx;
                  const mathCorrectL = (rtIdx === 2 || rtIdx === 3 || rtIdx === 6 || rtIdx === 8 || rtIdx === 9) ? 'A' : 'B';
                  const mathWrongL = mathCorrectL === 'A' ? 'B' : 'A';
                  const mathSeed = (sr.id.charCodeAt(0) * 7 + sr.n * 13 + rtIdx * 5) % 4;
                  const mathStatus = !sr.status ? '' : ((sr.status.includes('×') || mathSeed !== 0) ? `× ${mathWrongL}` : `○ ${mathCorrectL}`);
                  const baseStatus = isMathClass ? mathStatus : sr.status;
                  const displayStatus = isForcedErrRow ? `× ${mathWrongL}` : baseStatus;
                  const displayDot = (isForcedErrRow || displayStatus.includes('×')) ? 'bg-rose-500' : sr.dot;
                  return `
                    <div onclick="m2SimState.rtSelectedStudentId='${sr.id}'; m2SimState.rtForcedWrongCell=null; rerenderActiveClassroomSim()"
                         title="${sr.fullName} — ${isForcedErrRow ? 'Incorrecta (A)' : sr.ans}"
                         class="py-2 px-1.5 grid grid-cols-12 items-center transition cursor-pointer rounded-lg ${isStuSel ? 'bg-blue-50/90 ring-1 ring-blue-300' : 'hover:bg-slate-50'}">
                      <div class="col-span-6 flex items-center gap-1.5 min-w-0">
                        <span class="text-slate-400 font-mono w-3.5 text-[10px] shrink-0">${sr.n}</span>
                        <span class="w-2 h-2 rounded-full ${displayDot} shrink-0"></span>
                        <span class="truncate font-normal text-slate-800">${sr.name}</span>
                      </div>
                      <div class="col-span-3 text-center font-mono text-[10px] font-bold ${displayStatus.includes('×') ? 'text-rose-500' : 'text-[#2563EB]'}">${displayStatus}</div>
                      <div class="col-span-3 text-right font-mono text-[9.5px] text-slate-500">${sr.time}</div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          ` : ''}
        </div>
        ${rollCallModalHTML}
        ${lessonDrawerModalHTML}
        ${refDeleteConfirmModalHTML}
        ${refToastHTML}
      `;
    }

    function openM2SummaryAiSenderModal(stuId, stuFullName) {
      m2SimState.aiSummaryMode = true;
      m2SimState.aiModalTargetStudent = { id: stuId, name: stuFullName };
      m2SimState.aiRecommendedCart = [];
      m2SimState.aiRecommendedOpen = true;
      m2SimState.aiCartDropdownKey = null;
      m2SimState.aiConfigDetailsOpen = false;
      m2SimState.aiTaskTitle = '[Refuerzo] Aprendizaje personalizado';
      m2SimState.aiTaskStartDate = '01/12/2026';
      m2SimState.aiTaskEndDate = '';
      m2SimState.aiTaskNoEndDate = true;
      m2SimState.aiCalendarOpen = false;
      m2SimState.aiModalOpen = true;
      rerenderActiveClassroomSim();
    }

    function addM2SummaryCartItem(qCode, tagLabel) {
      if (!Array.isArray(m2SimState.aiRecommendedCart)) m2SimState.aiRecommendedCart = [];
      if (!m2SimState.aiRecommendedCart.some(it => it.qCode === qCode)) {
        m2SimState.aiRecommendedCart.push({ qCode: qCode, tag: tagLabel || 'Repaso' });
      }
      m2SimState.aiCartDropdownKey = null;
      m2SimState.aiRecommendedOpen = true;
      m2SimState.rtRefToastType = 'cart_added';
      rerenderActiveClassroomSim();
      setTimeout(() => {
        if (m2SimState.rtRefToastType === 'cart_added') {
          m2SimState.rtRefToastType = null;
          rerenderActiveClassroomSim();
        }
      }, 2200);
    }

    function removeM2SummaryCartItem(qCode) {
      m2SimState.aiRecommendedCart = (m2SimState.aiRecommendedCart || []).filter(it => it.qCode !== qCode);
      rerenderActiveClassroomSim();
    }

    // Centered Modal for "Enviar aprendizaje personalizado con IA"
    function renderM2AiPersonalizedModal() {
      const isMath = (m2SimState.activeClassId === '6A-math' || m2SimState.activeClassId === '2A-math' || m2SimState.activeClassId === '5A-math');
      if (!m2SimState.aiModalOpen) return '';
      const targetStu = m2SimState.aiModalTargetStudent;

      if (m2SimState.aiSummaryMode && targetStu) {
        const cartList = Array.isArray(m2SimState.aiRecommendedCart) ? m2SimState.aiRecommendedCart : [];
        const canSendSummaryAi = cartList.length > 0;
        const summaryQuestionsByStu = {
          cruz: [
            { code: 'T1', status: 'ok' }, { code: 'T2', status: 'ok' }, { code: 'T3', status: 'ok' },
            { code: 'T4', status: 'ok' }, { code: 'T5', status: 'ok' }, { code: 'T6', status: 'ok' },
            { code: 'T7', status: 'ok' }, { code: 'T8', status: 'err' }, { code: 'T9', status: 'err' }
          ],
          escobar: [
            { code: 'T1', status: 'err' }, { code: 'T2', status: 'err' }, { code: 'T3', status: 'ok' },
            { code: 'T4', status: 'err' }, { code: 'T5', status: 'prog' }, { code: 'T6', status: 'empty' },
            { code: 'T7', status: 'empty' }, { code: 'T8', status: 'empty' }, { code: 'T9', status: 'empty' }
          ]
        };
        const qRows = summaryQuestionsByStu[targetStu.id] || [
          { code: 'T1', status: 'err' }, { code: 'T2', status: 'err' }, { code: 'T3', status: 'ok' },
          { code: 'T4', status: 'err' }, { code: 'T5', status: 'ok' }, { code: 'T6', status: 'ok' },
          { code: 'T7', status: 'ok' }, { code: 'T8', status: 'err' }, { code: 'T9', status: 'ok' }
        ];

        const renderSummaryQIcon = (st) => {
          if (st === 'ok') return `<span class="inline-block w-3 h-3 rounded-full border-[1.8px] border-[#2563EB] shrink-0"></span>`;
          if (st === 'err') return `<i class="fa-solid fa-xmark text-[#EF4444] text-xs w-3 text-center shrink-0"></i>`;
          if (st === 'prog') return `<span class="inline-block w-3 h-3 rounded-full border-[1.8px] border-dashed border-[#22C55E] shrink-0"></span>`;
          return `<span class="inline-block w-3 h-3 rounded-full border-[1.6px] border-dashed border-slate-300 shrink-0"></span>`;
        };

        return `
          <div onclick="m2SimState.aiModalOpen=false; m2SimState.aiSummaryMode=false; m2SimState.aiCartDropdownKey=null; m2SimState.aiCalendarOpen=false; rerenderActiveClassroomSim()"
               class="absolute inset-0 bg-slate-950/55 z-50 flex items-center justify-center p-4">
            <div onclick="event.stopPropagation(); if(m2SimState.aiCartDropdownKey){m2SimState.aiCartDropdownKey=null; rerenderActiveClassroomSim();}"
                 style="background-color:#FFFFFF;" class="w-full max-w-xl mx-auto bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[88vh]">
              <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between shrink-0">
                <h4 class="text-base font-extrabold text-slate-900">Enviar aprendizaje personalizado con IA</h4>
                <button type="button" onclick="m2SimState.aiModalOpen=false; m2SimState.aiSummaryMode=false; rerenderActiveClassroomSim()" class="text-slate-400 hover:text-slate-700 text-lg cursor-pointer">×</button>
              </div>

              <div id="m2AiModalScroll" class="p-5 overflow-y-auto custom-scroll space-y-3.5 text-xs flex-1">
                <!-- Objetivo de aprendizaje -->
                <div class="rounded-xl border border-slate-200/90 bg-white overflow-visible">
                  <div class="px-4 py-3 bg-[#F8F9FA] border-b border-slate-200/80 flex items-center justify-between font-bold text-slate-800 rounded-t-xl">
                    <span><i class="fa-solid fa-users text-slate-500 mr-2"></i>Objetivo de aprendizaje</span>
                    <i class="fa-solid fa-chevron-up text-[10px] text-slate-400"></i>
                  </div>
                  <div class="p-4 space-y-3">
                    <div class="space-y-1.5">
                      <label class="block text-[11px] font-bold text-slate-800">Nombre</label>
                      <div class="px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 font-medium">${targetStu.name}</div>
                    </div>
                    <div class="space-y-1">
                      <div class="font-bold text-slate-900">Resultados de aprendizaje y selección</div>
                      <p class="text-[11px] text-slate-500">Presiona el botón del carrito para cada actividad de aprendizaje para seleccionar el tipo de aprendizaje recomendado.</p>
                    </div>
                    <div class="divide-y divide-slate-100 border-t border-slate-100">
                      ${qRows.map(qr => {
                        const isInCart = cartList.some(c => c.qCode === qr.code);
                        const isDropOpen = m2SimState.aiCartDropdownKey === qr.code;
                        return `
                          <div class="py-2.5 px-1 flex items-center justify-between relative">
                            <div class="flex items-center gap-2.5">
                              ${renderSummaryQIcon(qr.status)}
                              <span class="text-slate-400 text-[11px]">Pregunta</span>
                              <span class="font-bold text-slate-900">${qr.code}</span>
                            </div>
                            <button type="button" onclick="event.stopPropagation(); m2SimState.aiCartDropdownKey=(m2SimState.aiCartDropdownKey==='${qr.code}' ? null : '${qr.code}'); rerenderActiveClassroomSim()"
                                    class="w-7 h-7 rounded-lg hover:bg-slate-100 flex items-center justify-center transition cursor-pointer ${isInCart ? 'text-[#16A34A]' : 'text-slate-600'}">
                              <i class="fa-solid fa-cart-shopping text-xs"></i>
                            </button>
                            ${isDropOpen ? `
                              <div onclick="event.stopPropagation()" style="background-color:#FFFFFF;" class="absolute right-2 top-9 z-50 w-36 bg-white rounded-xl border border-slate-200 shadow-xl py-1.5 text-xs">
                                <button type="button" onclick="addM2SummaryCartItem('${qr.code}', 'Repaso')"
                                        class="w-full px-3.5 py-2 text-left hover:bg-slate-100 font-semibold text-slate-800 cursor-pointer">
                                  Repaso
                                </button>
                              </div>
                            ` : ''}
                          </div>
                        `;
                      }).join('')}
                    </div>
                  </div>
                </div>

                <!-- Lista de aprendizaje recomendada Accordion -->
                <div class="rounded-xl border border-slate-200/90 bg-white overflow-hidden">
                  <button type="button" onclick="m2SimState.aiRecommendedOpen=!m2SimState.aiRecommendedOpen; rerenderActiveClassroomSim()"
                          class="w-full px-4 py-3 bg-[#F8F9FA] hover:bg-slate-100/70 flex items-center justify-between font-bold text-slate-800 cursor-pointer">
                    <span class="flex items-center gap-2">
                      <i class="fa-regular fa-lightbulb text-slate-500"></i>
                      <span>Lista de aprendizaje recomendada</span>
                      ${cartList.length > 0 ? `<span class="w-5 h-5 rounded-full bg-[#2563EB] text-white text-[10px] font-extrabold flex items-center justify-center">${cartList.length}</span>` : ''}
                    </span>
                    <i class="fa-solid fa-chevron-${m2SimState.aiRecommendedOpen ? 'up' : 'down'} text-[10px] text-slate-400"></i>
                  </button>
                  ${m2SimState.aiRecommendedOpen ? `
                    <div class="p-3.5 border-t border-slate-200/80 space-y-2">
                      ${cartList.length === 0 ? `
                        <p class="text-[11px] text-slate-500 text-center py-2">Presiona el icono del carrito en Objetivo de aprendizaje.</p>
                      ` : cartList.map(item => `
                        <div class="px-3.5 py-2 rounded-xl border border-slate-200 bg-white flex items-center justify-between">
                          <div class="flex items-center gap-2.5">
                            <span class="px-2 py-0.5 rounded-md bg-[#ECFDF5] text-[#15803D] text-[10.5px] font-bold">${item.tag}</span>
                            <span class="font-bold text-slate-900">${item.qCode}</span>
                          </div>
                          <button type="button" onclick="removeM2SummaryCartItem('${item.qCode}')" class="text-slate-400 hover:text-rose-600 text-xs font-bold cursor-pointer">×</button>
                        </div>
                      `).join('')}
                    </div>
                  ` : ''}
                </div>

                <!-- Configuración detallada Accordion -->
                <div class="rounded-xl border border-slate-200/90 bg-white overflow-visible">
                  <button type="button" onclick="m2SimState.aiConfigDetailsOpen=!m2SimState.aiConfigDetailsOpen; rerenderActiveClassroomSim()"
                          class="w-full px-4 py-3 bg-[#F8F9FA] hover:bg-slate-100/70 flex items-center justify-between font-bold text-slate-800 rounded-t-xl cursor-pointer">
                    <span><i class="fa-solid fa-gear text-slate-500 mr-2"></i>Configuración detallada</span>
                    <i class="fa-solid fa-chevron-${m2SimState.aiConfigDetailsOpen ? 'up' : 'down'} text-[10px] text-slate-400"></i>
                  </button>
                  ${m2SimState.aiConfigDetailsOpen ? `
                    <div class="p-4 space-y-3.5 border-t border-slate-200/80 relative">
                      <div class="space-y-1.5">
                        <label class="block font-bold text-slate-900">Título de la tarea</label>
                        <input type="text" value="${m2SimState.aiTaskTitle}" oninput="m2SimState.aiTaskTitle=this.value" class="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-slate-800 font-medium">
                      </div>
                      <div class="space-y-1.5">
                        <label class="block font-bold text-slate-900">Período</label>
                        <div class="flex items-center gap-2.5 flex-wrap relative">
                          <button type="button" onclick="m2SimState.aiCalendarOpen=!m2SimState.aiCalendarOpen; rerenderActiveClassroomSim()"
                                  class="px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-slate-800 font-mono text-xs flex items-center gap-2 cursor-pointer">
                            <span>${m2SimState.aiTaskStartDate || '01/12/2026'}</span>
                            <i class="fa-regular fa-calendar text-slate-500"></i>
                          </button>
                          <span class="text-slate-400">~</span>
                          <input type="text" disabled placeholder="dd/mm/aaaa" class="px-3.5 py-2 w-32 rounded-xl border border-slate-200 bg-slate-100 text-slate-400 font-mono text-xs">
                          ${m2SimState.aiCalendarOpen ? `
                            <div onclick="event.stopPropagation()" style="background-color:#FFFFFF;" class="absolute bottom-11 left-0 z-50 w-64 bg-white rounded-2xl border border-slate-200 shadow-2xl p-3.5 text-xs space-y-2.5">
                              <div class="flex items-center justify-between font-bold text-slate-800">
                                <span>diciembre de 2026 ▾</span>
                                <div class="flex gap-2 text-slate-500"><span>↑</span><span>↓</span></div>
                              </div>
                              <div class="grid grid-cols-7 text-center text-[10px] font-bold text-slate-500">
                                <span>DO</span><span>LU</span><span>MA</span><span>MI</span><span>JU</span><span>VI</span><span>SA</span>
                              </div>
                              <div class="grid grid-cols-7 text-center text-[11px] gap-y-1">
                                <span class="text-slate-300">29</span><span class="text-slate-300">30</span>
                                ${[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31].map(d => {
                                  const dStr = `${String(d).padStart(2,'0')}/12/2026`;
                                  const isSel = (m2SimState.aiTaskStartDate || '01/12/2026') === dStr;
                                  return `<button type="button" onclick="m2SimState.aiTaskStartDate='${dStr}'; m2SimState.aiCalendarOpen=false; rerenderActiveClassroomSim()" class="w-6 h-6 mx-auto rounded-md font-semibold cursor-pointer ${isSel ? 'bg-[#2563EB] text-white' : 'hover:bg-slate-100 text-slate-800'}">${d}</button>`;
                                }).join('')}
                              </div>
                            </div>
                          ` : ''}
                        </div>
                        <label class="flex items-center gap-2 cursor-pointer text-slate-800 font-semibold pt-1">
                          <input type="checkbox" ${m2SimState.aiTaskNoEndDate ? 'checked' : ''} onchange="m2SimState.aiTaskNoEndDate=this.checked; rerenderActiveClassroomSim()" class="w-4 h-4 accent-[#16A34A] rounded">
                          <span>Sin fecha de finalización</span>
                        </label>
                      </div>
                    </div>
                  ` : ''}
                </div>
              </div>

              <div class="px-6 py-3.5 border-t border-slate-100 bg-white flex items-center justify-end gap-3 shrink-0">
                <button type="button" onclick="m2SimState.aiModalOpen=false; m2SimState.aiSummaryMode=false; rerenderActiveClassroomSim()"
                        class="px-4 py-2 text-xs font-bold text-slate-700 hover:text-slate-950 cursor-pointer">
                  Cancelar
                </button>
                <button type="button" ${canSendSummaryAi ? '' : 'disabled'} onclick="event.stopPropagation(); submitM2AiPersonalizedTask()"
                        style="background-color:${canSendSummaryAi ? '#2563EB' : '#B8D4FE'};"
                        class="px-4 py-2.5 rounded-xl font-bold text-xs text-white flex items-center gap-2 transition ${canSendSummaryAi ? 'shadow-sm cursor-pointer hover:opacity-95' : 'cursor-not-allowed'}">
                  <span class="px-1.5 py-0.5 rounded bg-white/20 text-[10px] font-extrabold">AI</span>
                  <span>Enviar todo el aprendizaje recomendado de una vez</span>
                  <i class="fa-regular fa-paper-plane text-[11px]"></i>
                </button>
              </div>
            </div>
          </div>
        `;
      }

      const isTarget100 = targetStu && (targetStu.progAcc === '100%' || targetStu.progAcc === '100');

      const basicStudents = targetStu
        ? (!isTarget100 && parseFloat(targetStu.progAcc) < 65 ? [{ name: targetStu.name, acc: targetStu.progAcc }] : [])
        : [{ name: 'Hernández Aguilar, Carlos', acc: '61.5%' }];

      const interStudents = targetStu
        ? (!isTarget100 && parseFloat(targetStu.progAcc) >= 65 ? [{ name: targetStu.name, acc: targetStu.progAcc }] : [])
        : [
            { name: 'Escobar Mejía, Valeria Sofía', acc: '56.3%' },
            { name: 'Alvarado Guerrero, Jake Santiago', acc: '70%' },
            { name: 'Cruz Hernández, Diego Alejandro', acc: '71.4%' },
            { name: 'Bonilla Castro, María Fernanda', acc: '71.4%' }
          ];

      const excellentCount = isTarget100 ? 1 : (targetStu ? 0 : 5);

      return `
        <div onclick="m2SimState.aiModalOpen=false; rerenderActiveClassroomSim()"
             class="absolute inset-0 bg-slate-950/55 z-50 flex items-center justify-center p-4">
          <div onclick="event.stopPropagation()" style="background-color:#FFFFFF;" class="w-full max-w-2xl mx-auto bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[86vh]">
            <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <h4 class="text-base font-extrabold text-slate-900">Enviar aprendizaje personalizado con IA</h4>
              <button type="button" onclick="m2SimState.aiModalOpen=false; rerenderActiveClassroomSim()" class="text-slate-400 hover:text-slate-700 text-base cursor-pointer">×</button>
            </div>

            <div class="p-6 overflow-y-auto custom-scroll space-y-4 text-xs">
              <div class="rounded-xl border border-slate-200/90 bg-white overflow-hidden">
                <div class="px-4 py-3 bg-[#F8F9FA] border-b border-slate-200/80 flex items-center justify-between font-bold text-slate-800">
                  <span><i class="fa-solid fa-users text-slate-500 mr-2"></i>Objetivo de aprendizaje</span>
                  <i class="fa-solid fa-chevron-up text-[10px] text-slate-400"></i>
                </div>

                <div class="divide-y divide-slate-100">
                  ${basicStudents.length > 0 ? `
                    <div class="px-4 py-2.5 bg-slate-50/70 font-bold text-slate-800">
                      Grupo Básico Tasa de logro <span class="text-slate-500 font-semibold ml-1">${basicStudents.length} personas</span>
                    </div>
                    <div class="px-4 py-2 grid grid-cols-12 text-[10.5px] font-semibold text-slate-400 border-b border-slate-100">
                      <div class="col-span-5">Nombre</div>
                      <div class="col-span-5">Aprendizaje recomendado</div>
                      <div class="col-span-2 text-right">Aciertos %</div>
                    </div>
                    ${basicStudents.map(st => `
                      <div class="px-4 py-3 grid grid-cols-12 items-center">
                        <div class="col-span-5 font-normal text-slate-900">${st.name}</div>
                        <div class="col-span-5 flex items-center gap-1.5">
                          <span class="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10.5px] font-medium">Repaso <i class="fa-regular fa-eye text-[9px] ml-0.5 text-slate-400"></i></span>
                        </div>
                        <div class="col-span-2 text-right font-semibold text-slate-800">${st.acc}</div>
                      </div>
                    `).join('')}
                  ` : ''}

                  ${interStudents.length > 0 ? `
                    <div class="px-4 py-2.5 bg-slate-50/70 font-bold text-slate-800">
                      Grupo intermedio Tasa de logro <span class="text-slate-500 font-semibold ml-1">${interStudents.length} personas</span>
                    </div>
                    <div class="px-4 py-2 grid grid-cols-12 text-[10.5px] font-semibold text-slate-400 border-b border-slate-100">
                      <div class="col-span-5">Nombre</div>
                      <div class="col-span-5">Aprendizaje recomendado</div>
                      <div class="col-span-2 text-right">Aciertos %</div>
                    </div>
                    ${interStudents.map(st => `
                      <div class="px-4 py-3 grid grid-cols-12 items-center">
                        <div class="col-span-5 font-normal text-slate-900">${st.name}</div>
                        <div class="col-span-5 flex items-center gap-1.5">
                          <span class="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10.5px] font-medium">Repaso <i class="fa-regular fa-eye text-[9px] ml-0.5 text-slate-400"></i></span>
                        </div>
                        <div class="col-span-2 text-right font-semibold text-slate-800">${st.acc}</div>
                      </div>
                    `).join('')}
                  ` : ''}

                  ${excellentCount > 0 ? `
                    <div class="p-4 space-y-2.5">
                      <div class="font-bold text-slate-900">
                        Grupo Excelente Tasa de logro <span class="text-slate-500 font-semibold ml-1">${excellentCount} personas</span>
                      </div>
                      <div class="px-3.5 py-2.5 rounded-xl bg-[#FFF7ED] border border-[#FB923C] text-[#EA580C] text-xs font-medium flex items-center gap-2">
                        <i class="fa-solid fa-triangle-exclamation text-sm shrink-0"></i>
                        <span>No hay aprendizaje recomendado. Por favor, continúa con el siguiente aprendizaje.</span>
                      </div>
                    </div>
                  ` : ''}
                </div>
              </div>

              <!-- Configuración detallada Accordion -->
              <div class="rounded-xl border border-slate-200/90 bg-white overflow-hidden">
                <button type="button" onclick="m2SimState.aiConfigDetailsOpen=!m2SimState.aiConfigDetailsOpen; rerenderActiveClassroomSim()"
                        class="w-full px-4 py-3 bg-[#F8F9FA] hover:bg-slate-100/70 flex items-center justify-between font-bold text-slate-800 cursor-pointer">
                  <span><i class="fa-solid fa-gear text-slate-500 mr-2"></i>Configuración detallada</span>
                  <i class="fa-solid fa-chevron-${m2SimState.aiConfigDetailsOpen ? 'up' : 'down'} text-[10px] text-slate-400"></i>
                </button>
                ${m2SimState.aiConfigDetailsOpen ? `
                  <div class="p-4 space-y-4 border-t border-slate-200/80">
                    <div class="space-y-1.5">
                      <label class="block font-bold text-slate-900">Título de la tarea</label>
                      <input type="text" value="${m2SimState.aiTaskTitle}" oninput="m2SimState.aiTaskTitle=this.value" class="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-slate-800 font-medium">
                    </div>
                    <div class="space-y-1.5">
                      <label class="block font-bold text-slate-900">Período</label>
                      <div class="flex items-center gap-3 flex-wrap">
                        <input type="date" value="${m2SimState.aiTaskStartDate}" onchange="m2SimState.aiTaskStartDate=this.value" class="px-3 py-2 rounded-xl border border-slate-200 text-slate-800 font-mono">
                        <label class="flex items-center gap-2 cursor-pointer text-slate-700 font-medium">
                          <input type="checkbox" ${m2SimState.aiTaskNoEndDate ? 'checked' : ''} onchange="m2SimState.aiTaskNoEndDate=this.checked; rerenderActiveClassroomSim()" class="accent-[#2563EB]">
                          <span>Sin fecha de finalización</span>
                        </label>
                      </div>
                    </div>
                  </div>
                ` : ''}
              </div>
            </div>

            <div class="px-6 py-3.5 border-t border-slate-100 bg-white flex items-center justify-end gap-2.5">
              <button type="button" onclick="m2SimState.aiModalOpen=false; rerenderActiveClassroomSim()" class="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 font-semibold text-xs hover:bg-slate-50 cursor-pointer">
                Cancelar
              </button>
              <button type="button" ${isTarget100 ? 'disabled' : ''} onclick="event.stopPropagation(); submitM2AiPersonalizedTask()"
                      class="px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-1.5 shadow-2xs transition ${isTarget100 ? 'bg-slate-200 text-slate-400 cursor-not-allowed' : 'bg-[#3B82F6] hover:bg-blue-600 text-white cursor-pointer'}">
                <span class="px-1 py-0.2 rounded bg-white/20 text-[9.5px] font-extrabold">AI</span>
                <span>Enviar aprendizaje personalizado</span>
                <i class="fa-regular fa-paper-plane text-[10px]"></i>
              </button>
            </div>
          </div>
        </div>
      `;
    }

    // Shared 100% Cloned Secondary Views (Mi progreso, Lista de clases regulares, Lista de tareas, Información del aula, Control de asistencia)
    function renderM2SecondarySubViewHTML(effectiveActiveNav) {
      const isMath = (m2SimState.activeClassId === '6A-math' || m2SimState.activeClassId === '2A-math' || m2SimState.activeClassId === '5A-math');
      const curThemeStyle = { tabBorder: 'border-slate-900 text-slate-900' };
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
      let centerWorkspaceHTML = '';
      if (effectiveActiveNav === 'progreso') {
          const selStu = m2SimState.progressStudentFilter || 'Toda la clase';
          const stuObj = all10StudentsPerf.find(s => s.name === selStu);
          const isFiltered = !!stuObj;

          const progScatterDots = [
            { x: 47, y: 38, name: "Hernández Aguilar, Carlos", fin: "47.2%", acc: "61.5%" },
            { x: 50, y: 29, name: "Bonilla Castro, María Fernanda", fin: "50.0%", acc: "71.4%" },
            { x: 56, y: 44, name: "Escobar Mejía, Valeria Sofía", fin: "55.6%", acc: "56.3%" },
            { x: 61, y: 11, name: "Flores Ramírez, José Daniel", fin: "61.1%", acc: "88.9%" },
            { x: 61, y: 28, name: "Alvarado Guerrero, Jake Santiago", fin: "61.1%", acc: "72.2%" },
            { x: 69, y: 29, name: "Cruz Hernández, Diego Alejandro", fin: "69.4%", acc: "71.4%" },
            { x: 78, y: 4, name: "Iraheta Molina, Ana Gabriela", fin: "77.8%", acc: "100%" },
            { x: 94, y: 24, name: "Juárez Rivas, Carlos Eduardo", fin: "94.4%", acc: "75.9%" },
            { x: 97, y: 4, name: "García López, Camila Andrea", fin: "97.2%", acc: "100%" },
            { x: 97, y: 30, name: "Alvarado Guerrero, Jake Santiago", fin: "97.2%", acc: "70.0%" }
          ];

          const lesson1Activities = [
            { slideIdx: 1, label: 'Detectives de i...', val: '80%', style: 'bg-[#6EE7B7] border-[#34D399] text-slate-900' },
            { slideIdx: 2, label: '¡Entendamos l...', val: '✓', style: 'bg-[#DDD6FE] border-[#A78BFA] text-purple-900' },
            { slideIdx: 3, label: '¡Entendamos l...', val: '80%', style: 'bg-[#6EE7B7] border-[#34D399] text-slate-900' },
            { slideIdx: 4, label: 'La tabla del re...', val: '✓', style: 'bg-[#DDD6FE] border-[#A78BFA] text-purple-900' },
            { slideIdx: 5, label: 'P1', val: '90%', style: 'bg-[#6EE7B7] border-[#34D399] text-slate-900' },
            { slideIdx: 6, label: 'P2', val: '80%', style: 'bg-[#6EE7B7] border-[#34D399] text-slate-900' },
            { slideIdx: 7, label: 'P3', val: '70%', style: 'bg-[#6EE7B7] border-[#34D399] text-slate-900' },
            { slideIdx: 8, label: 'P4', val: '88.9%', style: 'bg-[#6EE7B7] border-[#34D399] text-slate-900' },
            { slideIdx: 9, label: 'P5', val: '66.7%', style: 'bg-[#FDE047] border-[#FACC15] text-slate-900' },
            { slideIdx: 10, label: 'P6', val: '62.5%', style: 'bg-[#FDE047] border-[#FACC15] text-slate-900' },
            { slideIdx: 11, label: 'Descubre el m...', val: '100%', style: 'bg-[#6EE7B7] border-[#34D399] text-slate-900' },
            { slideIdx: 12, label: 'P1', val: '85.7%', style: 'bg-[#6EE7B7] border-[#34D399] text-slate-900' },
            { slideIdx: 13, label: 'P2', val: '80%', style: 'bg-[#6EE7B7] border-[#34D399] text-slate-900' },
            { slideIdx: 14, label: 'P3', val: '66.7%', style: 'bg-[#FDE047] border-[#FACC15] text-slate-900' },
            { slideIdx: 8, label: 'P4', val: '33.3%', style: 'bg-[#FDE047] border-[#FACC15] text-slate-900' },
            { slideIdx: 9, label: 'P5', val: '100%', style: 'bg-[#6EE7B7] border-[#34D399] text-slate-900' },
            { slideIdx: 10, label: 'P6', val: '50%', style: 'bg-[#FDE047] border-[#FACC15] text-slate-900' },
            { slideIdx: 14, label: 'Informe de apr...', val: '', style: 'bg-white border-dashed border-slate-300 text-slate-400' }
          ];

          const lesson2Activities = [
            { slideIdx: 1, label: 'Detectives de i...', val: '80%', style: 'bg-[#6EE7B7] border-[#34D399] text-slate-900' },
            { slideIdx: 2, label: '¡Entendamos l...', val: '✓', style: 'bg-[#DDD6FE] border-[#A78BFA] text-purple-900' },
            { slideIdx: 3, label: '¡Entendamos l...', val: '60%', style: 'bg-[#FDE047] border-[#FACC15] text-slate-900' },
            { slideIdx: 4, label: 'La tabla del re...', val: '✓', style: 'bg-[#DDD6FE] border-[#A78BFA] text-purple-900' },
            { slideIdx: 5, label: 'P1', val: '80%', style: 'bg-[#6EE7B7] border-[#34D399] text-slate-900' },
            { slideIdx: 6, label: 'P2', val: '80%', style: 'bg-[#6EE7B7] border-[#34D399] text-slate-900' },
            { slideIdx: 7, label: 'P3', val: '88.9%', style: 'bg-[#6EE7B7] border-[#34D399] text-slate-900' },
            { slideIdx: 8, label: 'P4', val: '55.6%', style: 'bg-[#FDE047] border-[#FACC15] text-slate-900' },
            { slideIdx: 9, label: 'P5', val: '77.8%', style: 'bg-[#6EE7B7] border-[#34D399] text-slate-900' },
            { slideIdx: 10, label: 'P6', val: '66.7%', style: 'bg-[#FDE047] border-[#FACC15] text-slate-900' },
            { slideIdx: 11, label: 'Descubre el m...', val: '100%', style: 'bg-[#6EE7B7] border-[#34D399] text-slate-900' },
            { slideIdx: 12, label: 'P1', val: '100%', style: 'bg-[#6EE7B7] border-[#34D399] text-slate-900' },
            { slideIdx: 13, label: 'P2', val: '75%', style: 'bg-[#6EE7B7] border-[#34D399] text-slate-900' },
            { slideIdx: 14, label: 'P3', val: '100%', style: 'bg-[#6EE7B7] border-[#34D399] text-slate-900' },
            { slideIdx: 8, label: 'P4', val: '75%', style: 'bg-[#6EE7B7] border-[#34D399] text-slate-900' },
            { slideIdx: 9, label: 'P5', val: '100%', style: 'bg-[#6EE7B7] border-[#34D399] text-slate-900' },
            { slideIdx: 10, label: 'P6', val: '100%', style: 'bg-[#6EE7B7] border-[#34D399] text-slate-900' },
            { slideIdx: 14, label: 'Informe de apr...', val: '✓', style: 'bg-[#DDD6FE] border-[#A78BFA] text-purple-900' }
          ];

          if (isFiltered) {
            const acqNum = parseInt(stuObj.acqPct || '25', 10);

            const stageResultsRows = [
              { n: 1, stage: 'Práctica', unitPath: 'Repaso / (1) Construcción - Producto', content: 'Problemas 8 / Actividades 4', fin: 92, acc: 86, tags: ['Construc...'] },
              { n: 2, stage: 'Repaso y anticipación', unitPath: 'Repaso / (1) Construcción - Producto: Un', content: 'Problemas 6 / Actividades 2', fin: 88, acc: 60, tags: ['Construc...'] },
              { n: 3, stage: 'Práctica', unitPath: isMath ? 'Repaso / (2) 2.8.2.2 Conozcamos el litro como unidad de medida' : 'Repaso / (2) Las tablas de doble entrada', content: 'Problemas 8 / Actividades 4', fin: 33, acc: 50, tags: ['Las tabla...', 'Construc...'] },
              { n: 4, stage: 'Práctica', unitPath: 'Unidad 2. El mundo de la novela / (1) Lect...', content: 'Problemas 7 / Actividades 5', fin: 83, acc: 67, tags: ['Lectura ...', 'Lectura ...'] },
              { n: 5, stage: 'Repaso y anticipación', unitPath: 'Unidad 2. El mundo de la novela / (1) Lect...', content: 'Problemas 9 / Actividades 2', fin: 45, acc: 33, tags: ['Lectura ...'] },
              { n: 6, stage: 'Práctica', unitPath: 'Unidad 2. El mundo de la novela / (2) Lect...', content: 'Problemas 7 / Actividades 5', fin: 75, acc: 50, tags: ['Lectura ...', 'Lectura ...'] },
              { n: 7, stage: 'Repaso y anticipación', unitPath: 'Unidad 2. El mundo de la novela / (2) Lect...', content: 'Problemas 6 / Actividades 4', fin: 30, acc: 50, tags: ['Lectura ...'] }
            ];

            const sectionResultsRows = [
              { n: 1, title: '(1) Construcción - Producto: Un tex...', unitPath: 'Repaso', content: 'Problemas 14 / Actividades 6', fin: 90, acc: 75, tags: ['Construc...', 'Las tabla...'] },
              { n: 2, title: isMath ? '(2) 2.8.2.2 Conozcamos el litro como unidad de medida' : '(2) Las tablas de doble entrada', unitPath: 'Repaso', content: 'Problemas 14 / Actividades 8', fin: 18, acc: 50, tags: ['Las tabla...', 'Construc...'] },
              { n: 3, title: '(1) Lectura - Personajes y ambiente', unitPath: 'Unidad 2. El mundo de la novela', content: 'Problemas 16 / Actividades 7', fin: 65, acc: 56, tags: ['Lectura ...', 'Lectura ...'] },
              { n: 4, title: '(2) Lectura - Narrador y punto de vi...', unitPath: 'Unidad 2. El mundo de la novela', content: 'Problemas 13 / Actividades 9', fin: 55, acc: 50, tags: ['Lectura ...', 'Lectura ...'] }
            ];

            const unitResultsRows = [
              { n: 1, title: 'Repaso', content: 'Problemas 28 / Actividades 14', fin: 52, acc: 69, tags: ['Construc...', 'Las tabla...'] },
              { n: 2, title: 'Unidad 2. El mundo de la novela', content: 'Problemas 29 / Actividades 16', fin: 60, acc: 53, tags: ['Lectura ...', 'Lectura ...'] }
            ];

            const linePts = m2SimState.stuChartMetric === 'Aciertos %'
              ? [86, 60, 50, 67, 33, 50, 50]
              : [92, 88, 33, 83, 45, 75, 30];

            centerWorkspaceHTML = `
              <div class="max-w-5xl mx-auto space-y-6 pb-16">
                <div class="flex items-center justify-between flex-wrap gap-3">
                  <div class="flex items-center gap-3">
                    <div class="w-9 h-9 rounded-xl bg-[#65A30D] text-white flex items-center justify-center text-[10px] font-mono font-extrabold shadow-2xs">○=<br>×≡</div>
                    <h4 class="text-lg font-extrabold text-slate-900">${isMath ? 'Tablero de Clase de Matemática' : 'Tablero de Clase de Lenguaje'}</h4>
                    <select onchange="m2SimState.progressStudentFilter=this.value; rerenderActiveClassroomSim()"
                            class="px-3.5 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-900 shadow-2xs cursor-pointer">
                      <option value="Toda la clase">Toda la clase</option>
                      ${all10StudentsPerf.map(s => `<option value="${s.name}" ${selStu===s.name ? 'selected' : ''}>${s.name}</option>`).join('')}
                    </select>
                  </div>
                  <button type="button" onclick="m2SimState.progressStudentFilter='Toda la clase'; rerenderActiveClassroomSim()"
                          class="px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer">
                    ‹ Toda la clase
                  </button>
                </div>

                <!-- BLOCK 1: Student Profile Card + 2x2 Metrics Grid -->
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
                  <div class="lg:col-span-4 p-5 rounded-2xl bg-white border border-slate-200/90 flex flex-col justify-between items-center text-center space-y-4">
                    <div class="pt-3 space-y-3 flex flex-col items-center">
                      <div class="w-16 h-16 rounded-full bg-[#2563EB] text-white font-bold text-sm flex items-center justify-center shadow-xs">
                        ${stuObj.firstName}
                      </div>
                      <div class="text-base font-extrabold text-slate-900 leading-snug max-w-[180px]">${stuObj.name}</div>
                    </div>
                    <div class="w-full text-left space-y-1.5 pt-2">
                      <div class="text-[11px] font-semibold text-slate-500">Aprendizaje reciente</div>
                      <div class="p-3 rounded-xl border border-slate-200/90 bg-[#F9FAFB] flex items-center justify-between">
                        <div>
                          <div class="text-[10px] text-slate-400">Unidad 2. El mundo de la novela...</div>
                          <div class="text-xs font-extrabold text-slate-900 mt-0.5">Repaso y anticipación</div>
                        </div>
                        <i class="fa-solid fa-up-right-from-square text-slate-400 text-[10px]"></i>
                      </div>
                    </div>
                  </div>

                  <div class="lg:col-span-8 bg-white rounded-2xl border border-slate-200/90 grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-100">
                    <div class="p-5 space-y-2 border-b border-slate-100">
                      <div class="text-xs font-extrabold text-slate-900">Clases completadas</div>
                      <div class="text-[11px] text-slate-500"><strong>${stuObj.stuCompFrac}</strong> actividades de aprendizaje completadas</div>
                      <div class="flex items-center justify-between gap-3 pt-2">
                        <div class="relative w-32 h-20 flex items-end justify-center shrink-0">
                          <svg viewBox="0 0 180 100" class="w-full h-full overflow-visible">
                            <path d="M 15 90 A 75 75 0 0 1 165 90 L 140 90 A 50 50 0 0 0 40 90 Z" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1"/>
                            <path d="M 15 90 A 75 75 0 0 1 65 20 L 75 43 A 50 50 0 0 0 40 90 Z" fill="#FBCFE8" stroke="#F472B6" stroke-width="1"/>
                            <path d="M 118 22 A 75 75 0 0 1 148 48 L 128 63 A 50 50 0 0 0 107 44 Z" fill="#DBEAFE" stroke="#60A5FA" stroke-width="1"/>
                          </svg>
                          <span class="absolute bottom-1 text-lg font-extrabold text-slate-900">${stuObj.stuCompPct}</span>
                        </div>
                        <div class="space-y-1.5 text-[10px] text-slate-600">
                          <div class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-xs bg-[#FBCFE8] border border-[#F472B6]"></span>Problemas - completados 33 en total</div>
                          <div class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-xs bg-slate-100 border border-slate-300"></span>Problemas - incompletos 24 en total</div>
                          <div class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-xs bg-[#DBEAFE] border border-[#60A5FA]"></span>Actividades - completadas 16 en total</div>
                          <div class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-xs bg-slate-50 border border-slate-300"></span>Actividades - incompletas 14 en total</div>
                        </div>
                      </div>
                    </div>

                    <div class="p-5 flex flex-col justify-between border-b border-slate-100 space-y-3">
                      <div class="flex items-start justify-between">
                        <div>
                          <div class="text-xs font-extrabold text-slate-900">Promedio de tasa de respuestas correctas</div>
                          <div class="text-[11px] text-slate-500 mt-1">Tasa promedio de respuestas correctas de <strong>${stuObj.stuUnits}</strong> unidades de lección estudiadas</div>
                        </div>
                        <div class="text-2xl font-extrabold text-slate-900">${stuObj.stuAccPct}</div>
                      </div>
                      <div class="space-y-1.5">
                        <div class="flex items-center gap-1.5 h-3.5">
                          <div class="h-full rounded bg-[#DCFCE7] border border-[#4ADE80]" style="width:${stuObj.stuAccPct};"></div>
                          <div class="h-full rounded bg-[#FEE2E2] border border-[#F87171] flex-1"></div>
                        </div>
                        <div class="flex items-center gap-4 text-[10.5px] text-slate-600">
                          <span><span class="inline-block w-2.5 h-2.5 rounded-xs bg-[#DCFCE7] border border-[#4ADE80] mr-1"></span>Correctas 20</span>
                          <span><span class="inline-block w-2.5 h-2.5 rounded-xs bg-[#FEE2E2] border border-[#F87171] mr-1"></span>Incorrectas 13</span>
                        </div>
                      </div>
                    </div>

                    <div class="p-5 flex flex-col justify-between space-y-3">
                      <div class="flex items-start justify-between">
                        <div>
                          <div class="text-xs font-extrabold text-slate-900">Tasa de finalización de preguntas</div>
                          <div class="text-[11px] text-slate-500 mt-1"><strong>33</strong> de <strong>57</strong> problemas completados</div>
                        </div>
                        <div class="text-2xl font-extrabold text-slate-900">${stuObj.stuProbPct}</div>
                      </div>
                      <div class="space-y-1.5">
                        <div class="flex items-center gap-1.5 h-3.5">
                          <div class="h-full rounded bg-[#FCE7F3] border border-[#F472B6]" style="width:${stuObj.stuProbPct};"></div>
                          <div class="h-full rounded bg-slate-100 border border-slate-200 flex-1"></div>
                        </div>
                        <div class="flex items-center gap-4 text-[10.5px] text-slate-600">
                          <span><span class="inline-block w-2.5 h-2.5 rounded-xs bg-[#FCE7F3] border border-[#F472B6] mr-1"></span>Completadas 33</span>
                          <span><span class="inline-block w-2.5 h-2.5 rounded-xs bg-slate-100 border border-slate-300 mr-1"></span>24 incompletos</span>
                        </div>
                      </div>
                    </div>

                    <div class="p-5 flex flex-col justify-between space-y-3">
                      <div class="flex items-start justify-between">
                        <div>
                          <div class="text-xs font-extrabold text-slate-900">Tasa de finalización de actividades</div>
                          <div class="text-[11px] text-slate-500 mt-1"><strong>16</strong> completadas de un total de <strong>30</strong> actividades</div>
                        </div>
                        <div class="text-2xl font-extrabold text-slate-900">${stuObj.stuActPct}</div>
                      </div>
                      <div class="space-y-1.5">
                        <div class="flex items-center gap-1.5 h-3.5">
                          <div class="h-full rounded bg-[#DBEAFE] border border-[#60A5FA]" style="width:${stuObj.stuActPct};"></div>
                          <div class="h-full rounded bg-slate-100 border border-slate-200 flex-1"></div>
                        </div>
                        <div class="flex items-center gap-4 text-[10.5px] text-slate-600">
                          <span><span class="inline-block w-2.5 h-2.5 rounded-xs bg-[#DBEAFE] border border-[#60A5FA] mr-1"></span>Completadas 16</span>
                          <span><span class="inline-block w-2.5 h-2.5 rounded-xs bg-slate-100 border border-slate-300 mr-1"></span>14 incompletas</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- BLOCK 2: Estado de logro de conocimiento -->
                <div class="space-y-3">
                  <h4 class="text-base font-extrabold text-slate-900">Estado de logro de conocimiento</h4>
                  <div class="grid grid-cols-1 lg:grid-cols-3 bg-white rounded-2xl border border-slate-200/90 divide-y lg:divide-y-0 lg:divide-x divide-slate-100">
                    <div class="p-5 space-y-2">
                      <div class="text-xs font-extrabold text-slate-900">Tasa de adquisición</div>
                      <div class="text-[11px] text-slate-500">De un total de <strong>4</strong> conocimientos, <strong>${acqNum === 25 ? 1 : (acqNum === 50 ? 2 : 3)}</strong> adquiridos</div>
                      <div class="flex items-center justify-between gap-2 pt-3">
                        <div class="relative w-32 h-20 flex items-end justify-center shrink-0">
                          <svg viewBox="0 0 180 100" class="w-full h-full overflow-visible">
                            <path d="M 15 90 A 75 75 0 0 1 165 90 L 140 90 A 50 50 0 0 0 40 90 Z" fill="#FEE2E2" stroke="#FCA5A5" stroke-width="1"/>
                            <path d="M 15 90 A 75 75 0 0 1 65 20 L 75 43 A 50 50 0 0 0 40 90 Z" fill="#DCFCE7" stroke="#4ADE80" stroke-width="1"/>
                          </svg>
                          <span class="absolute bottom-1 text-xl font-extrabold text-slate-900">${stuObj.acqPct}</span>
                        </div>
                        <div class="space-y-1.5 text-[10px] text-slate-600">
                          <div class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-xs bg-[#DCFCE7] border border-[#4ADE80]"></span>Adquisición completada 1 en total</div>
                          <div class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-xs bg-[#FEE2E2] border border-[#FCA5A5]"></span>Adquisición requerida 3 en total</div>
                          <div class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-xs bg-slate-100 border border-slate-300"></span>Sin registro 0 en total</div>
                        </div>
                      </div>
                    </div>

                    <div class="p-5 space-y-3">
                      <div class="flex items-center justify-between gap-2">
                        <div>
                          <div class="text-xs font-extrabold text-slate-900">Lista de conocimientos</div>
                          <div class="text-[10.5px] text-slate-500 mt-0.5">De un total de <strong>4</strong> conocimientos, <strong>1</strong> adquiridos</div>
                        </div>
                        <select onchange="m2SimState.stuKnowledgeFilter=this.value; rerenderActiveClassroomSim()" class="px-2.5 py-1 rounded-lg border border-slate-200 bg-white text-[10.5px] font-semibold text-slate-700 cursor-pointer">
                          <option ${m2SimState.stuKnowledgeFilter==='Adquisición completada' ? 'selected' : ''}>Adquisición completada</option>
                          <option ${m2SimState.stuKnowledgeFilter==='Adquisición requerida' ? 'selected' : ''}>Adquisición requerida</option>
                        </select>
                      </div>
                      <div class="space-y-2 pt-1">
                        ${m2SimState.stuKnowledgeFilter === 'Adquisición completada' ? `
                          <div class="px-3 py-2 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] flex items-center justify-between text-[11px]">
                            <span class="font-semibold text-slate-800 truncate">Construcción - Producto: Un texto i...</span>
                            <span class="px-2 py-0.5 rounded-full bg-[#059669] text-white font-mono text-[9.5px] font-bold shrink-0">2026-09-21</span>
                          </div>
                        ` : `
                          <div class="px-3 py-2 rounded-xl bg-[#FFF1F2] border border-[#FECDD3] flex items-center justify-between text-[11px]">
                            <span class="font-semibold text-slate-800 truncate">${isMath ? '2.8.2.2 Conozcamos el litro como unidad de medida' : 'Las tablas de doble entrada'}</span>
                            <span class="px-2 py-0.5 rounded-full bg-[#E11D48] text-white font-mono text-[9.5px] font-bold shrink-0">2026-09-28</span>
                          </div>
                          <div class="px-3 py-2 rounded-xl bg-[#FFF1F2] border border-[#FECDD3] flex items-center justify-between text-[11px]">
                            <span class="font-semibold text-slate-800 truncate">Lectura - Personajes y ambiente</span>
                            <span class="px-2 py-0.5 rounded-full bg-[#E11D48] text-white font-mono text-[9.5px] font-bold shrink-0">2026-10-02</span>
                          </div>
                        `}
                      </div>
                    </div>

                    <div class="p-5 space-y-3">
                      <div class="flex items-center justify-between gap-2">
                        <div>
                          <div class="text-xs font-extrabold text-slate-900">Lista por Fecha de aprendizaje</div>
                          <div class="text-[10.5px] text-slate-500 mt-0.5">De un total de <strong>4</strong> conocimientos, <strong>3</strong> aprendidos</div>
                        </div>
                        <span class="px-2.5 py-1 rounded-lg border border-slate-200 text-[10px] font-mono text-slate-600">26-09-21 ~ 26-10-02</span>
                      </div>
                      <div class="space-y-2 pt-1">
                        <div class="px-3 py-2 rounded-xl bg-[#FFF1F2] border border-[#FECDD3] flex items-center justify-between text-[11px]">
                          <span class="font-semibold text-slate-800 truncate">Lectura - Personajes y ambiente</span>
                          <span class="px-2 py-0.5 rounded-full bg-[#E11D48] text-white font-mono text-[9.5px] font-bold shrink-0">2026-10-02</span>
                        </div>
                        <div class="px-3 py-2 rounded-xl bg-[#FFF1F2] border border-[#FECDD3] flex items-center justify-between text-[11px]">
                          <span class="font-semibold text-slate-800 truncate">${isMath ? '2.8.2.2 Conozcamos el litro como unidad de medida' : 'Las tablas de doble entrada'}</span>
                          <span class="px-2 py-0.5 rounded-full bg-[#E11D48] text-white font-mono text-[9.5px] font-bold shrink-0">2026-09-28</span>
                        </div>
                        <div class="px-3 py-2 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] flex items-center justify-between text-[11px]">
                          <span class="font-semibold text-slate-800 truncate">Construcción - Producto: Un tex...</span>
                          <span class="px-2 py-0.5 rounded-full bg-[#059669] text-white font-mono text-[9.5px] font-bold shrink-0">2026-09-21</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div class="p-6 rounded-2xl border border-slate-200/90 bg-[#FAFAFA] relative overflow-hidden" style="background-image:radial-gradient(#CBD5E1 1px, transparent 1px); background-size:14px 14px;">
                    <div class="max-w-xl mx-auto flex flex-col items-center space-y-5 transition-transform" style="transform:scale(${(m2SimState.stuMapZoom||100)/100});">
                      <div class="px-6 py-2.5 rounded-xl bg-white border border-slate-200 shadow-2xs text-xs font-bold text-slate-800 flex items-center gap-2">
                        <i class="fa-solid fa-diagram-project text-slate-400"></i>
                        <span>${isMath ? 'Matemática 2' : 'Lenguaje 2'}</span>
                      </div>

                      <div class="grid grid-cols-2 gap-8 w-full">
                        <div class="space-y-3">
                          <div class="px-4 py-2 rounded-xl bg-white border border-slate-200 shadow-2xs text-xs font-bold text-slate-800">Repaso</div>
                          <div class="pl-4 border-l-2 border-slate-200 space-y-2.5 text-[11px]">
                            <div class="p-3 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-emerald-900 font-semibold flex items-center gap-2">
                              <span class="text-emerald-600 font-bold">✓</span>
                              <span>${isMath ? '2.8.2.1 Comparemos la capacidad de recipientes' : 'Construcción - Producto: Un texto instructivo'}</span>
                            </div>
                            <div class="p-3 rounded-xl bg-[#FFF1F2] border border-[#FECDD3] text-rose-900 font-semibold flex items-center gap-2">
                              <span class="text-rose-500 font-bold">×</span>
                              <span>${isMath ? '2.8.2.2 Conozcamos el litro como unidad de medida' : 'Las tablas de doble entrada'}</span>
                            </div>
                          </div>
                        </div>

                        <div class="space-y-3">
                          <div class="px-4 py-2 rounded-xl bg-white border border-slate-200 shadow-2xs text-xs font-bold text-slate-800">Unidad 2. El mundo de la n...</div>
                          <div class="pl-4 border-l-2 border-slate-200 space-y-2.5 text-[11px]">
                            <div class="p-3 rounded-xl bg-[#FFF1F2] border border-[#FECDD3] text-rose-900 font-semibold flex items-center gap-2">
                              <span class="text-rose-500 font-bold">×</span>
                              <span>Lectura - Personajes y ambiente</span>
                            </div>
                            <div class="p-3 rounded-xl bg-[#FFF1F2] border border-[#FECDD3] text-rose-900 font-semibold flex items-center gap-2">
                              <span class="text-rose-500 font-bold">×</span>
                              <span>Lectura - Narrador y punto de vista</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div class="flex items-center justify-between pt-4">
                      <div class="inline-flex rounded-xl bg-white border border-slate-200 shadow-2xs overflow-hidden text-xs font-bold text-slate-600">
                        <button type="button" onclick="m2SimState.stuMapZoom=Math.min(115,(m2SimState.stuMapZoom||100)+5); rerenderActiveClassroomSim()" class="px-3 py-1.5 hover:bg-slate-50 cursor-pointer">+</button>
                        <button type="button" onclick="m2SimState.stuMapZoom=Math.max(85,(m2SimState.stuMapZoom||100)-5); rerenderActiveClassroomSim()" class="px-3 py-1.5 hover:bg-slate-50 border-l border-slate-200 cursor-pointer">−</button>
                      </div>
                      <button type="button" onclick="m2SimState.stuMapZoom=100; rerenderActiveClassroomSim()" class="w-8 h-8 rounded-xl bg-white border border-slate-200 shadow-2xs text-slate-500 hover:text-slate-900 flex items-center justify-center text-xs cursor-pointer">
                        <i class="fa-solid fa-expand"></i>
                      </button>
                    </div>
                  </div>
                </div>

                <!-- BLOCK 3: Ver detalles por unidad de currículo -->
                <div class="space-y-3">
                  <h4 class="text-base font-extrabold text-slate-900">Ver detalles por unidad de currículo</h4>
                  <select class="w-full max-w-md px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-800">
                    <option>Repaso</option>
                    <option>Unidad 2. El mundo de la novela</option>
                  </select>

                  ${(m2SimState.lessonVisibility.u1l1 || 'En público') === 'En público' ? `
                  <div class="rounded-2xl bg-white border border-slate-200/90 overflow-hidden">
                    <div onclick="m2SimState.stuLesson1Open=!m2SimState.stuLesson1Open; rerenderActiveClassroomSim()" class="px-4 py-3.5 flex items-center justify-between cursor-pointer hover:bg-slate-50">
                      <div class="flex items-center gap-2 text-xs font-extrabold text-slate-900">
                        <i class="fa-solid fa-chevron-${m2SimState.stuLesson1Open ? 'down' : 'right'} text-[10px] text-slate-400"></i>
                        <span class="text-purple-500"><i class="fa-solid fa-cube"></i></span>
                        <span>${isMath ? '(1) 2.8.2.1 Comparemos la capacidad de recipientes' : '(1) Construcción - Producto: Un texto instructivo'}</span>
                      </div>
                      <span class="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10.5px] font-bold"><i class="fa-solid fa-lock-open text-[9px] mr-1"></i>En público</span>
                    </div>
                    ${m2SimState.stuLesson1Open ? `
                      <div class="p-4 pt-1 border-t border-slate-100 space-y-3">
                        <div class="rounded-xl border border-slate-200/90 bg-[#FBFBFD] p-4 space-y-3">
                          <div class="flex items-center justify-between">
                            <span class="text-xs font-extrabold text-slate-900"><i class="fa-regular fa-file-lines mr-1.5 text-slate-400"></i>Práctica</span>
                            <div class="flex items-center gap-2 text-[11px]">
                              <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold">Completado 11/12</span>
                              <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold">Aciertos 86%</span>
                              <button type="button" onclick="openM2AiPersonalizedModal('${isMath ? '(1) 2.8.2.1 Comparemos la capacidad de recipientes' : '(1) Construcción - Producto: Un texto instructivo'}', '${stuObj.id}')" title="Enviar aprendizaje personalizado al estudiante" class="p-1.5 rounded hover:bg-slate-200 text-slate-600 cursor-pointer"><i class="fa-regular fa-paper-plane"></i></button>
                            </div>
                          </div>
                          <div class="grid grid-cols-3 bg-white rounded-xl border border-slate-200/80 divide-x divide-slate-100 p-3 text-xs">
                            <div><div class="text-[10px] text-slate-500">Composición de la unidad</div><div class="text-lg font-extrabold text-slate-900 mt-1">12 <span class="text-[11px] font-normal text-slate-500">elementos</span></div></div>
                            <div><div class="text-[10px] text-slate-500">Clases completadas</div><div class="text-lg font-extrabold text-slate-900 mt-1">92%</div></div>
                            <div><div class="text-[10px] text-slate-500">Tasa de aciertos</div><div class="text-lg font-extrabold text-slate-900 mt-1">86%</div></div>
                          </div>
                          <div class="grid grid-cols-6 sm:grid-cols-10 gap-2 pt-1">
                            ${[
                              { sym: '○', sIdx: 1 }, { sym: '○', sIdx: 2 }, { sym: '○', sIdx: 3 }, { sym: '✓', sIdx: 4 },
                              { sym: '✓', sIdx: 5 }, { sym: '✓', sIdx: 6 }, { sym: '✓', sIdx: 7 }, { sym: '×', sIdx: 8 },
                              { sym: '○', sIdx: 9 }, { sym: '○', sIdx: 10 }, { sym: '○', sIdx: 11 }, { sym: '', sIdx: 12 }
                            ].map(it => `
                              <button type="button" onclick="openM2RealtimeSlide(1, ${it.sIdx})" title="Abrir actividad en Clase regular en tiempo real"
                                      class="h-7 rounded-lg border flex items-center justify-center text-xs font-bold hover:ring-2 hover:ring-[#3B5BDB] transition cursor-pointer ${it.sym==='○' ? 'bg-[#DCFCE7] border-[#4ADE80] text-emerald-700' : (it.sym==='×' ? 'bg-[#FEE2E2] border-[#F87171] text-rose-600' : (it.sym==='✓' ? 'bg-[#DBEAFE] border-[#60A5FA] text-blue-700' : 'bg-slate-100 border-slate-200'))}">${it.sym}</button>
                            `).join('')}
                          </div>
                        </div>
                      </div>
                    ` : ''}
                  </div>
                  ` : ''}

                  ${(m2SimState.lessonVisibility.u1l2 || 'En público') === 'En público' ? `
                  <div class="rounded-2xl bg-white border border-slate-200/90 overflow-hidden">
                    <div onclick="m2SimState.stuLesson2Open=!m2SimState.stuLesson2Open; rerenderActiveClassroomSim()" class="px-4 py-3.5 flex items-center justify-between cursor-pointer hover:bg-slate-50">
                      <div class="flex items-center gap-2 text-xs font-extrabold text-slate-900">
                        <i class="fa-solid fa-chevron-${m2SimState.stuLesson2Open ? 'down' : 'right'} text-[10px] text-slate-400"></i>
                        <span class="text-purple-500"><i class="fa-solid fa-cube"></i></span>
                        <span>${isMath ? '(2) 2.8.2.2 Conozcamos el litro como unidad de medida' : '(2) Las tablas de doble entrada'}</span>
                      </div>
                      <span class="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10.5px] font-bold"><i class="fa-solid fa-lock-open text-[9px] mr-1"></i>En público</span>
                    </div>
                    ${m2SimState.stuLesson2Open ? `
                      <div class="p-4 pt-1 border-t border-slate-100 space-y-3">
                        <div class="rounded-xl border border-slate-200/90 bg-[#FBFBFD] p-4 space-y-3">
                          <div class="flex items-center justify-between">
                            <span class="text-xs font-extrabold text-slate-900"><i class="fa-regular fa-file-lines mr-1.5 text-slate-400"></i>Práctica</span>
                            <div class="flex items-center gap-2 text-[11px]">
                              <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold">Completado 4/12</span>
                              <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold">Aciertos 50%</span>
                              <button type="button" onclick="openM2AiPersonalizedModal('${isMath ? '(2) 2.8.2.2 Conozcamos el litro como unidad de medida' : '(2) Las tablas de doble entrada'}', '${stuObj.id}')" title="Enviar aprendizaje personalizado al estudiante" class="p-1.5 rounded hover:bg-slate-200 text-slate-600 cursor-pointer"><i class="fa-regular fa-paper-plane"></i></button>
                            </div>
                          </div>
                          <div class="grid grid-cols-10 gap-2">
                            ${[
                              { sym: '○', sIdx: 1 }, { sym: '×', sIdx: 2 }, { sym: '○', sIdx: 3 }, { sym: '', sIdx: 4 },
                              { sym: '', sIdx: 5 }, { sym: '', sIdx: 6 }, { sym: '', sIdx: 7 }, { sym: '×', sIdx: 8 },
                              { sym: '', sIdx: 9 }, { sym: '', sIdx: 10 }
                            ].map(it => `
                              <button type="button" onclick="openM2RealtimeSlide(2, ${it.sIdx})" title="Abrir actividad en Clase regular en tiempo real"
                                      class="h-7 rounded-lg border flex items-center justify-center text-xs font-bold hover:ring-2 hover:ring-[#3B5BDB] transition cursor-pointer ${it.sym==='○' ? 'bg-[#DCFCE7] border-[#4ADE80] text-emerald-700' : (it.sym==='×' ? 'bg-[#FEE2E2] border-[#F87171] text-rose-600' : 'bg-slate-100 border-slate-200')}">${it.sym}</button>
                            `).join('')}
                          </div>
                        </div>
                      </div>
                    ` : ''}
                  </div>
                  ` : ''}
                </div>

                <!-- BLOCK 4: Ver el estado de aprendizaje en detalle -->
                <div class="space-y-4">
                  <h4 class="text-base font-extrabold text-slate-900">Ver el estado de aprendizaje en detalle</h4>

                  <div class="p-5 rounded-2xl bg-white border border-slate-200/90 space-y-3">
                    <div class="flex items-center justify-between flex-wrap gap-2">
                      <div class="text-xs font-extrabold text-slate-900">${m2SimState.stuChartMetric} <span class="font-normal text-slate-400 ml-1">Unidades de lección con tasas de respuestas correctas 7</span></div>
                      <select onchange="m2SimState.stuChartMetric=this.value; rerenderActiveClassroomSim()" class="px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-800 cursor-pointer">
                        <option value="Clases completadas" ${m2SimState.stuChartMetric==='Clases completadas' ? 'selected' : ''}>Clases completadas</option>
                        <option value="Aciertos %" ${m2SimState.stuChartMetric==='Aciertos %' ? 'selected' : ''}>Aciertos %</option>
                      </select>
                    </div>

                    <div class="flex items-center pt-2">
                      <div class="w-4 flex items-center justify-center shrink-0">
                        <span class="-rotate-90 whitespace-nowrap text-[10px] font-semibold text-slate-500">${m2SimState.stuChartMetric}</span>
                      </div>
                      <div class="flex-1 ml-7">
                        <div class="relative h-44 border-b border-slate-200">
                          <div class="absolute inset-x-0 top-0 border-t border-slate-100"></div>
                          <div class="absolute inset-x-0 top-1/4 border-t border-slate-100"></div>
                          <div class="absolute inset-x-0 top-2/4 border-t border-slate-100"></div>
                          <div class="absolute inset-x-0 top-3/4 border-t border-slate-100"></div>
                          <span class="absolute -left-8 -top-1.5 text-[9.5px] text-slate-400">100%</span>
                          <span class="absolute -left-7 top-[22%] text-[9.5px] text-slate-400">75%</span>
                          <span class="absolute -left-7 top-[47%] text-[9.5px] text-slate-400">50%</span>
                          <span class="absolute -left-7 top-[72%] text-[9.5px] text-slate-400">25%</span>
                          <span class="absolute -left-6 bottom-0 text-[9.5px] text-slate-400">0%</span>
                          <svg viewBox="0 0 600 160" preserveAspectRatio="none" class="w-full h-full overflow-visible">
                            <polyline fill="none" stroke="#1E8E63" stroke-width="2.5"
                              points="${linePts.map((v, i) => `${i * 100},${160 - (v * 1.6)}`).join(' ')}" />
                            ${linePts.map((v, i) => `
                              <circle cx="${i * 100}" cy="${160 - (v * 1.6)}" r="4.5" fill="#1E8E63" stroke="#FFFFFF" stroke-width="1.5" />
                            `).join('')}
                          </svg>
                        </div>
                        <div class="text-center text-[10.5px] font-semibold text-slate-500 pt-2">Unidad de clase</div>
                      </div>
                    </div>
                  </div>

                  <div class="p-5 rounded-2xl bg-white border border-slate-200/90 space-y-4">
                    <div class="text-sm font-extrabold text-slate-900">Lista de resultados de aprendizaje</div>
                    <div class="flex items-center gap-5 border-b border-slate-200 text-xs font-bold">
                      <button type="button" onclick="m2SimState.stuResultsTab='etapa'; rerenderActiveClassroomSim()" class="pb-2.5 border-b-2 transition cursor-pointer ${m2SimState.stuResultsTab==='etapa' ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-400'}">Ver por etapa</button>
                      <button type="button" onclick="m2SimState.stuResultsTab='seccion'; rerenderActiveClassroomSim()" class="pb-2.5 border-b-2 transition cursor-pointer ${m2SimState.stuResultsTab==='seccion' ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-400'}">Ver por sección</button>
                      <button type="button" onclick="m2SimState.stuResultsTab='unidad'; rerenderActiveClassroomSim()" class="pb-2.5 border-b-2 transition cursor-pointer ${m2SimState.stuResultsTab==='unidad' ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-400'}">Ver por unidad</button>
                    </div>

                    <div class="flex items-center justify-between flex-wrap gap-2 text-xs">
                      <select class="px-3 py-1.5 rounded-xl border border-slate-200 bg-white font-semibold text-slate-700">
                        <option>Ver todas las etapas</option>
                      </select>
                      <label class="flex items-center gap-2 text-[11px] text-slate-600 cursor-pointer">
                        <input type="checkbox" ${m2SimState.stuOnlyAccuracyToggle ? 'checked' : ''} onchange="m2SimState.stuOnlyAccuracyToggle=this.checked; rerenderActiveClassroomSim()" class="accent-[#2563EB]">
                        <span>Ver solo las etapas con tasa de aciertos</span>
                      </label>
                    </div>

                    <div class="overflow-x-auto">
                      <table class="w-full text-left text-[11px]">
                        <thead>
                          <tr class="border-b border-slate-200 text-slate-400 font-medium text-[10px]">
                            <th class="py-2 pr-2"></th>
                            <th class="py-2 pr-3">${m2SimState.stuResultsTab==='etapa' ? 'Unidades ⇅' : (m2SimState.stuResultsTab==='seccion' ? 'Módulos ⇅' : 'Unidades didácticas ⇅')}</th>
                            <th class="py-2 px-2">Contenido</th>
                            <th class="py-2 px-2">Finalización ⇅</th>
                            <th class="py-2 px-2">Tasa de aciertos ⇅</th>
                            <th class="py-2 px-2">Etiquetas de conocimiento</th>
                            <th class="py-2 pl-2 text-right">Aprendizaje</th>
                          </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-100">
                          ${(m2SimState.stuResultsTab === 'etapa' ? stageResultsRows : (m2SimState.stuResultsTab === 'seccion' ? sectionResultsRows : unitResultsRows)).map(row => `
                            <tr class="hover:bg-slate-50/70">
                              <td class="py-3 pr-2 font-mono text-slate-400">${row.n}</td>
                              <td class="py-3 pr-3">
                                <div class="font-bold text-slate-900">${row.stage || row.title}</div>
                                ${row.unitPath ? `<div class="text-[10px] text-slate-400">${row.unitPath}</div>` : ''}
                              </td>
                              <td class="py-3 px-2 text-slate-600">${row.content}</td>
                              <td class="py-3 px-2">
                                <div class="flex items-center gap-2">
                                  <div class="w-14 h-2 rounded-full bg-amber-100 overflow-hidden">
                                    <div class="h-full bg-amber-400" style="width:${row.fin}%;"></div>
                                  </div>
                                  <span class="font-bold text-slate-800">${row.fin}%</span>
                                </div>
                              </td>
                              <td class="py-3 px-2">
                                <span class="px-2 py-0.5 rounded font-bold text-[10px] ${row.acc >= 70 ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-600'}">${row.acc}%</span>
                              </td>
                              <td class="py-3 px-2">
                                <div class="flex items-center gap-1.5 text-[10px] text-[#2563EB]">
                                  ${row.tags.map(tg => `<span><i class="fa-solid fa-tag mr-0.5"></i>${tg}</span>`).join('')}
                                </div>
                              </td>
                              <td class="py-3 pl-2 text-right">
                                <button type="button" onclick="openM2AiPersonalizedModal('${row.stage || row.title}', '${stuObj.id}')" class="p-1.5 rounded hover:bg-slate-100 text-slate-600 cursor-pointer"><i class="fa-regular fa-paper-plane"></i></button>
                              </td>
                            </tr>
                          `).join('')}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            `;
          } else {
            centerWorkspaceHTML = `
              <div class="max-w-5xl mx-auto space-y-5 pb-16">
                <div class="flex items-center justify-between flex-wrap gap-3">
                  <div class="flex items-center gap-3">
                    <div class="w-9 h-9 rounded-xl bg-[#65A30D] text-white flex items-center justify-center text-[10px] font-mono font-extrabold shadow-2xs">○=<br>×≡</div>
                    <h4 class="text-lg font-extrabold text-slate-900">${isMath ? 'Tablero de Clase de Matemática' : 'Tablero de Clase de Lenguaje'}</h4>
                    <select onchange="m2SimState.progressStudentFilter=this.value; rerenderActiveClassroomSim()"
                            class="px-3.5 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-900 shadow-2xs cursor-pointer">
                      <option value="Toda la clase" selected>Toda la clase</option>
                      ${all10StudentsPerf.map(s => `<option value="${s.name}">${s.name}</option>`).join('')}
                    </select>
                  </div>
                </div>

                <!-- Top KPIs + Scatter Plot -->
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
                  <div class="lg:col-span-5 flex flex-col justify-between gap-3">
                    <div class="grid grid-cols-2 bg-white rounded-2xl border border-slate-200/90 divide-x divide-slate-100">
                      <div class="p-4">
                        <div class="text-[11px] font-semibold text-slate-500">No. de estudiantes</div>
                        <div class="mt-3 flex items-baseline gap-1">
                          <span class="text-2xl font-extrabold text-slate-900">10</span>
                          <span class="text-xs text-slate-400">Estudiante(s)</span>
                        </div>
                      </div>
                      <div class="p-4 flex items-center justify-between">
                        <div>
                          <div class="text-[11px] font-semibold text-slate-500 leading-tight">Aciertos promedio de la clase</div>
                          <div class="text-2xl font-extrabold text-slate-900 mt-2">76.8<span class="text-xs font-bold">%</span></div>
                        </div>
                        <div class="w-10 h-10 rounded-full bg-slate-50 text-slate-600 flex items-center justify-center text-lg shrink-0">
                          <i class="fa-solid fa-bullseye"></i>
                        </div>
                      </div>
                    </div>

                    <div class="p-4 rounded-2xl bg-white border border-slate-200/90 flex items-center justify-between">
                      <div>
                        <div class="text-[11px] font-semibold text-slate-500">Tasa de progreso de la clase</div>
                        <div class="text-2xl font-extrabold text-slate-900 mt-1.5">50<span class="text-xs font-bold">%</span></div>
                        <div class="text-[10.5px] text-slate-400 mt-1 flex items-center gap-1"><i class="fa-solid fa-cube text-purple-400"></i> Total 4 clases, 2 clases completadas</div>
                      </div>
                      <div class="w-14 h-14 rounded-full border-[5px] border-slate-100 border-t-amber-400 border-r-amber-400 flex items-center justify-center text-xs font-extrabold text-slate-800 shrink-0">
                        50%
                      </div>
                    </div>

                    <div class="p-4 rounded-2xl bg-white border border-slate-200/90 space-y-2">
                      <div class="text-xs font-extrabold text-slate-900">Clase actual</div>
                      <div class="p-3 rounded-xl bg-[#F8F9FA] border border-slate-200/80 flex items-center justify-between">
                        <div>
                          <div class="text-[10px] text-slate-400">Repaso</div>
                          <div class="text-xs font-extrabold text-slate-900 mt-0.5">(1) Construcción - Producto: Un texto instr...</div>
                        </div>
                        <button type="button" onclick="validateM2ContinuePrevClass()" class="text-slate-400 hover:text-slate-800 cursor-pointer"><i class="fa-solid fa-up-right-from-square text-xs"></i></button>
                      </div>
                    </div>
                  </div>

                  <div class="lg:col-span-7 p-4 rounded-2xl bg-white border border-slate-200/90 space-y-2">
                    <div class="text-xs font-extrabold text-slate-900">Progreso de los estudiantes</div>
                    <div class="flex items-center pt-1">
                      <div class="w-4 flex items-center justify-center shrink-0">
                        <span class="-rotate-90 whitespace-nowrap text-[10px] font-semibold text-slate-500">Tasa de aciertos</span>
                      </div>
                      <div class="flex-1">
                        <div class="relative h-60 border border-slate-200/90 ml-8 bg-white">
                          <div class="absolute inset-x-0 top-[20%] border-t border-slate-100"></div>
                          <div class="absolute inset-x-0 top-[40%] border-t border-slate-100"></div>
                          <div class="absolute inset-x-0 top-[60%] border-t border-slate-100"></div>
                          <div class="absolute inset-x-0 top-[80%] border-t border-slate-100"></div>
                          <div class="absolute inset-y-0 left-[20%] border-l border-slate-100"></div>
                          <div class="absolute inset-y-0 left-[40%] border-l border-slate-100"></div>
                          <div class="absolute inset-y-0 left-[60%] border-l border-slate-100"></div>
                          <div class="absolute inset-y-0 left-[80%] border-l border-slate-100"></div>

                          <span class="absolute -left-8 top-0 text-[9.5px] text-slate-400">100%</span>
                          <span class="absolute -left-7 top-[18%] text-[9.5px] text-slate-400">80%</span>
                          <span class="absolute -left-7 top-[38%] text-[9.5px] text-slate-400">60%</span>
                          <span class="absolute -left-7 top-[58%] text-[9.5px] text-slate-400">40%</span>
                          <span class="absolute -left-7 top-[78%] text-[9.5px] text-slate-400">20%</span>
                          <span class="absolute -left-6 bottom-0 text-[9.5px] text-slate-400">0%</span>

                          ${progScatterDots.map(d => `
                            <div onclick="openM2StudentDashboard('${d.name}')" class="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-10 hover:z-50" style="left:${d.x}%; top:${d.y}%;">
                              <div class="w-4 h-4 rounded-full transition bg-amber-300/40 border-2 border-amber-400 group-hover:bg-amber-400 group-hover:scale-125"></div>
                              <div style="background-color:#FFFFFF;" class="hidden group-hover:block absolute right-4 top-2 z-50 w-52 p-2.5 rounded-xl bg-white border border-slate-200 shadow-lg text-[10.5px] space-y-1 pointer-events-none">
                                <div class="font-bold text-slate-900 truncate">${d.name}</div>
                                <div class="text-slate-600">Tasa de aciertos: <strong>${d.acc}</strong></div>
                                <div class="text-slate-600">Clases completadas: <strong>${d.fin}</strong></div>
                              </div>
                            </div>
                          `).join('')}
                        </div>
                        <div class="ml-8 pt-1.5 flex items-center justify-between text-[9.5px] text-slate-400">
                          <span>0%</span><span>20%</span><span>40%</span><span>60%</span><span>80%</span><span>100%</span>
                        </div>
                        <div class="ml-8 text-center text-[10.5px] font-semibold text-slate-500 pt-1">Clases completadas</div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- AI Insights Purple Banner -->
                <div class="p-4 rounded-2xl bg-[#FAF8FF] border border-[#C084FC] flex items-start gap-3.5 text-[11px] text-slate-800 leading-relaxed">
                  <div class="w-10 h-10 rounded-full bg-gradient-to-br from-[#A855F7] to-[#3B82F6] text-white flex items-center justify-center text-base shrink-0 shadow-2xs mt-0.5">
                    <i class="fa-solid fa-wand-magic-sparkles"></i>
                  </div>
                  <div class="space-y-1.5">
                    <p>La tasa de participación reciente en clase del estudiante <button type="button" onclick="openM2StudentDashboard('Hernández Aguilar, Carlos')" class="text-[#1D4ED8] underline font-bold hover:text-blue-800 cursor-pointer">Hernández Aguilar, Carlos</button> <button type="button" onclick="openM2StudentDashboard('Bonilla Castro, María Fernanda')" class="text-[#1D4ED8] underline font-bold hover:text-blue-800 cursor-pointer">Bonilla Castro, María Fernanda</button> <button type="button" onclick="openM2StudentDashboard('Escobar Mejía, Valeria Sofía')" class="text-[#1D4ED8] underline font-bold hover:text-blue-800 cursor-pointer">Escobar Mejía, Valeria Sofía</button> es baja. Sería recomendable verificar si existen otros factores que dificulten su concentración en el aprendizaje.</p>
                    <p>El rendimiento académico del estudiante <button type="button" onclick="openM2StudentDashboard('Alvarado Guerrero, Jake Santiago')" class="text-[#1D4ED8] underline font-bold hover:text-blue-800 cursor-pointer">Alvarado Guerrero, Jake Santiago</button> <button type="button" onclick="openM2StudentDashboard('Cruz Hernández, Diego Alejandro')" class="text-[#1D4ED8] underline font-bold hover:text-blue-800 cursor-pointer">Cruz Hernández, Diego Alejandro</button> <button type="button" onclick="openM2StudentDashboard('Alvarado Guerrero, Jake Santiago')" class="text-[#1D4ED8] underline font-bold hover:text-blue-800 cursor-pointer">Alvarado Guerrero, Jake Santiago</button> está disminuyendo drásticamente en comparación con clases anteriores. Se recomienda verificar si hay otros factores además de los estudios.</p>
                  </div>
                </div>

                <!-- Estado de aprendizaje por unidad -->
                <div class="space-y-3">
                  <h4 class="text-base font-extrabold text-slate-900">Estado de aprendizaje por unidad</h4>
                  <div>
                    <select onchange="m2SimState.progressUnitSelected=this.value; rerenderActiveClassroomSim()" class="w-full max-w-md px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-800 cursor-pointer">
                      <option value="Repaso" ${m2SimState.progressUnitSelected==='Repaso' ? 'selected' : ''}>Repaso</option>
                      <option value="Unidad 2. El mundo de la novela" ${m2SimState.progressUnitSelected==='Unidad 2. El mundo de la novela' ? 'selected' : ''}>Unidad 2. El mundo de la novela</option>
                    </select>
                  </div>

                  <!-- Lesson 1 Card -->
                  ${(m2SimState.lessonVisibility.u1l1 || 'En público') === 'En público' ? `
                  <div class="rounded-2xl bg-white border border-slate-200/90 overflow-hidden">
                    <div onclick="m2SimState.progressLesson1Open=!m2SimState.progressLesson1Open; rerenderActiveClassroomSim()" class="px-4 py-3.5 flex items-center justify-between cursor-pointer hover:bg-slate-50">
                      <div class="flex items-center gap-2 text-xs font-extrabold text-slate-900">
                        <i class="fa-solid fa-chevron-${m2SimState.progressLesson1Open ? 'down' : 'right'} text-[10px] text-slate-400"></i>
                        <span class="text-purple-500"><i class="fa-solid fa-cube"></i></span>
                        <span>${isMath ? '(1) 2.8.2.1 Comparemos la capacidad de recipientes' : '(1) Construcción - Producto: Un texto instructivo'}</span>
                      </div>
                      <span class="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10.5px] font-bold"><i class="fa-solid fa-lock-open text-[9px] mr-1"></i>En público</span>
                    </div>

                    ${m2SimState.progressLesson1Open ? `
                      <div class="p-4 pt-1 border-t border-slate-100 space-y-4">
                        <div class="rounded-xl border border-slate-200/90 bg-[#FBFBFD] p-4 space-y-4">
                          <div class="flex items-center justify-between flex-wrap gap-2">
                            <div class="flex items-center gap-2 text-xs font-extrabold text-slate-900">
                              <i class="fa-solid fa-layer-group text-slate-500"></i>
                              <span>Repaso y anticipación</span>
                            </div>
                            <div class="flex items-center gap-4 text-[11px] text-slate-500">
                              <span>Tasa de finalización <strong class="text-slate-900">70%</strong></span>
                              <span>Tasa promedio de respuestas correctas <strong class="text-slate-900">76.5%</strong></span>
                            </div>
                          </div>

                          <div class="grid grid-cols-1 md:grid-cols-3 bg-white rounded-xl border border-slate-200/80 divide-y md:divide-y-0 md:divide-x divide-slate-100">
                            <div class="p-3.5">
                              <div class="text-[10.5px] font-semibold text-slate-500">Composición de la unidad de clase</div>
                              <div class="mt-2 flex items-baseline gap-2">
                                <span class="text-xl font-extrabold text-slate-900">18</span>
                                <span class="text-[11px] text-slate-500">Aprendizajes</span>
                                <span class="text-[10px] text-slate-400">Problemas <strong>15</strong> / Actividades <strong>3</strong></span>
                              </div>
                            </div>
                            <div class="p-3.5 flex items-center justify-between">
                              <div>
                                <div class="text-[10.5px] font-semibold text-slate-500">Tasa de finalización de clase</div>
                                <div class="text-xl font-extrabold text-slate-900 mt-1">70<span class="text-xs">%</span></div>
                                <div class="text-[10px] text-slate-400 mt-0.5">De 10 personas, 0 personas completaron el aprendizaje al 100%</div>
                              </div>
                              <div class="w-11 h-11 rounded-full border-4 border-emerald-400 flex items-center justify-center text-[10px] font-extrabold text-emerald-700 shrink-0">70%</div>
                            </div>
                            <div class="p-3.5">
                              <div class="text-[10.5px] font-semibold text-slate-500">Aciertos promedio de la clase</div>
                              <div class="text-xl font-extrabold text-slate-900 mt-2">76.5<span class="text-xs">%</span></div>
                            </div>
                          </div>

                          <div class="space-y-2.5">
                            <div class="text-xs font-extrabold text-slate-900">Lista detallada de actividades de aprendizaje</div>
                            <div class="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-9 gap-2 pt-1">
                              ${lesson1Activities.map(act => `
                                <button type="button" onclick="openM2RealtimeSlide(1, ${act.slideIdx})" title="Abrir ${act.label} en Clase regular en tiempo real"
                                        class="space-y-1 text-center group cursor-pointer focus:outline-none">
                                  <div class="h-8 rounded-lg border ${act.style} group-hover:ring-2 group-hover:ring-[#3B5BDB] transition flex items-center justify-center text-[10.5px] font-bold">${act.val}</div>
                                  <div class="text-[9.5px] text-slate-500 group-hover:text-slate-900 truncate">${act.label}</div>
                                </button>
                              `).join('')}
                            </div>
                          </div>

                          <div class="space-y-2 pt-1">
                            <div class="text-xs font-extrabold text-slate-900">Comentarios del profesor asistente de IA</div>
                            <div class="p-3.5 rounded-xl bg-white border border-[#C084FC] flex items-center gap-3 text-[11px] text-slate-500">
                              <span class="w-9 h-9 rounded-full bg-gradient-to-br from-[#A855F7] to-[#3B82F6] text-white flex items-center justify-center shrink-0"><i class="fa-solid fa-wand-magic-sparkles"></i></span>
                              <span>Ningún estudiante ha completado este bloque todavía. Los comentarios aparecerán cuando haya resultados.</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ` : ''}
                  </div>

                  ` : ''}

                  <!-- Lesson 2 Card -->
                  ${(m2SimState.lessonVisibility.u1l2 || 'En público') === 'En público' ? `
                  <div class="rounded-2xl bg-white border border-slate-200/90 overflow-hidden">
                    <div onclick="m2SimState.progressLesson2Open=!m2SimState.progressLesson2Open; rerenderActiveClassroomSim()" class="px-4 py-3.5 flex items-center justify-between cursor-pointer hover:bg-slate-50">
                      <div class="flex items-center gap-2 text-xs font-extrabold text-slate-900">
                        <i class="fa-solid fa-chevron-${m2SimState.progressLesson2Open ? 'down' : 'right'} text-[10px] text-slate-400"></i>
                        <span class="text-purple-500"><i class="fa-solid fa-cube"></i></span>
                        <span>${isMath ? '(2) 2.8.2.2 Conozcamos el litro como unidad de medida' : '(2) Las tablas de doble entrada'}</span>
                      </div>
                      <span class="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10.5px] font-bold"><i class="fa-solid fa-lock-open text-[9px] mr-1"></i>En público</span>
                    </div>

                    ${m2SimState.progressLesson2Open ? `
                      <div class="p-4 pt-1 border-t border-slate-100 space-y-4">
                        <div class="rounded-xl border border-slate-200/90 bg-[#FBFBFD] p-4 space-y-4">
                          <div class="flex items-center justify-between flex-wrap gap-2">
                            <div class="flex items-center gap-2 text-xs font-extrabold text-slate-900">
                              <i class="fa-solid fa-layer-group text-slate-500"></i>
                              <span>Repaso y anticipación</span>
                            </div>
                            <div class="flex items-center gap-4 text-[11px] text-slate-500">
                              <span>Tasa de finalización <strong class="text-slate-900">72.2%</strong></span>
                              <span>Tasa promedio de respuestas correctas <strong class="text-slate-900">75.7%</strong></span>
                            </div>
                          </div>

                          <div class="grid grid-cols-1 md:grid-cols-3 bg-white rounded-xl border border-slate-200/80 divide-y md:divide-y-0 md:divide-x divide-slate-100">
                            <div class="p-3.5">
                              <div class="text-[10.5px] font-semibold text-slate-500">Composición de la unidad de clase</div>
                              <div class="mt-2 flex items-baseline gap-2">
                                <span class="text-xl font-extrabold text-slate-900">18</span>
                                <span class="text-[11px] text-slate-500">Aprendizajes</span>
                                <span class="text-[10px] text-slate-400">Problemas <strong>15</strong> / Actividades <strong>3</strong></span>
                              </div>
                            </div>
                            <div class="p-3.5 flex items-center justify-between">
                              <div>
                                <div class="text-[10.5px] font-semibold text-slate-500">Tasa de finalización de clase</div>
                                <div class="text-xl font-extrabold text-slate-900 mt-1">72.2<span class="text-xs">%</span></div>
                                <div class="text-[10px] text-slate-400 mt-0.5">De 10 personas, 3 personas completaron el aprendizaje al 100%</div>
                              </div>
                              <div class="w-11 h-11 rounded-full border-4 border-emerald-400 flex items-center justify-center text-[9.5px] font-extrabold text-emerald-700 shrink-0">72.2%</div>
                            </div>
                            <div class="p-3.5">
                              <div class="text-[10.5px] font-semibold text-slate-500">Aciertos promedio de la clase</div>
                              <div class="text-xl font-extrabold text-slate-900 mt-2">75.7<span class="text-xs">%</span></div>
                            </div>
                          </div>

                          <div class="space-y-2.5">
                            <div class="text-xs font-extrabold text-slate-900">Lista detallada de actividades de aprendizaje</div>
                            <div class="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-9 gap-2 pt-1">
                              ${lesson2Activities.map(act => `
                                <button type="button" onclick="openM2RealtimeSlide(2, ${act.slideIdx})" title="Abrir ${act.label} en Clase regular en tiempo real"
                                        class="space-y-1 text-center group cursor-pointer focus:outline-none">
                                  <div class="h-8 rounded-lg border ${act.style} group-hover:ring-2 group-hover:ring-[#3B5BDB] transition flex items-center justify-center text-[10.5px] font-bold">${act.val}</div>
                                  <div class="text-[9.5px] text-slate-500 group-hover:text-slate-900 truncate">${act.label}</div>
                                </button>
                              `).join('')}
                            </div>
                          </div>

                          <div class="space-y-2 pt-1">
                            <div class="text-xs font-extrabold text-slate-900">Comentarios del profesor asistente de IA</div>
                            <div class="p-4 rounded-xl bg-white border border-[#C084FC] flex items-start gap-3.5 text-[11px] text-slate-800 leading-relaxed">
                              <span class="w-10 h-10 rounded-full bg-gradient-to-br from-[#A855F7] to-[#3B82F6] text-white flex items-center justify-center text-base shrink-0 shadow-2xs mt-0.5"><i class="fa-solid fa-wand-magic-sparkles"></i></span>
                              <div class="space-y-2.5">
                                <p>De 10 estudiantes en total, 3 han completado la tarea. Según la tasa de aciertos, se clasificaron en tres grupos: 6 en el grupo avanzado, 4 en el intermedio y 0 en el inicial. Según el desempeño de cada estudiante, se puede enviar contenido de aprendizaje personalizado.</p>
                                <button type="button" onclick="openM2AiPersonalizedModal('${isMath ? '(2) 2.8.2.2 Conozcamos el litro como unidad de medida' : '(2) Las tablas de doble entrada'}', null)"
                                        class="px-3.5 py-2 rounded-lg bg-[#3B82F6] hover:bg-blue-600 text-white font-bold text-xs inline-flex items-center gap-1.5 shadow-2xs cursor-pointer">
                                  <span class="px-1 py-0.2 rounded bg-white/20 text-[9.5px] font-extrabold">IA</span>
                                  <span>Enviar aprendizaje personalizado</span>
                                  <i class="fa-regular fa-paper-plane text-[10px]"></i>
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ` : ''}
                  </div>
                  ` : ''}
                </div>

                <!-- Bottom 2 Tables: Lista de clases + Registro de aprendizaje por estudiante -->
                <div class="space-y-3">
                  <h4 class="text-base font-extrabold text-slate-900">Ver el estado de aprendizaje en detalle</h4>
                  <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
                    <div class="lg:col-span-6 p-4 rounded-2xl bg-white border border-slate-200/90 space-y-3">
                      <div class="text-xs font-extrabold text-slate-900">Lista de clases</div>
                      <table class="w-full text-left text-[11px]">
                        <thead>
                          <tr class="border-b border-slate-200 text-slate-400 font-medium text-[10px]">
                            <th class="py-2 pr-2"></th>
                            <th class="py-2 pr-2">Lista</th>
                            <th class="py-2 px-2 text-right">Tasa de finalización ⇅</th>
                            <th class="py-2 pl-2 text-right">Tasa de aciertos ⇅</th>
                          </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-100">
                          ${(m2SimState.lessonVisibility.u1l1 || 'En público') === 'En público' ? `
                          <tr onclick="openM2RealtimeLesson(1)" class="hover:bg-slate-50 cursor-pointer">
                            <td class="py-2.5 pr-2 font-mono text-slate-400">1</td>
                            <td class="py-2.5 pr-2"><div class="font-semibold text-slate-900">(1) Construcción - Producto: Un te...</div><div class="text-[9.5px] text-slate-400">Repaso</div></td>
                            <td class="py-2.5 px-2 text-right font-semibold text-slate-700">
                              <div class="flex items-center justify-end gap-1.5">
                                <span class="w-10 h-1.5 rounded-full bg-rose-200 overflow-hidden"><span class="block h-full bg-rose-500 w-0.5"></span></span>
                                <span>0%</span>
                              </div>
                              <span class="text-[9.5px] text-slate-400 block">(0/10)</span>
                            </td>
                            <td class="py-2.5 pl-2 text-right font-semibold text-slate-900">76.5%</td>
                          </tr>
                          ` : ''}
                          ${(m2SimState.lessonVisibility.u1l2 || 'En público') === 'En público' ? `
                          <tr onclick="openM2RealtimeLesson(2)" class="hover:bg-slate-50 cursor-pointer">
                            <td class="py-2.5 pr-2 font-mono text-slate-400">2</td>
                            <td class="py-2.5 pr-2"><div class="font-semibold text-slate-900">${isMath ? '(2) 2.8.2.2 Conozcamos el litro como unidad de medida' : '(2) Las tablas de doble entrada'}</div><div class="text-[9.5px] text-slate-400">Repaso</div></td>
                            <td class="py-2.5 px-2 text-right font-semibold text-slate-700">
                              <div class="flex items-center justify-end gap-1.5">
                                <span class="w-10 h-1.5 rounded-full bg-slate-100 overflow-hidden"><span class="block h-full bg-[#10B981]" style="width:30%;"></span></span>
                                <span>30%</span>
                              </div>
                              <span class="text-[9.5px] text-slate-400 block">(3/10)</span>
                            </td>
                            <td class="py-2.5 pl-2 text-right font-semibold text-slate-900">75.7%</td>
                          </tr>
                          ` : ''}
                          <tr>
                            <td class="py-2.5 pr-2 font-mono text-slate-400">3</td>
                            <td class="py-2.5 pr-2"><div class="font-semibold text-slate-900">(1) Lectura - Personajes y ambiente</div><div class="text-[9.5px] text-slate-400">Unidad 2. El mundo de la novela</div></td>
                            <td class="py-2.5 px-2 text-right"><span class="px-2 py-0.5 rounded bg-slate-100 text-slate-500 text-[9.5px]">Programada</span></td>
                            <td class="py-2.5 pl-2 text-right text-slate-400">—</td>
                          </tr>
                          <tr>
                            <td class="py-2.5 pr-2 font-mono text-slate-400">4</td>
                            <td class="py-2.5 pr-2"><div class="font-semibold text-slate-900">(2) Lectura - Narrador y punto de ...</div><div class="text-[9.5px] text-slate-400">Unidad 2. El mundo de la novela</div></td>
                            <td class="py-2.5 px-2 text-right"><span class="px-2 py-0.5 rounded bg-slate-100 text-slate-500 text-[9.5px]">Programada</span></td>
                            <td class="py-2.5 pl-2 text-right text-slate-400">—</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <div class="lg:col-span-6 p-4 rounded-2xl bg-white border border-slate-200/90 space-y-3">
                      <div class="text-xs font-extrabold text-slate-900">Registro de aprendizaje por estudiante</div>
                      <table class="w-full text-left text-[11px]">
                        <thead>
                          <tr class="border-b border-slate-200 text-slate-400 font-medium text-[10px]">
                            <th class="py-2 pr-2"></th>
                            <th class="py-2 pr-2">Nombre ⇅</th>
                            <th class="py-2 px-2 text-right">Tasa de finalización ⇅</th>
                            <th class="py-2 pl-2 text-right">Tasa de aciertos ⇅</th>
                          </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-100">
                          ${all10StudentsPerf.map((s, idx) => `
                            <tr onclick="openM2StudentDashboard('${s.name}')" class="hover:bg-slate-50 cursor-pointer transition">
                              <td class="py-2.5 pr-2 font-mono text-slate-400">${idx + 1}</td>
                              <td class="py-2.5 pr-2 font-normal text-slate-900">${s.name}</td>
                              <td class="py-2.5 px-2 text-right font-semibold text-slate-800">
                                <div class="flex items-center justify-end gap-2">
                                  <span class="w-12 h-1.5 rounded-full bg-slate-100 overflow-hidden"><span class="block h-full bg-[#10B981]" style="width:${s.progFin};"></span></span>
                                  <span class="w-10 text-right">${s.progFin}</span>
                                </div>
                              </td>
                              <td class="py-2.5 pl-2 text-right font-semibold text-slate-800">${s.progAcc}</td>
                            </tr>
                          `).join('')}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            `;
          }
        } else if (effectiveActiveNav === 'lista_clases') {
          const renderConfigMenu = (menuId, applyFnPrefix) => m2SimState.openConfigDropdown === menuId ? `
            <div onclick="event.stopPropagation()" style="background-color:#FFFFFF;" class="absolute left-0 top-8 z-40 w-44 bg-white rounded-xl border border-slate-200 shadow-xl py-1 text-xs">
              <button type="button" onclick="${applyFnPrefix}('En público')" class="w-full px-3.5 py-2 text-left hover:bg-emerald-50 text-emerald-700 font-bold flex items-center gap-2 cursor-pointer">
                <i class="fa-solid fa-lock-open text-[10px]"></i> Cambiar a En público
              </button>
              <button type="button" onclick="${applyFnPrefix}('Privado')" class="w-full px-3.5 py-2 text-left hover:bg-slate-50 text-slate-600 font-semibold flex items-center gap-2 cursor-pointer">
                <i class="fa-solid fa-lock text-[10px]"></i> Cambiar a Privado
              </button>
            </div>
          ` : '';

          const renderLessonRow = (key, lessonNum, title) => {
            const vis = m2SimState.lessonVisibility[key] || 'En público';
            const isPub = vis === 'En público';
            const isMenuOpen = m2SimState.openConfigDropdown === key;
            return `
              <div class="p-4 border-t border-slate-100 space-y-2 relative bg-white hover:bg-slate-50/40 transition">
                <div class="flex items-center gap-2 relative">
                  <span class="w-5 h-5 rounded-md bg-purple-100 text-purple-600 flex items-center justify-center text-[10px]"><i class="fa-solid fa-cube"></i></span>
                  <button type="button" onclick="event.stopPropagation(); if(currentSelectedModuleId==='M3' && '${key}'!=='u1l2'){showSimMistakeToast('Cambia únicamente la configuración de visualización de la Clase 2 «(2) 2.8.2.2 Conozcamos el litro como unidad de medida» para que sea visible.'); return;} if(currentSelectedModuleId==='M2' && '${key}'!=='u1l1'){showSimMistakeToast('Cambia únicamente a «En público» la lección «(1) Construcción - Producto: Un texto instructivo».'); return;} m2SimState.openConfigDropdown=(m2SimState.openConfigDropdown==='${key}' ? null : '${key}'); rerenderActiveClassroomSim()"
                          class="px-2.5 py-0.5 rounded-full text-[10.5px] font-bold flex items-center gap-1 cursor-pointer ${isPub ? 'bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]' : 'bg-slate-100 text-slate-600 border border-slate-200'}">
                    <i class="fa-solid ${isPub ? 'fa-lock-open' : 'fa-lock'} text-[9px]"></i>
                    <span>${vis} ▾</span>
                  </button>
                  ${isMenuOpen ? `
                    <div onclick="event.stopPropagation()" style="background-color:#FFFFFF;" class="absolute left-7 top-7 z-40 w-36 bg-white rounded-xl border border-slate-200 shadow-xl py-1 text-xs">
                      <button type="button" onclick="setM2LessonVisibility('${key}', 'En público')" class="w-full px-3 py-1.5 text-left hover:bg-emerald-50 text-emerald-700 font-bold flex items-center gap-2 cursor-pointer">
                        <i class="fa-solid fa-lock-open text-[10px]"></i> En público
                      </button>
                      <button type="button" onclick="setM2LessonVisibility('${key}', 'Privado')" class="w-full px-3 py-1.5 text-left hover:bg-slate-50 text-slate-600 font-semibold flex items-center gap-2 cursor-pointer">
                        <i class="fa-solid fa-lock text-[10px]"></i> Privado
                      </button>
                    </div>
                  ` : ''}
                </div>
                <div>
                  <button type="button" onclick="openM2RealtimeLesson(${lessonNum})" class="text-left text-xs sm:text-sm font-extrabold text-slate-900 hover:underline transition cursor-pointer">
                    ${title}
                  </button>
                </div>
              </div>
            `;
          };

          centerWorkspaceHTML = `
            <div onclick="if(m2SimState.openConfigDropdown){m2SimState.openConfigDropdown=null; rerenderActiveClassroomSim();}" class="space-y-5 pb-14">
              <div class="flex items-center gap-5 border-b border-slate-200 text-xs font-bold">
                <button type="button" onclick="m2SimState.regularClassesTab='editar'; rerenderActiveClassroomSim()" class="pb-2.5 border-b-2 transition cursor-pointer ${m2SimState.regularClassesTab==='editar' ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-400 hover:text-slate-700'}">Editar clase</button>
                <button type="button" onclick="m2SimState.regularClassesTab='mapa'; rerenderActiveClassroomSim()" class="pb-2.5 border-b-2 transition cursor-pointer ${m2SimState.regularClassesTab==='mapa' ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-400 hover:text-slate-700'}">Mapa de aprendizaje personalizado <i class="fa-regular fa-circle-question text-slate-400 ml-1"></i></button>
              </div>

              <div class="max-w-3xl mx-auto space-y-5">
                <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div class="space-y-1.5">
                    <span class="inline-block px-2 py-0.5 rounded bg-blue-50 text-[#2563EB] text-[10px] font-bold">Clase</span>
                    <h4 class="text-xl font-extrabold text-slate-900">${(m2SimState.activeClassId === '6A-math' || m2SimState.activeClassId === '2A-math') ? 'Clase de Matemática 6° grado' : 'Clase de Lenguaje 6° grado'}</h4>
                    <div class="text-xs text-slate-400">Sin introducción de clase</div>
                    <div class="pt-1 relative inline-block">
                      <button type="button" onclick="event.stopPropagation(); if(currentSelectedModuleId==='M3'){showSimMistakeToast('Cambia únicamente la configuración de visualización de la Clase 2 «(2) 2.8.2.2 Conozcamos el litro como unidad de medida» para que sea visible.'); return;} if(currentSelectedModuleId==='M2'){showSimMistakeToast('Cambia únicamente a «En público» la lección «(1) Construcción - Producto: Un texto instructivo».'); return;} m2SimState.openConfigDropdown=(m2SimState.openConfigDropdown==='global' ? null : 'global'); rerenderActiveClassroomSim()"
                              class="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 shadow-2xs cursor-pointer">
                        Cambiar configuración ▾
                      </button>
                      ${renderConfigMenu('global', 'setM2AllLessonsVisibility')}
                    </div>
                  </div>
                  <label class="w-44 h-24 rounded-2xl border border-dashed border-slate-300 hover:border-[#3B5BDB] bg-white flex flex-col items-center justify-center text-center p-2 shrink-0 cursor-pointer overflow-hidden relative group transition">
                    <input type="file" accept="image/png, image/jpeg, image/webp" onchange="handleM2ClassCoverUpload(this)" class="hidden">
                    ${m2SimState.classCoverPreviewDataUrl ? `
                      <img src="${m2SimState.classCoverPreviewDataUrl}" alt="Vista previa de clase" class="w-full h-full object-cover rounded-xl">
                      <span class="absolute bottom-1.5 right-1.5 px-2 py-0.5 rounded bg-slate-900/75 text-white text-[9.5px] font-semibold opacity-0 group-hover:opacity-100 transition">Cambiar</span>
                    ` : `
                      <div class="text-xs font-bold text-slate-700 group-hover:text-[#3B5BDB]">Imagen de vista previa</div>
                      <div class="text-[10.5px] text-slate-400 mt-1">Sube un PNG o JPG</div>
                    `}
                  </label>
                </div>

                <div class="rounded-2xl border border-slate-200/90 bg-white overflow-visible shadow-2xs">
                  <div class="p-4 flex items-center justify-between">
                    <div>
                      <div class="text-[11px] text-slate-500 flex items-center gap-2 relative">
                        <span><i class="fa-solid fa-book-open text-slate-400 mr-1"></i>01</span>
                        <button type="button" onclick="event.stopPropagation(); if(currentSelectedModuleId==='M3'){showSimMistakeToast('Cambia únicamente la configuración de visualización de la Clase 2 «(2) 2.8.2.2 Conozcamos el litro como unidad de medida» para que sea visible.'); return;} if(currentSelectedModuleId==='M2'){showSimMistakeToast('Cambia únicamente a «En público» la lección «(1) Construcción - Producto: Un texto instructivo».'); return;} m2SimState.openConfigDropdown=(m2SimState.openConfigDropdown==='unit1' ? null : 'unit1'); rerenderActiveClassroomSim()"
                                class="font-semibold text-slate-700 hover:text-slate-950 cursor-pointer">
                          Cambiar configuración ▾
                        </button>
                        ${renderConfigMenu('unit1', 'setM2Unit1Visibility')}
                      </div>
                      <div onclick="m2SimState.unit1Open=!m2SimState.unit1Open; rerenderActiveClassroomSim()" class="text-sm font-extrabold text-slate-900 mt-1 cursor-pointer">Repaso</div>
                    </div>
                    <button type="button" onclick="m2SimState.unit1Open=!m2SimState.unit1Open; rerenderActiveClassroomSim()" class="p-1 text-slate-400 hover:text-slate-700 cursor-pointer">
                      <i class="fa-solid fa-chevron-${m2SimState.unit1Open ? 'up' : 'down'} text-xs"></i>
                    </button>
                  </div>
                  ${m2SimState.unit1Open ? (isMath ? `
                    ${renderLessonRow('u1l1', 1, '(1) 2.8.2.1 Comparemos la capacidad de recipientes')}
                    ${renderLessonRow('u1l2', 2, '(2) 2.8.2.2 Conozcamos el litro como unidad de medida')}
                    ${renderLessonRow('u2l1', 3, '(3) 2.9.1.1 El tiempo')}
                    ${renderLessonRow('u2l2', 4, '(4) 2.9.1.2 La hora')}
                    ${renderLessonRow('u1l5', 4, '(5) 2.9.1.3 Las horas del día')}
                  ` : `
                    ${renderLessonRow('u1l1', 1, '(1) Construcción - Producto: Un texto instructivo')}
                    ${renderLessonRow('u1l2', 2, '(2) Las tablas de doble entrada')}
                  `) : ''}
                </div>

                <div class="rounded-2xl border border-slate-200/90 bg-white overflow-visible shadow-2xs">
                  <div class="p-4 flex items-center justify-between">
                    <div>
                      <div class="text-[11px] text-slate-500 flex items-center gap-2 relative">
                        <span><i class="fa-solid fa-book-open text-slate-400 mr-1"></i>02</span>
                        <button type="button" onclick="event.stopPropagation(); if(currentSelectedModuleId==='M3'){showSimMistakeToast('Cambia únicamente la configuración de visualización de la Clase 2 «(2) 2.8.2.2 Conozcamos el litro como unidad de medida» para que sea visible.'); return;} if(currentSelectedModuleId==='M2'){showSimMistakeToast('Cambia únicamente a «En público» la lección «(1) Construcción - Producto: Un texto instructivo».'); return;} m2SimState.openConfigDropdown=(m2SimState.openConfigDropdown==='unit2' ? null : 'unit2'); rerenderActiveClassroomSim()"
                                class="font-semibold text-slate-700 hover:text-slate-950 cursor-pointer">
                          Cambiar configuración ▾
                        </button>
                        ${renderConfigMenu('unit2', 'setM2Unit2Visibility')}
                      </div>
                      <div onclick="m2SimState.unit2Open=!m2SimState.unit2Open; rerenderActiveClassroomSim()" class="text-sm font-extrabold text-slate-900 mt-1 cursor-pointer">${isMath ? 'Unidad 5. Proporcionalidad' : 'Unidad 2. El mundo de la novela'}</div>
                    </div>
                    <button type="button" onclick="m2SimState.unit2Open=!m2SimState.unit2Open; rerenderActiveClassroomSim()" class="p-1 text-slate-400 hover:text-slate-700 cursor-pointer">
                      <i class="fa-solid fa-chevron-${m2SimState.unit2Open ? 'up' : 'down'} text-xs"></i>
                    </button>
                  </div>
                  ${m2SimState.unit2Open ? (isMath ? `
                    ${renderLessonRow('u2l1', 1, '(110) 6.5.1.7 Propiedad de las proporciones')}
                    ${renderLessonRow('u2l2', 2, '(111) 6.5.1.8 Proporciones con un dato desconocido')}
                  ` : `
                    ${renderLessonRow('u2l1', 3, '(1) Lectura - Personajes y ambiente')}
                    ${renderLessonRow('u2l2', 4, '(2) Lectura - Narrador y punto de vista')}
                  `) : ''}
                </div>
              </div>
            </div>
          `;
        } else if (effectiveActiveNav === 'lista_tareas') {
          const baseTasks = [
            { id: 't1', status: 'Sin fecha de finalización', statusStyle: 'bg-slate-100 text-slate-600', title: '[Refuerzo] Aprendizaje personali...', period: '2026-08-31 ~', doneNum: '0', totalText: ' / 1 personas', avatars: ['CH'], extraCount: '' },
            { id: 't2', status: 'En curso', statusStyle: 'bg-emerald-50 text-emerald-700', title: '[Tarea] Tablas de multiplicar del ...', period: '2026-11-26 a 2026-12-03', doneNum: '4', totalText: ' / 10 personas', avatars: ['CH', 'JA', 'MB'], extraCount: '+7' },
            { id: 't3', status: 'Termina hoy', statusStyle: 'bg-rose-50 text-rose-600', title: '[Repaso] Los números hasta 1,0...', period: '2026-11-23 a 2026-11-29', doneNum: '7', totalText: ' / 10 personas', avatars: ['CH', 'JA', 'MB'], extraCount: '+7' },
            { id: 't4', status: 'En curso', statusStyle: 'bg-emerald-50 text-emerald-700', title: '[Refuerzo] Suma llevando', period: '2026-11-27 a 2026-12-08', doneNum: '1', totalText: ' / 3 personas', avatars: ['CH', 'JA', 'MB'], extraCount: '' },
            { id: 't5', status: 'Finalizada', statusStyle: 'bg-slate-100 text-slate-600', title: '[Tarea] Figuras y cuerpos geomé...', period: '2026-11-09 a 2026-11-16', doneNum: '9', totalText: ' / 10 personas', avatars: ['CH', 'JA', 'MB'], extraCount: '+7' },
            { id: 't6', status: 'Sin fecha de finalización', statusStyle: 'bg-slate-100 text-slate-600', title: '[Reto] Problemas de resta', period: '2026-11-28 ~', doneNum: '2', totalText: ' / 5 personas', avatars: ['JF', 'CG', 'LH'], extraCount: '+2' },
            { id: 't7', status: 'Finalizada', statusStyle: 'bg-slate-100 text-slate-600', title: '[Repaso] Medimos longitudes e...', period: '2026-10-26 a 2026-11-02', doneNum: '10', totalText: ' / 10 personas', avatars: ['CH', 'JA', 'MB'], extraCount: '+7' },
            { id: 't8', status: 'Finalizada', statusStyle: 'bg-slate-100 text-slate-600', title: '[Refuerzo] Leemos el reloj', period: '2026-10-19 a 2026-10-25', doneNum: '3', totalText: ' / 3 personas', avatars: ['DC', 'VE', 'JF'], extraCount: '' }
          ];
          const allTasks = [...m2SimState.extraCreatedTasks, ...baseTasks].filter(t => !(m2SimState.deletedTaskIndices || []).includes(t.id));
          const page = m2SimState.taskPage || 1;
          const visibleTasks = allTasks.slice((page - 1) * 5, page * 5);
          const totalPages = Math.max(1, Math.ceil(allTasks.length / 5));

          const mathTaskTopics = {
            u1l1: '(1) 2.8.2.1 Comparemos la capacidad de recipientes',
            u1l2: '(2) 2.8.2.2 Conozcamos el litro como unidad de medida',
            u1l3: '(3) 2.9.1.1 El tiempo',
            u1l4: '(4) 2.9.1.2 La hora',
            u1l5: '(5) 2.9.1.3 Las horas del día'
          };
          const suggestedTitle = isMath
            ? `[Repaso] ${mathTaskTopics[m2SimState.taskContentChoice] || mathTaskTopics.u1l1}`
            : (m2SimState.taskContentChoice === 'u1l2' ? '[Repaso] (2) Las tablas de doble entrada' : '[Repaso] (1) Construcción - Producto: Un texto instructivo');

          centerWorkspaceHTML = `
            <div class="max-w-3xl mx-auto space-y-8 pb-16 pt-2">
              <div class="space-y-4">
                <h4 class="text-xl font-extrabold text-slate-900">Lista de tareas</h4>

                <div class="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
                  <div class="overflow-x-auto">
                    <table class="w-full text-left text-xs">
                      <thead class="border-b border-slate-200 text-[10.5px] font-medium text-slate-400">
                        <tr>
                          <th class="px-4 py-3">Estado</th>
                          <th class="px-3 py-3">Título</th>
                          <th class="px-3 py-3">Periodo</th>
                          <th class="px-3 py-3 leading-tight">No. de<br>estudiantes<br>completados</th>
                          <th class="px-3 py-3 leading-tight">Estudiantes<br>participantes</th>
                          <th class="px-3 py-3 w-8"></th>
                        </tr>
                      </thead>
                      <tbody class="divide-y divide-slate-100">
                        ${visibleTasks.map(t => `
                          <tr class="hover:bg-slate-50/70">
                            <td class="px-4 py-3.5 whitespace-nowrap"><span class="px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${t.statusStyle}">${t.status}</span></td>
                            <td class="px-3 py-3.5 font-normal text-slate-900 truncate max-w-[180px]">${t.title}</td>
                            <td class="px-3 py-3.5 font-mono text-[10.5px] text-slate-600 whitespace-nowrap">${t.period}</td>
                            <td class="px-3 py-3.5 text-slate-600 whitespace-nowrap"><strong class="text-emerald-600">${t.doneNum}</strong>${t.totalText}</td>
                            <td class="px-3 py-3.5 whitespace-nowrap">
                              <div class="flex items-center -space-x-1.5">
                                ${t.avatars.map(av => `<span class="w-6 h-6 rounded-full bg-[#3B5BDB] text-white text-[9px] font-bold flex items-center justify-center ring-2 ring-white">${av}</span>`).join('')}
                                ${t.extraCount ? `<span class="w-6 h-6 rounded-full bg-slate-100 text-slate-600 text-[9px] font-bold flex items-center justify-center ring-2 ring-white">${t.extraCount}</span>` : ''}
                              </div>
                            </td>
                            <td class="px-3 py-3.5 text-right">
                              <button type="button" onclick="deleteM2Task('${t.id}')" title="Eliminar tarea" class="text-slate-400 hover:text-rose-600 cursor-pointer"><i class="fa-regular fa-trash-can text-xs"></i></button>
                            </td>
                          </tr>
                        `).join('')}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div class="flex items-center justify-between text-xs text-slate-500 pt-1">
                  <div class="flex-1 flex items-center justify-center gap-2">
                    <button type="button" onclick="m2SimState.taskPage=Math.max(1,${page}-1); rerenderActiveClassroomSim()" class="w-7 h-7 rounded-lg hover:bg-slate-200/70 flex items-center justify-center cursor-pointer">‹</button>
                    ${Array.from({length: totalPages}, (_, idx) => idx + 1).map(p => `
                      <button type="button" onclick="m2SimState.taskPage=${p}; rerenderActiveClassroomSim()"
                              class="w-7 h-7 rounded-lg font-bold text-[11px] flex items-center justify-center cursor-pointer ${page===p ? 'bg-[#EEF2FF] text-[#3B5BDB]' : 'text-slate-600 hover:bg-slate-100'}">${p}</button>
                    `).join('')}
                    <button type="button" onclick="m2SimState.taskPage=Math.min(${totalPages},${page}+1); rerenderActiveClassroomSim()" class="w-7 h-7 rounded-lg hover:bg-slate-200/70 flex items-center justify-center cursor-pointer">›</button>
                  </div>
                  <div class="flex items-center gap-3 text-[11px] shrink-0">
                    <span>${allTasks.length} en total</span>
                    <span class="px-3 py-1 rounded-xl border border-slate-200 bg-white font-semibold text-slate-700">Ver 5 ▾</span>
                  </div>
                </div>
              </div>

              <div class="space-y-3 pt-2">
                <h4 class="text-lg font-extrabold text-slate-900">Enviar tarea</h4>
                <div class="p-5 rounded-2xl bg-white border border-slate-200/90 space-y-5 text-xs">
                  <div class="space-y-2">
                    <div class="font-bold text-slate-900">Contenido de aprendizaje</div>
                    <div class="rounded-xl border border-slate-200 overflow-hidden">
                      <div class="px-3.5 py-2.5 bg-[#F8F9FA] border-b border-slate-200 font-bold text-slate-800 flex items-center justify-between">
                        <span>Repaso</span>
                        <i class="fa-solid fa-chevron-up text-[10px] text-slate-400"></i>
                      </div>
                      <div class="divide-y divide-slate-100">
                        ${isMath ? Object.entries(mathTaskTopics).map(([k, lbl]) => `
                          <label class="px-3.5 py-2.5 flex items-center gap-2.5 cursor-pointer hover:bg-slate-50">
                            <input type="radio" name="m2TaskRadioInline" ${m2SimState.taskContentChoice===k ? 'checked' : ''} onchange="m2SimState.taskContentChoice='${k}'; m2SimState.taskTitleDraft=''; rerenderActiveClassroomSim()" class="accent-[#18181B]">
                            <span class="font-medium text-slate-800">${lbl}</span>
                          </label>
                        `).join('') : `
                          <label class="px-3.5 py-2.5 flex items-center gap-2.5 cursor-pointer hover:bg-slate-50">
                            <input type="radio" name="m2TaskRadioInline" ${m2SimState.taskContentChoice==='u1l1' ? 'checked' : ''} onchange="m2SimState.taskContentChoice='u1l1'; m2SimState.taskTitleDraft=''; rerenderActiveClassroomSim()" class="accent-[#18181B]">
                            <span class="font-medium text-slate-800">(1) Construcción - Producto: Un texto instructivo</span>
                          </label>
                          <label class="px-3.5 py-2.5 flex items-center gap-2.5 cursor-pointer hover:bg-slate-50">
                            <input type="radio" name="m2TaskRadioInline" ${m2SimState.taskContentChoice==='u1l2' ? 'checked' : ''} onchange="m2SimState.taskContentChoice='u1l2'; m2SimState.taskTitleDraft=''; rerenderActiveClassroomSim()" class="accent-[#18181B]">
                            <span class="font-medium text-slate-800">(2) Las tablas de doble entrada</span>
                          </label>
                        `}
                      </div>
                    </div>
                  </div>

                  <div class="space-y-1.5">
                    <label class="block font-bold text-slate-900">Título de la tarea</label>
                    <input type="text" value="${m2SimState.taskTitleDraft || suggestedTitle}" oninput="m2SimState.taskTitleDraft=this.value" placeholder="Elige un contenido para sugerir un título" class="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-slate-800 font-medium">
                  </div>

                  <div class="space-y-2">
                    <div class="font-bold text-slate-900">Estudiantes</div>
                    <div class="inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200/80">
                      <button type="button" onclick="m2SimState.taskAudienceMode='all'; rerenderActiveClassroomSim()"
                              class="px-3.5 py-1.5 rounded-lg text-[11px] font-bold transition cursor-pointer ${m2SimState.taskAudienceMode==='all' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500'}">
                        Todos los estudiantes (10)
                      </button>
                      <button type="button" onclick="m2SimState.taskAudienceMode='select'; rerenderActiveClassroomSim()"
                              class="px-3.5 py-1.5 rounded-lg text-[11px] font-bold transition cursor-pointer ${m2SimState.taskAudienceMode==='select' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500'}">
                        Seleccionar estudiantes
                      </button>
                    </div>
                  </div>

                  <div class="space-y-2">
                    <div class="font-bold text-slate-900">Periodo</div>
                    <div class="flex items-center gap-3 flex-wrap">
                      <div>
                        <label class="block text-[10px] text-slate-500 mb-1">Fecha de inicio</label>
                        <input type="date" value="${m2SimState.taskStartDate}" onchange="m2SimState.taskStartDate=this.value" class="px-3 py-1.5 rounded-xl border border-slate-200 text-slate-800 font-mono">
                      </div>
                      <span class="text-slate-400 pt-4">~</span>
                      <div>
                        <label class="block text-[10px] text-slate-500 mb-1">Fecha de fin</label>
                        <input type="date" value="${m2SimState.taskEndDate}" ${m2SimState.taskNoEndDate ? 'disabled' : ''} onchange="m2SimState.taskEndDate=this.value" class="px-3 py-1.5 rounded-xl border border-slate-200 text-slate-800 font-mono disabled:bg-slate-100">
                      </div>
                      <label class="flex items-center gap-2 pt-4 cursor-pointer text-slate-700">
                        <input type="checkbox" ${m2SimState.taskNoEndDate ? 'checked' : ''} onchange="m2SimState.taskNoEndDate=this.checked; rerenderActiveClassroomSim()" class="accent-[#18181B]">
                        <span>Sin fecha de finalización</span>
                      </label>
                    </div>
                  </div>

                  <div class="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span class="text-[11px] text-slate-400">Elige el contenido de aprendizaje que quieres asignar.</span>
                    <button type="button" onclick="submitM2NewTask()" class="px-5 py-2 rounded-xl bg-[#18181B] hover:bg-slate-800 text-white font-bold text-xs cursor-pointer">
                      Enviar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          `;
        } else if (effectiveActiveNav === 'info_aula') {
          const uName = (currentUser && currentUser.name) ? currentUser.name : "María López";
          const uEmail = (currentUser && currentUser.email) ? currentUser.email : "teacher@demo.aidt";
          const uParts = uName.trim().split(/\s+/);
          const uInitials = uParts.length >= 2 ? (uParts[0][0] + uParts[1][0]).toUpperCase() : uName.slice(0, 2).toUpperCase();

          centerWorkspaceHTML = `
            <div class="max-w-2xl mx-auto space-y-5 pb-16 pt-2">
              <div class="space-y-3">
                <h4 class="text-xl font-extrabold text-slate-900">${isMath ? 'Clase de Matemática' : 'Clase de Lenguaje'}</h4>
                <div class="flex items-center gap-6 border-b border-slate-200 text-xs font-bold">
                  <button type="button" onclick="m2SimState.infoSubTab='basica'; rerenderActiveClassroomSim()"
                          class="pb-2.5 border-b-2 transition cursor-pointer ${m2SimState.infoSubTab==='basica' ? curThemeStyle.tabBorder : 'border-transparent text-slate-400 hover:text-slate-700'}">Información básica</button>
                  <button type="button" onclick="m2SimState.infoSubTab='tema'; rerenderActiveClassroomSim()"
                          class="pb-2.5 border-b-2 transition cursor-pointer ${m2SimState.infoSubTab==='tema' ? curThemeStyle.tabBorder : 'border-transparent text-slate-400 hover:text-slate-700'}">Configuración del tema</button>
                </div>
              </div>

              ${m2SimState.infoSubTab === 'basica' ? `
                <div class="rounded-2xl bg-white border border-slate-200/90 overflow-hidden">
                  <div class="px-5 py-3.5 border-b border-slate-100 text-sm font-extrabold text-slate-900">Información del aula</div>
                  <div class="p-5 space-y-4 text-xs">
                    <div class="space-y-1.5">
                      <div class="font-bold text-slate-900">Nombre del aula</div>
                      <div class="px-3.5 py-2.5 rounded-xl bg-[#F3F4F6] border border-slate-200/80 text-slate-500 font-medium">${isMath ? 'Clase de Matemática' : 'Clase de Lenguaje'}</div>
                    </div>

                    <div class="rounded-xl border border-slate-200/80 p-4 space-y-3.5 bg-white">
                      <div class="grid grid-cols-12 items-center"><span class="col-span-4 text-slate-400 font-medium">Grado</span><span class="col-span-8 font-medium text-slate-900">6°</span></div>
                      <div class="grid grid-cols-12 items-center"><span class="col-span-4 text-slate-400 font-medium">Modalidad</span><span class="col-span-8 text-slate-700">-</span></div>
                      <div class="grid grid-cols-12 items-center"><span class="col-span-4 text-slate-400 font-medium">Especialidad</span><span class="col-span-8 text-slate-700">-</span></div>
                      <div class="grid grid-cols-12 items-center"><span class="col-span-4 text-slate-400 font-medium">Sección</span><span class="col-span-8 font-medium text-slate-900">A</span></div>
                      <div class="grid grid-cols-12 items-center"><span class="col-span-4 text-slate-400 font-medium">Materia</span><span class="col-span-8 font-medium text-slate-900">${isMath ? 'Matemática' : 'Lenguaje'}</span></div>
                      <div class="grid grid-cols-12 items-center"><span class="col-span-4 text-slate-400 font-medium">Tipo</span><span class="col-span-8 font-medium text-slate-900">Clase</span></div>
                      <div class="grid grid-cols-12 items-center"><span class="col-span-4 text-slate-400 font-medium">Turno</span><span class="col-span-8 font-medium text-slate-900">Vespertino</span></div>
                    </div>
                  </div>
                </div>

                <!-- Miembro 11: Slightly more breathing room (py-3.5) between each member row -->
                <div class="p-5 rounded-2xl bg-white border border-slate-200/90 space-y-3">
                  <div class="text-sm font-extrabold text-slate-900">Miembro <span class="text-[#2563EB] ml-1">11</span></div>
                  <div class="text-[11px] font-semibold text-slate-400 border-b border-slate-100 pb-2 pl-8">Nombre</div>
                  <div class="divide-y divide-slate-100 text-xs">
                    <div class="py-3.5 flex items-center gap-3.5">
                      <span class="font-mono text-[11px] text-slate-400 w-5">1</span>
                      <span class="w-8 h-8 rounded-full bg-[#3B5BDB] text-white font-bold text-[11px] flex items-center justify-center shrink-0">${uInitials}</span>
                      <div class="space-y-0.5">
                        <div class="flex items-center gap-2">
                          <span class="font-semibold text-slate-900">${uName}</span>
                          <span class="px-2 py-0.5 rounded bg-blue-50 text-[#2563EB] text-[10px] font-bold">Profesor</span>
                        </div>
                        <div class="text-[11px] text-slate-400">${uEmail}</div>
                      </div>
                    </div>

                    ${all10StudentsPerf.map((s, idx) => `
                      <div class="py-3.5 flex items-center gap-3.5">
                        <span class="font-mono text-[11px] text-slate-400 w-5">${idx + 2}</span>
                        <span class="w-8 h-8 rounded-full ${s.avatarBg} text-white font-bold text-[11px] flex items-center justify-center shrink-0">${s.initials}</span>
                        <div class="space-y-0.5">
                          <div class="font-normal text-slate-900">${s.name}</div>
                          <div class="text-[11px] text-slate-400">${s.email}</div>
                        </div>
                      </div>
                    `).join('')}
                  </div>
                </div>
              ` : `
                <div class="rounded-2xl bg-white border border-slate-200/90 overflow-hidden">
                  <div class="px-5 py-3.5 border-b border-slate-100 text-sm font-extrabold text-slate-900">Tema del aula</div>
                  <div class="p-5 space-y-4">
                    <p class="text-xs text-slate-500">Elige el tema de color que verán estudiantes y docentes en esta aula y en la Lista de Aulas.</p>

                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                      <button type="button" onclick="m2SimState.classroomTheme='basico'; rerenderActiveClassroomSim()"
                              class="p-3 rounded-2xl text-left space-y-2.5 transition cursor-pointer ${m2SimState.classroomTheme==='basico' ? 'border-2 border-slate-900 bg-white' : 'border border-slate-200 hover:border-slate-300 bg-white'}">
                        <div class="h-24 rounded-xl bg-[#F8F9FA] border border-slate-200 p-2.5 flex flex-col justify-between">
                          <div class="w-10 h-1.5 rounded bg-slate-900"></div>
                          <div class="space-y-1"><div class="w-full h-1.5 rounded bg-slate-200"></div><div class="w-3/4 h-1.5 rounded bg-slate-200"></div></div>
                          <div class="mx-auto px-3 py-1 rounded bg-slate-900 text-white text-[9px] font-bold">Iniciar</div>
                        </div>
                        <div class="flex items-center gap-2 text-xs font-bold text-slate-900">
                          <span class="w-4 h-4 rounded-full border-2 ${m2SimState.classroomTheme==='basico' ? 'border-slate-900 bg-slate-900' : 'border-slate-300'} flex items-center justify-center"><span class="w-1.5 h-1.5 rounded-full bg-white"></span></span>
                          <span>Básico</span>
                        </div>
                      </button>

                      <button type="button" onclick="m2SimState.classroomTheme='azul'; rerenderActiveClassroomSim()"
                              class="p-3 rounded-2xl text-left space-y-2.5 transition cursor-pointer ${m2SimState.classroomTheme==='azul' ? 'border-2 border-[#3B5BDB] bg-white' : 'border border-slate-200 hover:border-slate-300 bg-white'}">
                        <div class="h-24 rounded-xl bg-[#F4F7FF] border border-blue-200/80 p-2.5 flex flex-col justify-between">
                          <div class="w-10 h-1.5 rounded bg-[#3B5BDB]"></div>
                          <div class="space-y-1"><div class="w-full h-1.5 rounded bg-blue-200/70"></div><div class="w-3/4 h-1.5 rounded bg-blue-200/70"></div></div>
                          <div class="mx-auto px-3 py-1 rounded bg-[#3B5BDB] text-white text-[9px] font-bold">Iniciar</div>
                        </div>
                        <div class="flex items-center gap-2 text-xs font-bold text-slate-800">
                          <span class="w-4 h-4 rounded-full border-2 ${m2SimState.classroomTheme==='azul' ? 'border-[#3B5BDB] bg-[#3B5BDB]' : 'border-slate-300'} flex items-center justify-center"><span class="w-1.5 h-1.5 rounded-full bg-white"></span></span>
                          <span>Azul</span>
                        </div>
                      </button>

                      <button type="button" onclick="m2SimState.classroomTheme='morado'; rerenderActiveClassroomSim()"
                              class="p-3 rounded-2xl text-left space-y-2.5 transition cursor-pointer ${m2SimState.classroomTheme==='morado' ? 'border-2 border-[#9333EA] bg-white' : 'border border-slate-200 hover:border-slate-300 bg-white'}">
                        <div class="h-24 rounded-xl bg-[#F7F3FC] border border-purple-200/80 p-2.5 flex flex-col justify-between">
                          <div class="w-10 h-1.5 rounded bg-[#9333EA]"></div>
                          <div class="space-y-1"><div class="w-full h-1.5 rounded bg-purple-200/70"></div><div class="w-3/4 h-1.5 rounded bg-purple-200/70"></div></div>
                          <div class="mx-auto px-3 py-1 rounded bg-[#9333EA] text-white text-[9px] font-bold">Iniciar</div>
                        </div>
                        <div class="flex items-center gap-2 text-xs font-bold text-slate-800">
                          <span class="w-4 h-4 rounded-full border-2 ${m2SimState.classroomTheme==='morado' ? 'border-[#9333EA] bg-[#9333EA]' : 'border-slate-300'} flex items-center justify-center"><span class="w-1.5 h-1.5 rounded-full bg-white"></span></span>
                          <span>Morado</span>
                        </div>
                      </button>
                    </div>

                    <div class="text-[11px] text-slate-400 pt-1">El tema se aplica de inmediato tanto en esta aula como en la Lista de Aulas.</div>
                  </div>
                </div>
              `}
            </div>
          `;
        } else if (effectiveActiveNav === 'asistencia') {
          const attDate = m2SimState.attendanceDate || '2026-11-29';
          const records = getM2AttendanceRecords(attDate);
          const countAsist = records.filter(r => r.status === 'Asistencia').length;
          const countAus = records.filter(r => r.status === 'Ausente').length;
          const countComp = records.filter(r => r.status === 'Comprobar').length;
          const countDev = records.filter(r => r.deviceIssue).length;

          const filteredRecords = records.filter(r => {
            if (m2SimState.attendanceFilterTab === 'comprobar') return r.status === 'Comprobar';
            if (m2SimState.attendanceFilterTab === 'ausente') return r.status === 'Ausente';
            return true;
          });

          const statusPillStyles = {
            'Comprobar': 'bg-slate-100 text-slate-700 border-slate-200',
            'Asistencia': 'bg-purple-50 text-purple-700 border-purple-200',
            'Ausente': 'bg-amber-50 text-amber-700 border-amber-200'
          };

          const novDays = Array.from({ length: 30 }, (_, i) => i + 1);

          centerWorkspaceHTML = `
            <div onclick="if(m2SimState.calendarOpen || m2SimState.openRowStatusMenu){m2SimState.calendarOpen=false; m2SimState.openRowStatusMenu=null; rerenderActiveClassroomSim();}" class="max-w-2xl mx-auto space-y-5 pb-16 pt-2">
              <div class="flex items-start justify-between gap-3 relative">
                <div class="space-y-1 relative">
                  <div class="text-xs font-semibold text-slate-500">2026</div>
                  <div class="flex items-center gap-3 flex-wrap">
                    <button type="button" onclick="event.stopPropagation(); m2SimState.calendarOpen=!m2SimState.calendarOpen; rerenderActiveClassroomSim()"
                            class="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight hover:text-[#3B5BDB] transition flex items-center gap-2 cursor-pointer">
                      <span>${formatM2SpanishDate(attDate)}</span>
                      <i class="fa-regular fa-calendar text-sm text-slate-400"></i>
                    </button>
                    <div class="flex items-center gap-1.5 text-xs text-slate-500 font-semibold">
                      <button type="button" onclick="stepM2AttendanceDate(-1)" class="w-6 h-6 rounded hover:bg-slate-200/70 flex items-center justify-center cursor-pointer">‹</button>
                      <button type="button" onclick="selectM2AttendanceDate('2026-11-29')" class="px-2 py-0.5 rounded hover:bg-slate-200/70 text-slate-700 cursor-pointer">hoy</button>
                      <button type="button" onclick="stepM2AttendanceDate(1)" class="w-6 h-6 rounded hover:bg-slate-200/70 flex items-center justify-center cursor-pointer">›</button>
                    </div>
                  </div>

                  ${m2SimState.calendarOpen ? `
                    <div onclick="event.stopPropagation()" style="background-color:#FFFFFF;" class="absolute left-0 top-14 z-40 w-64 rounded-2xl bg-white border border-slate-200 shadow-2xl p-3.5 text-xs space-y-2.5">
                      <div class="flex items-center justify-between font-bold text-slate-900">
                        <span>noviembre de 2026 ▾</span>
                        <div class="flex gap-2 text-slate-400"><span>↑</span><span>↓</span></div>
                      </div>
                      <div class="grid grid-cols-7 text-center text-[10px] font-bold text-slate-400">
                        <span>DO</span><span>LU</span><span>MA</span><span>MI</span><span>JU</span><span>VI</span><span>SA</span>
                      </div>
                      <div class="grid grid-cols-7 gap-1 text-center text-[11px]">
                        ${novDays.map(d => {
                          const ds = `2026-11-${String(d).padStart(2, '0')}`;
                          const isSel = ds === attDate;
                          return `
                            <button type="button" onclick="selectM2AttendanceDate('${ds}')" class="w-7 h-7 rounded-lg font-semibold transition cursor-pointer ${isSel ? 'bg-[#2563EB] text-white font-bold' : 'text-slate-700 hover:bg-slate-100'}">${d}</button>
                          `;
                        }).join('')}
                      </div>
                      <div class="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold text-[#2563EB]">
                        <button type="button" onclick="m2SimState.calendarOpen=false; rerenderActiveClassroomSim()" class="cursor-pointer">Borrar</button>
                        <button type="button" onclick="selectM2AttendanceDate('2026-11-29')" class="cursor-pointer">Hoy</button>
                      </div>
                    </div>
                  ` : ''}
                </div>

                ${(currentSelectedModuleId === 'M2' && attDate !== '2026-11-27') ? `
                  <button type="button" onclick="showSimMistakeToast('En «Control de asistencia», selecciona primero la fecha «viernes, 27 de noviembre» y descarga el archivo Excel.')"
                          title="Selecciona viernes, 27 de noviembre para habilitar la descarga"
                          class="w-9 h-9 rounded-xl border border-slate-200 bg-slate-100 text-slate-400 flex items-center justify-center text-xs transition cursor-not-allowed shrink-0">
                    <i class="fa-solid fa-download"></i>
                  </button>
                ` : `
                  <button type="button" onclick="downloadM2AttendanceExcel()" title="Descarga Excel con datos de asistencia (${attDate})"
                          class="w-9 h-9 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 flex items-center justify-center text-xs shadow-2xs transition cursor-pointer shrink-0">
                    <i class="fa-solid fa-download"></i>
                  </button>
                `}
              </div>



              <div class="grid grid-cols-3 gap-3">
                <div class="p-4 rounded-2xl bg-[#F0FDF4] border border-emerald-200/80 space-y-1">
                  <div class="text-lg font-extrabold text-emerald-700">${countAsist} <span class="text-xs font-semibold">Estudiante(s)</span></div>
                  <div class="text-[11px] text-emerald-800/80 font-medium">Asistencia completa</div>
                </div>
                <div class="p-4 rounded-2xl bg-[#FEFCE8] border border-amber-200/80 space-y-1">
                  <div class="text-lg font-extrabold text-amber-700">${countAus} <span class="text-xs font-semibold">Estudiante(s)</span></div>
                  <div class="text-[11px] text-amber-800/80 font-medium">Ausente</div>
                </div>
                <div class="p-4 rounded-2xl bg-[#FFF1F2] border border-rose-200/80 space-y-1">
                  <div class="text-lg font-extrabold text-rose-700">${countDev} <span class="text-xs font-semibold">Estudiante(s)</span></div>
                  <div class="text-[11px] text-rose-800/80 font-medium">Problema de dispositivo</div>
                </div>
              </div>

              <div class="flex items-center justify-between border-b border-slate-200 pb-2 text-xs font-bold">
                <div class="flex items-center gap-4">
                  <button type="button" onclick="m2SimState.attendanceFilterTab='todo'; rerenderActiveClassroomSim()" class="pb-1.5 border-b-2 transition cursor-pointer ${m2SimState.attendanceFilterTab==='todo' ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-400'}">Todo <span class="text-emerald-600 ml-0.5">${records.length}</span></button>
                  <button type="button" onclick="m2SimState.attendanceFilterTab='comprobar'; rerenderActiveClassroomSim()" class="pb-1.5 border-b-2 transition cursor-pointer ${m2SimState.attendanceFilterTab==='comprobar' ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-400'}">Comprobar <span class="ml-0.5">${countComp}</span></button>
                  <button type="button" onclick="m2SimState.attendanceFilterTab='ausente'; rerenderActiveClassroomSim()" class="pb-1.5 border-b-2 transition cursor-pointer ${m2SimState.attendanceFilterTab==='ausente' ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-400'}">Ausente <span class="ml-0.5">${countAus}</span></button>
                </div>
                <i class="fa-solid fa-bars-staggered text-slate-400"></i>
              </div>

              <div class="bg-white rounded-2xl border border-slate-200/90 divide-y divide-slate-100 text-xs">
                ${filteredRecords.map((rec, idx) => {
                  const stu = all10StudentsPerf.find(s => s.id === rec.id) || all10StudentsPerf[idx];
                  const isMenuOpen = m2SimState.openRowStatusMenu === rec.id;
                  return `
                    <div class="px-4 py-3 flex items-center justify-between gap-3">
                      <div class="flex items-center gap-3.5 min-w-0">
                        <span class="font-mono text-[11px] text-slate-400 w-4">${idx + 1}</span>
                        <div class="min-w-0">
                          <div class="font-normal text-slate-900 truncate">${stu.name}</div>
                          <div class="text-[10.5px] text-slate-400 truncate">${stu.email}</div>
                        </div>
                      </div>
                      <div class="flex items-center gap-2.5 shrink-0 relative">
                        <button type="button" onclick="event.stopPropagation(); const r=this.getBoundingClientRect(); m2SimState.openRowStatusRect={top:r.bottom+4, left:Math.max(16, r.right-144)}; m2SimState.openRowStatusMenu=(m2SimState.openRowStatusMenu==='${rec.id}' ? null : '${rec.id}'); rerenderActiveClassroomSim()"
                                class="px-3 py-1 rounded-lg border text-[11px] font-semibold flex items-center gap-1.5 cursor-pointer ${statusPillStyles[rec.status] || statusPillStyles['Comprobar']}">
                          <span>${rec.status}</span>
                          <i class="fa-solid fa-chevron-down text-[9px]"></i>
                        </button>
                        ${isMenuOpen ? `
                          <div onclick="event.stopPropagation()" style="background-color:#FFFFFF; position:fixed; top:${(m2SimState.openRowStatusRect||{}).top || 200}px; left:${(m2SimState.openRowStatusRect||{}).left || 200}px;" class="z-[90] w-36 bg-white rounded-xl border border-slate-200 shadow-2xl py-1 text-xs">
                            <button type="button" onclick="setM2StudentAttendanceStatus('${rec.id}', 'Comprobar')" class="w-full px-3 py-1.5 text-left hover:bg-slate-50 text-slate-700 font-medium cursor-pointer">• Comprobar</button>
                            <button type="button" onclick="setM2StudentAttendanceStatus('${rec.id}', 'Asistencia')" class="w-full px-3 py-1.5 text-left hover:bg-purple-50 text-purple-700 font-semibold cursor-pointer">• Asistencia</button>
                            <button type="button" onclick="setM2StudentAttendanceStatus('${rec.id}', 'Ausente')" class="w-full px-3 py-1.5 text-left hover:bg-amber-50 text-amber-700 font-semibold cursor-pointer">• Ausente</button>
                          </div>
                        ` : ''}
                        <button type="button" onclick="toggleM2StudentDeviceIssue('${rec.id}')" title="Reportar dispositivo con problemas"
                                class="w-7 h-7 rounded-lg border flex items-center justify-center text-xs transition cursor-pointer ${rec.deviceIssue ? 'bg-rose-50 border-rose-300 text-rose-600' : 'border-slate-200 text-slate-400 hover:text-slate-700'}">
                          <i class="fa-solid fa-tablet-screen-button"></i>
                        </button>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          `;
        }


      return centerWorkspaceHTML;
    }

    // Shared 100% Cloned "Clase de hoy" Dashboard (Used identically in Práctica 2 & Práctica 3)
    function renderSharedClaseDeHoyHTML(mode) {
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
        { id: 'hernandez', cat: 'rev', name: 'Hernández Aguilar, Carlos', email: 'student1@demo.aidt', asistPct: '40%', asistFrac: '2/5', finPct: '40%', finFrac: '2/5', respPct: '50%', respFrac: '10/20' },
        { id: 'alvarado', cat: 'rev', name: 'Alvarado Guerrero, Jake Santiago', email: '10620191@aidt.app', asistPct: '40%', asistFrac: '2/5', finPct: '40%', finFrac: '2/5', respPct: '50%', respFrac: '10/20' },
        { id: 'bonilla', cat: 'ate', name: 'Bonilla Castro, María Fernanda', email: '10620228@aidt.app', asistPct: '60%', asistFrac: '3/5', finPct: '40%', finFrac: '2/5', respPct: '60%', respFrac: '12/20' },
        { id: 'cruz', cat: 'obs', name: 'Cruz Hernández, Diego Alejandro', email: '10620265@aidt.app', asistPct: '60%', asistFrac: '3/5', finPct: '80%', finFrac: '4/5', respPct: '60%', respFrac: '12/20' },
        { id: 'escobar', cat: 'eval', name: 'Escobar Mejía, Valeria Sofía', email: '10620302@aidt.app', asistPct: '80%', asistFrac: '4/5', finPct: '40%', finFrac: '2/5', respPct: '60%', respFrac: '12/20' },
        { id: 'flores', cat: 'eval', name: 'Flores Ramírez, José Daniel', email: '10620339@aidt.app', asistPct: '40%', asistFrac: '2/5', finPct: '60%', finFrac: '3/5', respPct: '80%', respFrac: '16/20' },
        { id: 'garcia', cat: 'ok', name: 'García López, Camila Andrea', email: '10620376@aidt.app', asistPct: '100%', asistFrac: '5/5', finPct: '80%', finFrac: '4/5', respPct: '100%', respFrac: '20/20' },
        { id: 'henriquez', cat: 'ok', name: 'Henríquez Portillo, Luis Fernando', email: '10620413@aidt.app', asistPct: '80%', asistFrac: '4/5', finPct: '100%', finFrac: '5/5', respPct: '80%', respFrac: '16/20' },
        { id: 'iraheta', cat: 'ok', name: 'Iraheta Molina, Ana Gabriela', email: '10620450@aidt.app', asistPct: '100%', asistFrac: '5/5', finPct: '80%', finFrac: '4/5', respPct: '100%', respFrac: '20/20' },
        { id: 'juarez', cat: 'ok', name: 'Juárez Rivas, Carlos Eduardo', email: '10620487@aidt.app', asistPct: '80%', asistFrac: '4/5', finPct: '100%', finFrac: '5/5', respPct: '80%', respFrac: '16/20' }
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

      let centerWorkspaceHTML = '';
          centerWorkspaceHTML = `
            <div class="flex items-center justify-between flex-wrap gap-2">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-[#EC4899] text-white flex items-center justify-center text-xs font-mono font-extrabold shadow-xs">○=<br>×≡</div>
                <div>
                  <h4 class="text-base font-extrabold text-slate-900">${(m2SimState.activeClassId === '6A-math' || m2SimState.activeClassId === '2A-math') ? 'Clase de Matemática' : 'Clase de Lenguaje'}</h4>
                  <div class="text-[11px] text-slate-500">${(m2SimState.activeClassId || '').startsWith('2A') ? '2°' : '6°'} grado, sección "A"</div>
                </div>
              </div>
              <span class="text-xs font-bold text-slate-700">martes, 1 de dic de 2026</span>
            </div>

            <div style="background: radial-gradient(circle at 92% 65%, rgba(99, 102, 241, 0.22) 0%, rgba(168, 85, 247, 0.09) 32%, #FFFFFF 68%); border: 1.5px solid #3B82F6;" class="p-4 sm:p-5 rounded-2xl shadow-xs flex items-center justify-between gap-4">
              <div class="space-y-1">
                <div class="text-[11px] font-bold text-[#1A64FF] flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-[#1A64FF]"></span>Clase de hoy</div>
                <div class="text-[11px] text-slate-400">Repaso</div>
                <div class="text-base sm:text-lg font-extrabold text-slate-900">${(m2SimState.activeClassId === '6A-math' || m2SimState.activeClassId === '2A-math') ? '(2) 2.8.2.2 Conozcamos el litro como unidad de medida' : '(2) Las tablas de doble entrada'}</div>
                <div class="text-[11px] text-slate-500"><i class="fa-solid fa-tag text-slate-400 mr-1"></i>${(m2SimState.activeClassId === '6A-math' || m2SimState.activeClassId === '2A-math') ? 'El litro (L)' : 'Leer una tabla clave'}</div>
              </div>
              <button type="button" onclick="${mode === 'M4' ? "startM4TodayClass()" : (mode === 'M3' ? "showSimMistakeToast('Primero dirígete a la sección «Lista de clases regulares».')" : "validateM2StartClass()")}" style="background: linear-gradient(90deg, #A855F7 0%, #3B82F6 100%);" class="px-5 py-2.5 rounded-xl hover:opacity-95 text-white text-xs font-bold shadow-sm transition cursor-pointer shrink-0">
                Iniciar clase ›
              </button>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div class="lg:col-span-5 p-4 rounded-2xl bg-white border border-slate-200/80 space-y-2">
                <div>
                  <div class="text-xs font-extrabold text-slate-900">Progreso general</div>
                  <div class="text-[11px] text-slate-500">Clases Completadas a la fecha: <strong>5 de 10</strong></div>
                </div>
                <div class="flex items-center justify-between gap-3 pt-1">
                  <div class="relative w-44 h-28 flex items-end justify-center shrink-0">
                    <svg viewBox="0 0 220 124" class="w-full h-full overflow-visible">
                      <defs>
                        <pattern id="m2DiagHatchThick" width="6" height="6" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
                          <rect width="6" height="6" fill="#E5E7EB"></rect>
                          <line x1="0" y1="0" x2="0" y2="6" stroke="#CBD5E1" stroke-width="2"></line>
                        </pattern>
                      </defs>
                      <path d="M 18 108 A 92 92 0 0 1 60 32 L 78 54 A 62 62 0 0 0 48 108 Z" fill="#BAE6FD" stroke="#38BDF8" stroke-width="1"/>
                      <path d="M 63 30 A 92 92 0 0 1 157 30 L 139 54 A 62 62 0 0 0 81 54 Z" fill="#FED7AA" stroke="#FB923C" stroke-width="1"/>
                      <path d="M 160 32 A 92 92 0 0 1 190 68 L 162 80 A 62 62 0 0 0 142 54 Z" fill="#FECDD3" stroke="#F43F5E" stroke-width="1"/>
                      <path d="M 191 71 A 92 92 0 0 1 202 108 L 172 108 A 62 62 0 0 0 163 83 Z" fill="url(#m2DiagHatchThick)" stroke="#94A3B8" stroke-width="1"/>
                    </svg>
                    <span class="absolute bottom-1.5 text-xl font-extrabold text-slate-900 tracking-tight">80.1<span class="text-xs font-bold ml-0.5">%</span></span>
                  </div>
                  <div class="space-y-2 text-[11px] text-slate-600 pr-1">
                    <div class="flex items-center gap-2"><span class="inline-block w-3 h-3 rounded-[3px] bg-[#BAE6FD] border border-[#38BDF8]"></span><span>Completadas <strong class="text-slate-900">0</strong></span></div>
                    <div class="flex items-center gap-2"><span class="inline-block w-3 h-3 rounded-[3px] bg-[#FED7AA] border border-[#FB923C]"></span><span>En curso <strong class="text-slate-900">0</strong></span></div>
                    <div class="flex items-center gap-2"><span class="inline-block w-3 h-3 rounded-[3px] bg-[#FECDD3] border border-[#F43F5E]"></span><span>Pendientes <strong class="text-slate-900">0</strong></span></div>
                    <div class="flex items-center gap-2"><span class="inline-block w-3 h-3 rounded-[3px] bg-slate-200 border border-slate-400"></span><span>Programadas <strong class="text-slate-900">10</strong></span></div>
                  </div>
                </div>
              </div>

              <div class="lg:col-span-7 p-4 rounded-2xl bg-white border border-slate-200/80 flex flex-col justify-between space-y-3">
                <div class="text-xs font-extrabold text-slate-900">Resumen de la clase anterior</div>
                <div class="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200/80 space-y-1">
                  <span class="text-[10.5px] font-bold text-amber-700">${(m2SimState.activeClassId === '6A-math' || m2SimState.activeClassId === '2A-math') ? 'En curso: 20%' : 'En curso: 60%'}</span>
                  <div class="text-xs sm:text-sm font-extrabold text-slate-900">${(m2SimState.activeClassId === '6A-math' || m2SimState.activeClassId === '2A-math') ? '(1) 2.8.2.1 Comparemos la capacidad de recipientes' : '(1) Construcción - Producto: Un texto instructivo'}</div>
                  <div class="text-[11px] text-slate-500"><i class="fa-solid fa-tag mr-1"></i>${(m2SimState.activeClassId === '6A-math' || m2SimState.activeClassId === '2A-math') ? 'Comparación de capacidad' : 'Leer una tabla clave'} <span class="px-1.5 py-0.5 rounded bg-white border border-slate-200 text-[10px] ml-1">+1</span></div>
                </div>
                <div class="flex items-center justify-between text-[11px] text-slate-600 pt-1">
                  <span>Hay una clase anterior sin completar. ¿Desea continuar y completarla?</span>
                  <button type="button" onclick="${mode === 'M3' ? "showSimMistakeToast('Revisa tu acción. Primero dirígete a la sección «Lista de clases regulares».')" : "validateM2ContinuePrevClass()"}" class="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-[#1A64FF] text-white font-bold transition cursor-pointer shrink-0">
                    Continuar ›
                  </button>
                </div>
              </div>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 pb-12">
              <div class="lg:col-span-5 p-4 rounded-2xl bg-white border border-slate-200/80 space-y-2">
                <div class="flex items-center justify-between gap-2 text-xs">
                  <div class="flex items-center gap-1.5 min-w-0">
                    <span class="font-extrabold text-slate-900 shrink-0">Progreso de los estudiantes</span>
                    <span class="text-[10px] text-slate-400 truncate">Relación entre el c...</span>
                  </div>
                  <button type="button" onclick="${mode === 'M3' ? "onM3SidebarNav('progreso')" : "onM2SidebarNav('progreso')"}" class="text-[10.5px] text-slate-500 hover:text-slate-900 shrink-0 cursor-pointer">Ver progreso detallado ›</button>
                </div>

                <div class="flex items-center pt-1">
                  <div class="w-4 flex items-center justify-center shrink-0">
                    <span class="-rotate-90 whitespace-nowrap text-[10px] font-semibold text-slate-500">Tasa de aciertos</span>
                  </div>

                  <div class="flex-1">
                    <div class="relative h-56 border border-slate-200/90 ml-7 bg-white">
                      <div class="absolute inset-x-0 top-1/4 border-t border-slate-100 pointer-events-none"></div>
                      <div class="absolute inset-x-0 top-2/4 border-t border-slate-100 pointer-events-none"></div>
                      <div class="absolute inset-x-0 top-3/4 border-t border-slate-100 pointer-events-none"></div>
                      <div class="absolute inset-y-0 left-1/4 border-l border-slate-100 pointer-events-none"></div>
                      <div class="absolute inset-y-0 left-2/4 border-l border-slate-100 pointer-events-none"></div>
                      <div class="absolute inset-y-0 left-3/4 border-l border-slate-100 pointer-events-none"></div>

                      <span class="absolute -left-7 top-1 text-[9.5px] text-slate-400">100%</span>
                      <span class="absolute -left-6 top-[22%] text-[9.5px] text-slate-400">75%</span>
                      <span class="absolute -left-6 top-[46%] text-[9.5px] text-slate-400">50%</span>
                      <span class="absolute -left-6 top-[70%] text-[9.5px] text-slate-400">25%</span>
                      <span class="absolute -left-5 top-[82%] text-[9.5px] text-slate-400">0%</span>

                      ${scatterDots.map(d => {
                        const isLowPicked = d.low && m2SimState.lowestScatterClicked;
                        const tooltipPos = d.y > 55 ? 'left-5 bottom-2' : 'left-5 top-2';
                        return `
                          <div onclick="onM2ClickScatterDot('${d.id}')" class="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-10 hover:z-50" style="left:${d.x}%; top:${d.y}%;">
                            <div class="w-4 h-4 rounded-full transition ${isLowPicked ? 'bg-purple-600 border-2 border-purple-900 ring-4 ring-purple-300 scale-125' : 'bg-purple-400/45 border-2 border-purple-500 group-hover:bg-purple-600 group-hover:scale-125'}"></div>
                            <div style="background-color:#FFFFFF;" class="hidden group-hover:block absolute ${tooltipPos} z-50 w-56 p-3 rounded-2xl bg-white opacity-100 border border-slate-200 shadow-[0_12px_32px_rgba(15,23,42,0.22)] text-[11px] space-y-1.5 pointer-events-none">
                              <div class="flex items-center gap-2 font-bold text-slate-900">
                                <span class="w-5 h-5 rounded-full ${d.low ? 'bg-amber-500' : 'bg-[#1A64FF]'} text-white text-[10px] font-bold flex items-center justify-center shrink-0">${d.name.charAt(0)}</span>
                                <span class="truncate">${d.name}</span>
                              </div>
                              <div class="text-slate-700">Aciertos <strong class="text-slate-950">${d.acc}</strong></div>
                              <div class="text-slate-500">Vs. promedio: <span class="px-1.5 py-0.5 rounded ${d.low ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-700'} font-bold">${d.diff}</span></div>
                              <div class="text-slate-700">Clases completadas <strong class="text-slate-950">${d.comp}</strong></div>
                            </div>
                          </div>
                        `;
                      }).join('')}
                    </div>

                    <div class="ml-7 pt-1.5 flex items-center justify-between text-[9.5px] text-slate-400">
                      <span>0%</span><span>25%</span><span>50%</span><span>75%</span><span>100%</span>
                    </div>
                    <div class="ml-7 text-center text-[10.5px] font-semibold text-slate-500 pt-1">Clases completadas</div>
                  </div>
                </div>
              </div>

              <div class="lg:col-span-7 p-4 rounded-2xl bg-white border border-slate-200/80 space-y-3">
                <div class="text-xs font-extrabold text-slate-900">Desempeño de los estudiantes <span class="font-normal text-slate-400 ml-1">Últimos 5 días de clase</span></div>
                <div class="p-3 rounded-xl bg-purple-50/70 border border-purple-200/80 text-[11px] text-slate-700">
                  <div class="font-bold text-slate-900"><i class="fa-solid fa-bell text-amber-500 mr-1.5"></i>Aviso sobre la clase</div>
                  <p class="text-[10.5px] text-slate-600 mt-0.5">El avance reciente de las clases difiere un poco del flujo recomendado.</p>
                </div>
                <div id="m2ObsTabsScrollBar" style="overflow-x:auto; scrollbar-width:thin;" class="flex items-center gap-1.5 border-b border-slate-200 pb-2 text-[10.5px] font-bold whitespace-nowrap">
                  <button type="button" data-obs-tab="total" onclick="event.preventDefault(); onM2SelectObsTab('total')" class="px-2.5 py-1 rounded-full transition cursor-pointer shrink-0 ${m2SimState.selectedObsTab==='total' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}">Total 10</button>
                  <button type="button" data-obs-tab="revisión" onclick="event.preventDefault(); onM2SelectObsTab('revisión')" class="px-2.5 py-1 rounded-full transition cursor-pointer shrink-0 ${m2SimState.selectedObsTab==='revisión' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}"><span class="inline-block w-2 h-2 rounded-full bg-rose-500 mr-1"></span>Revisión inmediata 2</button>
                  <button type="button" data-obs-tab="atención" onclick="event.preventDefault(); onM2SelectObsTab('atención')" class="px-2.5 py-1 rounded-full transition cursor-pointer shrink-0 ${m2SimState.selectedObsTab==='atención' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}"><span class="inline-block w-2 h-2 rounded-full bg-orange-500 mr-1"></span>Requiere atención 1</button>
                  <button type="button" data-obs-tab="observación" onclick="event.preventDefault(); onM2SelectObsTab('observación')" class="px-2.5 py-1 rounded-full transition cursor-pointer shrink-0 ${m2SimState.selectedObsTab==='observación' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}"><span class="inline-block w-2 h-2 rounded-full bg-amber-400 mr-1"></span>Requiere observación 1</button>
                  <button type="button" data-obs-tab="evaluación" onclick="event.preventDefault(); onM2SelectObsTab('evaluación')" class="px-2.5 py-1 rounded-full transition cursor-pointer shrink-0 ${m2SimState.selectedObsTab==='evaluación' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}"><span class="inline-flex w-3.5 h-3.5 rounded-full bg-slate-200 text-slate-500 items-center justify-center text-[8px] mr-1"><i class="fa-solid fa-comment-dots"></i></span>Evaluación en espera 2</button>
                  <button type="button" data-obs-tab="sin_problemas" onclick="event.preventDefault(); onM2SelectObsTab('sin_problemas')" class="px-2.5 py-1 rounded-full transition cursor-pointer shrink-0 ${m2SimState.selectedObsTab==='sin_problemas' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}"><span class="inline-block w-2 h-2 rounded-full bg-emerald-500 mr-1"></span>Sin problemas 4</button>
                </div>
                ${obsDataMap[m2SimState.selectedObsTab] || obsDataMap['revisión']}
              </div>
            </div>
          `;

      return centerWorkspaceHTML;
    }

    // =================================================================================================
    // UNIFIED 100% CLONED AIDT CLASSROOM FRAME (SHARED ACROSS PRÁCTICAS M2, M3, M4, M5, M6)
    // =================================================================================================
    function renderClonedAidtClassroomFrame(opts) {
      const classId = m2SimState.activeClassId || opts.classId || '6A-math';
      m2SimState.activeClassId = classId;
      const curNav = opts.activeNav || 'hoy';
      m2SimState.activeNav = curNav;
      const isCollapsed = !!opts.sidebarCollapsed;
      const onNavFn = opts.onNavFn;
      const onToggleCollapseJs = opts.onToggleCollapseJs;
      const onBackToClassesJs = opts.onBackToClassesJs;
      const onLogoutJs = opts.onLogoutJs;
      const topRightExtraHTML = opts.topRightExtraHTML || '';
      const bodyHTML = opts.bodyHTML || '';
      const overlayHTML = opts.overlayHTML || '';
      const hideSidebar = !!opts.hideSidebar;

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
          icon: 'text-slate-900'
        },
        azul: {
          sidebarBg: 'bg-[#F4F7FF] border-blue-200/80',
          btn: 'bg-[#E2EAFF] text-[#3B5BDB] font-bold',
          icon: 'text-[#3B5BDB]'
        },
        morado: {
          sidebarBg: 'bg-[#F7F3FC] border-purple-200/80',
          btn: 'bg-[#EFE4FC] text-[#9333EA] font-bold',
          icon: 'text-[#9333EA]'
        }
      };
      const curThemeStyle = themeActiveClassMap[m2SimState.classroomTheme] || themeActiveClassMap.basico;

      const classShortTitle = ({
        '6A-math': '6A Clase de M...',
        '6A-lang': '6A Clase de Le...',
        '5A-math': '5A Clase de M...',
        '5A-lang': '5A Clase de Le...',
        '2A-math': '2A Clase de M...',
        '2A-lang': '2A Clase de Le...'
      })[classId] || '6A Clase de M...';

      const sidebarHTML = hideSidebar ? '' : (isCollapsed ? `
        <div class="w-14 h-full ${curThemeStyle.sidebarBg} border-r flex flex-col justify-between items-center py-3 shrink-0 select-none z-20 transition-colors">
          <div class="space-y-3 flex flex-col items-center w-full">
            <button type="button" onclick="${onToggleCollapseJs}" title="Expandir menú" class="w-9 h-9 rounded-lg hover:bg-black/5 text-slate-600 flex items-center justify-center text-xs cursor-pointer">
              <i class="fa-solid fa-angles-right"></i>
            </button>
            <div class="w-8 h-px bg-slate-200/80"></div>
            ${topNavItems.map(it => `
              <button type="button" onclick="${onNavFn}('${it.key}')" title="${it.label}" class="w-9 h-9 rounded-lg flex items-center justify-center transition cursor-pointer ${curNav === it.key ? curThemeStyle.btn : 'text-slate-500 hover:bg-black/5'}">
                <i class="fa-solid ${it.icon} text-xs"></i>
              </button>
            `).join('')}
            <div class="w-8 h-px bg-slate-200/80"></div>
            ${mgmtNavItems.map(it => `
              <button type="button" onclick="${onNavFn}('${it.key}')" title="${it.label}" class="w-9 h-9 rounded-lg flex items-center justify-center transition cursor-pointer ${curNav === it.key ? curThemeStyle.btn : 'text-slate-500 hover:bg-black/5'}">
                <i class="fa-solid ${it.icon} text-xs"></i>
              </button>
            `).join('')}
          </div>
          <button type="button" onclick="${onBackToClassesJs}" title="Ir a Lista de Aulas" class="w-9 h-9 rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 flex items-center justify-center text-xs cursor-pointer">
            <i class="fa-solid fa-house"></i>
          </button>
        </div>
      ` : `
        <div class="w-56 h-full ${curThemeStyle.sidebarBg} border-r flex flex-col justify-between shrink-0 select-none z-20 transition-colors">
          <div class="p-3 space-y-4 overflow-y-auto custom-scroll">
            <div class="flex items-center justify-between px-2 py-1.5 relative">
              <button type="button" onclick="event.stopPropagation(); m2SimState.classDropdownOpen=!m2SimState.classDropdownOpen; rerenderActiveClassroomSim()" class="flex items-center gap-1 text-xs font-extrabold text-slate-900 truncate cursor-pointer">
                <span class="truncate">${classShortTitle}</span>
                <i class="fa-solid fa-chevron-down text-[10px] text-slate-400 ml-0.5"></i>
              </button>
              <button type="button" onclick="${onToggleCollapseJs}" title="Contraer menú" class="w-6 h-6 rounded hover:bg-black/5 text-slate-400 hover:text-slate-700 flex items-center justify-center text-xs cursor-pointer">×</button>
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
                    <button type="button" onclick="if('${opt.id}' !== m2SimState.activeClassId){ showSimMistakeToast('Permanece en el aula asignada para esta práctica.'); m2SimState.classDropdownOpen=false; rerenderActiveClassroomSim(); return; } m2SimState.classDropdownOpen=false; rerenderActiveClassroomSim()"
                            class="w-full px-3.5 py-2 text-left transition cursor-pointer ${classId===opt.id ? 'bg-slate-100 font-extrabold text-slate-900' : 'text-slate-700 hover:bg-slate-50 font-medium'}">
                      ${opt.label}
                    </button>
                  `).join('')}
                </div>
              ` : ''}
            </div>

            <div class="space-y-1">
              <div class="px-2.5 text-[10px] font-semibold text-slate-400">Espacio de clase</div>
              ${topNavItems.map(it => `
                <button type="button" onclick="${onNavFn}('${it.key}')" class="w-full px-2.5 py-2 rounded-lg text-left text-[11.5px] flex items-center gap-2.5 transition cursor-pointer ${curNav === it.key ? curThemeStyle.btn : 'text-slate-600 hover:bg-black/5 font-medium'}">
                  <i class="fa-solid ${it.icon} text-xs w-4 text-center ${curNav === it.key ? curThemeStyle.icon : 'text-slate-400'}"></i>
                  <span class="truncate">${it.label}</span>
                </button>
              `).join('')}
            </div>

            <div class="space-y-1 pt-1">
              <div class="px-2.5 text-[10px] font-semibold text-slate-400">Gestión de clases</div>
              ${mgmtNavItems.map(it => `
                <button type="button" onclick="${onNavFn}('${it.key}')" class="w-full px-2.5 py-2 rounded-lg text-left text-[11.5px] flex items-center gap-2.5 transition cursor-pointer ${curNav === it.key ? curThemeStyle.btn : 'text-slate-600 hover:bg-black/5 font-medium'}">
                  <i class="fa-solid ${it.icon} text-xs w-4 text-center ${curNav === it.key ? curThemeStyle.icon : 'text-slate-400'}"></i>
                  <span class="truncate">${it.label}</span>
                </button>
              `).join('')}
            </div>
          </div>

          <div class="p-3 border-t border-slate-200/70 shrink-0">
            <button type="button" onclick="${onBackToClassesJs}" class="w-full py-2 px-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-[11px] font-semibold text-slate-700 flex items-center justify-center gap-1.5 cursor-pointer">
              <i class="fa-solid fa-house text-[10px] text-slate-500"></i>
              <span>Ir a Lista de Aulas</span>
            </button>
          </div>
        </div>
      `);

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

      const toggleProfJs = "m2SimState.profileMenuOpen=!m2SimState.profileMenuOpen; rerenderActiveClassroomSim()";
      const aiSuccessToastHTML = m2SimState.aiToastVisible ? `
        <div onclick="event.stopPropagation()" style="background-color:#ECFDF5;" class="absolute top-12 right-4 z-50 max-w-xs p-3.5 rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#065F46] shadow-[0_12px_30px_rgba(6,95,70,0.18)] text-xs space-y-1">
          <div class="flex items-center justify-between gap-2">
            <span class="font-extrabold text-[#047857]">Envío completado</span>
            <button type="button" onclick="m2SimState.aiToastVisible=false; rerenderActiveClassroomSim()" class="text-[#047857] hover:text-slate-900 font-bold cursor-pointer">×</button>
          </div>
          <p class="text-[11.5px] leading-snug text-[#065F46]">Puede verificar el aprendizaje recomendado enviado en la Lista de tareas.</p>
        </div>
      ` : '';

      return `
        <div onclick="if(m2SimState.profileMenuOpen){m2SimState.profileMenuOpen=false; rerenderActiveClassroomSim();} if(m3SimState.luisMenuOpen){m3SimState.luisMenuOpen=false; rerenderActiveClassroomSim();}"
             class="flex flex-1 h-full overflow-hidden bg-white relative">
          ${sidebarHTML}
          <div id="m2RightScrollArea" class="flex-1 min-w-0 h-full overflow-y-auto custom-scroll p-4 sm:p-5 bg-[#FBFBFD] space-y-3">
            <div class="flex items-center justify-between gap-2 text-xs border-b border-slate-200/70 pb-2">
              <div class="flex items-center gap-2 min-w-0">
                <span class="px-2 py-0.5 rounded bg-blue-50 text-[#1A64FF] font-bold text-[10.5px] shrink-0">Profesor</span>
                <span class="text-slate-400 truncate">${breadcrumbParentMap[curNav] || 'Espacio de clase'} / <strong class="text-slate-800">${navLabels[curNav] || 'Clase de hoy'}</strong></span>
              </div>
              <div class="flex items-center gap-2.5 shrink-0">
                ${topRightExtraHTML}
                ${renderM2ProfileAvatarMenu(onLogoutJs, toggleProfJs)}
              </div>
            </div>
            ${bodyHTML}
          </div>
          ${renderM2AiPersonalizedModal()}
          ${aiSuccessToastHTML}
          ${overlayHTML}
        </div>
      `;
    }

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

      const logoutToLoginJs = "m2SimState.profileMenuOpen=false; m2SimState.step=1; m2SimState.activeNav='hoy'; m2SimState.progressStudentFilter='Toda la clase'; renderM2NavigationSimulator(document.getElementById('practiceStudioViewport'))";
      const toggleProfileJs = "m2SimState.profileMenuOpen=!m2SimState.profileMenuOpen; renderM2NavigationSimulator(document.getElementById('practiceStudioViewport'))";

      let viewportHTML = "";
      if (m2SimState.step === 1) {
        viewportHTML = renderSharedAidtLoginScreen("m2SimState.step=2; renderM2NavigationSimulator(document.getElementById('practiceStudioViewport'))");
      } else if (m2SimState.step === 2) {
        viewportHTML = renderSharedGoogleAccountChooser("m2SimState.step=3; renderM2NavigationSimulator(document.getElementById('practiceStudioViewport'))");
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
          <div onclick="if(m2SimState.profileMenuOpen){m2SimState.profileMenuOpen=false; renderM2NavigationSimulator(document.getElementById('practiceStudioViewport'));}" class="${curListTheme.pageBg} flex-1 min-h-full flex flex-col">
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
                  <img src="${MODULE_MASCOT_ART_MAP.M1}" alt="Mascota AIDT" class="w-16 h-16 object-contain">
                </div>
              </div>

              <div class="flex items-center gap-6 border-b border-slate-200 text-xs font-bold">
                <span class="pb-2.5 border-b-2 ${curListTheme.tabBorder}">Aulas con clases <span class="${curListTheme.countText} ml-0.5">${classes.length}</span></span>
                <span class="pb-2.5 text-slate-400">Todo ${classes.length}</span>
              </div>

              <div class="flex items-center gap-3">
                <select onchange="m2SimState.classroomYear=this.value; renderM2NavigationSimulator(document.getElementById('practiceStudioViewport'))" class="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-800 bg-white cursor-pointer outline-none focus:border-[#2563EB]">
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
                      <button type="button" onclick="${isTarget ? `clearSimMistakeToast(); m2SimState.activeClassId='${c.id}'; m2SimState.step=4; m2SimState.activeNav='hoy'; m2SimState.visitedHoy=true; m2SimState.realtimeLessonNum=1; m2SimState.realtimeSlideIdx=1; renderM2NavigationSimulator(document.getElementById('practiceStudioViewport'))` : `showSimMistakeToast('Según la indicación, ingresa primero al aula 6A Clase de Lenguaje. Una vez adentro podrás cambiar de materia en el desplegable superior izquierdo.')`}"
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
              <button type="button" onclick="m2SimState.sidebarCollapsed=false; renderM2NavigationSimulator(document.getElementById('practiceStudioViewport'))" title="Expandir menú" class="w-9 h-9 rounded-lg hover:bg-black/5 text-slate-600 flex items-center justify-center text-xs cursor-pointer">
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
            <button type="button" onclick="m2SimState.step=3; m2SimState.progressStudentFilter='Toda la clase'; renderM2NavigationSimulator(document.getElementById('practiceStudioViewport'))" title="Ir a Lista de Aulas" class="w-9 h-9 rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 flex items-center justify-center text-xs cursor-pointer">
              <i class="fa-solid fa-house"></i>
            </button>
          </div>
        ` : `
          <div class="w-56 h-full ${curThemeStyle.sidebarBg} border-r flex flex-col justify-between shrink-0 select-none z-20 transition-colors">
            <div class="p-3 space-y-4 overflow-y-auto custom-scroll">
              <div class="flex items-center justify-between px-2 py-1.5 relative">
                <button type="button" onclick="event.stopPropagation(); m2SimState.classDropdownOpen=!m2SimState.classDropdownOpen; renderM2NavigationSimulator(document.getElementById('practiceStudioViewport'))"
                        class="flex items-center gap-1 text-xs font-extrabold text-slate-900 truncate hover:text-[#2563EB] cursor-pointer">
                  <span class="truncate">${({ '6A-math': '6A Clase de M...', '6A-lang': '6A Clase de Le...', '2A-math': '2A Clase de M...', '2A-lang': '2A Clase de Le...' })[m2SimState.activeClassId || '6A-lang']}</span>
                  <i class="fa-solid fa-chevron-down text-[10px] text-slate-400 ml-0.5"></i>
                </button>
                <button type="button" onclick="m2SimState.sidebarCollapsed=true; renderM2NavigationSimulator(document.getElementById('practiceStudioViewport'))" title="Contraer menú" class="w-6 h-6 rounded hover:bg-black/5 text-slate-400 hover:text-slate-700 flex items-center justify-center text-xs cursor-pointer">×</button>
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
                      <button type="button" onclick="m2SimState.activeClassId='${opt.id}'; m2SimState.classDropdownOpen=false; m2SimState.realtimeLessonNum=1; m2SimState.realtimeSlideIdx=1; renderM2NavigationSimulator(document.getElementById('practiceStudioViewport'))"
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
              <button type="button" onclick="m2SimState.step=3; m2SimState.progressStudentFilter='Toda la clase'; renderM2NavigationSimulator(document.getElementById('practiceStudioViewport'))" class="w-full py-2 px-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-[11px] font-semibold text-slate-700 flex items-center justify-center gap-1.5 cursor-pointer">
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
            : `<button type="button" onclick="m2SimState.rtRollCallModalOpen=true; renderM2NavigationSimulator(document.getElementById('practiceStudioViewport'))"
                       style="background:linear-gradient(90deg,#A855F7 0%,#3B82F6 100%);"
                       class="px-3.5 py-1.5 rounded-xl text-white font-bold text-xs shadow-2xs hover:opacity-95 transition cursor-pointer shrink-0">
                 Pasar lista
               </button>`
        ) : '';

        const teacherSinglePaneHTML = `
          <div onclick="if(m2SimState.profileMenuOpen){m2SimState.profileMenuOpen=false; renderM2NavigationSimulator(document.getElementById('practiceStudioViewport'));}" class="flex flex-1 h-full overflow-hidden bg-white relative">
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
                ${renderM3StudentRightPaneHTML()}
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
        if (m2SimState.attendanceDownloadedFile) {
          dlNameEl.textContent = m2SimState.attendanceDownloadedFile;
          dlBubble.classList.remove('hidden');
          dlIcon.classList.remove('hidden');
          dlIcon.classList.add('flex');
        } else {
          dlBubble.classList.add('hidden');
          dlIcon.classList.add('hidden');
          dlIcon.classList.remove('flex');
        }
      }
    }

    function toggleM2RealtimeRollCallSwitch() {
      m2SimState.rtRollCallActive = !m2SimState.rtRollCallActive;
      rerenderActiveClassroomSim();
    }

    function openM2RealtimeSlide(lessonNum, slideIdx) {
      if (m2SimState.step === 5) m2SimState.step = 4;
      m2SimState.activeNav = 'realtime';
      if (currentSelectedModuleId === 'M3') m3SimState.activeNav = 'realtime';
      if (currentSelectedModuleId === 'M4') m4SimState.activeNav = 'realtime';
      if (currentSelectedModuleId === 'M5') m5SimState.activeNav = 'realtime';
      if (currentSelectedModuleId === 'M6') m6SimState.activeNav = 'realtime';
      m2SimState.realtimeLessonNum = lessonNum || 1;
      m2SimState.realtimeSlideIdx = slideIdx || 1;
      m2SimState.rtStage1Open = true;
      m2SimState.rtStage2Open = true;
      m2SimState.rtStage3Open = true;
      m2SimState.rtStage4Open = true;
      m2SimState.openConfigDropdown = null;
      m2SimState.profileMenuOpen = false;
      clearSimMistakeToast();
      const vp = document.getElementById('practiceStudioViewport');
      rerenderActiveClassroomSim();
      const rightArea = document.getElementById('m2RightScrollArea');
      if (rightArea) rightArea.scrollTop = 0;
    }

    function openM2AiPersonalizedModal(lessonLabel, studentId) {
      m2SimState.aiModalOpen = true;
      m2SimState.aiModalContextLesson = lessonLabel || '(2) Las tablas de doble entrada';
      m2SimState.aiConfigDetailsOpen = false;
      m2SimState.aiTaskTitle = '[Refuerzo] Aprendizaje personalizado';
      m2SimState.aiTaskStartDate = '2026-11-29';
      m2SimState.aiTaskNoEndDate = true;
      if (studentId) {
        const mapById = {
          hernandez: { name: 'Hernández Aguilar, Carlos', progAcc: '61.5%' },
          alvarado: { name: 'Alvarado Guerrero, Jake Santiago', progAcc: '72.2%' },
          bonilla: { name: 'Bonilla Castro, María Fernanda', progAcc: '71.4%' },
          cruz: { name: 'Cruz Hernández, Diego Alejandro', progAcc: '71.4%' },
          escobar: { name: 'Escobar Mejía, Valeria Sofía', progAcc: '56.3%' },
          flores: { name: 'Flores Ramírez, José Daniel', progAcc: '88.9%' },
          garcia: { name: 'García López, Camila Andrea', progAcc: '100%' },
          henriquez: { name: 'Alvarado Guerrero, Jake Santiago', progAcc: '70%' },
          iraheta: { name: 'Iraheta Molina, Ana Gabriela', progAcc: '100%' },
          juarez: { name: 'Juárez Rivas, Carlos Eduardo', progAcc: '75.9%' }
        };
        m2SimState.aiModalTargetStudent = mapById[studentId] || null;
      } else {
        m2SimState.aiModalTargetStudent = null;
      }
      rerenderActiveClassroomSim();
    }

    function submitM2AiPersonalizedTask() {
      const targetStu = m2SimState.aiModalTargetStudent;
      if (targetStu && (targetStu.progAcc === '100%' || targetStu.progAcc === '100')) return;

      const title = (m2SimState.aiTaskTitle || '[Refuerzo] Aprendizaje personalizado').trim();
      const periodStr = m2SimState.aiTaskNoEndDate
        ? `${m2SimState.aiTaskStartDate || '2026-11-29'} ~`
        : `${m2SimState.aiTaskStartDate || '2026-11-29'} a 2026-12-06`;
      m2SimState.extraCreatedTasks.unshift({
        id: 'ai_' + Date.now(),
        status: m2SimState.aiTaskNoEndDate ? 'Sin fecha de finalización' : 'En curso',
        statusStyle: m2SimState.aiTaskNoEndDate ? 'bg-slate-100 text-slate-600' : 'bg-emerald-50 text-emerald-700',
        title: title,
        period: periodStr,
        doneNum: '0',
        totalText: targetStu ? ' / 1 personas' : ' / 5 personas',
        avatars: targetStu ? ['VE'] : ['HA', 'EM', 'LH'],
        extraCount: targetStu ? '' : '+2'
      });
      m2SimState.aiModalOpen = false;
      m2SimState.aiSummaryMode = false;
      m2SimState.aiCartDropdownKey = null;
      m2SimState.aiCalendarOpen = false;
      m2SimState.aiToastVisible = true;
      rerenderActiveClassroomSim();
    }

    function deleteM2Task(taskId) {
      if (!m2SimState.deletedTaskIndices) m2SimState.deletedTaskIndices = [];
      m2SimState.deletedTaskIndices.push(taskId);
      rerenderActiveClassroomSim();
    }

    function openM2StudentDashboard(studentName) {
      m2SimState.activeNav = 'progreso';
      m2SimState.progressStudentFilter = studentName;
      m2SimState.profileMenuOpen = false;
      clearSimMistakeToast();
      const vp = document.getElementById('practiceStudioViewport');
      rerenderActiveClassroomSim();
      const rightArea = document.getElementById('m2RightScrollArea');
      if (rightArea) rightArea.scrollTop = 0;
    }

    function openM2RealtimeLesson(lessonNum) {
      if (currentSelectedModuleId === 'M2') {
        const onlyClass1Public = (
          m2SimState.lessonVisibility.u1l1 === 'En público' &&
          m2SimState.lessonVisibility.u1l2 === 'Privado' &&
          m2SimState.lessonVisibility.u2l1 === 'Privado' &&
          m2SimState.lessonVisibility.u2l2 === 'Privado'
        );
        if (lessonNum !== 1 || !onlyClass1Public) {
          showSimMistakeToast('Cambia la visibilidad de la clase');
          return;
        }
        m2SimState.viewedClass1InRealtime = true;
      }
      if (currentSelectedModuleId === 'M3') {
        if (lessonNum !== 2) {
          showSimMistakeToast('Ingresa a la Clase 2 «(2) 2.8.2.2 Conozcamos el litro como unidad de medida».');
          return;
        }
        if ((m2SimState.lessonVisibility.u1l2 || 'Privado') !== 'En público') {
          showSimMistakeToast('Pista: primero cambia la configuración de visualización de la Clase 2 de «Privado» a «En público».');
          return;
        }
        m3SimState.step = 5;
        m3SimState.activeNav = 'realtime';
        m3SimState.stuLessonNum = 2;
      }
      openM2RealtimeSlide(lessonNum, 1);
    }

    function checkM2VisibilityGuidance() {
      const v = m2SimState.lessonVisibility;
      if (currentSelectedModuleId === 'M2') {
        if (v.u1l1 === 'En público' && v.u1l2 === 'Privado' && v.u2l1 === 'Privado' && v.u2l2 === 'Privado') {
          clearSimMistakeToast();
        } else if (v.u1l2 === 'En público' || v.u2l1 === 'En público' || v.u2l2 === 'En público') {
          showSimMistakeToast('Pista: deja únicamente la Clase 1 «(1) Construcción - Producto: Un texto instructivo» en «En público» y mantén las demás clases en «Privado».');
        }
      } else if (currentSelectedModuleId === 'M3') {
        if (v.u1l2 === 'En público') {
          clearSimMistakeToast();
        } else if (v.u1l1 === 'En público' || v.u2l1 === 'En público' || v.u2l2 === 'En público') {
          showSimMistakeToast('Pista: cambia la Clase 2 «(2) 2.8.2.2 Conozcamos el litro como unidad de medida» de Privado a En público.');
        }
      }
    }

    function setM2LessonVisibility(lessonKey, visVal) {
      if (currentSelectedModuleId === 'M3' && lessonKey !== 'u1l2') {
        m2SimState.openConfigDropdown = null;
        showSimMistakeToast('Cambia únicamente la configuración de visualización de la Clase 2 «(2) 2.8.2.2 Conozcamos el litro como unidad de medida» para que sea visible.');
        rerenderActiveClassroomSim();
        return;
      }
      if (currentSelectedModuleId === 'M2' && lessonKey !== 'u1l1') {
        m2SimState.openConfigDropdown = null;
        showSimMistakeToast('Cambia únicamente a «En público» la lección «(1) Construcción - Producto: Un texto instructivo».');
        rerenderActiveClassroomSim();
        return;
      }
      m2SimState.lessonVisibility[lessonKey] = visVal;
      m2SimState.openConfigDropdown = null;
      checkM2VisibilityGuidance();
      rerenderActiveClassroomSim();
    }

    function setM2Unit1Visibility(visVal) {
      if (currentSelectedModuleId === 'M3') {
        m2SimState.openConfigDropdown = null;
        showSimMistakeToast('Cambia únicamente la configuración de visualización de la Clase 2 «(2) 2.8.2.2 Conozcamos el litro como unidad de medida» para que sea visible.');
        rerenderActiveClassroomSim();
        return;
      }
      if (currentSelectedModuleId === 'M2') {
        m2SimState.openConfigDropdown = null;
        showSimMistakeToast('Cambia únicamente a «En público» la lección «(1) Construcción - Producto: Un texto instructivo».');
        rerenderActiveClassroomSim();
        return;
      }
      m2SimState.lessonVisibility.u1l1 = visVal;
      m2SimState.lessonVisibility.u1l2 = visVal;
      m2SimState.openConfigDropdown = null;
      checkM2VisibilityGuidance();
      rerenderActiveClassroomSim();
    }

    function setM2Unit2Visibility(visVal) {
      if (currentSelectedModuleId === 'M3') {
        m2SimState.openConfigDropdown = null;
        showSimMistakeToast('Cambia únicamente la configuración de visualización de la Clase 2 «(2) 2.8.2.2 Conozcamos el litro como unidad de medida» para que sea visible.');
        rerenderActiveClassroomSim();
        return;
      }
      if (currentSelectedModuleId === 'M2') {
        m2SimState.openConfigDropdown = null;
        showSimMistakeToast('Cambia únicamente a «En público» la lección «(1) Construcción - Producto: Un texto instructivo».');
        rerenderActiveClassroomSim();
        return;
      }
      m2SimState.lessonVisibility.u2l1 = visVal;
      m2SimState.lessonVisibility.u2l2 = visVal;
      m2SimState.openConfigDropdown = null;
      checkM2VisibilityGuidance();
      rerenderActiveClassroomSim();
    }

    function setM2AllLessonsVisibility(visVal) {
      if (currentSelectedModuleId === 'M3') {
        m2SimState.openConfigDropdown = null;
        showSimMistakeToast('Cambia únicamente la configuración de visualización de la Clase 2 «(2) 2.8.2.2 Conozcamos el litro como unidad de medida» para que sea visible.');
        rerenderActiveClassroomSim();
        return;
      }
      if (currentSelectedModuleId === 'M2') {
        m2SimState.openConfigDropdown = null;
        showSimMistakeToast('Cambia únicamente a «En público» la lección «(1) Construcción - Producto: Un texto instructivo».');
        rerenderActiveClassroomSim();
        return;
      }
      m2SimState.lessonVisibility.u1l1 = visVal;
      m2SimState.lessonVisibility.u1l2 = visVal;
      m2SimState.lessonVisibility.u2l1 = visVal;
      m2SimState.lessonVisibility.u2l2 = visVal;
      m2SimState.openConfigDropdown = null;
      checkM2VisibilityGuidance();
      rerenderActiveClassroomSim();
    }

    function submitM2NewTask() {
      const defaultTitle = m2SimState.taskContentChoice === 'u1l2'
        ? '[Repaso] (2) Las tablas de doble entrada'
        : '[Repaso] (1) Construcción - Producto: Un texto instructivo';
      const title = (m2SimState.taskTitleDraft || defaultTitle).trim();
      const periodStr = m2SimState.taskNoEndDate
        ? `${m2SimState.taskStartDate || '2026-11-29'} ~`
        : `${m2SimState.taskStartDate || '2026-11-29'} a ${m2SimState.taskEndDate || '2026-12-06'}`;
      m2SimState.extraCreatedTasks.unshift({
        id: 'new_' + Date.now(),
        status: m2SimState.taskNoEndDate ? 'Sin fecha de finalización' : 'En curso',
        statusStyle: m2SimState.taskNoEndDate ? 'bg-slate-100 text-slate-600' : 'bg-emerald-50 text-emerald-700',
        title: title,
        period: periodStr,
        doneNum: '0',
        totalText: m2SimState.taskAudienceMode === 'all' ? ' / 10 personas' : ' / 3 personas',
        avatars: ['CH', 'JA', 'MB'],
        extraCount: m2SimState.taskAudienceMode === 'all' ? '+7' : ''
      });
      m2SimState.taskTitleDraft = '';
      m2SimState.taskPage = 1;
      rerenderActiveClassroomSim();
      const rightArea = document.getElementById('m2RightScrollArea');
      if (rightArea) rightArea.scrollTop = 0;
    }

    function selectM2AttendanceDate(dateStr) {
      m2SimState.attendanceDate = dateStr;
      m2SimState.calendarOpen = false;
      m2SimState.attendanceDownloadedFile = '';
      rerenderActiveClassroomSim();
    }

    function stepM2AttendanceDate(deltaDays) {
      const parts = (m2SimState.attendanceDate || '2026-11-29').split('-');
      const curDay = parseInt(parts[2] || '29', 10);
      const nextDay = Math.min(30, Math.max(1, curDay + deltaDays));
      selectM2AttendanceDate(`2026-11-${String(nextDay).padStart(2, '0')}`);
    }

    function setM2StudentAttendanceStatus(studentId, newStatus) {
      const attDate = m2SimState.attendanceDate || '2026-11-29';
      const records = getM2AttendanceRecords(attDate);
      const row = records.find(r => r.id === studentId);
      if (row) row.status = newStatus;
      m2SimState.openRowStatusMenu = null;
      rerenderActiveClassroomSim();
    }

    function toggleM2StudentDeviceIssue(studentId) {
      const attDate = m2SimState.attendanceDate || '2026-11-29';
      const records = getM2AttendanceRecords(attDate);
      const row = records.find(r => r.id === studentId);
      if (row) row.deviceIssue = !row.deviceIssue;
      rerenderActiveClassroomSim();
    }

    function downloadM2AttendanceExcel() {
      const attDate = m2SimState.attendanceDate || '2026-11-29';
      if (currentSelectedModuleId === 'M2' && attDate !== '2026-11-27') {
        showSimMistakeToast('En «Control de asistencia», selecciona primero la fecha «viernes, 27 de noviembre» y descarga el archivo Excel.');
        return;
      }
      const compactDate = attDate.replace(/-/g, '');
      const subjectLabel = (m2SimState.activeClassId || '').includes('math') ? 'Clase de Matemática' : 'Clase de Lenguaje';
      const fileName = `${compactDate}-${subjectLabel}-Estado de asistencia.xlsx`;
      const records = getM2AttendanceRecords(attDate);
      const studentNames = {
        hernandez: ["Hernández Aguilar, Carlos", "student1@demo.aidt"],
        alvarado: ["Alvarado Guerrero, Jake Santiago", "10620191@aidt.app"],
        bonilla: ["Bonilla Castro, María Fernanda", "10620228@aidt.app"],
        cruz: ["Cruz Hernández, Diego Alejandro", "10620265@aidt.app"],
        escobar: ["Escobar Mejía, Valeria Sofía", "10620302@aidt.app"],
        flores: ["Flores Ramírez, José Daniel", "10620339@aidt.app"],
        garcia: ["García López, Camila Andrea", "10620376@aidt.app"],
        henriquez: ["Alvarado Guerrero, Jake Santiago", "10620413@aidt.app"],
        iraheta: ["Iraheta Molina, Ana Gabriela", "10620450@aidt.app"],
        juarez: ["Juárez Rivas, Carlos Eduardo", "10620487@aidt.app"]
      };
      const csvRows = [
        ["#", "Estudiante", "Correo", "Fecha", "Estado de asistencia", "Problema de dispositivo"],
        ...records.map((r, idx) => [
          String(idx + 1),
          studentNames[r.id][0],
          studentNames[r.id][1],
          attDate,
          r.status,
          r.deviceIssue ? "Sí" : "No"
        ])
      ];
      const csvContent = "\uFEFF" + csvRows.map(r => r.map(v => `"${v}"`).join(",")).join("\n");
      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      m2SimState.attendanceDownloadedFile = fileName;
      if (currentSelectedModuleId === 'M2' && attDate !== '2026-11-27') {
        showSimMistakeToast('Pista: selecciona la fecha «viernes, 27 de noviembre» en el calendario superior y presiona el botón de descarga Excel.');
      } else {
        clearSimMistakeToast();
      }
      rerenderActiveClassroomSim();
    }

    function onM2SidebarNav(key) {
      if (currentSelectedModuleId === 'M2') {
        const onlyClass1Public = (
          m2SimState.lessonVisibility.u1l1 === 'En público' &&
          m2SimState.lessonVisibility.u1l2 === 'Privado' &&
          m2SimState.lessonVisibility.u2l1 === 'Privado' &&
          m2SimState.lessonVisibility.u2l2 === 'Privado'
        );
        if (key !== 'hoy' && (!m2SimState.lowestScatterClicked || !m2SimState.lowestEvalStudentClicked || !m2SimState.continuedPrevClassClicked)) {
          showSimMistakeToast('Completa primero las indicaciones pendientes en «Clase de hoy».');
          return;
        }
        if ((key === 'info_aula' || key === 'asistencia') && (!onlyClass1Public || !m2SimState.viewedClass1InRealtime)) {
          showSimMistakeToast('Cambia la visibilidad de la lección (1) a público y accede a la clase antes de continuar.');
          return;
        }
        if (key === 'asistencia' && m2SimState.classroomTheme !== 'morado') {
          showSimMistakeToast('Dirígete a «Información del aula» y cambia el tema por el color «Morado».');
          return;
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
      if (key === 'lista_clases' && m2SimState.continuedPrevClassClicked) m2SimState.editarClaseFromEmptyClicked = true;
      clearSimMistakeToast();
      const vp = document.getElementById('practiceStudioViewport');
      rerenderActiveClassroomSim();
      const rightArea = document.getElementById('m2RightScrollArea');
      if (rightArea) rightArea.scrollTop = 0;
    }

    function onM2ClickScatterDot(studentId) {
      if (currentSelectedModuleId === 'M1') {
        showSimMistakeToast('Haz clic en el botón «Finalizar práctica» para registrar tu avance.');
        return;
      }
      if (currentSelectedModuleId !== 'M2') return;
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
        showSimMistakeToast('Completa primero la indicación anterior en «Progreso de los estudiantes».');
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
      if (currentSelectedModuleId === 'M1') {
        showSimMistakeToast('Haz clic en el botón «Finalizar práctica» para registrar tu avance.');
        return;
      }
      if (currentSelectedModuleId !== 'M2') return;
      if (!m2SimState.lowestScatterClicked) {
        showSimMistakeToast('Completa primero la indicación anterior en «Progreso de los estudiantes».');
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
      if (currentSelectedModuleId === 'M1') {
        showSimMistakeToast('Haz clic en el botón «Finalizar práctica» para registrar tu avance.');
        return;
      }
      if (currentSelectedModuleId === 'M4') {
        startM4TodayClass();
        return;
      }
      if (currentSelectedModuleId !== 'M2') return;
      showSimMistakeToast('En «Resumen de la clase anterior», haz clic en el botón «Continuar ›» para continuar con la clase pendiente.');
    }

    function validateM2ContinuePrevClass() {
      if (currentSelectedModuleId === 'M1') {
        showSimMistakeToast('Haz clic en el botón «Finalizar práctica» para registrar tu avance.');
        return;
      }
      if (currentSelectedModuleId === 'M4') {
        showSimMistakeToast('En «Clase de hoy», haz clic en el botón «Iniciar clase ›».');
        return;
      }
      if (currentSelectedModuleId !== 'M2') return;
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
    function startM3StudentExerciseTimer() {
      if (m3StudentTimerInterval) clearInterval(m3StudentTimerInterval);
      m3StudentTimerInterval = setInterval(() => {
        if (currentSelectedModuleId !== 'M3' || m3SimState.step < 4 || m3SimState.stuView !== 'aprender') {
          clearInterval(m3StudentTimerInterval);
          m3StudentTimerInterval = null;
          return;
        }
        const sIdx = m3SimState.stuSlideIdx || 1;
        m3SimState.stuSlideTimers[sIdx] = (m3SimState.stuSlideTimers[sIdx] || 0) + 1;
        const timerBadge = document.getElementById(`m3StuTimer_${sIdx}`);
        if (timerBadge) timerBadge.textContent = formatM3Timer(m3SimState.stuSlideTimers[sIdx]);
      }, 1000);
    }

    function formatM3Timer(sec) {
      const m = String(Math.floor(sec / 60)).padStart(2, '0');
      const s = String(sec % 60).padStart(2, '0');
      return `${m}:${s}`;
    }

    function selectM3StudentSlide(slideIdx) {
      m3SimState.stuSlideIdx = slideIdx;
      renderM3RealtimeAttendanceSimulator(document.getElementById('practiceStudioViewport'));
    }

    function selectM3StudentAnswer(optLetter) {
      const sIdx = m3SimState.stuSlideIdx || 1;
      const key = `${m3SimState.stuClassId || '6A-math'}_L${m3SimState.stuLessonNum || 1}_${sIdx}`;
      m3SimState.stuSelectedAnswers[key] = optLetter;
      renderM3RealtimeAttendanceSimulator(document.getElementById('practiceStudioViewport'));
    }

    function revealM3StudentResult() {
      const sIdx = m3SimState.stuSlideIdx || 1;
      const key = `${m3SimState.stuClassId || '6A-math'}_L${m3SimState.stuLessonNum || 1}_${sIdx}`;
      if (!m3SimState.stuSelectedAnswers[key] && sIdx !== 2) return;
      m3SimState.stuShowResults[key] = true;
      renderM3RealtimeAttendanceSimulator(document.getElementById('practiceStudioViewport'));
    }

    function sendM3StudentTutorial(titleText) {
      m3SimState.stuAiSendingTitle = titleText;
      renderM3RealtimeAttendanceSimulator(document.getElementById('practiceStudioViewport'));
      setTimeout(() => {
        if (m3SimState.stuAiSendingTitle) {
          m3SimState.stuAutoCards.unshift({
            id: 'au_' + Date.now(),
            date: '2026-12-02',
            pct: 0,
            title: titleText,
            slides: [1, 2, 3, 4]
          });
          m3SimState.stuAiSendingTitle = null;
          const vp = document.getElementById('practiceStudioViewport');
          if (vp && currentSelectedModuleId === 'M3') renderM3RealtimeAttendanceSimulator(vp);
        }
      }, 1100);
    }

        // Shared Language Lesson Slides Renderer (Exact Teacher Content for Student & Teacher)
    function renderSharedLanguageSlideHTML(lessonNum, slideIdx, isInteractive, selectedOpt, showResult, onSelectFnName) {
      const sel = selectedOpt || '';
      const chooseJs = (val) => isInteractive && onSelectFnName ? `${onSelectFnName}('${val}')` : '';

      // Lesson 1: (1) Construcción - Producto: Un texto instructivo (or Lesson 2: Las tablas de doble entrada)
      if (slideIdx === 1) {
        const isCorr = sel === 'C';
        return `
          <div class="space-y-3">
            <div class="text-sm font-extrabold text-slate-900">Observemos las imágenes.</div>
            <div class="text-xs sm:text-[13px] font-extrabold text-slate-900 leading-snug">
              La opción que me ayuda a saber a qué hora se realiza una actividad en particular es …
            </div>
            <div class="rounded-2xl border border-slate-200/90 bg-white p-3">
              <div class="grid grid-cols-3 gap-2.5 items-stretch">
                <!-- Card A -->
                <div onclick="${chooseJs('A')}" class="flex flex-col items-center space-y-1.5 ${isInteractive ? 'cursor-pointer' : ''}">
                  <div class="text-[10px] font-bold text-slate-700 flex items-center gap-1"><i class="fa-regular fa-circle-play"></i><span>Escucha</span><i class="fa-solid fa-headphones text-slate-400"></i></div>
                  <span style="background-color:#2639D8;" class="px-2.5 py-0.5 rounded text-white text-[10px] font-extrabold">A</span>
                  <div style="background:linear-gradient(180deg,#FDF2F8 0%,#EEF2FF 100%);" class="w-full flex-1 rounded-lg p-2 flex flex-col justify-between border-2 ${sel==='A' ? 'border-[#2563EB] ring-2 ring-blue-200' : 'border-slate-100'}">
                    <div>
                      <div class="text-center font-extrabold italic text-[#F97316] text-[10px]">Invitados para el cumple</div>
                      <div class="mt-1.5 space-y-1 text-[9px] text-slate-800">
                        <div class="border-b border-slate-400 pb-0.5">☑ Marco</div>
                        <div class="border-b border-slate-400 pb-0.5">☐ Isabella</div>
                        <div class="border-b border-slate-400 pb-0.5">☑ Diego</div>
                      </div>
                    </div>
                    <div class="text-right text-xs pt-1">🎂 🎈</div>
                  </div>
                </div>
                <!-- Card B -->
                <div onclick="${chooseJs('B')}" class="flex flex-col items-center space-y-1.5 ${isInteractive ? 'cursor-pointer' : ''}">
                  <div class="text-[10px] font-bold text-slate-700 flex items-center gap-1"><i class="fa-regular fa-circle-play"></i><span>Escucha</span><i class="fa-solid fa-headphones text-slate-400"></i></div>
                  <span style="background-color:#2639D8;" class="px-2.5 py-0.5 rounded text-white text-[10px] font-extrabold">B</span>
                  <div style="background-color:#FEF3C7;" class="w-full flex-1 rounded-lg overflow-hidden flex border-2 ${sel==='B' ? 'border-[#2563EB] ring-2 ring-blue-200' : 'border-amber-200/70'}">
                    <div class="w-2.5 shrink-0" style="background-image:repeating-conic-gradient(#DC2626 0% 25%, #FFFFFF 0% 50%); background-size:5px 5px;"></div>
                    <div class="flex-1 p-2 space-y-1">
                      <div class="text-xs font-extrabold text-[#B91C1C]">Menú</div>
                      <div class="text-[8px] font-bold text-[#B91C1C] space-y-0.5">
                        <div>🍔 Clásica $3.50</div>
                        <div>🍔 Con queso $4.00</div>
                        <div>🍟 Papas fritas $1.50</div>
                      </div>
                    </div>
                  </div>
                </div>
                <!-- Card C -->
                <div onclick="${chooseJs('C')}" class="flex flex-col items-center space-y-1.5 ${isInteractive ? 'cursor-pointer' : ''}">
                  <div class="text-[10px] font-bold text-slate-700 flex items-center gap-1"><i class="fa-regular fa-circle-play"></i><span>Escucha</span><i class="fa-solid fa-headphones text-slate-400"></i></div>
                  <span style="background-color:#2639D8;" class="px-2.5 py-0.5 rounded text-white text-[10px] font-extrabold">C</span>
                  <div style="background-color:#FFFBEB;" class="w-full flex-1 rounded-lg border-2 ${sel==='C' ? 'border-[#2563EB] ring-2 ring-blue-200' : 'border-[#EAB308]'} p-2 flex flex-col justify-between">
                    <div class="space-y-1">
                      <div class="text-center text-[8.5px]">🌲 ⛺ 🌲</div>
                      <div class="text-center text-[9px] font-extrabold text-[#B45309] leading-tight">Horario de Actividades del Campamento</div>
                      <table class="w-full text-center text-[7.5px] bg-white border border-slate-300 border-collapse">
                        <thead><tr><th class="p-0.5 border border-slate-300"></th><th style="background:#78B13F;" class="p-0.5 border border-slate-300">Sáb</th><th style="background:#78B13F;" class="p-0.5 border border-slate-300">Dom</th></tr></thead>
                        <tbody>
                          <tr><td style="background:#FACC15;" class="p-0.5 border border-slate-300 font-bold">9:00</td><td class="p-0.5 border border-slate-300">Carpas</td><td class="p-0.5 border border-slate-300">Caminata</td></tr>
                          <tr><td style="background:#FACC15;" class="p-0.5 border border-slate-300 font-bold">1:00</td><td class="p-0.5 border border-slate-300">Almuerzo</td><td class="p-0.5 border border-slate-300">Almuerzo</td></tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="p-2.5 rounded-xl border border-slate-200 bg-[#F9FAFB] flex items-center justify-center gap-2 text-xs">
              <span class="text-slate-400 font-bold">[</span>
              <span class="px-6 py-1 rounded-lg bg-[#ECFDF5] border border-[#10B981] font-extrabold text-slate-900 min-w-[48px] text-center">${sel || '&nbsp;'}</span>
              <span class="text-slate-400 font-bold">]</span>
            </div>
            ${isInteractive ? `
              <div class="flex items-center justify-center gap-2 pt-1">
                ${['B','A','C'].map(b => `
                  <button type="button" onclick="${chooseJs(b)}" class="w-10 h-10 rounded-xl border-2 font-extrabold text-xs transition cursor-pointer ${sel===b ? 'border-[#2563EB] bg-blue-50 text-[#2563EB]' : 'border-blue-200 bg-white hover:bg-blue-50 text-slate-800'}">${b}</button>
                `).join('')}
              </div>
            ` : ''}
            ${showResult ? `
              <div class="p-3 rounded-xl ${isCorr ? 'bg-[#ECFDF5] border-[#A7F3D0]' : 'bg-rose-50 border-rose-200'} border text-[11px] text-slate-700 leading-relaxed">
                <strong class="block mb-0.5 ${isCorr ? 'text-emerald-800' : 'text-rose-700'}">${isCorr ? '○ ¡Respuesta correcta!' : '× Respuesta incorrecta (La correcta es C)'}</strong>
                La imagen <strong>C</strong> es un horario: las horas están en las filas y los días en las columnas. Donde se cruzan una hora y un día, encontramos la actividad.
              </div>
            ` : ''}
          </div>
        `;
      }

      if (slideIdx === 2) {
        return `
          <div class="space-y-3">
            <div class="text-xs sm:text-sm font-extrabold text-slate-900">Observemos la imagen del horario.</div>
            <div style="background-color:#FFFBEB; border-color:#D97706;" class="max-w-md mx-auto rounded-2xl border-4 p-3.5 space-y-2">
              <div class="text-center text-sm">🌲 ⛺ 🌲</div>
              <div class="text-center text-sm font-extrabold text-[#B45309]">Horario de Actividades del Campamento</div>
              <table class="w-full text-center text-[11px] bg-white border border-slate-300 border-collapse">
                <thead><tr class="font-extrabold"><th class="p-1.5 border border-slate-300"></th><th style="background:#78B13F;" class="p-1.5 border border-slate-300">Sábado</th><th style="background:#78B13F;" class="p-1.5 border border-slate-300">Domingo</th></tr></thead>
                <tbody class="font-semibold">
                  <tr><td style="background:#FACC15;" class="p-1.5 border border-slate-300 font-extrabold">9:00 AM</td><td class="p-1.5 border border-slate-300">Armar carpas</td><td class="p-1.5 border border-slate-300">Caminata</td></tr>
                  <tr><td style="background:#FACC15;" class="p-1.5 border border-slate-300 font-extrabold">11:00 AM</td><td class="p-1.5 border border-slate-300">Juegos</td><td class="p-1.5 border border-slate-300">Tesoro</td></tr>
                  <tr><td style="background:#FACC15;" class="p-1.5 border border-slate-300 font-extrabold">1:00 PM</td><td class="p-1.5 border border-slate-300">Almuerzo</td><td class="p-1.5 border border-slate-300">Almuerzo</td></tr>
                  <tr><td style="background:#FACC15;" class="p-1.5 border border-slate-300 font-extrabold">3:00 PM</td><td class="p-1.5 border border-slate-300">Natación</td><td class="p-1.5 border border-slate-300">Salida</td></tr>
                </tbody>
              </table>
            </div>
            <div class="rounded-2xl border border-slate-200 bg-white p-3 space-y-2">
              <div class="text-center font-extrabold text-xs text-slate-900 border-b border-slate-300 pb-1.5">Las tablas de doble entrada</div>
              <div class="grid grid-cols-3 gap-2 text-[10px]">
                <div class="p-2 rounded-xl bg-amber-50 border border-amber-200"><strong class="text-amber-700 block">Filas</strong>Van de lado a lado y agrupan información.</div>
                <div class="p-2 rounded-xl bg-emerald-50 border border-emerald-200"><strong class="text-emerald-700 block">Columnas</strong>Van de arriba a abajo y clasifican categorías.</div>
                <div class="p-2 rounded-xl bg-sky-50 border border-sky-200"><strong class="text-sky-700 block">Celdas</strong>Son los cruces donde se guarda cada dato.</div>
              </div>
            </div>
          </div>
        `;
      }

      if (slideIdx === 3) {
        const isCorr = sel === 'B';
        return `
          <div class="space-y-3">
            <div class="text-xs sm:text-sm font-extrabold text-slate-900">Horario de deportes: ¿Qué deporte se practica el Viernes a las 3:00 PM?</div>
            <table class="w-full text-center text-[11px] border-2 border-slate-800 border-collapse">
              <thead><tr class="font-extrabold"><th style="background:#C7D2FE;" class="p-1.5 border border-slate-700">Hora</th><th style="background:#FED7AA;" class="p-1.5 border border-slate-700">Miércoles</th><th style="background:#FED7AA;" class="p-1.5 border border-slate-700">Viernes</th><th style="background:#FED7AA;" class="p-1.5 border border-slate-700">Sábado</th></tr></thead>
              <tbody class="font-bold">
                <tr><td style="background:#E0E7FF;" class="p-1.5 border border-slate-700">2:00 PM</td><td class="p-1.5 border border-slate-700">Fútbol</td><td class="p-1.5 border border-slate-700">Baloncesto</td><td class="p-1.5 border border-slate-700">Natación</td></tr>
                <tr><td style="background:#E0E7FF;" class="p-1.5 border border-slate-700">3:00 PM</td><td class="p-1.5 border border-slate-700">Baloncesto</td><td class="p-1.5 border border-slate-700 bg-emerald-50 text-emerald-700">(B)</td><td class="p-1.5 border border-slate-700">Fútbol</td></tr>
                <tr><td style="background:#E0E7FF;" class="p-1.5 border border-slate-700">4:00 PM</td><td class="p-1.5 border border-slate-700">Voleibol</td><td class="p-1.5 border border-slate-700">Fútbol</td><td class="p-1.5 border border-slate-700">Baloncesto</td></tr>
              </tbody>
            </table>
            <div class="grid grid-cols-3 gap-2 text-xs">
              ${[{k:'A',t:'Fútbol'},{k:'B',t:'Voleibol'},{k:'C',t:'Natación'}].map(o => `
                <button type="button" onclick="${chooseJs(o.k)}" class="p-2.5 rounded-xl border-2 font-bold transition cursor-pointer ${sel===o.k ? 'border-[#2563EB] bg-blue-50 text-[#2563EB]' : 'border-slate-200 bg-white hover:bg-slate-50'}">
                  ${o.k}. ${o.t}
                </button>
              `).join('')}
            </div>
            ${showResult ? `
              <div class="p-2.5 rounded-xl ${isCorr ? 'bg-[#ECFDF5] border-[#A7F3D0]' : 'bg-rose-50 border-rose-200'} border text-[11px]">
                <strong>${isCorr ? '○ ¡Correcto!' : '× Incorrecto (Correcta: B. Voleibol)'}</strong> En el cruce de la fila 3:00 PM y la columna Viernes está Voleibol.
              </div>
            ` : ''}
          </div>
        `;
      }

      const pQuestions = {
        4: { q: "P1. ¿Qué actividad realiza 1.° grado en el Salón de Clases?", opts: ["Juega fútbol.", "Ve una película.", "Juega al escondite.", "Juega juegos de mesa."], corr: "B", exp: "Busca la fila «1.° grado» y la columna «Salón de Clases»: dice «Ver una película»." },
        5: { q: "P2. ¿En qué lugar juega 3.° grado a «Tiros libres»?", opts: ["En el Patio Central.", "En el Patio de Recreo.", "En la Cancha de Básquet.", "En el Salón de Clases."], corr: "C", exp: "En la fila «3.° grado», «Tiros libres» está en la columna «Cancha de Básquet»." },
        6: { q: "P3. Si queremos saber todas las actividades asignadas a 4.° grado, ¿qué parte de la tabla leemos?", opts: ["La columna «Patio Central».", "La fila completa de «4.° grado».", "La celda de «Partido corto».", "La columna «Salón de Clases»."], corr: "B", exp: "Cada fila agrupa la información de un grado de izquierda a derecha." },
        7: { q: "P4. ¿Cuál grado no tiene una actividad asignada en el Patio Central?", opts: ["2.° grado", "3.° grado", "4.° grado", "5.° grado"], corr: "D", exp: "En la columna «Patio Central», la celda de 5.° grado está vacía." },
        8: { q: "P5. ¿Qué grados juegan un «Partido corto» en la Cancha de Básquet?", opts: ["1.° y 2.° grado.", "3.° y 4.° grado.", "4.° y 5.° grado.", "2.° y 5.° grado."], corr: "C", exp: "«Partido corto» aparece en las filas de 4.° y 5.° grado." },
        9: { q: "P6. ¿Cuál es el propósito principal de esta tabla?", opts: ["Mostrar las reglas de los juegos.", "Organizar los lugares y actividades del recreo por grado.", "Decidir quiénes son los estudiantes.", "Informar la hora de inicio."], corr: "B", exp: "Las filas son los grados y las columnas son los lugares del recreo." }
      };
      const pq = pQuestions[slideIdx] || pQuestions[4];
      const letters = ["A", "B", "C", "D"];
      const isCorr = sel === pq.corr;
      return `
        <div class="space-y-2.5">
          <div style="background-color:#FCE7B2;" class="p-2.5 rounded-xl border border-amber-200">
            <div class="text-center font-extrabold text-[#2563EB] text-xs mb-1.5">¿Dónde jugamos en el recreo? 🎶</div>
            <table class="w-full text-center text-[9.5px] bg-white border border-slate-300 border-collapse">
              <thead><tr class="font-bold"><th style="background:#FDE68A;" class="p-1 border border-slate-300">Grado</th><th style="background:#FB923C;" class="p-1 border border-slate-300">Patio Central</th><th style="background:#FB923C;" class="p-1 border border-slate-300">Cancha Básquet</th><th style="background:#FB923C;" class="p-1 border border-slate-300">Salón Clases</th></tr></thead>
              <tbody>
                <tr><td style="background:#5EEAD4;" class="p-1 border border-slate-300 font-bold">1.°</td><td class="p-1 border border-slate-300">Pelota</td><td class="p-1 border border-slate-300"></td><td class="p-1 border border-slate-300">Ver una película</td></tr>
                <tr><td style="background:#5EEAD4;" class="p-1 border border-slate-300 font-bold">3.°</td><td class="p-1 border border-slate-300">Saltar cuerda</td><td class="p-1 border border-slate-300">Tiros libres</td><td class="p-1 border border-slate-300">Ajedrez</td></tr>
                <tr><td style="background:#5EEAD4;" class="p-1 border border-slate-300 font-bold">4.°</td><td class="p-1 border border-slate-300">Carrera</td><td class="p-1 border border-slate-300">Partido corto</td><td class="p-1 border border-slate-300">Lectura</td></tr>
                <tr><td style="background:#5EEAD4;" class="p-1 border border-slate-300 font-bold">5.°</td><td class="p-1 border border-slate-300"></td><td class="p-1 border border-slate-300">Partido corto</td><td class="p-1 border border-slate-300">Juegos de mesa</td></tr>
              </tbody>
            </table>
          </div>
          <div class="text-xs sm:text-[13px] font-extrabold text-slate-900">${pq.q}</div>
          <div class="space-y-1.5 text-xs">
            ${pq.opts.map((optTxt, oIdx) => {
              const l = letters[oIdx];
              const active = sel === l;
              return `
                <button type="button" onclick="${chooseJs(l)}"
                        class="w-full px-3 py-2 rounded-xl border text-left flex items-center gap-2.5 transition cursor-pointer ${active ? 'border-[#2563EB] bg-blue-50 font-bold text-slate-900' : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-800'}">
                  <span class="w-5 h-5 rounded-full border ${active ? 'border-[#2563EB] bg-[#2563EB] text-white' : 'border-slate-400 text-slate-700'} font-bold text-[10px] flex items-center justify-center shrink-0">${l}</span>
                  <span>${optTxt}</span>
                </button>
              `;
            }).join('')}
          </div>
          ${showResult ? `
            <div class="p-2.5 rounded-xl ${isCorr ? 'bg-[#ECFDF5] border-[#A7F3D0]' : 'bg-rose-50 border-rose-200'} border text-[11px] text-slate-700">
              <strong class="block ${isCorr ? 'text-emerald-800' : 'text-rose-700'}">${isCorr ? '○ ¡Respuesta correcta!' : `× Incorrecto (Correcta: ${pq.corr})`}</strong>
              ${pq.exp}
            </div>
          ` : ''}
        </div>
      `;
    }

    // 100% Vector Object-Based Whiteboard Engine (Hand Pan, Normal Cursor, Freehand Pencil, Stroke Eraser, Inline Click-to-Type T, Straight Line, Image Upload)
    let m3WbActiveAction = false;
    let m3WbStartPt = { x: 0, y: 0 };
    let m3WbCurrentObj = null;
    let m3WbPanOrigin = { x: 0, y: 0 };

    function ensureM3WbObjects() {
      if (!Array.isArray(m3SimState.stuWbObjects)) m3SimState.stuWbObjects = [];
      if (!m3SimState.stuWbPan) m3SimState.stuWbPan = { x: 0, y: 0 };
    }

    function redrawM3StudentWhiteboard() {
      const canvas = document.getElementById('m3StudentWhiteboardCanvas');
      if (!canvas) return;
      ensureM3WbObjects();
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.translate(m3SimState.stuWbPan.x, m3SimState.stuWbPan.y);

      const renderItem = (obj) => {
        if (!obj) return;
        if (obj.type === 'stroke' && obj.points && obj.points.length > 0) {
          ctx.beginPath();
          ctx.strokeStyle = obj.color || '#EF4444';
          ctx.lineWidth = 3;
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
          ctx.lineWidth = 3;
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

      m3SimState.stuWbObjects.forEach(renderItem);
      if (m3WbCurrentObj) renderItem(m3WbCurrentObj);
      ctx.restore();
    }

    function distToSegment(px, py, x1, y1, x2, y2) {
      const dx = x2 - x1;
      const dy = y2 - y1;
      const lenSq = dx * dx + dy * dy;
      let t = lenSq === 0 ? 0 : ((px - x1) * dx + (py - y1) * dy) / lenSq;
      t = Math.max(0, Math.min(1, t));
      const projX = x1 + t * dx;
      const projY = y1 + t * dy;
      return Math.hypot(px - projX, py - projY);
    }

    function eraseM3WbObjectAt(worldX, worldY) {
      ensureM3WbObjects();
      const hitRadius = 12;
      for (let i = m3SimState.stuWbObjects.length - 1; i >= 0; i--) {
        const obj = m3SimState.stuWbObjects[i];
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
          m3SimState.stuWbObjects.splice(i, 1);
          redrawM3StudentWhiteboard();
          return;
        }
      }
    }

    function openM3InlineTextEditor(canvasX, canvasY, worldX, worldY) {
      const stage = document.getElementById('m3StudentSlideStage');
      if (!stage) return;
      const existing = document.getElementById('m3WbInlineTextInput');
      if (existing) existing.remove();

      const inp = document.createElement('input');
      inp.id = 'm3WbInlineTextInput';
      inp.type = 'text';
      inp.placeholder = 'Escribe aquí...';
      inp.style.position = 'absolute';
      inp.style.left = `${Math.max(8, Math.min(stage.clientWidth - 170, canvasX))}px`;
      inp.style.top = `${Math.max(8, Math.min(stage.clientHeight - 36, canvasY))}px`;
      inp.style.color = m3SimState.stuWbColor || '#0F172A';
      inp.className = 'z-30 px-2 py-0.5 rounded bg-white/95 border-2 border-[#2563EB] text-sm font-bold shadow-md outline-none min-w-[140px]';

      const commitText = () => {
        const val = inp.value.trim();
        if (val) {
          ensureM3WbObjects();
          m3SimState.stuWbObjects.push({
            type: 'text',
            text: val,
            x: worldX,
            y: worldY,
            color: m3SimState.stuWbColor || '#0F172A'
          });
          redrawM3StudentWhiteboard();
        }
        if (inp.parentNode) inp.remove();
      };

      inp.onkeydown = (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          commitText();
        } else if (e.key === 'Escape') {
          if (inp.parentNode) inp.remove();
        }
      };
      inp.onblur = commitText;
      stage.appendChild(inp);
      setTimeout(() => inp.focus(), 10);
    }

    function handleM3WbImageUpload(inputEl) {
      const file = inputEl && inputEl.files && inputEl.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          ensureM3WbObjects();
          const maxW = 190;
          const scale = img.width > maxW ? (maxW / img.width) : 1;
          m3SimState.stuWbObjects.push({
            type: 'image',
            x: 40 - m3SimState.stuWbPan.x,
            y: 30 - m3SimState.stuWbPan.y,
            w: Math.round(img.width * scale),
            h: Math.round(img.height * scale),
            _imgEl: img
          });
          redrawM3StudentWhiteboard();
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
      inputEl.value = '';
    }

    function initM3StudentWhiteboardCanvas() {
      const canvas = document.getElementById('m3StudentWhiteboardCanvas');
      if (!canvas) return;
      const parent = canvas.parentElement;
      if (!parent) return;
      ensureM3WbObjects();
      canvas.width = parent.clientWidth || 560;
      canvas.height = parent.clientHeight || 360;
      redrawM3StudentWhiteboard();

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
        const tool = m3SimState.stuWbTool || 'pencil';
        if (tool === 'pointer') return;
        const cPos = getCanvasPos(ev);
        const wPos = { x: cPos.x - m3SimState.stuWbPan.x, y: cPos.y - m3SimState.stuWbPan.y };

        if (tool === 'hand') {
          m3WbActiveAction = true;
          m3WbStartPt = cPos;
          m3WbPanOrigin = { x: m3SimState.stuWbPan.x, y: m3SimState.stuWbPan.y };
          return;
        }
        if (tool === 'eraser') {
          m3WbActiveAction = true;
          eraseM3WbObjectAt(wPos.x, wPos.y);
          return;
        }
        if (tool === 'text') {
          openM3InlineTextEditor(cPos.x, cPos.y, wPos.x, wPos.y);
          return;
        }
        if (tool === 'line') {
          m3WbActiveAction = true;
          m3WbCurrentObj = {
            type: 'line',
            x1: wPos.x,
            y1: wPos.y,
            x2: wPos.x,
            y2: wPos.y,
            color: m3SimState.stuWbColor || '#EF4444'
          };
          redrawM3StudentWhiteboard();
          return;
        }
        // Freehand pencil
        m3WbActiveAction = true;
        m3WbCurrentObj = {
          type: 'stroke',
          color: m3SimState.stuWbColor || '#EF4444',
          points: [wPos]
        };
        redrawM3StudentWhiteboard();
      };

      canvas.onpointermove = (ev) => {
        if (!m3WbActiveAction) return;
        const tool = m3SimState.stuWbTool || 'pencil';
        const cPos = getCanvasPos(ev);
        const wPos = { x: cPos.x - m3SimState.stuWbPan.x, y: cPos.y - m3SimState.stuWbPan.y };

        if (tool === 'hand') {
          m3SimState.stuWbPan.x = m3WbPanOrigin.x + (cPos.x - m3WbStartPt.x);
          m3SimState.stuWbPan.y = m3WbPanOrigin.y + (cPos.y - m3WbStartPt.y);
          redrawM3StudentWhiteboard();
          return;
        }
        if (tool === 'eraser') {
          eraseM3WbObjectAt(wPos.x, wPos.y);
          return;
        }
        if (tool === 'line' && m3WbCurrentObj) {
          m3WbCurrentObj.x2 = wPos.x;
          m3WbCurrentObj.y2 = wPos.y;
          redrawM3StudentWhiteboard();
          return;
        }
        if (m3WbCurrentObj && m3WbCurrentObj.type === 'stroke') {
          m3WbCurrentObj.points.push(wPos);
          redrawM3StudentWhiteboard();
        }
      };

      const finishAction = () => {
        if (!m3WbActiveAction) return;
        m3WbActiveAction = false;
        if (m3WbCurrentObj) {
          ensureM3WbObjects();
          m3SimState.stuWbObjects.push(m3WbCurrentObj);
          m3WbCurrentObj = null;
          redrawM3StudentWhiteboard();
        }
      };
      canvas.onpointerup = finishAction;
      canvas.onpointerleave = finishAction;
    }

    function clearM3StudentWhiteboard() {
      m3SimState.stuWbObjects = [];
      m3SimState.stuWbPan = { x: 0, y: 0 };
      m3WbCurrentObj = null;
      redrawM3StudentWhiteboard();
    }
