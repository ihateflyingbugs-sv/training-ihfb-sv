// ==================== STEP 3: QUIZZES (ALL 15 INTERACTIVE QUESTION TYPES + AUTO/MANUAL GRADING) ====================
    let quizActiveLock = false; { const _s = document.getElementById('selectQuizModule'); if (_s) _s.disabled = false; }
    let quizRuntimeState = {};
    let quizExitWarnings = 0;
    let quizPendingExitTimer = null;
    let quizExitEpisodeOpen = false;
    let quizReturnUnlockTimer = null;
    let quizLastWarningAt = 0;
    let quizViolationSubmitting = false;

    function isQuizProctoringEnforced() {
      // STRICT: NEVER enforce quiz exit warnings or navigation locks in Modo Admin!
      if (typeof isReviewerFreeAccessUser === 'function' && isReviewerFreeAccessUser()) return false;
      if (!quizActiveLock || quizViolationSubmitting) return false;
      const qSec = document.getElementById('section-quizzes');
      const ws = document.getElementById('workspaceShell');
      if (!qSec || qSec.classList.contains('hidden')) return false;
      if (!ws || ws.classList.contains('hidden')) return false;
      const modId = currentSelectedModuleId || document.getElementById('selectQuizModule')?.value;
      if (modId && typeof ensureProgressEntry === 'function') {
        const entry = ensureProgressEntry(modId);
        if (entry && entry.score !== null && entry.score !== undefined) return false;
      }
      return true;
    }

    function resetQuizExitMonitor() {
      quizExitWarnings = 0;
      quizExitEpisodeOpen = false;
      quizLastWarningAt = 0;
      quizViolationSubmitting = false;
      if (quizPendingExitTimer) {
        clearTimeout(quizPendingExitTimer);
        quizPendingExitTimer = null;
      }
      if (quizReturnUnlockTimer) {
        clearTimeout(quizReturnUnlockTimer);
        quizReturnUnlockTimer = null;
      }
      const warnBar = document.getElementById('quizExitWarningBanner');
      if (warnBar) warnBar.classList.add('hidden');
    }

    function scheduleQuizExitVerification(reason) {
      if (!isQuizProctoringEnforced()) return;
      if (window.__aidtQuizFilePickerActive || quizExitEpisodeOpen || quizPendingExitTimer) return;
      if (Date.now() - quizLastWarningAt < 3000) return;

      quizPendingExitTimer = setTimeout(() => {
        quizPendingExitTimer = null;
        if (!isQuizProctoringEnforced() || window.__aidtQuizFilePickerActive || quizExitEpisodeOpen) return;
        // Require the browser tab/window to actually be hidden (switched tab, minimized, or switched app)
        if (!document.hidden && document.visibilityState !== 'hidden') return;
        quizExitEpisodeOpen = true;
        quizLastWarningAt = Date.now();
        registerConfirmedQuizExit();
      }, 900);
    }

    function cancelPendingQuizExitIfReturned() {
      if (quizPendingExitTimer) {
        clearTimeout(quizPendingExitTimer);
        quizPendingExitTimer = null;
      }
      if (quizReturnUnlockTimer) {
        clearTimeout(quizReturnUnlockTimer);
        quizReturnUnlockTimer = null;
      }
      quizReturnUnlockTimer = setTimeout(() => {
        quizReturnUnlockTimer = null;
        if (!document.hidden && document.visibilityState === 'visible') {
          quizExitEpisodeOpen = false;
        }
      }, 900);
    }

    function registerConfirmedQuizExit() {
      if (!isQuizProctoringEnforced()) return;
      quizExitWarnings += 1;
      const warnBar = document.getElementById('quizExitWarningBanner');
      const warnText = document.getElementById('quizExitWarningText');

      if (quizExitWarnings === 1) {
        if (warnBar && warnText) {
          warnText.innerHTML = '<strong>Advertencia 1 de 2:</strong> Se detectó que saliste de la ventana o pestaña de la evaluación. Permanece aquí hasta finalizar; a la tercera salida el quiz se cerrará y calificará automáticamente.';
          warnBar.classList.remove('hidden');
        }
        showProAlert(
          "Advertencia 1 de 2",
          "Detectamos que saliste de la pestaña o ventana del quiz. No abandones esta pantalla mientras respondes; si sales dos veces más, la evaluación se cerrará y calificará automáticamente.",
          false
        );
      } else if (quizExitWarnings === 2) {
        if (warnBar && warnText) {
          warnText.innerHTML = '<strong>Advertencia 2 de 2 (Último aviso):</strong> Has vuelto a salir de la evaluación. Si abandonas nuevamente la pestaña o ventana, el quiz se cerrará y enviará automáticamente.';
          warnBar.classList.remove('hidden');
        }
        showProAlert(
          "Advertencia 2 de 2 — Último Aviso",
          "Esta es tu segunda advertencia por salir de la evaluación. Si vuelves a cambiar de pestaña o ventana, el quiz se cerrará y calificará automáticamente con las respuestas marcadas.",
          false
        );
      } else {
        quizViolationSubmitting = true;
        quizActiveLock = false;
        quizExitEpisodeOpen = false;
        if (quizPendingExitTimer) {
          clearTimeout(quizPendingExitTimer);
          quizPendingExitTimer = null;
        }
        if (quizReturnUnlockTimer) {
          clearTimeout(quizReturnUnlockTimer);
          quizReturnUnlockTimer = null;
        }
        forceSubmitQuizOnViolation();
      }
    }

    window.__aidtQuizFilePickerActive = false;
    window.__aidtQuizFilePickerTimer = null;

    function armQuizFilePickerGrace() {
      window.__aidtQuizFilePickerActive = true;
      if (window.__aidtQuizFilePickerTimer) clearTimeout(window.__aidtQuizFilePickerTimer);
      window.__aidtQuizFilePickerTimer = setTimeout(() => {
        window.__aidtQuizFilePickerActive = false;
      }, 20000);
    }

    function disarmQuizFilePickerGraceSoon() {
      if (window.__aidtQuizFilePickerTimer) clearTimeout(window.__aidtQuizFilePickerTimer);
      window.__aidtQuizFilePickerTimer = setTimeout(() => {
        window.__aidtQuizFilePickerActive = false;
      }, 650);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden || document.visibilityState === 'hidden') {
        scheduleQuizExitVerification('visibility');
      } else {
        cancelPendingQuizExitIfReturned();
      }
    });

    window.addEventListener('focus', () => {
      cancelPendingQuizExitIfReturned();
      if (window.__aidtQuizFilePickerActive) {
        disarmQuizFilePickerGraceSoon();
      }
    });

    // Protect quiz questions from copy/cut/paste and right-click context menu during active attempt
    document.addEventListener('DOMContentLoaded', () => {
      const qSec = document.getElementById('section-quizzes');
      if (qSec) {
        qSec.addEventListener('contextmenu', (ev) => {
          if (quizActiveLock) ev.preventDefault();
        });
        ['copy', 'cut'].forEach(evtName => {
          qSec.addEventListener(evtName, (ev) => {
            if (quizActiveLock) ev.preventDefault();
          });
        });
      }
    });

    function normalizeQuizText(str) {
      return String(str || '')
        .trim()
        .toLowerCase()
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "")
        .replace(/\s+/g, " ");
    }

    function sanitizeRichQuizHtml(rawHtml) {
      const div = document.createElement('div');
      div.innerHTML = String(rawHtml || '');
      div.querySelectorAll('script,style,iframe,object,embed').forEach(el => el.remove());
      div.querySelectorAll('*').forEach(el => {
        Array.from(el.attributes).forEach(attr => {
          if (attr.name.startsWith('on')) el.removeAttribute(attr.name);
        });
      });
      return div.innerHTML;
    }

    function escapeQuizHtml(str) {
      return String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
    }

    function goToModuleQuiz(modId) {
      const p = ensureProgressEntry(modId);
      if (!isReviewerFreeAccessUser() && !p.practiceCompleted) {
        showProAlert("Paso 2 Requerido", "Debes completar primero la Práctica Interactiva al 100%.", false);
        goToModulePractice(modId);
        return;
      }
      currentSelectedModuleId = modId;
      document.getElementById('selectQuizModule').value = modId;
      switchTab('quizzes', true);
    }

    function initQuizRuntimeForModule(modId, questions) {
      quizRuntimeState = {};
      questions.forEach((qItem, idx) => {
        const t = qItem.type || 'mcq';
        if (t === 'match') {
          const pairs = qItem.pairs || [];
          const rightIndices = pairs.map((_, i) => i);
          for (let i = rightIndices.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [rightIndices[i], rightIndices[j]] = [rightIndices[j], rightIndices[i]];
          }
          quizRuntimeState[idx] = {
            shuffledRight: rightIndices,
            activeLeft: null,
            links: {} // leftIdx -> origRightIdx
          };
        } else if (t === 'ordering') {
          const steps = Array.isArray(qItem.orderSteps) ? qItem.orderSteps : ['Paso 1', 'Paso 2', 'Paso 3'];
          const orderIndices = steps.map((_, i) => i);
          for (let i = orderIndices.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [orderIndices[i], orderIndices[j]] = [orderIndices[j], orderIndices[i]];
          }
          quizRuntimeState[idx] = { currentOrder: orderIndices, dragFrom: null };
        } else if (t === 'hotspot') {
          quizRuntimeState[idx] = { pinX: null, pinY: null };
        } else if (t === 'file_upload') {
          quizRuntimeState[idx] = { files: [] };
        } else if (t === 'linear_scale') {
          quizRuntimeState[idx] = { selectedVal: null };
        } else if (t === 'tf') {
          quizRuntimeState[idx] = { selectedBool: null };
        }
      });
    }

    // --- Interactive Handlers for Special Question Types ---
    function selectQuizTf(qIdx, valBool) {
      if (!quizRuntimeState[qIdx]) quizRuntimeState[qIdx] = {};
      quizRuntimeState[qIdx].selectedBool = valBool;
      const btnT = document.getElementById(`qTfBtn_${qIdx}_true`);
      const btnF = document.getElementById(`qTfBtn_${qIdx}_false`);
      if (btnT && btnF) {
        btnT.className = valBool
          ? "py-3.5 px-4 rounded-xl border-2 border-[#1A64FF] bg-blue-50/80 text-[#1A64FF] font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 transition cursor-pointer shadow-2xs"
          : "py-3.5 px-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition cursor-pointer";
        btnF.className = !valBool
          ? "py-3.5 px-4 rounded-xl border-2 border-[#1A64FF] bg-blue-50/80 text-[#1A64FF] font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 transition cursor-pointer shadow-2xs"
          : "py-3.5 px-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition cursor-pointer";
      }
    }

    function selectQuizScale(qIdx, valNum) {
      if (!quizRuntimeState[qIdx]) quizRuntimeState[qIdx] = {};
      quizRuntimeState[qIdx].selectedVal = valNum;
      document.querySelectorAll(`[id^="qScaleBtn_${qIdx}_"]`).forEach(btn => {
        const isSel = Number(btn.dataset.val) === Number(valNum);
        btn.className = isSel
          ? "w-10 h-10 rounded-full bg-[#1A64FF] text-white font-mono text-xs font-extrabold shadow-md ring-4 ring-[#1A64FF]/20 transition cursor-pointer"
          : "w-10 h-10 rounded-full bg-white border-2 border-slate-300 hover:border-[#1A64FF] text-slate-700 font-mono text-xs font-bold transition cursor-pointer";
      });
    }

    // Matching (Two-column interactive anchor connector with SVG lines)
    function clickMatchLeft(qIdx, leftIdx) {
      const st = quizRuntimeState[qIdx];
      if (!st) return;
      if (st.links[leftIdx] !== undefined) {
        delete st.links[leftIdx];
        st.activeLeft = null;
      } else {
        st.activeLeft = (st.activeLeft === leftIdx) ? null : leftIdx;
      }
      rerenderMatchQuestion(qIdx);
    }

    function clickMatchRight(qIdx, origRightIdx) {
      const st = quizRuntimeState[qIdx];
      if (!st) return;
      // If clicking an already connected right card and no left is active, unlink it
      const existingLeft = Object.keys(st.links).find(k => Number(st.links[k]) === Number(origRightIdx));
      if (st.activeLeft === null) {
        if (existingLeft !== undefined) {
          delete st.links[existingLeft];
          rerenderMatchQuestion(qIdx);
        }
        return;
      }
      if (existingLeft !== undefined) delete st.links[existingLeft];
      st.links[st.activeLeft] = origRightIdx;
      st.activeLeft = null;
      rerenderMatchQuestion(qIdx);
    }

    function clearMatchLink(qIdx, leftIdx) {
      const st = quizRuntimeState[qIdx];
      if (!st) return;
      delete st.links[leftIdx];
      rerenderMatchQuestion(qIdx);
    }

    function resolveActiveQuizQuestionByIdx(qIdx) {
      const reinfSec = document.getElementById('section-refuerzo');
      if (reinfSec && !reinfSec.classList.contains('hidden') && typeof reinfActiveStage !== 'undefined' && reinfActiveStage === 3) {
        return Array.isArray(reinfQuizQuestionsCache) ? reinfQuizQuestionsCache[qIdx] : null;
      }
      const modId = (document.getElementById('selectQuizModule') || {}).value || currentSelectedModuleId;
      return (quizzesBank[modId]?.questions || [])[qIdx] || null;
    }

    function rerenderMatchQuestion(qIdx) {
      const qItem = resolveActiveQuizQuestionByIdx(qIdx);
      const host = document.getElementById(`qMatchHost_${qIdx}`);
      if (!qItem || !host) return;
      host.innerHTML = buildMatchInnerHTML(qIdx, qItem);
      requestAnimationFrame(() => drawMatchSvgLines(qIdx));
    }

    function drawMatchSvgLines(qIdx) {
      const st = quizRuntimeState[qIdx];
      const svg = document.getElementById(`qMatchSvg_${qIdx}`);
      const wrap = document.getElementById(`qMatchWrap_${qIdx}`);
      if (!st || !svg || !wrap) return;
      const wRect = wrap.getBoundingClientRect();
      svg.setAttribute('viewBox', `0 0 ${wRect.width} ${wRect.height}`);
      let paths = '';
      Object.keys(st.links).forEach(lStr => {
        const lIdx = Number(lStr);
        const rOrig = Number(st.links[lIdx]);
        const dotL = document.getElementById(`qMatchDotL_${qIdx}_${lIdx}`);
        const dotR = document.getElementById(`qMatchDotR_${qIdx}_${rOrig}`);
        if (dotL && dotR) {
          const rL = dotL.getBoundingClientRect();
          const rR = dotR.getBoundingClientRect();
          const x1 = (rL.left + rL.width / 2) - wRect.left;
          const y1 = (rL.top + rL.height / 2) - wRect.top;
          const x2 = (rR.left + rR.width / 2) - wRect.left;
          const y2 = (rR.top + rR.height / 2) - wRect.top;
          const cx = (x1 + x2) / 2;
          paths += `<path d="M ${x1} ${y1} C ${cx} ${y1}, ${cx} ${y2}, ${x2} ${y2}" stroke="#1A64FF" stroke-width="2.5" fill="none" stroke-linecap="round" style="pointer-events:auto;cursor:pointer;" onclick="clearMatchLink(${qIdx}, ${lIdx})" title="Clic para desconectar"/>`;
        }
      });
      svg.innerHTML = paths;
    }

    function buildMatchInnerHTML(qIdx, qItem) {
      const pairs = qItem.pairs || [];
      const st = quizRuntimeState[qIdx] || { shuffledRight: pairs.map((_, i) => i), activeLeft: null, links: {} };
      return `
        <div id="qMatchWrap_${qIdx}" class="relative grid grid-cols-1 sm:grid-cols-12 gap-4 items-center select-none">
          <svg id="qMatchSvg_${qIdx}" class="hidden sm:block absolute inset-0 w-full h-full pointer-events-none z-10"></svg>
          <!-- Left Column -->
          <div class="sm:col-span-5 space-y-2.5 z-20">
            ${pairs.map((pr, lIdx) => {
              const isActive = st.activeLeft === lIdx;
              const isLinked = st.links[lIdx] !== undefined;
              return `
                <div onclick="clickMatchLeft(${qIdx}, ${lIdx})"
                     class="relative p-3 pr-5 rounded-xl border-2 transition cursor-pointer flex items-center justify-between gap-2 text-xs ${isActive ? 'border-[#1A64FF] bg-blue-50 text-[#1A64FF] font-extrabold shadow-sm' : (isLinked ? 'border-emerald-300 bg-emerald-50/60 text-slate-900 font-bold' : 'border-slate-200 bg-white hover:border-slate-300 text-slate-800 font-semibold')}">
                  <span>${escapeQuizHtml(pr.left)}</span>
                  <span id="qMatchDotL_${qIdx}_${lIdx}" class="w-3 h-3 rounded-full border-2 ${isActive || isLinked ? 'bg-[#1A64FF] border-[#1A64FF]' : 'bg-white border-slate-400'} shrink-0"></span>
                </div>
              `;
            }).join('')}
          </div>

          <div class="hidden sm:block sm:col-span-2"></div>

          <!-- Right Column (Shuffled) -->
          <div class="sm:col-span-5 space-y-2.5 z-20">
            ${st.shuffledRight.map(origRIdx => {
              const pr = pairs[origRIdx];
              const linkedFrom = Object.keys(st.links).find(k => Number(st.links[k]) === origRIdx);
              const isLinked = linkedFrom !== undefined;
              return `
                <div onclick="clickMatchRight(${qIdx}, ${origRIdx})"
                     class="relative p-3 pl-5 rounded-xl border-2 transition cursor-pointer flex items-center justify-between gap-2 text-xs ${isLinked ? 'border-emerald-300 bg-emerald-50/60 text-slate-900 font-bold' : (st.activeLeft !== null ? 'border-blue-200 bg-white hover:border-[#1A64FF] text-slate-800 font-semibold' : 'border-slate-200 bg-white text-slate-800 font-semibold')}">
                  <span id="qMatchDotR_${qIdx}_${origRIdx}" class="w-3 h-3 rounded-full border-2 ${isLinked ? 'bg-[#1A64FF] border-[#1A64FF]' : 'bg-white border-slate-400'} shrink-0"></span>
                  <span class="text-right flex-1">${escapeQuizHtml(pr ? pr.right : '')}</span>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }

    // Ordering (Drag-and-drop + accessible up/down arrows)
    function moveOrderItem(qIdx, posIdx, delta) {
      const st = quizRuntimeState[qIdx];
      if (!st) return;
      const targetPos = posIdx + delta;
      if (targetPos < 0 || targetPos >= st.currentOrder.length) return;
      const arr = st.currentOrder;
      [arr[posIdx], arr[targetPos]] = [arr[targetPos], arr[posIdx]];
      rerenderOrderQuestion(qIdx);
    }

    function onOrderDragStart(qIdx, posIdx) {
      if (quizRuntimeState[qIdx]) quizRuntimeState[qIdx].dragFrom = posIdx;
    }

    function onOrderDrop(e, qIdx, targetPos) {
      e.preventDefault();
      const st = quizRuntimeState[qIdx];
      if (!st || st.dragFrom === null || st.dragFrom === targetPos) return;
      const item = st.currentOrder.splice(st.dragFrom, 1)[0];
      st.currentOrder.splice(targetPos, 0, item);
      st.dragFrom = null;
      rerenderOrderQuestion(qIdx);
    }

    function rerenderOrderQuestion(qIdx) {
      const qItem = resolveActiveQuizQuestionByIdx(qIdx);
      const host = document.getElementById(`qOrderHost_${qIdx}`);
      if (!qItem || !host) return;
      host.innerHTML = buildOrderingInnerHTML(qIdx, qItem);
    }

    function buildOrderingInnerHTML(qIdx, qItem) {
      const steps = qItem.orderSteps || [];
      const st = quizRuntimeState[qIdx] || { currentOrder: steps.map((_, i) => i) };
      return `
        <div class="space-y-2">
          ${st.currentOrder.map((origIdx, posIdx) => `
            <div draggable="true"
                 ondragstart="onOrderDragStart(${qIdx}, ${posIdx})"
                 ondragover="event.preventDefault()"
                 ondrop="onOrderDrop(event, ${qIdx}, ${posIdx})"
                 class="p-3 rounded-xl bg-white border border-slate-200 hover:border-[#1A64FF] shadow-2xs flex items-center justify-between gap-3 cursor-grab active:cursor-grabbing transition text-xs">
              <div class="flex items-center gap-2.5 min-w-0">
                <span class="text-slate-400 font-bold tracking-tighter select-none">⋮⋮</span>
                <span class="w-6 h-6 rounded-lg bg-[#0B0F17] text-white font-mono text-[11px] font-bold flex items-center justify-center shrink-0">${posIdx + 1}</span>
                <span class="font-semibold text-slate-800">${escapeQuizHtml(steps[origIdx] || '')}</span>
              </div>
              <div class="flex items-center gap-1 shrink-0">
                <button type="button" onclick="moveOrderItem(${qIdx}, ${posIdx}, -1)" ${posIdx === 0 ? 'disabled' : ''} class="w-7 h-7 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 disabled:opacity-30 cursor-pointer"><i class="fa-solid fa-chevron-up text-[10px]"></i></button>
                <button type="button" onclick="moveOrderItem(${qIdx}, ${posIdx}, 1)" ${posIdx === st.currentOrder.length - 1 ? 'disabled' : ''} class="w-7 h-7 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 disabled:opacity-30 cursor-pointer"><i class="fa-solid fa-chevron-down text-[10px]"></i></button>
              </div>
            </div>
          `).join('')}
        </div>
      `;
    }

    // Hotspot Interactive Pin Drop
    function clickQuizHotspot(e, qIdx) {
      const stage = document.getElementById(`qHotspotStage_${qIdx}`);
      const pin = document.getElementById(`qHotspotPin_${qIdx}`);
      if (!stage || !pin) return;
      const rect = stage.getBoundingClientRect();
      const xPct = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
      const yPct = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
      quizRuntimeState[qIdx] = { pinX: xPct, pinY: yPct };
      pin.style.left = `${xPct}%`;
      pin.style.top = `${yPct}%`;
      pin.classList.remove('hidden');
      pin.classList.add('flex');
    }

    // Universal File Upload Handler (Accepts ALL image & document formats, uploads to Supabase Storage `quiz-submissions`)
    async function uploadQuizFileToStorage(file, modId) {
      if (!file || typeof TRAINING_SUPABASE_URL === 'undefined' || typeof TRAINING_SUPABASE_KEY === 'undefined') return null;
      const ownerSlug = (currentUser && currentUser.email ? currentUser.email.toLowerCase() : 'anon').replace(/[^a-z0-9@._-]+/g, '_');
      const safeName = `${Date.now()}_${file.name.replace(/[^a-zA-Z0-9._-]+/g, '_')}`;
      const objectPath = `${ownerSlug}/${modId || 'MOD'}/${safeName}`;
      const uploadUrl = `${TRAINING_SUPABASE_URL}/storage/v1/object/quiz-submissions/${encodeURI(objectPath)}`;
      try {
        const res = await fetch(uploadUrl, {
          method: 'POST',
          headers: {
            'apikey': TRAINING_SUPABASE_KEY,
            'Authorization': 'Bearer ' + TRAINING_SUPABASE_KEY,
            'Content-Type': file.type || 'application/octet-stream',
            'x-upsert': 'true'
          },
          body: file
        });
        if (res.ok) {
          return `${TRAINING_SUPABASE_URL}/storage/v1/object/public/quiz-submissions/${encodeURI(objectPath)}`;
        }
      } catch (err) {
        console.warn('Storage upload fallback:', err);
      }
      return null;
    }

    async function handleQuizFileSelect(qIdx, inputEl, maxMb, maxFiles) {
      const files = Array.from(inputEl.files || []);
      if (!files.length) return;
      const st = quizRuntimeState[qIdx] || { files: [] };
      const limitMb = Math.max(50, Number(maxMb || 50));
      const modId = document.getElementById('selectQuizModule')?.value || 'MOD';

      for (const f of files) {
        if (st.files.length >= maxFiles) {
          showProAlert("Límite de Archivos", `Solo se permiten hasta ${maxFiles} archivo(s) en esta pregunta.`, false);
          break;
        }
        if (f.size > limitMb * 1024 * 1024) {
          showProAlert("Archivo Muy Pesado", `"${f.name}" supera el límite máximo de ${limitMb} MB.`, false);
          continue;
        }
        const entryObj = {
          name: f.name,
          sizeKb: Math.max(1, Math.round(f.size / 1024)),
          mimeType: f.type || 'application/octet-stream',
          isImage: String(f.type || '').startsWith('image/'),
          url: '',
          uploading: true
        };
        st.files.push(entryObj);
        quizRuntimeState[qIdx] = st;
        rerenderQuizFileList(qIdx);

        const publicUrl = await uploadQuizFileToStorage(f, modId);
        entryObj.url = publicUrl || '';
        entryObj.uploading = false;
        rerenderQuizFileList(qIdx);
      }
      inputEl.value = '';
    }

    function removeQuizUploadedFile(qIdx, fIdx) {
      const st = quizRuntimeState[qIdx];
      if (!st) return;
      st.files.splice(fIdx, 1);
      rerenderQuizFileList(qIdx);
    }

    function rerenderQuizFileList(qIdx) {
      const listEl = document.getElementById(`qFileList_${qIdx}`);
      if (!listEl) return;
      const files = (quizRuntimeState[qIdx]?.files) || [];
      listEl.innerHTML = files.map((f, idx) => `
        <div class="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between text-xs">
          <div class="flex items-center gap-2 min-w-0">
            <i class="fa-solid ${f.uploading ? 'fa-spinner fa-spin text-[#1A64FF]' : 'fa-file-circle-check text-emerald-600'}"></i>
            <span class="font-semibold text-slate-800 truncate">${escapeQuizHtml(f.name)}</span>
            <span class="font-mono text-[10.5px] text-slate-400 shrink-0">(${f.sizeKb} KB${f.uploading ? ' • Subiendo...' : ''})</span>
          </div>
          <button type="button" onclick="removeQuizUploadedFile(${qIdx}, ${idx})" class="text-rose-600 hover:underline font-bold text-xs cursor-pointer">Quitar</button>
        </div>
      `).join('');
    }

    function loadQuizByModule(modId) {
      if (quizActiveLock && !isReviewerFreeAccessUser() && currentSelectedModuleId && modId !== currentSelectedModuleId) {
        const sel = document.getElementById('selectQuizModule');
        if (sel) sel.value = currentSelectedModuleId;
        showProAlert("Evaluación en Curso", "Finaliza y envía el quiz actual antes de cambiar de módulo.", false);
        return;
      }
      const roleMods = currentUser ? getRoleModulesList(currentUser.role) : ALL_MODULES_MASTER;
      if (roleMods.length && !isModuleUnlockedForRole(modId, roleMods)) {
        const fallbackMod = roleMods.find(m => !ensureProgressEntry(m.id).quizCompleted && isModuleUnlockedForRole(m.id, roleMods)) || roleMods[0];
        currentSelectedModuleId = fallbackMod.id;
        const qSel = document.getElementById('selectQuizModule');
        if (qSel) qSel.value = fallbackMod.id;
        showProAlert("Módulo Bloqueado", `Debes completar y aprobar el módulo anterior antes de evaluar ${modId}.`, false);
        switchTab('modulos');
        return;
      }
      currentSelectedModuleId = modId;
      const qSel = document.getElementById('selectQuizModule');
      if (qSel && qSel.value !== modId) qSel.value = modId;
      const mod = ALL_MODULES_MASTER.find(m => m.id === modId) || ALL_MODULES_MASTER[0];
      const p = ensureProgressEntry(mod.id);
      const qConfig = quizzesBank[modId] || { hidden: false, minPass: 80, maxScore: 100, questions: [] };

      document.getElementById('quizStepTrackerBanner').innerHTML = renderStepTrackerHTML(mod.id, 3);
      document.getElementById('quizBadgeHeader').textContent = `Evaluación: ${mod.code}`;
      document.getElementById('quizTitleHeader').textContent = `Evaluación: ${mod.title}`;
      document.getElementById('quizMinPassBadge').textContent = `Mínimo ${qConfig.minPass || 80}% • Puntaje Máx. ${qConfig.maxScore || 100} pts • Intento Único`;

      const formEl = document.getElementById('quizForm');
      const container = document.getElementById('quizQuestionsContainer');
      const resBox = document.getElementById('quizResultBox');
      resBox.classList.add('hidden');

      // 0. Strict sequential chain lock: Step 1 (Manuales/Videos) AND Step 2 (Práctica) MUST be completed before Quiz!
      if (!isReviewerFreeAccessUser() && (!p.materialConfirmed || !p.practiceCompleted)) {
        quizActiveLock = false; { const _s = document.getElementById('selectQuizModule'); if (_s) _s.disabled = false; }
        formEl.classList.add('hidden');
        resBox.classList.remove('hidden');
        resBox.className = "p-8 text-center space-y-3 rounded-2xl border border-amber-200 bg-amber-50/60";
        resBox.innerHTML = `
          <div class="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 mx-auto flex items-center justify-center text-xl"><i class="fa-solid fa-lock"></i></div>
          <h4 class="text-base font-bold text-slate-900">Evaluación Bloqueada (${!p.materialConfirmed ? 'Completa el Paso 1' : 'Completa el Paso 2'})</h4>
          <p class="text-xs text-slate-600 max-w-md mx-auto">${!p.materialConfirmed ? `Primero revisa y confirma los videos y manuales de ${mod.code}.` : `Primero completa la Práctica Interactiva de ${mod.code} al 100% antes de presentar el quiz.`}</p>
          <button type="button" onclick="${!p.materialConfirmed ? `switchTab('modulos')` : `goToModulePractice('${mod.id}')`}" class="px-5 py-2.5 rounded-xl bg-[#0B0F17] hover:bg-[#1A64FF] text-white text-xs font-bold cursor-pointer">
            ${!p.materialConfirmed ? 'Ir al Paso 1 (Videos y Manuales)' : 'Ir al Paso 2 (Práctica)'}
          </button>
        `;
        return;
      }

      // 2. Already submitted (no retries allowed regardless of score, except Admin Reviewer Sandbox!)
      if (!isReviewerFreeAccessUser() && p.score !== null) {
        quizActiveLock = false; { const _s = document.getElementById('selectQuizModule'); if (_s) _s.disabled = false; }
        formEl.classList.add('hidden');
        resBox.classList.remove('hidden');
        const passed = p.score >= (qConfig.minPass || 80);
        resBox.className = passed
          ? "p-8 rounded-2xl border border-emerald-200 bg-emerald-50/60 text-center space-y-4"
          : "p-8 rounded-2xl border border-amber-200 bg-amber-50/60 text-center space-y-4";
        resBox.innerHTML = `
          <div class="w-14 h-14 rounded-2xl ${passed ? 'bg-[#10B981]' : 'bg-amber-500'} text-white mx-auto flex items-center justify-center text-2xl shadow-sm">
            <i class="fa-solid ${passed ? 'fa-award' : 'fa-clipboard-check'}"></i>
          </div>
          <div class="space-y-1">
            <span class="px-3 py-1 rounded-full text-[11px] font-bold uppercase bg-white text-slate-800 border border-slate-200">Calificación Registrada: ${p.score}% (Intento Único)</span>
            <h4 class="text-lg font-extrabold text-slate-900 pt-1">${passed ? `¡Evaluación de ${mod.code} Aprobada!` : `Evaluación de ${mod.code} Registrada`}</h4>
            <p class="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
              Tu respuesta quedó registrada definitivamente en tu historial académico (sin reintentos).
              ${p.pendingManualReview ? '<br><strong class="text-amber-700">Nota:</strong> Incluye preguntas abiertas o archivos marcados como "Pendiente de revisión manual".' : ''}
            </p>
          </div>
          <div class="pt-1 flex justify-center gap-3">
            <button type="button" onclick="continueWhereLeftOff()" class="px-5 py-2.5 rounded-xl bg-[#0B0F17] hover:bg-[#1A64FF] text-white font-bold text-xs cursor-pointer">Continuar Siguiente Paso →</button>
          </div>
        `;
        return;
      }

      formEl.classList.remove('hidden');

      if (!isReviewerFreeAccessUser() && !p.practiceCompleted) {
        quizActiveLock = false; { const _s = document.getElementById('selectQuizModule'); if (_s) _s.disabled = false; }
        document.getElementById('btnSubmitQuiz').disabled = true;
        container.innerHTML = `<div class="p-6 rounded-xl bg-slate-50 border border-slate-200 text-center text-xs text-slate-500">Completa primero la Práctica al 100% para desbloquear este Quiz.</div>`;
        return;
      }

      const freeAdminQuiz = isReviewerFreeAccessUser();
      quizActiveLock = !freeAdminQuiz;
      resetQuizExitMonitor();
      const selModEl = document.getElementById('selectQuizModule');
      if (selModEl) selModEl.disabled = !freeAdminQuiz;
      document.getElementById('btnSubmitQuiz').disabled = false;
      const questions = qConfig.questions || [];
      initQuizRuntimeForModule(modId, questions);

      container.innerHTML = buildQuizQuestionsListHTML(questions);
    }

    function buildQuizQuestionsListHTML(questions) {
      return questions.map((qItem, idx) => {
        const t = qItem.type || 'mcq';
        const isReq = qItem.required !== false;
        const qPtsShow = (qItem.points !== undefined && qItem.points !== '') ? Number(qItem.points) : 0;
        const ptsBadge = `<span class="inline-flex items-center gap-1.5 ml-auto shrink-0">${isReq ? '<span title="Obligatoria" class="text-xs font-extrabold px-2 py-0.5 rounded bg-rose-50 text-rose-600 border border-rose-200 leading-none">*</span>' : ''}<span class="font-mono text-[10.5px] font-bold px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700">${qPtsShow} pts</span></span>`;

        // 1. RESPUESTA CORTA
        if (t === 'short') {
          const maxC = Number(qItem.maxChars || 120);
          return `
            <div class="p-5 rounded-2xl bg-slate-50/70 border border-slate-200 space-y-3">
              <div class="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-2">
                <span class="font-mono text-xs px-2 py-0.5 rounded bg-slate-900 text-white shrink-0">${idx + 1}</span>${qItem._sourceModCode ? `<span class="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 text-[#1A64FF] border border-blue-200 shrink-0">${escapeQuizHtml(qItem._sourceModCode)}</span>` : ""}
                <span style="font-family:'${escapeQuizHtml(qItem.fontFamily || 'Plus Jakarta Sans')}', sans-serif; font-size:${escapeQuizHtml(qItem.fontSize || '14px')}; text-align:${escapeQuizHtml(qItem.textAlign || 'left')}; line-height:${escapeQuizHtml(qItem.lineHeight || '1.5')}; display:block; width:100%;">${sanitizeRichQuizHtml(qItem.q)}</span>
                ${ptsBadge}
              </div>
              <div class="space-y-1">
                <input type="text" id="qShortInp_${idx}" maxlength="${maxC}"
                       oninput="document.getElementById('qShortCnt_${idx}').textContent = this.value.length + ' / ${maxC}'"
                       placeholder="${escapeQuizHtml(qItem.placeholderText || 'Escribe tu respuesta breve...')}"
                       class="pro-input w-full px-3.5 py-2.5 text-xs sm:text-sm font-medium">
                <div class="flex justify-end"><span id="qShortCnt_${idx}" class="font-mono text-[10.5px] text-slate-400">0 / ${maxC}</span></div>
              </div>
            </div>
          `;
        }

        // 2. PÁRRAFO
        if (t === 'paragraph') {
          return `
            <div class="p-5 rounded-2xl bg-slate-50/70 border border-slate-200 space-y-3">
              <div class="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-2">
                <span class="font-mono text-xs px-2 py-0.5 rounded bg-slate-900 text-white shrink-0">${idx + 1}</span>${qItem._sourceModCode ? `<span class="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 text-[#1A64FF] border border-blue-200 shrink-0">${escapeQuizHtml(qItem._sourceModCode)}</span>` : ""}
                <span style="font-family:'${escapeQuizHtml(qItem.fontFamily || 'Plus Jakarta Sans')}', sans-serif; font-size:${escapeQuizHtml(qItem.fontSize || '14px')}; text-align:${escapeQuizHtml(qItem.textAlign || 'left')}; line-height:${escapeQuizHtml(qItem.lineHeight || '1.5')}; display:block; width:100%;">${sanitizeRichQuizHtml(qItem.q)}</span>
                <span class="px-2 py-0.5 rounded bg-amber-50 border border-amber-200 text-amber-800 text-[10px] font-bold shrink-0">Revisión manual</span>
                ${ptsBadge}
              </div>
              <div class="space-y-1">
                <textarea id="qParaInp_${idx}" rows="4"
                          oninput="const w=this.value.trim()?this.value.trim().split(/\s+/).length:0; document.getElementById('qParaCnt_${idx}').textContent = w + ' palabras · ' + this.value.length + ' caracteres';"
                          placeholder="Redacta tu respuesta detallada..."
                          class="pro-input w-full px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed"></textarea>
                <div class="flex justify-end"><span id="qParaCnt_${idx}" class="font-mono text-[10.5px] text-slate-400">0 palabras · 0 caracteres</span></div>
              </div>
            </div>
          `;
        }

        // 3. CASILLAS DE VERIFICACIÓN (CHECKBOXES)
        if (t === 'checkboxes') {
          const opts = qItem.options || [];
          return `
            <div class="p-5 rounded-2xl bg-slate-50/70 border border-slate-200 space-y-3">
              <div class="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-2">
                <span class="font-mono text-xs px-2 py-0.5 rounded bg-slate-900 text-white shrink-0">${idx + 1}</span>${qItem._sourceModCode ? `<span class="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 text-[#1A64FF] border border-blue-200 shrink-0">${escapeQuizHtml(qItem._sourceModCode)}</span>` : ""}
                <span style="font-family:'${escapeQuizHtml(qItem.fontFamily || 'Plus Jakarta Sans')}', sans-serif; font-size:${escapeQuizHtml(qItem.fontSize || '14px')}; text-align:${escapeQuizHtml(qItem.textAlign || 'left')}; line-height:${escapeQuizHtml(qItem.lineHeight || '1.5')}; display:block; width:100%;">${sanitizeRichQuizHtml(qItem.q)}</span>
                ${ptsBadge}
              </div>
              <div class="text-[11px] font-semibold text-[#1A64FF]">Selecciona todas las opciones que apliquen:</div>
              <div class="space-y-2">
                ${opts.map((opt, oIdx) => `
                  <label class="flex items-center gap-3 p-3 rounded-xl bg-white border border-slate-200 hover:border-[#1A64FF] text-xs cursor-pointer transition">
                    <input type="checkbox" name="q_chk_${idx}" value="${oIdx}" class="w-4 h-4 accent-[#1A64FF] rounded cursor-pointer">
                    <span class="text-slate-800 font-medium">${escapeQuizHtml(opt)}</span>
                  </label>
                `).join('')}
              </div>
            </div>
          `;
        }

        // 4. DESPLEGABLE (DROPDOWN)
        if (t === 'dropdown') {
          const opts = qItem.options || [];
          return `
            <div class="p-5 rounded-2xl bg-slate-50/70 border border-slate-200 space-y-3">
              <div class="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-2">
                <span class="font-mono text-xs px-2 py-0.5 rounded bg-slate-900 text-white shrink-0">${idx + 1}</span>${qItem._sourceModCode ? `<span class="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 text-[#1A64FF] border border-blue-200 shrink-0">${escapeQuizHtml(qItem._sourceModCode)}</span>` : ""}
                <span style="font-family:'${escapeQuizHtml(qItem.fontFamily || 'Plus Jakarta Sans')}', sans-serif; font-size:${escapeQuizHtml(qItem.fontSize || '14px')}; text-align:${escapeQuizHtml(qItem.textAlign || 'left')}; line-height:${escapeQuizHtml(qItem.lineHeight || '1.5')}; display:block; width:100%;">${sanitizeRichQuizHtml(qItem.q)}</span>
                ${ptsBadge}
              </div>
              <select id="qDropSel_${idx}" class="pro-input w-full px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-slate-800">
                <option value="">Selecciona una alternativa...</option>
                ${opts.map((opt, oIdx) => `<option value="${oIdx}">${escapeQuizHtml(opt)}</option>`).join('')}
              </select>
            </div>
          `;
        }

        // 5. ESCALA LINEAL
        if (t === 'linear_scale') {
          const sMin = Number(qItem.scaleMin ?? 1);
          const sMax = Number(qItem.scaleMax ?? 5);
          const nums = [];
          for (let n = sMin; n <= sMax; n++) nums.push(n);
          return `
            <div class="p-5 rounded-2xl bg-slate-50/70 border border-slate-200 space-y-4">
              <div class="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-2">
                <span class="font-mono text-xs px-2 py-0.5 rounded bg-slate-900 text-white shrink-0">${idx + 1}</span>${qItem._sourceModCode ? `<span class="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 text-[#1A64FF] border border-blue-200 shrink-0">${escapeQuizHtml(qItem._sourceModCode)}</span>` : ""}
                <span style="font-family:'${escapeQuizHtml(qItem.fontFamily || 'Plus Jakarta Sans')}', sans-serif; font-size:${escapeQuizHtml(qItem.fontSize || '14px')}; text-align:${escapeQuizHtml(qItem.textAlign || 'left')}; line-height:${escapeQuizHtml(qItem.lineHeight || '1.5')}; display:block; width:100%;">${sanitizeRichQuizHtml(qItem.q)}</span>
                ${ptsBadge}
              </div>
              <div class="p-4 rounded-xl bg-white border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span class="text-xs font-semibold text-slate-500 text-center sm:text-left">${escapeQuizHtml(qItem.minLabel || 'Mínimo')}</span>
                <div class="flex flex-wrap items-center justify-center gap-2.5">
                  ${nums.map(n => `
                    <button type="button" id="qScaleBtn_${idx}_${n}" data-val="${n}" onclick="selectQuizScale(${idx}, ${n})"
                            class="w-10 h-10 rounded-full bg-white border-2 border-slate-300 hover:border-[#1A64FF] text-slate-700 font-mono text-xs font-bold transition cursor-pointer">
                      ${n}
                    </button>
                  `).join('')}
                </div>
                <span class="text-xs font-semibold text-slate-500 text-center sm:text-right">${escapeQuizHtml(qItem.maxLabel || 'Máximo')}</span>
              </div>
            </div>
          `;
        }

        // 6. CUADRÍCULA DE VARIAS OPCIONES & CUADRÍCULA DE CASILLAS
        if (t === 'grid_radio' || t === 'grid_checkbox') {
          const rows = qItem.gridRows || [];
          const cols = qItem.gridCols || [];
          const inpType = t === 'grid_radio' ? 'radio' : 'checkbox';
          return `
            <div class="p-5 rounded-2xl bg-slate-50/70 border border-slate-200 space-y-3">
              <div class="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-2">
                <span class="font-mono text-xs px-2 py-0.5 rounded bg-slate-900 text-white shrink-0">${idx + 1}</span>${qItem._sourceModCode ? `<span class="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 text-[#1A64FF] border border-blue-200 shrink-0">${escapeQuizHtml(qItem._sourceModCode)}</span>` : ""}
                <span style="font-family:'${escapeQuizHtml(qItem.fontFamily || 'Plus Jakarta Sans')}', sans-serif; font-size:${escapeQuizHtml(qItem.fontSize || '14px')}; text-align:${escapeQuizHtml(qItem.textAlign || 'left')}; line-height:${escapeQuizHtml(qItem.lineHeight || '1.5')}; display:block; width:100%;">${sanitizeRichQuizHtml(qItem.q)}</span>
                ${ptsBadge}
              </div>
              <div class="bg-white rounded-xl border border-slate-200 overflow-x-auto">
                <table class="w-full text-xs">
                  <thead class="bg-slate-50 border-b border-slate-200 text-slate-700">
                    <tr>
                      <th class="px-4 py-2.5 text-left font-bold">Criterio</th>
                      ${cols.map(c => `<th class="px-3 py-2.5 text-center font-bold">${escapeQuizHtml(c)}</th>`).join('')}
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100">
                    ${rows.map((r, rIdx) => `
                      <tr class="hover:bg-slate-50/70">
                        <td class="px-4 py-3 font-semibold text-slate-800">${escapeQuizHtml(r)}</td>
                        ${cols.map((_, cIdx) => `
                          <td class="px-3 py-3 text-center">
                            <input type="${inpType}" name="q_grid_${idx}_${rIdx}" value="${cIdx}" class="w-4 h-4 accent-[#1A64FF] cursor-pointer">
                          </td>
                        `).join('')}
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          `;
        }

        // 7. SUBIR ARCHIVOS (TODOS LOS FORMATOS DE IMÁGENES Y ARCHIVOS PERMITIDOS)
        if (t === 'file_upload') {
          const maxMb = Math.max(50, Number(qItem.maxSizeMb || 50));
          const maxF = Number(qItem.maxFiles || 5);
          const isAutoFile = (qItem.fileGradingMode || 'auto') === 'auto';
          return `
            <div class="p-5 rounded-2xl bg-slate-50/70 border border-slate-200 space-y-3">
              <div class="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-2">
                <span class="font-mono text-xs px-2 py-0.5 rounded bg-slate-900 text-white shrink-0">${idx + 1}</span>${qItem._sourceModCode ? `<span class="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 text-[#1A64FF] border border-blue-200 shrink-0">${escapeQuizHtml(qItem._sourceModCode)}</span>` : ""}
                <span style="font-family:'${escapeQuizHtml(qItem.fontFamily || 'Plus Jakarta Sans')}', sans-serif; font-size:${escapeQuizHtml(qItem.fontSize || '14px')}; text-align:${escapeQuizHtml(qItem.textAlign || 'left')}; line-height:${escapeQuizHtml(qItem.lineHeight || '1.5')}; display:block; width:100%;">${sanitizeRichQuizHtml(qItem.q)}</span>
                <span class="px-2 py-0.5 rounded ${isAutoFile ? 'bg-emerald-50 border border-emerald-200 text-emerald-800' : 'bg-amber-50 border border-amber-200 text-amber-800'} text-[10px] font-bold shrink-0">${isAutoFile ? 'Automática' : 'Revisión manual'}</span>
                ${ptsBadge}
              </div>
              <div class="text-[11px] font-mono text-slate-500">Todos los formatos de imagen y archivo permitidos • Máx. ${maxMb} MB • Hasta ${maxF} archivo(s)</div>
              <label onmousedown="armQuizFilePickerGrace()" onclick="armQuizFilePickerGrace()" class="p-6 rounded-2xl border-2 border-dashed border-slate-300 hover:border-[#1A64FF] bg-white flex flex-col items-center justify-center text-center gap-2 cursor-pointer transition">
                <i class="fa-solid fa-cloud-arrow-up text-2xl text-[#1A64FF]"></i>
                <span class="text-xs font-bold text-slate-800">Haz clic para seleccionar cualquier imagen o archivo desde tu equipo</span>
                <span class="text-[11px] text-slate-400">Sin restricción de extensión (JPG, PNG, WebP, HEIC, PDF, Word, Excel, ZIP, etc.)</span>
                <input type="file" multiple onfocus="armQuizFilePickerGrace()" onclick="armQuizFilePickerGrace()" onchange="disarmQuizFilePickerGraceSoon(); handleQuizFileSelect(${idx}, this, ${maxMb}, ${maxF})" class="hidden">
              </label>
              <div id="qFileList_${idx}" class="space-y-1.5"></div>
            </div>
          `;
        }

        // 8. FECHA Y HORA
        if (t === 'date_time') {
          const dtMode = qItem.dateTimeMode || 'datetime';
          return `
            <div class="p-5 rounded-2xl bg-slate-50/70 border border-slate-200 space-y-3">
              <div class="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-2">
                <span class="font-mono text-xs px-2 py-0.5 rounded bg-slate-900 text-white shrink-0">${idx + 1}</span>${qItem._sourceModCode ? `<span class="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 text-[#1A64FF] border border-blue-200 shrink-0">${escapeQuizHtml(qItem._sourceModCode)}</span>` : ""}
                <span style="font-family:'${escapeQuizHtml(qItem.fontFamily || 'Plus Jakarta Sans')}', sans-serif; font-size:${escapeQuizHtml(qItem.fontSize || '14px')}; text-align:${escapeQuizHtml(qItem.textAlign || 'left')}; line-height:${escapeQuizHtml(qItem.lineHeight || '1.5')}; display:block; width:100%;">${sanitizeRichQuizHtml(qItem.q)}</span>
                ${ptsBadge}
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-md">
                ${dtMode !== 'time' ? `
                  <div>
                    <label class="block text-[11px] font-bold text-slate-600 mb-1">Fecha (AAAA/MM/DD)</label>
                    <input type="date" id="qDateInp_${idx}" class="pro-input w-full px-3.5 py-2 text-xs font-semibold">
                  </div>
                ` : ''}
                ${dtMode !== 'date' ? `
                  <div>
                    <label class="block text-[11px] font-bold text-slate-600 mb-1">Hora (HH:MM)</label>
                    <input type="time" id="qTimeInp_${idx}" class="pro-input w-full px-3.5 py-2 text-xs font-semibold">
                  </div>
                ` : ''}
              </div>
            </div>
          `;
        }

        // 9. VERDADERO / FALSO (TARJETAS HORIZONTALES LADO A LADO)
        if (t === 'tf') {
          return `
            <div class="p-5 rounded-2xl bg-slate-50/70 border border-slate-200 space-y-3">
              <div class="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-2">
                <span class="font-mono text-xs px-2 py-0.5 rounded bg-slate-900 text-white shrink-0">${idx + 1}</span>${qItem._sourceModCode ? `<span class="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 text-[#1A64FF] border border-blue-200 shrink-0">${escapeQuizHtml(qItem._sourceModCode)}</span>` : ""}
                <span style="font-family:'${escapeQuizHtml(qItem.fontFamily || 'Plus Jakarta Sans')}', sans-serif; font-size:${escapeQuizHtml(qItem.fontSize || '14px')}; text-align:${escapeQuizHtml(qItem.textAlign || 'left')}; line-height:${escapeQuizHtml(qItem.lineHeight || '1.5')}; display:block; width:100%;">${sanitizeRichQuizHtml(qItem.q)}</span>
                ${ptsBadge}
              </div>
              <div class="grid grid-cols-2 gap-3">
                <button type="button" id="qTfBtn_${idx}_true" onclick="selectQuizTf(${idx}, true)"
                        class="py-3.5 px-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition cursor-pointer">
                  <i class="fa-solid fa-circle-check"></i><span>Verdadero</span>
                </button>
                <button type="button" id="qTfBtn_${idx}_false" onclick="selectQuizTf(${idx}, false)"
                        class="py-3.5 px-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition cursor-pointer">
                  <i class="fa-solid fa-circle-xmark"></i><span>Falso</span>
                </button>
              </div>
            </div>
          `;
        }

        // 10. EMPAREJAMIENTO (DOS COLUMNAS CON ANCLAJES Y LÍNEAS CONECTORAS)
        if (t === 'match') {
          return `
            <div class="p-5 rounded-2xl bg-slate-50/70 border border-slate-200 space-y-3">
              <div class="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-2">
                <span class="font-mono text-xs px-2 py-0.5 rounded bg-slate-900 text-white shrink-0">${idx + 1}</span>${qItem._sourceModCode ? `<span class="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 text-[#1A64FF] border border-blue-200 shrink-0">${escapeQuizHtml(qItem._sourceModCode)}</span>` : ""}
                <span style="font-family:'${escapeQuizHtml(qItem.fontFamily || 'Plus Jakarta Sans')}', sans-serif; font-size:${escapeQuizHtml(qItem.fontSize || '14px')}; text-align:${escapeQuizHtml(qItem.textAlign || 'left')}; line-height:${escapeQuizHtml(qItem.lineHeight || '1.5')}; display:block; width:100%;">${sanitizeRichQuizHtml(qItem.q)}</span>
                ${ptsBadge}
              </div>
              <div class="text-[11px] text-slate-500">Haz clic en un concepto de la izquierda y luego en su pareja de la derecha para trazar el enlace (clic sobre una tarjeta enlazada para desconectar).</div>
              <div id="qMatchHost_${idx}">${buildMatchInnerHTML(idx, qItem)}</div>
            </div>
          `;
        }

        // 11. ORDENAMIENTO / SECUENCIA (TARJETAS ARRASTRABLES + FLECHAS)
        if (t === 'ordering') {
          return `
            <div class="p-5 rounded-2xl bg-slate-50/70 border border-slate-200 space-y-3">
              <div class="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-2">
                <span class="font-mono text-xs px-2 py-0.5 rounded bg-slate-900 text-white shrink-0">${idx + 1}</span>${qItem._sourceModCode ? `<span class="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 text-[#1A64FF] border border-blue-200 shrink-0">${escapeQuizHtml(qItem._sourceModCode)}</span>` : ""}
                <span style="font-family:'${escapeQuizHtml(qItem.fontFamily || 'Plus Jakarta Sans')}', sans-serif; font-size:${escapeQuizHtml(qItem.fontSize || '14px')}; text-align:${escapeQuizHtml(qItem.textAlign || 'left')}; line-height:${escapeQuizHtml(qItem.lineHeight || '1.5')}; display:block; width:100%;">${sanitizeRichQuizHtml(qItem.q)}</span>
                ${ptsBadge}
              </div>
              <div class="text-[11px] text-slate-500">Arrastra las tarjetas hacia arriba o abajo (o usa las flechas) para ordenarlas en la secuencia correcta:</div>
              <div id="qOrderHost_${idx}">${buildOrderingInnerHTML(idx, qItem)}</div>
            </div>
          `;
        }

        // 12. RELLENAR ESPACIOS EN BLANCO (CLOZE - INPUTS O DESPLEGABLES EN LÍNEA)
        if (t === 'cloze') {
          const tpl = qItem.clozeTemplate || '';
          let blankCounter = 0;
          const renderedSentence = escapeQuizHtml(tpl).replace(/\[([^\]]+)\]/g, (_, inner) => {
            const bIdx = blankCounter++;
            if (inner.includes('|')) {
              const rawChoices = inner.split('|').map(s => s.replace(/\*$/, '').trim());
              return `<select data-qidx="${idx}" data-bidx="${bIdx}" class="q-cloze-inp inline-block mx-1 px-2.5 py-1 rounded-lg border border-[#1A64FF] bg-white text-xs font-bold text-slate-900"><option value="">Seleccionar...</option>${rawChoices.map(c => `<option value="${escapeQuizHtml(c)}">${escapeQuizHtml(c)}</option>`).join('')}</select>`;
            }
            return `<input type="text" data-qidx="${idx}" data-bidx="${bIdx}" placeholder="Completa..." class="q-cloze-inp inline-block mx-1 px-2.5 py-1 w-36 rounded-lg border-b-2 border-[#1A64FF] bg-white text-xs font-bold text-slate-900 text-center focus:outline-none">`;
          });
          return `
            <div class="p-5 rounded-2xl bg-slate-50/70 border border-slate-200 space-y-3">
              <div class="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-2">
                <span class="font-mono text-xs px-2 py-0.5 rounded bg-slate-900 text-white shrink-0">${idx + 1}</span>${qItem._sourceModCode ? `<span class="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 text-[#1A64FF] border border-blue-200 shrink-0">${escapeQuizHtml(qItem._sourceModCode)}</span>` : ""}
                <span style="font-family:'${escapeQuizHtml(qItem.fontFamily || 'Plus Jakarta Sans')}', sans-serif; font-size:${escapeQuizHtml(qItem.fontSize || '14px')}; text-align:${escapeQuizHtml(qItem.textAlign || 'left')}; line-height:${escapeQuizHtml(qItem.lineHeight || '1.5')}; display:block; width:100%;">${sanitizeRichQuizHtml(qItem.q)}</span>
                ${ptsBadge}
              </div>
              <div class="p-4 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm text-slate-800 leading-loose">
                ${renderedSentence}
              </div>
            </div>
          `;
        }

        // 13. ZONAS ACTIVAS (HOTSPOT INTERACTIVO CON PIN PULSANTE)
        if (t === 'hotspot') {
          return `
            <div class="p-5 rounded-2xl bg-slate-50/70 border border-slate-200 space-y-3">
              <div class="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-2">
                <span class="font-mono text-xs px-2 py-0.5 rounded bg-slate-900 text-white shrink-0">${idx + 1}</span>${qItem._sourceModCode ? `<span class="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 text-[#1A64FF] border border-blue-200 shrink-0">${escapeQuizHtml(qItem._sourceModCode)}</span>` : ""}
                <span style="font-family:'${escapeQuizHtml(qItem.fontFamily || 'Plus Jakarta Sans')}', sans-serif; font-size:${escapeQuizHtml(qItem.fontSize || '14px')}; text-align:${escapeQuizHtml(qItem.textAlign || 'left')}; line-height:${escapeQuizHtml(qItem.lineHeight || '1.5')}; display:block; width:100%;">${sanitizeRichQuizHtml(qItem.q)}</span>
                ${ptsBadge}
              </div>
              <div class="text-[11px] text-slate-500">Haz clic directamente sobre el área de la imagen donde se encuentra la respuesta:</div>
              ${qItem.hotspotImg ? `
                <div id="qHotspotStage_${idx}" onclick="clickQuizHotspot(event, ${idx})"
                     class="relative w-full rounded-2xl overflow-hidden border-2 border-slate-300 bg-slate-900 cursor-crosshair select-none shadow-sm">
                  <img src="${qItem.hotspotImg}" alt="Hotspot" draggable="false" class="w-full h-auto block pointer-events-none">
                  <div id="qHotspotPin_${idx}" class="hidden absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#1A64FF]/30 border-2 border-white shadow-xl items-center justify-center pointer-events-none">
                    <span class="w-3 h-3 rounded-full bg-[#1A64FF] animate-ping absolute"></span>
                    <span class="w-3 h-3 rounded-full bg-[#1A64FF] relative"></span>
                  </div>
                </div>
              ` : `
                <div class="p-6 rounded-xl bg-white border border-slate-200 text-center text-xs text-slate-400">Imagen interactiva no configurada por el administrador.</div>
              `}
            </div>
          `;
        }

        // 14. OPCIÓN MÚLTIPLE (RADIO BUTTONS EXCLUYENTES)
        return `
          <div class="p-5 rounded-2xl bg-slate-50/70 border border-slate-200 space-y-3">
            <div class="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-2">
              <span class="font-mono text-xs px-2 py-0.5 rounded bg-slate-900 text-white shrink-0">${idx + 1}</span>${qItem._sourceModCode ? `<span class="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 text-[#1A64FF] border border-blue-200 shrink-0">${escapeQuizHtml(qItem._sourceModCode)}</span>` : ""}
              <span style="font-family:'${escapeQuizHtml(qItem.fontFamily || 'Plus Jakarta Sans')}', sans-serif; font-size:${escapeQuizHtml(qItem.fontSize || '14px')}; text-align:${escapeQuizHtml(qItem.textAlign || 'left')}; line-height:${escapeQuizHtml(qItem.lineHeight || '1.5')}; display:block; width:100%;">${sanitizeRichQuizHtml(qItem.q)}</span>
              ${ptsBadge}
            </div>
            <div class="space-y-2">
              ${(qItem.options || []).map((opt, oIdx) => `
                <label onclick="const r=this.querySelector('input[type=radio]'); if(r){r.checked=true;} this.parentElement.querySelectorAll('label').forEach(l=>{l.classList.remove('border-[#1A64FF]','bg-blue-50/70'); l.classList.add('border-slate-200','bg-white');}); this.classList.remove('border-slate-200','bg-white'); this.classList.add('border-[#1A64FF]','bg-blue-50/70');"
                       class="flex items-center gap-3 p-3 rounded-xl bg-white border border-slate-200 hover:border-[#1A64FF] text-xs cursor-pointer transition select-none">
                  <input type="radio" name="q_${idx}" value="${oIdx}" class="w-4 h-4 accent-[#1A64FF] cursor-pointer shrink-0">
                  <span class="text-slate-800 font-medium">${escapeQuizHtml(opt)}</span>
                </label>
              `).join('')}
            </div>
          </div>
        `;

      }).join('');
    }

    function evaluateQuizAnswersFromDOM(questions) {
      let earnedPts = 0;
      let totalAutoPts = 0;
      let hasManualReviewItems = false;
      const attemptAnswers = [];
      // Validate completeness (only for required questions) and compute 100% ALL-OR-NOTHING exact score
      for (let idx = 0; idx < questions.length; idx++) {
        const qItem = questions[idx];
        const t = qItem.type || 'mcq';
        const isReq = qItem.required !== false;
        const qPts = (qItem.points !== undefined && qItem.points !== '') ? Number(qItem.points) : 0;
        const cleanPrompt = String(qItem.q || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

        if (t === 'short') {
          const val = document.getElementById(`qShortInp_${idx}`)?.value || '';
          const acceptedList = String(qItem.expectedAnswer || '').split(',').map(s => s.trim()).filter(Boolean);
          if (!val.trim()) {
            if (isReq) { showProAlert("Respuesta Incompleta", `Completa la pregunta #${idx + 1} antes de enviar.`, false); return null; }
            totalAutoPts += qPts;
            attemptAnswers.push({ q: cleanPrompt, type: t, userAnswer: '(Sin responder)', correctAnswer: acceptedList.join(' / '), isCorrect: false, earnedPts: 0, maxPts: qPts });
            continue;
          }
          totalAutoPts += qPts;
          const acceptedNorm = acceptedList.map(s => normalizeQuizText(s));
          const isOk = acceptedNorm.includes(normalizeQuizText(val));
          if (isOk) earnedPts += qPts;
          attemptAnswers.push({ q: cleanPrompt, type: t, userAnswer: val.trim(), correctAnswer: acceptedList.join(' / '), isCorrect: isOk, earnedPts: isOk ? qPts : 0, maxPts: qPts });

        } else if (t === 'paragraph') {
          const val = document.getElementById(`qParaInp_${idx}`)?.value || '';
          if (!val.trim()) {
            if (isReq) { showProAlert("Respuesta Incompleta", `Redacta tu respuesta en la pregunta #${idx + 1} antes de enviar.`, false); return null; }
            attemptAnswers.push({ q: cleanPrompt, type: t, userAnswer: '(Sin responder)', correctAnswer: qItem.expectedAnswer || 'Revisión manual', isCorrect: true, earnedPts: 0, maxPts: qPts });
            continue;
          }
          hasManualReviewItems = true;
          attemptAnswers.push({ q: cleanPrompt, type: t, userAnswer: val.trim(), correctAnswer: qItem.expectedAnswer || 'Revisión manual', isCorrect: true, earnedPts: 0, maxPts: qPts });

        } else if (t === 'checkboxes') {
          const opts = qItem.options || [];
          const checked = Array.from(document.querySelectorAll(`input[name="q_chk_${idx}"]:checked`)).map(el => Number(el.value));
          const correctSet = Array.isArray(qItem.correctMultiple) ? qItem.correctMultiple.map(Number) : [0];
          const corrText = correctSet.map(i => opts[i] || `Opción ${i + 1}`).join(' | ');
          if (!checked.length) {
            if (isReq) { showProAlert("Respuesta Incompleta", `Selecciona al menos una casilla en la pregunta #${idx + 1}.`, false); return null; }
            totalAutoPts += qPts;
            attemptAnswers.push({ q: cleanPrompt, type: t, userAnswer: '(Sin responder)', correctAnswer: corrText, isCorrect: false, earnedPts: 0, maxPts: qPts });
            continue;
          }
          totalAutoPts += qPts;
          const hits = checked.filter(v => correctSet.includes(v)).length;
          const wrong = checked.filter(v => !correctSet.includes(v)).length;
          const isOk = (hits === correctSet.length && wrong === 0);
          if (isOk) earnedPts += qPts;
          const userText = checked.map(i => opts[i] || `Opción ${i + 1}`).join(' | ');
          attemptAnswers.push({ q: cleanPrompt, type: t, userAnswer: userText, correctAnswer: corrText, isCorrect: isOk, earnedPts: isOk ? qPts : 0, maxPts: qPts });

        } else if (t === 'dropdown') {
          const opts = qItem.options || [];
          const val = document.getElementById(`qDropSel_${idx}`)?.value;
          const corrIdx = Number(qItem.correct);
          const corrText = opts[corrIdx] || `Opción ${corrIdx + 1}`;
          if (val === undefined || val === '') {
            if (isReq) { showProAlert("Respuesta Incompleta", `Elige una opción del desplegable en la pregunta #${idx + 1}.`, false); return null; }
            totalAutoPts += qPts;
            attemptAnswers.push({ q: cleanPrompt, type: t, userAnswer: '(Sin responder)', correctAnswer: corrText, isCorrect: false, earnedPts: 0, maxPts: qPts });
            continue;
          }
          totalAutoPts += qPts;
          const isOk = (Number(val) === corrIdx);
          if (isOk) earnedPts += qPts;
          attemptAnswers.push({ q: cleanPrompt, type: t, userAnswer: opts[Number(val)] || val, correctAnswer: corrText, isCorrect: isOk, earnedPts: isOk ? qPts : 0, maxPts: qPts });

        } else if (t === 'linear_scale') {
          const selVal = quizRuntimeState[idx]?.selectedVal;
          const expVal = Number(qItem.scaleCorrect ?? qItem.scaleMax ?? 5);
          if (selVal === null || selVal === undefined) {
            if (isReq) { showProAlert("Respuesta Incompleta", `Selecciona un valor en la escala lineal de la pregunta #${idx + 1}.`, false); return null; }
            totalAutoPts += qPts;
            attemptAnswers.push({ q: cleanPrompt, type: t, userAnswer: '(Sin responder)', correctAnswer: String(expVal), isCorrect: false, earnedPts: 0, maxPts: qPts });
            continue;
          }
          totalAutoPts += qPts;
          const isOk = (Number(selVal) === expVal);
          if (isOk) earnedPts += qPts;
          attemptAnswers.push({ q: cleanPrompt, type: t, userAnswer: String(selVal), correctAnswer: String(expVal), isCorrect: isOk, earnedPts: isOk ? qPts : 0, maxPts: qPts });

        } else if (t === 'grid_radio' || t === 'grid_checkbox') {
          const rows = qItem.gridRows || [];
          const cols = qItem.gridCols || [];
          const gAns = qItem.gridAnswers || {};
          totalAutoPts += qPts;
          let allRowsExact = rows.length > 0;
          let anyMissing = false;
          const userGridSummary = [];
          const corrGridSummary = [];

          for (let rIdx = 0; rIdx < rows.length; rIdx++) {
            const picked = Array.from(document.querySelectorAll(`input[name="q_grid_${idx}_${rIdx}"]:checked`)).map(el => Number(el.value));
            const expectedCols = Array.isArray(gAns[rIdx]) ? gAns[rIdx].map(Number) : [0];
            corrGridSummary.push(`${rows[rIdx]} → ${expectedCols.map(c => cols[c] || c).join(', ')}`);
            if (!picked.length) {
              if (isReq) { showProAlert("Respuesta Incompleta", `Marca una respuesta en cada fila de la cuadrícula en la pregunta #${idx + 1}.`, false); return null; }
              anyMissing = true;
              allRowsExact = false;
              userGridSummary.push(`${rows[rIdx]} → (Sin marcar)`);
              continue;
            }
            userGridSummary.push(`${rows[rIdx]} → ${picked.map(c => cols[c] || c).join(', ')}`);
            if (t === 'grid_radio') {
              if (picked.length !== 1 || picked[0] !== expectedCols[0]) allRowsExact = false;
            } else {
              const rHits = picked.filter(v => expectedCols.includes(v)).length;
              const rWrong = picked.filter(v => !expectedCols.includes(v)).length;
              if (rHits !== expectedCols.length || rWrong !== 0) allRowsExact = false;
            }
          }
          const isOk = (!anyMissing && allRowsExact);
          if (isOk) earnedPts += qPts;
          attemptAnswers.push({ q: cleanPrompt, type: t, userAnswer: userGridSummary.join(' ; '), correctAnswer: corrGridSummary.join(' ; '), isCorrect: isOk, earnedPts: isOk ? qPts : 0, maxPts: qPts });

        } else if (t === 'file_upload') {
          const files = quizRuntimeState[idx]?.files || [];
          const isAutoFile = (qItem.fileGradingMode || 'auto') === 'auto';
          if (!files.length) {
            if (isReq) { showProAlert("Archivo Requerido", `Adjunta al menos un archivo en la pregunta #${idx + 1}.`, false); return null; }
            if (isAutoFile) totalAutoPts += qPts;
            attemptAnswers.push({ q: cleanPrompt, type: t, userAnswer: '(Sin archivo)', correctAnswer: 'Archivo adjunto', isCorrect: !isAutoFile, earnedPts: 0, maxPts: qPts });
            continue;
          }
          if (isAutoFile) {
            totalAutoPts += qPts;
            earnedPts += qPts;
          } else {
            hasManualReviewItems = true;
          }
          attemptAnswers.push({
            q: cleanPrompt,
            type: t,
            userAnswer: files.map(f => f.name).join(', '),
            attachments: files.map(f => ({ name: f.name, url: f.url || '', sizeKb: f.sizeKb || 0, isImage: Boolean(f.isImage), mimeType: f.mimeType || '' })),
            correctAnswer: isAutoFile ? 'Archivo adjunto válido ✓' : 'Revisión manual de archivo',
            isCorrect: true,
            earnedPts: isAutoFile ? qPts : 0,
            maxPts: qPts
          });

        } else if (t === 'date_time') {
          const dtMode = qItem.dateTimeMode || 'datetime';
          const dVal = document.getElementById(`qDateInp_${idx}`)?.value || '';
          const tVal = document.getElementById(`qTimeInp_${idx}`)?.value || '';
          const expStr = [qItem.expectedDate, qItem.expectedTime].filter(Boolean).join(' ');
          if ((dtMode !== 'time' && !dVal) || (dtMode !== 'date' && !tVal)) {
            if (isReq) { showProAlert("Fecha u Hora Incompleta", `Completa los campos solicitados en la pregunta #${idx + 1}.`, false); return null; }
            totalAutoPts += qPts;
            attemptAnswers.push({ q: cleanPrompt, type: t, userAnswer: '(Sin responder)', correctAnswer: expStr, isCorrect: false, earnedPts: 0, maxPts: qPts });
            continue;
          }
          totalAutoPts += qPts;
          const dateOk = (dtMode === 'time') || (!qItem.expectedDate || dVal === qItem.expectedDate);
          const timeOk = (dtMode === 'date') || (!qItem.expectedTime || tVal === qItem.expectedTime);
          const isOk = (dateOk && timeOk);
          if (isOk) earnedPts += qPts;
          attemptAnswers.push({ q: cleanPrompt, type: t, userAnswer: [dVal, tVal].filter(Boolean).join(' '), correctAnswer: expStr, isCorrect: isOk, earnedPts: isOk ? qPts : 0, maxPts: qPts });

        } else if (t === 'tf') {
          const selBool = quizRuntimeState[idx]?.selectedBool;
          const expBool = Boolean(qItem.correctBool);
          if (selBool === null || selBool === undefined) {
            if (isReq) { showProAlert("Respuesta Incompleta", `Selecciona Verdadero o Falso en la pregunta #${idx + 1}.`, false); return null; }
            totalAutoPts += qPts;
            attemptAnswers.push({ q: cleanPrompt, type: t, userAnswer: '(Sin responder)', correctAnswer: expBool ? 'Verdadero' : 'Falso', isCorrect: false, earnedPts: 0, maxPts: qPts });
            continue;
          }
          totalAutoPts += qPts;
          const isOk = (Boolean(selBool) === expBool);
          if (isOk) earnedPts += qPts;
          attemptAnswers.push({ q: cleanPrompt, type: t, userAnswer: selBool ? 'Verdadero' : 'Falso', correctAnswer: expBool ? 'Verdadero' : 'Falso', isCorrect: isOk, earnedPts: isOk ? qPts : 0, maxPts: qPts });

        } else if (t === 'match') {
          const pairs = qItem.pairs || [];
          const links = quizRuntimeState[idx]?.links || {};
          const corrStr = pairs.map(pr => `${pr.left} ↔ ${pr.right}`).join(' | ');
          if (Object.keys(links).length < pairs.length) {
            if (isReq) { showProAlert("Emparejamiento Incompleto", `Conecta todas las parejas de columnas en la pregunta #${idx + 1}.`, false); return null; }
            totalAutoPts += qPts;
            attemptAnswers.push({ q: cleanPrompt, type: t, userAnswer: '(Incompleto)', correctAnswer: corrStr, isCorrect: false, earnedPts: 0, maxPts: qPts });
            continue;
          }
          totalAutoPts += qPts;
          let pairHits = 0;
          const userPairs = [];
          pairs.forEach((pr, pIdx) => {
            const linkedIdx = Number(links[pIdx]);
            if (linkedIdx === pIdx) pairHits++;
            userPairs.push(`${pr.left} ↔ ${(pairs[linkedIdx]?.right) || '—'}`);
          });
          const isOk = (pairs.length > 0 && pairHits === pairs.length);
          if (isOk) earnedPts += qPts;
          attemptAnswers.push({ q: cleanPrompt, type: t, userAnswer: userPairs.join(' | '), correctAnswer: corrStr, isCorrect: isOk, earnedPts: isOk ? qPts : 0, maxPts: qPts });

        } else if (t === 'ordering') {
          const steps = qItem.orderSteps || [];
          const curOrder = quizRuntimeState[idx]?.currentOrder || [];
          totalAutoPts += qPts;
          let orderHits = 0;
          steps.forEach((_, sIdx) => {
            if (Number(curOrder[sIdx]) === sIdx) orderHits++;
          });
          const isOk = (steps.length > 0 && orderHits === steps.length);
          if (isOk) earnedPts += qPts;
          const userSeqStr = curOrder.map((origI, posI) => `${posI + 1}. ${steps[origI] || ''}`).join(' → ');
          const corrSeqStr = steps.map((st, i) => `${i + 1}. ${st}`).join(' → ');
          attemptAnswers.push({ q: cleanPrompt, type: t, userAnswer: userSeqStr, correctAnswer: corrSeqStr, isCorrect: isOk, earnedPts: isOk ? qPts : 0, maxPts: qPts });

        } else if (t === 'cloze') {
          const tpl = qItem.clozeTemplate || '';
          const expectedBlanks = (tpl.match(/\[([^\]]+)\]/g) || []).map(m => {
            const inner = m.slice(1, -1);
            if (inner.includes('|')) {
              const parts = inner.split('|').map(s => s.trim());
              const starred = parts.find(s => s.endsWith('*'));
              return (starred ? starred.slice(0, -1) : parts[0]).trim();
            }
            return inner.trim();
          });
          const inputs = Array.from(document.querySelectorAll(`.q-cloze-inp[data-qidx="${idx}"]`));
          if (inputs.some(el => !el.value.trim())) {
            if (isReq) { showProAlert("Espacios Incompletos", `Completa todos los espacios en blanco de la pregunta #${idx + 1}.`, false); return null; }
            totalAutoPts += qPts;
            attemptAnswers.push({ q: cleanPrompt, type: t, userAnswer: '(Incompleto)', correctAnswer: expectedBlanks.join(' | '), isCorrect: false, earnedPts: 0, maxPts: qPts });
            continue;
          }
          totalAutoPts += qPts;
          let blankHits = 0;
          expectedBlanks.forEach((exp, bIdx) => {
            const actual = inputs[bIdx]?.value || '';
            if (normalizeQuizText(actual) === normalizeQuizText(exp)) blankHits++;
          });
          const isOk = (expectedBlanks.length > 0 && blankHits === expectedBlanks.length);
          if (isOk) earnedPts += qPts;
          attemptAnswers.push({ q: cleanPrompt, type: t, userAnswer: inputs.map(el => el.value.trim()).join(' | '), correctAnswer: expectedBlanks.join(' | '), isCorrect: isOk, earnedPts: isOk ? qPts : 0, maxPts: qPts });

        } else if (t === 'hotspot') {
          const st = quizRuntimeState[idx] || {};
          if (st.pinX === null || st.pinY === null) {
            if (isReq) { showProAlert("Selección en Imagen Requerida", `Haz clic sobre la zona correcta de la imagen en la pregunta #${idx + 1}.`, false); return null; }
            totalAutoPts += qPts;
            attemptAnswers.push({ q: cleanPrompt, type: t, userAnswer: '(Sin clic)', correctAnswer: qItem.hotspotTarget || 'Zona objetivo', isCorrect: false, earnedPts: 0, maxPts: qPts });
            continue;
          }
          totalAutoPts += qPts;
          const box = qItem.hotspotBox || { x: 25, y: 25, w: 50, h: 50 };
          const isOk = (st.pinX >= box.x && st.pinX <= (box.x + box.w) && st.pinY >= box.y && st.pinY <= (box.y + box.h));
          if (isOk) earnedPts += qPts;
          attemptAnswers.push({ q: cleanPrompt, type: t, userAnswer: `Clic en X:${Math.round(st.pinX)}%, Y:${Math.round(st.pinY)}%`, correctAnswer: qItem.hotspotTarget || 'Zona objetivo', isCorrect: isOk, earnedPts: isOk ? qPts : 0, maxPts: qPts });

        } else {
          // Default: mcq
          const opts = qItem.options || [];
          const sel = document.querySelector(`input[name="q_${idx}"]:checked`);
          const corrIdx = Number(qItem.correct);
          const corrText = opts[corrIdx] || `Opción ${corrIdx + 1}`;
          if (!sel) {
            if (isReq) { showProAlert("Respuesta Incompleta", `Selecciona una opción en la pregunta #${idx + 1}.`, false); return null; }
            totalAutoPts += qPts;
            attemptAnswers.push({ q: cleanPrompt, type: t, userAnswer: '(Sin responder)', correctAnswer: corrText, isCorrect: false, earnedPts: 0, maxPts: qPts });
            continue;
          }
          totalAutoPts += qPts;
          const isOk = (Number(sel.value) === corrIdx);
          if (isOk) earnedPts += qPts;
          attemptAnswers.push({ q: cleanPrompt, type: t, userAnswer: opts[Number(sel.value)] || sel.value, correctAnswer: corrText, isCorrect: isOk, earnedPts: isOk ? qPts : 0, maxPts: qPts });
        }
      }


      return { earnedPts, totalAutoPts, hasManualReviewItems, attemptAnswers };
    }

    let isSubmittingQuizServer = false;
    function submitQuiz(e) {
      e.preventDefault();
      if (isSubmittingQuizServer) return;
      const modId = document.getElementById('selectQuizModule').value;
      const qConfig = quizzesBank[modId] || { minPass: 80, maxScore: 100, questions: [] };
      const questions = qConfig.questions || [];

      const evalRes = evaluateQuizAnswersFromDOM(questions);
      if (!evalRes) return;
      const { earnedPts, totalAutoPts, hasManualReviewItems, attemptAnswers } = evalRes;

            const exactEarned = Math.round((earnedPts + Number.EPSILON) * 100) / 100;
      const exactTotalAuto = Math.round((totalAutoPts + Number.EPSILON) * 100) / 100;
      const score = exactTotalAuto > 0 ? Math.round(((exactEarned / exactTotalAuto) * 100 + Number.EPSILON) * 100) / 100 : 100;
      const p = ensureProgressEntry(modId);
      if (p.initialScore === undefined || p.initialScore === null) {
        p.initialScore = score;
      }
      p.score = score;
      p.pendingManualReview = hasManualReviewItems;
      p.quizAttempt = {
        score: score,
        earnedPts: exactEarned,
        totalPts: exactTotalAuto,
        submittedAt: new Date().toLocaleString('es-SV'),
        answers: attemptAnswers
      };
      const isEphemeralAdm = typeof isEphemeralAdminSession === 'function' && isEphemeralAdminSession();
      if (currentUser && currentUser.email && !isEphemeralAdm) {
        try {
          const attKey = `ihfb_quiz_attempts_v1_${currentUser.email.toLowerCase()}`;
          const prevAttempts = JSON.parse(localStorage.getItem(attKey) || '{}') || {};
          prevAttempts[modId] = p.quizAttempt;
          localStorage.setItem(attKey, JSON.stringify(prevAttempts));
        } catch (err) {}
      }

      quizActiveLock = false; { const _s = document.getElementById('selectQuizModule'); if (_s) _s.disabled = false; }

      if (score < 70) {
        p.quizCompleted = true;
        p.needsReinforcement = true;
        p.reinforcementCompleted = false;
      } else {
        p.quizCompleted = true;
        p.needsReinforcement = false;
      }

      resetQuizExitMonitor();
      saveProgressMap();
      refreshAllWorkspaceUI();
      if (!isEphemeralAdm) {
        syncToGoogleSheetsWebhook(currentUser, `Quiz ${modId} (Intento Único): ${score}%`);
        if (typeof persistModuleProgressToCloud === 'function') {
          persistModuleProgressToCloud(
            modId,
            `Quiz ${modId} Completado: ${score}%`,
            Object.assign({}, p.quizAttempt, { attemptType: 'INITIAL' })
          ).then(ok => {
            if (!ok && !(currentUser && currentUser.isAdminReviewer)) {
              showProAlert("Aviso de Sincronización", "Tu calificación quedó guardada localmente, pero no se pudo confirmar con el servidor. Verifica tu conexión y recarga la página para sincronizar.", false);
            }
          });
        }
      }

      // Server-authoritative grading & immutable persistence via Edge Function `submit-module-quiz`
      if (typeof invokeProtectedEdgeFunction === 'function' && currentUser && currentUser.email) {
        const modObj = ALL_MODULES_MASTER.find(m => m.id === modId);
        const rawUserAnswers = questions.map((qItem, idx) => {
          const ansObj = attemptAnswers[idx] || {};
          if (qItem.type === 'tf') {
            const selRadio = document.querySelector(`input[name="q_${idx}"]:checked`);
            return { value: selRadio ? (selRadio.value === 'true') : null, displayAnswer: ansObj.userAnswer || '' };
          }
          if (qItem.type === 'checkboxes') {
            const checkedVals = Array.from(document.querySelectorAll(`input[name="q_${idx}"]:checked`)).map(el => Number(el.value));
            return { values: checkedVals, displayAnswer: ansObj.userAnswer || '' };
          }
          const selRadio = document.querySelector(`input[name="q_${idx}"]:checked`);
          const selDrop = document.querySelector(`select[name="q_${idx}"]`);
          const numVal = selRadio ? Number(selRadio.value) : (selDrop ? Number(selDrop.value) : null);
          return { value: numVal, displayAnswer: ansObj.userAnswer || '' };
        });

        isSubmittingQuizServer = true;
        invokeProtectedEdgeFunction('submit-module-quiz', {
          moduleId: modId,
          moduleCode: (modObj && modObj.code) || modId,
          userAnswers: rawUserAnswers
        }).then(srvRes => {
          isSubmittingQuizServer = false;
          if (srvRes && srvRes.ok && typeof srvRes.score === 'number') {
            const entry = ensureProgressEntry(modId);
            entry.initialScore = srvRes.score;
            entry.score = srvRes.score;
            if (entry.quizAttempt) entry.quizAttempt.score = srvRes.score;
            sanitizeAndEnforceIntegrity(currentUser.email, currentUser.role);
            localStorage.setItem(`ihfb_prog_v4_${currentUser.email.toLowerCase()}`, JSON.stringify(moduleProgressMap));
            refreshAllWorkspaceUI();
          }
        }).catch(err => {
          isSubmittingQuizServer = false;
          console.warn('Error sincronizando quiz con servidor:', err && err.message ? err.message : err);
        });
      }

      loadQuizByModule(modId);
    }

    function forceSubmitQuizOnViolation() {
      const modId = currentSelectedModuleId || document.getElementById('selectQuizModule')?.value;
      if (!modId) return;
      const qConfig = quizzesBank[modId] || { minPass: 80, maxScore: 100, questions: [] };
      const questions = qConfig.questions || [];

      let earnedPts = 0;
      let totalAutoPts = 0;
      let hasManualReviewItems = false;

      for (let idx = 0; idx < questions.length; idx++) {
        const qItem = questions[idx];
        const t = qItem.type || 'mcq';
        const qPts = Number(qItem.points || 10);

        if (t === 'short') {
          totalAutoPts += qPts;
          const val = document.getElementById(`qShortInp_${idx}`)?.value || '';
          const accepted = String(qItem.expectedAnswer || '').split(',').map(s => normalizeQuizText(s)).filter(Boolean);
          if (val.trim() && accepted.includes(normalizeQuizText(val))) earnedPts += qPts;
        } else if (t === 'paragraph') {
          hasManualReviewItems = true;
        } else if (t === 'checkboxes') {
          totalAutoPts += qPts;
          const checked = Array.from(document.querySelectorAll(`input[name="q_chk_${idx}"]:checked`)).map(el => Number(el.value));
          if (checked.length) {
            const correctSet = Array.isArray(qItem.correctMultiple) ? qItem.correctMultiple.map(Number) : [0];
            const hits = checked.filter(v => correctSet.includes(v)).length;
            const wrong = checked.filter(v => !correctSet.includes(v)).length;
            if (hits === correctSet.length && wrong === 0) {
              earnedPts += qPts;
            }
          }
        } else if (t === 'dropdown') {
          totalAutoPts += qPts;
          const val = document.getElementById(`qDropSel_${idx}`)?.value;
          if (val !== undefined && val !== '' && Number(val) === Number(qItem.correct)) earnedPts += qPts;
        } else if (t === 'linear_scale') {
          totalAutoPts += qPts;
          const selVal = quizRuntimeState[idx]?.selectedVal;
          if (selVal !== null && selVal !== undefined && Number(selVal) === Number(qItem.scaleCorrect ?? qItem.scaleMax ?? 5)) earnedPts += qPts;
        } else if (t === 'grid_radio' || t === 'grid_checkbox') {
          const rows = qItem.gridRows || [];
          const gAns = qItem.gridAnswers || {};
          totalAutoPts += qPts;
          let rowScoreSum = 0;
          for (let rIdx = 0; rIdx < rows.length; rIdx++) {
            const picked = Array.from(document.querySelectorAll(`input[name="q_grid_${idx}_${rIdx}"]:checked`)).map(el => Number(el.value));
            const expectedCols = Array.isArray(gAns[rIdx]) ? gAns[rIdx].map(Number) : [0];
            if (picked.length) {
              if (t === 'grid_radio' && picked.length === 1 && picked[0] === expectedCols[0]) rowScoreSum += 1;
              if (t === 'grid_checkbox') {
                const rHits = picked.filter(v => expectedCols.includes(v)).length;
                const rWrong = picked.filter(v => !expectedCols.includes(v)).length;
                if (rHits === expectedCols.length && rWrong === 0) rowScoreSum += 1;
              }
            }
          }
          if (rows.length > 0 && rowScoreSum === rows.length) earnedPts += qPts;
        } else if (t === 'file_upload') {
          hasManualReviewItems = true;
        } else if (t === 'date_time') {
          totalAutoPts += qPts;
          const dtMode = qItem.dateTimeMode || 'datetime';
          const dVal = document.getElementById(`qDateInp_${idx}`)?.value || '';
          const tVal = document.getElementById(`qTimeInp_${idx}`)?.value || '';
          if ((dtMode === 'time' || dVal) && (dtMode === 'date' || tVal)) {
            const dateOk = (dtMode === 'time') || (!qItem.expectedDate || dVal === qItem.expectedDate);
            const timeOk = (dtMode === 'date') || (!qItem.expectedTime || tVal === qItem.expectedTime);
            if (dateOk && timeOk) earnedPts += qPts;
          }
        } else if (t === 'tf') {
          totalAutoPts += qPts;
          const selBool = quizRuntimeState[idx]?.selectedBool;
          if (selBool !== null && selBool !== undefined && Boolean(selBool) === Boolean(qItem.correctBool)) earnedPts += qPts;
        } else if (t === 'match') {
          const pairs = qItem.pairs || [];
          const links = quizRuntimeState[idx]?.links || {};
          totalAutoPts += qPts;
          let pairHits = 0;
          pairs.forEach((_, pIdx) => {
            if (links[pIdx] !== undefined && Number(links[pIdx]) === pIdx) pairHits++;
          });
          if (pairs.length > 0 && pairHits === pairs.length) earnedPts += qPts;
        } else if (t === 'ordering') {
          const steps = qItem.orderSteps || [];
          const curOrder = quizRuntimeState[idx]?.currentOrder || [];
          totalAutoPts += qPts;
          let orderHits = 0;
          steps.forEach((_, sIdx) => {
            if (Number(curOrder[sIdx]) === sIdx) orderHits++;
          });
          if (steps.length > 0 && orderHits === steps.length) earnedPts += qPts;
        } else if (t === 'cloze') {
          const tpl = qItem.clozeTemplate || '';
          const expectedBlanks = (tpl.match(/\[([^\]]+)\]/g) || []).map(m => {
            const inner = m.slice(1, -1);
            if (inner.includes('|')) {
              const parts = inner.split('|').map(s => s.trim());
              const starred = parts.find(s => s.endsWith('*'));
              return (starred ? starred.slice(0, -1) : parts[0]).trim();
            }
            return inner.trim();
          });
          const inputs = Array.from(document.querySelectorAll(`.q-cloze-inp[data-qidx="${idx}"]`));
          totalAutoPts += qPts;
          let blankHits = 0;
          expectedBlanks.forEach((exp, bIdx) => {
            const actual = inputs[bIdx]?.value || '';
            if (actual.trim() && normalizeQuizText(actual) === normalizeQuizText(exp)) blankHits++;
          });
          if (expectedBlanks.length > 0 && blankHits === expectedBlanks.length) earnedPts += qPts;
        } else if (t === 'hotspot') {
          const st = quizRuntimeState[idx] || {};
          totalAutoPts += qPts;
          if (st.pinX !== null && st.pinY !== null) {
            const box = qItem.hotspotBox || { x: 25, y: 25, w: 50, h: 50 };
            if (st.pinX >= box.x && st.pinX <= (box.x + box.w) && st.pinY >= box.y && st.pinY <= (box.y + box.h)) earnedPts += qPts;
          }
        } else {
          totalAutoPts += qPts;
          const sel = document.querySelector(`input[name="q_${idx}"]:checked`);
          if (sel && Number(sel.value) === Number(qItem.correct)) earnedPts += qPts;
        }
      }

      const score = totalAutoPts > 0 ? Math.round((earnedPts / totalAutoPts) * 100) : 0;
      const p = ensureProgressEntry(modId);
      if (p.initialScore === undefined || p.initialScore === null) {
        p.initialScore = score;
      }
      p.score = score;
      p.pendingManualReview = hasManualReviewItems;
      p.quizAttempt = {
        submittedAt: new Date().toLocaleString('es-SV'),
        forcedOnExitViolation: true,
        earnedPts,
        totalPts: totalAutoPts,
        totalAutoPts,
        score,
        pendingManualReview: hasManualReviewItems,
        answers: questions.map((qItem, idx) => ({
          index: idx,
          type: qItem.type || 'mcq',
          question: qItem.question || '',
          points: Number(qItem.points || 10),
          userAnswer: 'Sin respuesta (Cierre automático tras 3 salidas)',
          correctAnswer: '',
          isCorrect: false,
          earnedPts: 0,
          needsManualReview: false
        }))
      };
      quizActiveLock = false;
      { const _s = document.getElementById('selectQuizModule'); if (_s) _s.disabled = false; }
      resetQuizExitMonitor();

      p.quizCompleted = true;
      if (score < 70) {
        p.needsReinforcement = true;
        p.reinforcementCompleted = false;
      } else {
        p.needsReinforcement = false;
      }

      saveProgressMap();
      refreshAllWorkspaceUI();
      if (!(typeof isEphemeralAdminSession === 'function' && isEphemeralAdminSession())) {
        syncToGoogleSheetsWebhook(currentUser, `Quiz ${modId} (Cierre automático tras 3 salidas): ${score}%`);
        if (typeof persistModuleProgressToCloud === 'function') {
          persistModuleProgressToCloud(
            modId,
            `Quiz ${modId} (Cierre automático): ${score}%`,
            Object.assign({}, p.quizAttempt, { attemptType: 'INITIAL' })
          );
        }
      }
      loadQuizByModule(modId);
      showProAlert(
        "Evaluación Cerrada y Calificada",
        `Se detectó una tercera salida de la pestaña o ventana de evaluación. El quiz se cerró automáticamente y quedó registrado con una calificación de ${score}%.`,
        false
      );
    }

    // ==================== PRO PROGRESS TABLE & COLLAPSIBLE DIPLOMA (>=80%) ====================
    let diplomaDrawerOpen = false;

   function handleTopDiplomaClick() {
    const topBtn = document.getElementById('btnTopDiplomaAction');
    if ((!topBtn || topBtn.dataset.unlocked !== '1') && !(typeof isReviewerFreeAccessUser === 'function' && isReviewerFreeAccessUser())) {
        const _thDip = getRoleThresholds(currentUser?.role).minDiplomaPass; showProAlert('Diploma Aún Bloqueado', `Completa todos los módulos y alcanza el promedio mínimo de ${_thDip}% para ver y descargar tu diploma oficial.`, false);
        return;
    }
    toggleDiplomaDrawer();
}

    function toggleDiplomaDrawer() {
      diplomaDrawerOpen = !diplomaDrawerOpen;
      const body = document.getElementById('diplomaCollapsibleBody');
      const chev = document.getElementById('diplomaDrawerChevron');
      const hint = document.getElementById('diplomaDrawerToggleHint');
      if (body) body.classList.toggle('hidden', !diplomaDrawerOpen);
      if (chev) chev.className = diplomaDrawerOpen ? 'fa-solid fa-chevron-up' : 'fa-solid fa-chevron-down';
      if (hint) hint.textContent = diplomaDrawerOpen ? 'Clic para contraer diploma' : 'Clic para desplegar diploma y notas';
    }

    let gradingGuideExpanded = false;

    function toggleGradingRulesGuide() {
      gradingGuideExpanded = !gradingGuideExpanded;
      const body = document.getElementById('gradingGuideCollapsibleBody');
      const chev = document.getElementById('gradingGuideChevron');
      const lbl = document.getElementById('gradingGuideToggleText');
      if (body) body.classList.toggle('hidden', !gradingGuideExpanded);
      if (chev) chev.className = gradingGuideExpanded ? 'fa-solid fa-chevron-up text-xs text-slate-500' : 'fa-solid fa-chevron-down text-xs text-slate-500';
      if (lbl) lbl.textContent = gradingGuideExpanded ? 'Ocultar guía' : 'Ver cómo se calculan mis notas';
    }

    function buildGradingRulesGuideHTML(roleName, forceOpen = false) {
      const th = getRoleThresholds(roleName);
      const isOpen = forceOpen || gradingGuideExpanded;
      return `
        <div class="pro-card overflow-hidden border border-slate-200/90 bg-white shadow-2xs">
          <button type="button" onclick="toggleGradingRulesGuide()"
                  class="w-full px-5 py-3.5 bg-slate-50/80 hover:bg-slate-100/70 flex items-center justify-between gap-3 text-left transition cursor-pointer">
            <div class="flex items-center gap-3 min-w-0">
              <span class="w-8 h-8 rounded-xl bg-blue-50 text-[#1A64FF] border border-blue-200/80 flex items-center justify-center text-xs shrink-0">
                <i class="fa-solid fa-circle-info"></i>
              </span>
              <div class="min-w-0">
                <div class="text-xs sm:text-sm font-extrabold text-slate-900">¿Cómo funcionan tus calificaciones, la nivelación y tu Diploma?</div>
                <div class="text-[11px] text-slate-500 truncate">Guía rápida de aprobación por módulo (${th.minModulePass}%), refuerzo (${th.minReinforcementPass}%) y diploma (${th.minDiplomaPass}%).</div>
              </div>
            </div>
            <div class="flex items-center gap-2 shrink-0">
              <span id="gradingGuideToggleText" class="text-[11px] font-bold text-[#1A64FF] hidden sm:inline">${isOpen ? 'Ocultar guía' : 'Ver cómo se calculan mis notas'}</span>
              <i id="gradingGuideChevron" class="fa-solid ${isOpen ? 'fa-chevron-up' : 'fa-chevron-down'} text-xs text-slate-500"></i>
            </div>
          </button>

          <div id="gradingGuideCollapsibleBody" class="${isOpen ? '' : 'hidden'} p-5 sm:p-6 border-t border-slate-200/80 bg-white">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div class="p-4 rounded-2xl bg-slate-50/90 border border-slate-200/80 space-y-2">
                <div class="flex items-center gap-2">
                  <span class="w-6 h-6 rounded-lg bg-[#0B0F17] text-white font-mono text-[11px] font-extrabold flex items-center justify-center">1</span>
                  <span class="font-extrabold text-slate-900">Aprobación por Módulo</span>
                </div>
                <p class="text-slate-600 leading-relaxed">
                  Cada módulo se evalúa con un quiz de intento único. Si obtienes <strong>${th.minModulePass}% o más</strong>, apruebas el módulo directamente y conservas esa calificación exacta.
                </p>
              </div>

              <div class="p-4 rounded-2xl bg-amber-50/60 border border-amber-200/80 space-y-2">
                <div class="flex items-center gap-2">
                  <span class="w-6 h-6 rounded-lg bg-amber-500 text-white font-mono text-[11px] font-extrabold flex items-center justify-center">2</span>
                  <span class="font-extrabold text-slate-900">¿Cuándo aparece el Refuerzo?</span>
                </div>
                <p class="text-slate-700 leading-relaxed">
                  Al terminar <strong>todos los módulos</strong> de tu ruta, si alguno quedó por debajo de <strong>${th.minModulePass}%</strong>, se activará el <strong>Refuerzo</strong> únicamente con los temas y preguntas falladas de esos módulos.
                </p>
              </div>

              <div class="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200/80 space-y-2">
                <div class="flex items-center gap-2">
                  <span class="w-6 h-6 rounded-lg bg-[#10B981] text-white font-mono text-[11px] font-extrabold flex items-center justify-center">3</span>
                  <span class="font-extrabold text-slate-900">Nivelación y Diploma</span>
                </div>
                <p class="text-slate-700 leading-relaxed">
                  Si apruebas el Quiz de Refuerzo de un módulo con <strong>${th.minReinforcementPass}% o más</strong>, tu <em>Calificación</em> inicial queda como historial, tu nota de <em>Nivelación</em> se registra y tu <strong>Nota Final</strong> sube a <strong>${th.minModulePass}%</strong> para habilitar tu Diploma (meta: <strong>${th.minDiplomaPass}%</strong>).
                </p>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    let userProgresoTrackTab = 'FLOW';

    function setUserProgresoTrackTab(tabKey) {
      userProgresoTrackTab = (tabKey === 'INDEPENDENT') ? 'INDEPENDENT' : 'FLOW';
      ['FLOW', 'INDEPENDENT'].forEach(k => {
        const btn = document.getElementById('userProgTab-' + k);
        if (btn) {
          btn.className = (userProgresoTrackTab === k)
            ? 'pb-2.5 text-xs sm:text-sm font-extrabold text-slate-900 border-b-2 border-slate-900 transition cursor-pointer'
            : 'pb-2.5 text-xs sm:text-sm font-semibold text-slate-500 hover:text-slate-900 border-b-2 border-transparent transition cursor-pointer';
        }
      });
      const flowPanel = document.getElementById('progresoFlowTrackPanel');
      const indepPanel = document.getElementById('progresoIndependentModulesSection');
      if (flowPanel) flowPanel.classList.toggle('hidden', userProgresoTrackTab !== 'FLOW');
      if (indepPanel) indepPanel.classList.toggle('hidden', userProgresoTrackTab !== 'INDEPENDENT');
    }

    function renderProgressTable() {
      const roleMods = getRoleModulesList(currentUser.role);
      const guideSlot = document.getElementById('progresoGradingGuideSlot');
      if (guideSlot && currentUser) {
        guideSlot.innerHTML = buildGradingRulesGuideHTML(currentUser.role, false);
      }
      const reinfModsNow = getReinforcementModulesForUser();
      const reinfIds = new Set(reinfModsNow.map(m => m.id));
      const reinfEvMods = getReinforcedEvidenceEntriesForUser();
      const rowsHtml = roleMods.map(mod => {
        const unlocked = isModuleUnlockedForRole(mod.id, roleMods);
        const p = ensureProgressEntry(mod.id);
        const modMin = getModuleMinPassForRole(mod.id, currentUser.role);
        const initSc = getModuleOriginalInitialScore(mod.id);
        const finalSc = getModuleEffectiveFinalScore(mod.id, currentUser.role);
        const inReinf = reinfIds.has(mod.id);
        const wasReinfDone = Boolean(p.wasReinforced || p.reinforcementCompleted);
        const isApproved = isModuleApprovedForRole(mod.id, currentUser.role);
        const hasScore = initSc !== null && initSc !== undefined;
        const modPct = (hasScore || p.quizCompleted) ? 100 : (p.practiceCompleted ? 67 : (p.materialConfirmed ? 33 : 0));

        let statusTag = '<span class="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-500 font-semibold text-xs">Pendiente</span>';
        if (inReinf) statusTag = `<button type="button" onclick="openReinforcementStudio('${mod.id}')" class="inline-flex items-center px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-300 font-extrabold text-xs whitespace-nowrap cursor-pointer transition">En Refuerzo →</button>`;
        else if (isApproved) statusTag = '<span class="inline-flex items-center px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold text-xs whitespace-nowrap">Aprobado ✓</span>';
        else if (hasScore && Number(initSc) < modMin) statusTag = `<span class="inline-flex items-center px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 border border-amber-200 font-bold text-xs whitespace-nowrap">Refuerzo (&lt; ${modMin}%)</span>`;
        else if (modPct > 0) statusTag = '<span class="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 border border-amber-200 font-bold text-xs">En Curso</span>';

        let reinfColHtml = '<span class="text-slate-300 text-xs">—</span>';
        if (wasReinfDone && p.reinforcementFinalScore !== undefined && p.reinforcementFinalScore !== null) {
          reinfColHtml = `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-blue-50 text-[#1A64FF] border border-blue-200 font-mono text-xs font-extrabold">${p.reinforcementFinalScore}% ✓</span>`;
        } else if (inReinf) {
          reinfColHtml = `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200 text-[11px] font-bold">Pendiente</span>`;
        } else if (hasScore && Number(initSc) < modMin) {
          reinfColHtml = `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[11px] font-semibold">Requerida</span>`;
        }

        return `
          <tr class="hover:bg-slate-50/80 transition">
            <td class="px-5 py-4 font-bold text-slate-900">
              <div class="flex items-center gap-2.5">
                <span class="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center text-xs shrink-0"><i class="fa-solid ${mod.icon || 'fa-layer-group'}"></i></span>
                <span>${mod.code}: ${mod.title}</span>
              </div>
            </td>
            <td class="px-4 py-4">
              <div class="flex items-center gap-2 w-28">
                <div class="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div class="h-full ${modPct === 100 ? 'bg-[#10B981]' : 'bg-[#1A64FF]'}" style="width:${modPct}%"></div>
                </div>
                <span class="font-mono text-xs font-bold text-slate-700">${modPct}%</span>
              </div>
            </td>
            <td class="px-4 py-4">${p.materialConfirmed ? '<span class="text-emerald-700 font-bold">Confirmado ✓</span>' : (unlocked ? '<span class="text-blue-600 font-semibold">Pendiente</span>' : '<span class="text-slate-300">Bloqueado</span>')}</td>
            <td class="px-4 py-4">${p.practiceCompleted ? '<span class="text-emerald-700 font-bold">100% ✓</span>' : '<span class="text-slate-300">—</span>'}</td>
            <td class="px-4 py-4">${hasScore ? '<span class="font-bold text-slate-800">Registrado</span>' : '<span class="text-slate-300">—</span>'}</td>
            <td class="px-4 py-4 font-mono font-bold ${hasScore ? (Number(initSc) >= modMin ? 'text-slate-800' : 'text-amber-700') : 'text-slate-400'}">${hasScore ? initSc + '%' : '—'}</td>
            <td class="px-4 py-4">${reinfColHtml}</td>
            <td class="px-4 py-4 font-mono font-extrabold ${finalSc !== null ? (Number(finalSc) >= modMin ? 'text-emerald-700' : 'text-amber-700') : 'text-slate-400'}">${finalSc !== null ? finalSc + '%' : '—'}</td>
            <td class="px-5 py-4 text-right">${statusTag}</td>
          </tr>
        `;
      }).join('');

      const evInfo = moduleProgressMap['__REFUERZO_EVIDENCE__'] || null;
      const showReinfEvidenceRow = (reinfModsNow.length > 0 || reinfEvMods.length > 0 || (evInfo && evInfo.completed));
      const reinfDone = reinfModsNow.length === 0 && (reinfEvMods.length > 0 || (evInfo && evInfo.completed));
      const admReinf = getAdminReinforcementConfigModule();
      const reinfRowTitle = (admReinf && admReinf.title) || 'Refuerzo';
      const reinfRowCode = (admReinf && admReinf.code && admReinf.code !== 'M8') ? admReinf.code : 'REF';
      const leveledCodes = (evInfo && Array.isArray(evInfo.modules) && evInfo.modules.length)
        ? evInfo.modules.join(', ')
        : (reinfDone ? reinfEvMods.map(m => m.code).join(', ') : reinfModsNow.map(m => m.code).join(', '));
      const reinfAvgBadge = reinfDone && reinfEvMods.length
        ? formatExactScoreNumber(reinfEvMods.reduce((acc, m) => acc + Number(ensureProgressEntry(m.id).reinforcementFinalScore || 0), 0) / reinfEvMods.length) + '%'
        : '—';

      const reinfEvidenceRowHtml = showReinfEvidenceRow ? `
        <tr class="${reinfDone ? 'bg-blue-50/35' : 'bg-amber-50/40'} hover:bg-slate-50/80 transition">
          <td class="px-5 py-4 font-bold text-slate-900">
            <div class="flex items-center gap-2.5">
              <span class="w-8 h-8 rounded-lg ${reinfDone ? 'bg-blue-100 text-[#1A64FF]' : 'bg-amber-100 text-amber-700'} flex items-center justify-center text-xs shrink-0"><i class="fa-solid fa-rotate-left"></i></span>
              <div>
                <div>${reinfRowCode}: ${reinfRowTitle}</div>
                ${leveledCodes ? `<div class="text-[10.5px] font-normal text-slate-500">Módulos nivelados: ${leveledCodes}</div>` : ''}
              </div>
            </div>
          </td>
          <td class="px-4 py-4">
            <div class="flex items-center gap-2 w-28">
              <div class="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div class="h-full ${reinfDone ? 'bg-[#10B981]' : 'bg-amber-400'}" style="width:${reinfDone ? 100 : 50}%"></div>
              </div>
              <span class="font-mono text-xs font-bold text-slate-700">${reinfDone ? '100%' : 'En curso'}</span>
            </div>
          </td>
          <td class="px-4 py-4">${reinfDone ? '<span class="text-emerald-700 font-bold">Confirmado ✓</span>' : '<span class="text-amber-700 font-semibold">En repaso</span>'}</td>
          <td class="px-4 py-4">${reinfDone ? '<span class="text-emerald-700 font-bold">100% ✓</span>' : '<span class="text-slate-400">—</span>'}</td>
          <td class="px-4 py-4">${reinfDone ? '<span class="font-bold text-slate-800">Registrado</span>' : '<span class="text-slate-400">—</span>'}</td>
          <td class="px-4 py-4 text-slate-400 font-mono">—</td>
          <td class="px-4 py-4 font-mono font-extrabold ${reinfDone ? 'text-[#1A64FF]' : 'text-amber-700'}">${reinfAvgBadge}</td>
          <td class="px-4 py-4"><span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md ${reinfDone ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-amber-50 text-amber-800 border border-amber-200'} text-[11px] font-bold">${reinfDone ? 'Evidencia Registrada ✓' : 'Obligatorio'}</span></td>
          <td class="px-5 py-4 text-right">${reinfDone ? `<button type="button" onclick="openReinforcementStudio()" class="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 font-bold text-xs cursor-pointer">Aprobado ✓</button>` : `<button type="button" onclick="openReinforcementStudio()" class="px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-300 font-extrabold text-xs cursor-pointer">Completar →</button>`}</td>
        </tr>
      ` : '';

      document.getElementById('progressTableBody').innerHTML = rowsHtml + reinfEvidenceRowHtml;

      // Render Independent Modules KPIs & Table in its dedicated Sub-Tab
      const indepSec = document.getElementById('progresoIndependentModulesSection');
      const indepBody = document.getElementById('independentProgressTableBody');
      const tabsBar = document.getElementById('progresoTrackTabsBar');
      const indepMods = typeof getIndependentModulesList === 'function' ? getIndependentModulesList(currentUser.role) : [];
      if (tabsBar) tabsBar.classList.remove('hidden');
      if (indepSec && indepBody) {
        const countEl = document.getElementById('progIndependentModulesCount');
        if (countEl) countEl.textContent = `${indepMods.length} módulo${indepMods.length === 1 ? '' : 's'}`;
        if (!indepMods.length) {
          const avgIndepEl = document.getElementById('indepAvgScoreKpi');
          const ratioIndepEl = document.getElementById('indepCompletedRatioKpi');
          const statusIndepEl = document.getElementById('indepStatusKpi');
          if (avgIndepEl) avgIndepEl.textContent = '—';
          if (ratioIndepEl) ratioIndepEl.textContent = '0 / 0';
          if (statusIndepEl) statusIndepEl.textContent = 'Sin asignar';
          indepBody.innerHTML = `<tr><td colspan="6" class="px-5 py-8 text-center text-xs text-slate-400">Aún no hay módulos independientes o actualizaciones asignadas a tu rol.</td></tr>`;
        } else {
          const countEl = document.getElementById('progIndependentModulesCount');
          if (countEl) countEl.textContent = `${indepMods.length} módulo${indepMods.length === 1 ? '' : 's'}`;
          let indepApproved = 0;
          let indepScoreSum = 0;
          let indepScoredCount = 0;

          indepBody.innerHTML = indepMods.map(mod => {
            const p = ensureProgressEntry(mod.id);
            const modMin = getModuleMinPassForRole(mod.id, currentUser.role);
            const initSc = getModuleOriginalInitialScore(mod.id);
            const finalSc = getModuleEffectiveFinalScore(mod.id, currentUser.role);
            const isApproved = isModuleApprovedForRole(mod.id, currentUser.role);
            const hasScore = initSc !== null && initSc !== undefined;
            const needsIndepReinf = hasScore && Number(initSc) < modMin && !(p.wasReinforced && p.reinforcementCompleted);
            const modPct = (hasScore || p.quizCompleted) ? 100 : (p.practiceCompleted ? 67 : (p.materialConfirmed ? 33 : 0));

            if (finalSc !== null) {
              indepScoreSum += Number(finalSc);
              indepScoredCount++;
              if (isApproved) indepApproved++;
            }

            const actionBtn = needsIndepReinf
              ? `<button type="button" onclick="openReinforcementStudio('${mod.id}')" class="inline-flex items-center px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-300 font-extrabold text-xs cursor-pointer transition">En Refuerzo →</button>`
              : (isApproved
                ? `<span class="inline-flex items-center px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold text-xs">Aprobado ✓</span>`
                : `<button type="button" onclick="currentSelectedModuleId='${mod.id}'; switchTab('modulos');" class="px-3 py-1.5 rounded-lg bg-[#0B0F17] hover:bg-[#1A64FF] text-white font-bold text-xs transition cursor-pointer">${modPct > 0 ? 'Continuar →' : 'Iniciar →'}</button>`);

            return `
              <tr class="hover:bg-slate-50/80 transition">
                <td class="px-5 py-3.5 font-bold text-slate-900">
                  <div class="flex items-center gap-2.5">
                    <span class="w-8 h-8 rounded-lg bg-blue-50 text-[#1A64FF] flex items-center justify-center text-xs shrink-0"><i class="fa-solid ${mod.icon || 'fa-puzzle-piece'}"></i></span>
                    <span>${mod.code}: ${mod.title}</span>
                  </div>
                </td>
                <td class="px-4 py-3.5 font-mono text-xs font-bold text-slate-700">${modPct}%</td>
                <td class="px-4 py-3.5 font-mono font-bold text-slate-800">${hasScore ? initSc + '%' : '—'}</td>
                <td class="px-4 py-3.5 font-mono text-xs font-bold text-[#1A64FF]">${(p.wasReinforced && p.reinforcementFinalScore !== null) ? p.reinforcementFinalScore + '% ✓' : '—'}</td>
                <td class="px-4 py-3.5 font-mono font-extrabold ${finalSc !== null && Number(finalSc) >= modMin ? 'text-emerald-700' : 'text-slate-700'}">${finalSc !== null ? finalSc + '%' : '—'}</td>
                <td class="px-5 py-3.5 text-right">${actionBtn}</td>
              </tr>
            `;
          }).join('');

          const avgIndepEl = document.getElementById('indepAvgScoreKpi');
          const ratioIndepEl = document.getElementById('indepCompletedRatioKpi');
          const statusIndepEl = document.getElementById('indepStatusKpi');
          if (avgIndepEl) avgIndepEl.textContent = indepScoredCount > 0 ? `${formatExactScoreNumber(indepScoreSum / indepScoredCount)}%` : '—';
          if (ratioIndepEl) ratioIndepEl.textContent = `${indepApproved} / ${indepMods.length}`;
          if (statusIndepEl) statusIndepEl.textContent = indepApproved === indepMods.length ? 'Completado ✓' : (indepScoredCount > 0 ? 'En Progreso' : 'Disponible');
        }
      }
      setUserProgresoTrackTab(userProgresoTrackTab);
    }

    function updateCertificateState(isUnlocked, pct, roleMods) {
      document.getElementById('progresoPorcentajeTotal').textContent = `${pct}%`;
      document.getElementById('progresoBarraGeneral').style.width = `${pct}%`;

      const _rawReinfMods = getReinforcementModulesForUser();
      const reinfMods = (_rawReinfMods.length > 0 || !(typeof isReviewerFreeAccessUser === 'function' && isReviewerFreeAccessUser()))
        ? _rawReinfMods
        : [...getRoleModulesList(currentUser.role), ...(typeof getIndependentModulesList === 'function' ? getIndependentModulesList(currentUser.role) : [])];
      const th = getRoleThresholds(currentUser.role);
      const completedCount = roleMods.filter(m => isModuleApprovedForRole(m.id, currentUser.role)).length;
      const ratioEl = document.getElementById('progCompletedRatioKpi');
      if (ratioEl) ratioEl.textContent = `${completedCount} / ${roleMods.length}`;

      let sumScores = 0;
      let countScores = 0;
      const listHtml = roleMods.map(m => {
        const sc = getModuleEffectiveFinalScore(m.id, currentUser.role);
        if (sc !== null) { sumScores += Number(sc); countScores++; }
        const dispSc = sc !== null ? sc : 0;
        return `
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-2">
            <div class="min-w-0">
              <span class="font-mono font-bold text-[#1A64FF]">${m.code}</span>
              <span class="font-semibold text-slate-800 ml-1.5 truncate">${m.title}</span>
            </div>
            <span class="font-mono font-extrabold ${dispSc >= th.minDiplomaPass ? 'text-emerald-700' : 'text-amber-700'} shrink-0">${dispSc}%</span>
          </div>
        `;
      }).join('');

      const avg = countScores > 0 ? formatExactScoreNumber(sumScores / countScores) : (isUnlocked ? pct : null);
      const avgKpi = document.getElementById('progAvgScoreKpi');
      if (avgKpi) avgKpi.textContent = avg !== null ? `${avg}%` : '—';

      const certStatusEl = document.getElementById('progCertStatusKpi');
      if (certStatusEl) {
        if (certStatusEl.nextElementSibling) {
          certStatusEl.nextElementSibling.textContent = `Meta mínima: ${th.minDiplomaPass}%`;
        }
        if (reinfMods.length > 0) {
          certStatusEl.textContent = `Refuerzo Obligatorio (${reinfMods.length} mód. < ${th.minModulePass}%)`;
          certStatusEl.className = 'text-sm sm:text-base font-extrabold text-amber-600 mt-1.5';
        } else {
          certStatusEl.textContent = isUnlocked ? 'Diploma Obtenido ✓' : 'En Progreso';
          certStatusEl.className = isUnlocked ? 'text-sm sm:text-base font-extrabold text-[#10B981] mt-1.5' : 'text-sm sm:text-base font-extrabold text-slate-900 mt-1.5';
        }
      }

      const reinfAlertSlot = document.getElementById('progresoReinforcementAlertSlot');
      if (reinfAlertSlot) {
        if (reinfMods.length > 0) {
          reinfAlertSlot.innerHTML = `
            <div class="pro-card p-5 sm:p-6 bg-amber-50/90 border-2 border-amber-300 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div class="flex items-start gap-3.5">
                <div class="w-11 h-11 rounded-2xl bg-amber-500 text-white flex items-center justify-center text-lg shrink-0 shadow-xs">
                  <i class="fa-solid fa-triangle-exclamation"></i>
                </div>
                <div class="space-y-1">
                  <span class="px-2.5 py-0.5 rounded bg-amber-200/80 text-amber-900 font-mono text-[10.5px] font-extrabold uppercase">${reinfMods.length} Módulo(s) con Nota &lt; ${th.minModulePass}%</span>
                  <h4 class="text-sm sm:text-base font-extrabold text-slate-900">Módulo de Refuerzo Requerido para Acreditación</h4>
                  <p class="text-xs text-slate-700 leading-relaxed">
                    Ya finalizaste todos tus módulos. Completa el repaso, las prácticas y el Quiz de Refuerzo individual de los módulos con menos de ${th.minModulePass}% (${reinfMods.map(m => m.code).join(', ')}) para nivelar tus notas y habilitar tu diploma oficial.
                  </p>
                </div>
              </div>
              <button type="button" onclick="openReinforcementStudio()"
                      class="px-5 py-3 rounded-xl bg-[#0B0F17] hover:bg-[#1A64FF] text-white text-xs sm:text-sm font-extrabold shadow-md flex items-center justify-center gap-2 shrink-0 transition cursor-pointer">
                <i class="fa-solid fa-rotate-left"></i>
                <span>Ir al Módulo de Refuerzo →</span>
              </button>
            </div>
          `;
        } else {
          reinfAlertSlot.innerHTML = '';
        }
      }

      const lockedCard = document.getElementById('certificateLockedCard');
      const unlockedCard = document.getElementById('certificateUnlockedContainer');

      const topBtn = document.getElementById('btnTopDiplomaAction');
      const topIcon = document.getElementById('btnTopDiplomaIcon');
      const topLabel = document.getElementById('btnTopDiplomaLabel');

     if (!isUnlocked && !(typeof isReviewerFreeAccessUser === 'function' && isReviewerFreeAccessUser())) {
    lockedCard.classList.add('hidden');
    unlockedCard.classList.add('hidden');
    if (topBtn) {
        topBtn.dataset.unlocked = '0';
        topBtn.className = 'px-3.5 py-2 rounded-xl bg-white/5 text-slate-400 border border-white/10 text-xs font-semibold transition flex items-center gap-2 cursor-pointer';
    }
    if (topIcon) topIcon.className = 'fa-solid fa-award text-sm text-slate-500';
    if (topLabel) topLabel.textContent = `Diploma (Mín. ${th.minDiplomaPass}%)`;
    return;
}
```[cite: 17]

      lockedCard.classList.add('hidden');
      unlockedCard.classList.remove('hidden');
      if (topBtn) {
        topBtn.dataset.unlocked = '1';
        topBtn.className = 'px-3.5 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-400/30 text-xs font-bold transition flex items-center gap-2 cursor-pointer';
      }
      if (topIcon) topIcon.className = 'fa-solid fa-award text-sm text-[#34D399]';
      if (topLabel) topLabel.textContent = 'Ver y Descargar Diploma';

      // Keep diploma collapsed by default when obtained!
      const body = document.getElementById('diplomaCollapsibleBody');
      if (body && !diplomaDrawerOpen) body.classList.add('hidden');

      document.getElementById('certGradesBreakdownList').innerHTML = listHtml;
      document.getElementById('certGlobalAverageScore').textContent = `${avg || pct}%`;
    }

    function downloadVerticalDiplomaPDF() {
      const content = document.getElementById('printableDiplomaArea').innerHTML;
      const win = window.open('', '_blank', 'width=1050,height=850');
      win.document.write(`<!DOCTYPE html><html><head><title>Diploma Oficial - ${currentUser.name}</title><script src="https://cdn.tailwindcss.com"><\/script></head><body class="p-8 bg-white"><div class="grid grid-cols-12 gap-6">${content}</div><script>setTimeout(function(){window.print();}, 600);<\/script></body></html>`);
      win.document.close();
    }

    // ==================== PROFILE EDITING (ONE-TIME ROLE CHANGE) ====================
    function onProfileRoleSelectChange() {
      const r = document.getElementById('profileRoleSelect').value;
      document.getElementById('profDocenteFieldsBox').classList.toggle('hidden', r !== 'Docente');
    }

    function openProfileEditModal() {
      if (!currentUser) return;
      if (quizActiveLock && !isReviewerFreeAccessUser()) {
        showProAlert("No Puedes Salir del Quiz", "Finaliza y envía tu Quiz actual antes de editar tu perfil.", false);
        return;
      }
      document.getElementById('profileEmailDisplay').value = currentUser.email;
      document.getElementById('profileNameInput').value = currentUser.name;

      const roleSel = document.getElementById('profileRoleSelect');
      const lockBadge = document.getElementById('profileRoleLockBadge');
      const warnBox = document.getElementById('profileRoleOnceWarning');
      roleSel.value = currentUser.role;

      if (currentUser.roleChangedOnce) {
        roleSel.disabled = true;
        lockBadge.classList.remove('hidden');
        warnBox.className = "p-3.5 rounded-xl bg-slate-100 border border-slate-300 text-slate-700 text-[11.5px] leading-relaxed flex items-start gap-2.5";
        warnBox.innerHTML = `<i class="fa-solid fa-lock text-slate-500 text-sm mt-0.5 shrink-0"></i><div><strong>Rol Bloqueado:</strong> Ya utilizaste tu único cambio de rol permitido (1/1). Tu rol actual (<strong>${currentUser.role}</strong>) es permanente.</div>`;
      } else {
        roleSel.disabled = false;
        lockBadge.classList.add('hidden');
      }

      document.getElementById('profSchoolCodeInput').value = currentUser.schoolCode || currentUser.code || '';
      document.getElementById('profSchoolNameInput').value = currentUser.schoolName || currentUser.org || '';
      document.getElementById('profSchoolMunicipalityInput').value = currentUser.municipality || currentUser.region || '';

      onProfileRoleSelectChange();
      document.getElementById('profileEditModal').classList.remove('hidden');
    }

    function closeProfileEditModal() {
      document.getElementById('profileEditModal').classList.add('hidden');
    }

    async function saveUserProfile(e) {
      e.preventDefault();
      const oldRole = normalizeParticipantRole(currentUser.role, 'Docente');
      const roleSel = document.getElementById('profileRoleSelect');
      const rawNextRole = currentUser.roleChangedOnce ? oldRole : roleSel.value;
      const newRole = typeof normalizeParticipantRole === 'function' ? normalizeParticipantRole(rawNextRole, 'Docente') : (rawNextRole || 'Docente');
      const isDoc = newRole === 'Docente';

      if (oldRole !== newRole) {
        currentUser.roleChangedOnce = true;
      }

      currentUser.name = document.getElementById('profileNameInput').value.trim();
      currentUser.role = newRole;
      if (isDoc) {
        currentUser.schoolCode = document.getElementById('profSchoolCodeInput').value.trim();
        currentUser.schoolName = document.getElementById('profSchoolNameInput').value.trim();
        currentUser.municipality = document.getElementById('profSchoolMunicipalityInput').value.trim();
        currentUser.code = currentUser.schoolCode;
        currentUser.org = currentUser.schoolName;
        currentUser.region = currentUser.municipality;
      } else {
        currentUser.schoolCode = '';
        currentUser.schoolName = '';
        currentUser.municipality = '';
        currentUser.code = '';
        currentUser.org = '';
        currentUser.region = '';
      }

      const db = JSON.parse(localStorage.getItem('ihfb_participants_db_v4') || '[]');
      const idx = db.findIndex(u => u.email.toLowerCase() === currentUser.email.toLowerCase());
      if (idx !== -1) db[idx] = Object.assign({}, currentUser);
      else db.push(Object.assign({}, currentUser));
      localStorage.setItem('ihfb_participants_db_v4', JSON.stringify(db));
      localStorage.setItem('ihfb_user_session_v4', JSON.stringify(currentUser));

      let syncedOk = true;
      if (typeof persistUserProfileToSupabase === 'function') {
        syncedOk = await persistUserProfileToSupabase(
          currentUser,
          oldRole !== newRole ? `Cambio de Rol: ${oldRole} -> ${newRole}` : 'Perfil Institucional Actualizado',
          oldRole
        );
      }
      if (!syncedOk) {
        showProAlert("Error al Sincronizar Perfil", "No se pudo confirmar la actualización en la base de datos. Verifica tu conexión a internet e intenta guardar nuevamente.", false);
        return;
      }

      closeProfileEditModal();
      syncToGoogleSheetsWebhook(currentUser, oldRole !== newRole ? `Cambio de Rol: ${oldRole} -> ${newRole}` : 'Perfil Actualizado');

      if (oldRole !== newRole) {
        showProAlert("Rol Actualizado y Migrado", `Tu audiencia ahora es "${newRole}" y tu progreso fue migrado a su tabla oficial.`);
      } else {
        showProAlert("Expediente Actualizado", "Tus datos institucionales se guardaron y sincronizaron correctamente.");
      }

      if (currentUser.audienceConfirmed) enterWorkspaceShell();
      else enterAudienceGate();
    }

    // ==================== NAVIGATION & MODALS ====================
    function switchTab(tabKey, bypassQuizLock = false) {
      if (quizActiveLock && !isReviewerFreeAccessUser() && !bypassQuizLock && tabKey !== 'quizzes') {
        showProAlert("No Puedes Salir del Quiz", "Tienes una evaluación abierta en este momento. Responde todas las preguntas y presiona 'Calificar y Registrar'.", false);
        return;
      }
      collapseAllSiteDrawers();
      try {
        sessionStorage.setItem('ihfb_active_tab', tabKey);
        if (currentSelectedModuleId) sessionStorage.setItem('ihfb_active_mod_id', currentSelectedModuleId);
      } catch (e) {}
      document.querySelectorAll('.tab-content').forEach(el => el.classList.add('hidden'));
      document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('text-white', 'bg-white/10');
        btn.classList.add('text-slate-400');
      });

      const sec = document.getElementById(`section-${tabKey}`);
      const nav = document.getElementById(`nav-${tabKey}`);
      if (sec) sec.classList.remove('hidden');
      if (nav) {
        nav.classList.add('text-white', 'bg-white/10');
        nav.classList.remove('text-slate-400');
      }

      try {
        if (tabKey === 'modulos') { renderModuleSquareCards(); renderActiveModuleView(currentSelectedModuleId); }
        if (tabKey === 'practicas') loadPracticeByModule(currentSelectedModuleId);
        if (tabKey === 'quizzes') loadQuizByModule(currentSelectedModuleId);
      } catch (tabRenderErr) {
        console.error('Error renderizando vista:', tabKey, tabRenderErr);
      }
      try { toggleMobileSidebar(false); } catch (e) {}
    }

    function toggleDesktopSidebar() {
      const sb = document.getElementById('appSidebar');
      const ic = document.getElementById('sbCollapseIcon');
      const collapsed = sb.classList.toggle('sidebar-collapsed');
      if (ic) ic.className = collapsed ? 'fa-solid fa-angles-right text-xs' : 'fa-solid fa-angles-left text-xs';
    }

    function toggleMobileSidebar(open) {
      const sb = document.getElementById('appSidebar');
      const bd = document.getElementById('mobileSidebarBackdrop');
      sb.classList.toggle('-translate-x-full', !open);
      bd.classList.toggle('hidden', !open);
    }

    function requestLogoutConfirmation() {
      document.getElementById('logoutConfirmModal').classList.remove('hidden');
    }

    function closeLogoutModal() {
      document.getElementById('logoutConfirmModal').classList.add('hidden');
    }

    async function confirmLogoutAction() {
      closeLogoutModal();
      currentUser = null;
      moduleProgressMap = {};
      sbAuthAccessToken = null;
      sbAuthUserId = null;
      sessionStorage.removeItem('ihfb_active_tab');
      sessionStorage.removeItem('ihfb_active_mod_id');
      localStorage.removeItem('ihfb_user_session_v4');
      try {
        Object.keys(localStorage).forEach(k => {
          if (k.startsWith('sb-') && k.endsWith('-auth-token')) {
            localStorage.removeItem(k);
          }
        });
      } catch (e) {}
      if (sbClient && sbClient.auth) {
        try { await sbClient.auth.signOut(); } catch (e) {}
      }
      location.replace(window.location.pathname);
    }

    function showProAlert(title, message, isSuccess = true) {
      document.getElementById('proAlertTitle').textContent = title;
      document.getElementById('proAlertMessage').textContent = message;
      const box = document.getElementById('proAlertIconBox');
      const ic = document.getElementById('proAlertIcon');
      if (isSuccess) {
        box.className = "w-12 h-12 rounded-2xl bg-emerald-50 text-[#10B981] mx-auto flex items-center justify-center text-xl";
        ic.className = "fa-solid fa-circle-check";
      } else {
        box.className = "w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 mx-auto flex items-center justify-center text-xl";
        ic.className = "fa-solid fa-circle-exclamation";
      }
      document.getElementById('proAlertModal').classList.remove('hidden');
    }

    function closeProAlertModal() {
      document.getElementById('proAlertModal').classList.add('hidden');
    }

    function collapseAllFaqItems() {
      document.querySelectorAll('[id^="faqBody-"]').forEach(el => el.classList.add('hidden'));
      document.querySelectorAll('[id^="faqIcon-"]').forEach(ic => {
        ic.className = 'fa-solid fa-chevron-down text-xs text-slate-500 shrink-0 transition-transform';
      });
    }

    function collapseAllSiteDrawers() {
      collapseAllFaqItems();
      inlineDescExpanded = false;
      inlineManualExpanded = false;
      if (typeof diplomaDrawerOpen !== 'undefined' && diplomaDrawerOpen) {
        diplomaDrawerOpen = false;
        const dipBody = document.getElementById('diplomaCollapsibleBody');
        const dipChev = document.getElementById('diplomaDrawerChevron');
        const dipHint = document.getElementById('diplomaDrawerToggleHint');
        if (dipBody) dipBody.classList.add('hidden');
        if (dipChev) dipChev.className = 'fa-solid fa-chevron-down';
        if (dipHint) dipHint.textContent = 'Clic para desplegar diploma y notas';
      }
    }

    function toggleFaqItem(idx) {
      const body = document.getElementById(`faqBody-${idx}`);
      const icon = document.getElementById(`faqIcon-${idx}`);
      if (!body) return;
      const wasHidden = body.classList.contains('hidden');
      collapseAllFaqItems();
      if (wasHidden) {
        body.classList.remove('hidden');
        if (icon) icon.className = 'fa-solid fa-chevron-up text-xs text-[#1A64FF] shrink-0 transition-transform';
      }
    }



    function renderUserSupportHistory() {
      const box = document.getElementById('userSupportHistoryBox');
      const listEl = document.getElementById('userSupportHistoryList');
      const countEl = document.getElementById('userSupportHistoryCount');
      if (!box || !listEl || typeof currentUser === 'undefined' || !currentUser || !currentUser.email) return;

      const myEmail = String(currentUser.email || '').trim().toLowerCase();
      const allInq = (typeof quizzesBank !== 'undefined' && quizzesBank && Array.isArray(quizzesBank.__supportInquiries))
        ? quizzesBank.__supportInquiries
        : [];
      const mine = allInq.filter(x => String(x.email || '').trim().toLowerCase() === myEmail);

      if (!mine.length) {
        box.classList.add('hidden');
        return;
      }
      box.classList.remove('hidden');
      if (countEl) countEl.textContent = String(mine.length);

      listEl.innerHTML = mine.map(item => {
        const hasReply = Boolean(item.adminReply && String(item.adminReply).trim());
        const dt = item.createdAt ? new Date(item.createdAt).toLocaleString('es-SV', { dateStyle: 'short', timeStyle: 'short' }) : '';
        const atts = Array.isArray(item.attachments) ? item.attachments : [];
        return `
          <div class="p-3 rounded-xl border ${hasReply ? 'bg-emerald-50/40 border-emerald-200' : 'bg-slate-50/80 border-slate-200'} space-y-2 text-xs">
            <div class="flex items-center justify-between gap-2">
              <span class="font-mono text-[10px] text-slate-400">${escapeQuizHtml(dt)}</span>
              <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${hasReply ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">
                ${hasReply ? 'Respondida ✓' : 'En revisión'}
              </span>
            </div>
            <p class="text-slate-700 leading-relaxed whitespace-pre-line">${escapeQuizHtml(item.message || '')}</p>
            ${atts.length ? `
              <div class="flex flex-wrap gap-1.5 pt-0.5">
                ${atts.map(a => a.isImage
                  ? `<a href="${a.dataUrl}" target="_blank" class="block w-12 h-12 rounded-lg overflow-hidden border border-slate-200"><img src="${a.dataUrl}" alt="${escapeQuizHtml(a.name)}" class="w-full h-full object-cover"></a>`
                  : `<a href="${a.dataUrl}" download="${escapeQuizHtml(a.name)}" class="px-2 py-1 rounded-lg bg-white border border-slate-200 text-[10.5px] font-bold text-[#1A64FF] hover:underline flex items-center gap-1"><i class="fa-solid fa-file-arrow-down"></i><span>${escapeQuizHtml(a.name)}</span></a>`
                ).join('')}
              </div>
            ` : ''}
            ${hasReply ? `
              <div class="p-2.5 rounded-lg bg-white border border-emerald-200/90 space-y-1">
                <div class="text-[10px] font-extrabold uppercase tracking-wider text-emerald-700 flex items-center gap-1">
                  <i class="fa-solid fa-reply"></i>
                  <span>Respuesta del Equipo IHFB</span>
                </div>
                <p class="text-slate-800 leading-relaxed whitespace-pre-line">${escapeQuizHtml(item.adminReply)}</p>
              </div>
            ` : ''}
          </div>
        `;
      }).join('');
    }

    async function handleSupportSubmit(e) {
      e.preventDefault();
      const nameVal = (document.getElementById('supName')?.value || (currentUser && currentUser.name) || 'Participante').trim();
      const emailVal = (document.getElementById('supEmail')?.value || (currentUser && currentUser.email) || '').trim().toLowerCase();
      const msgVal = (document.getElementById('supMsg')?.value || '').trim();
      if (!msgVal) return;

      const btn = e.target ? e.target.querySelector('button[type="submit"]') : null;
      if (btn) { btn.disabled = true; btn.textContent = 'Enviando...'; }

      const newTicket = {
        id: 'INQ-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6).toUpperCase(),
        name: nameVal,
        email: emailVal,
        role: (currentUser && currentUser.role) ? currentUser.role : 'Participante',
        org: (currentUser && (currentUser.schoolName || currentUser.org)) ? (currentUser.schoolName || currentUser.org) : '',
        message: msgVal,
        status: 'PENDIENTE',
        adminReply: '',
        repliedAt: '',
        repliedBy: '',
        createdAt: new Date().toISOString()
      };

      try {
        if (typeof TRAINING_SUPABASE_URL !== 'undefined' && typeof getSbHeaders === 'function') {
          const getRes = await fetch(`${TRAINING_SUPABASE_URL}/rest/v1/portal_cms_config?id=eq.global&select=quizzes,updated_at`, {
            headers: getSbHeaders()
          });
          if (getRes.ok) {
            const rows = await getRes.json();
            const remoteQuizzes = (Array.isArray(rows) && rows[0] && rows[0].quizzes && typeof rows[0].quizzes === 'object')
              ? rows[0].quizzes
              : (typeof quizzesBank === 'object' && quizzesBank ? quizzesBank : {});
            const prevList = Array.isArray(remoteQuizzes.__supportInquiries) ? remoteQuizzes.__supportInquiries : [];
            remoteQuizzes.__supportInquiries = [newTicket, ...prevList].slice(0, 250);
            if (typeof quizzesBank === 'object' && quizzesBank) {
              quizzesBank.__supportInquiries = remoteQuizzes.__supportInquiries;
            }
            await fetch(`${TRAINING_SUPABASE_URL}/rest/v1/portal_cms_config?id=eq.global`, {
              method: 'PATCH',
              headers: getSbHeaders({ 'Prefer': 'return=minimal' }),
              body: JSON.stringify({
                quizzes: remoteQuizzes,
                updated_at: new Date().toISOString()
              })
            });
          }
        }
      } catch (err) {
        console.warn('Error enviando consulta de soporte:', err);
      } finally {
        if (btn) { btn.disabled = false; btn.textContent = 'Enviar Consulta'; }
      }

      renderUserSupportHistory();
      document.getElementById('supSuccessMsg').classList.remove('hidden');
      document.getElementById('supMsg').value = "";
      setTimeout(() => document.getElementById('supSuccessMsg').classList.add('hidden'), 4500);
    }

    function syncToGoogleSheetsWebhook(user, eventType) {
      if (typeof isReviewerFreeAccessUser === 'function' && isReviewerFreeAccessUser()) return;
      if (!user || !user.email) return;
      const roleMods = getRoleModulesList(user.role);
      sanitizeAndEnforceIntegrity(user.email, user.role);
      const done = roleMods.filter(m => isModuleApprovedForRole(m.id, user.role)).length;
      const pct = roleMods.length ? Math.round((done / roleMods.length) * 100) : 0;

      const db = JSON.parse(localStorage.getItem('ihfb_participants_db_v4') || '[]');
      const idx = db.findIndex(u => String(u.email || '').toLowerCase() === user.email.toLowerCase());
      const updatedRecord = Object.assign({}, idx !== -1 ? db[idx] : {}, user, {
        progress: pct,
        completedModules: done,
        totalModules: roleMods.length,
        lastEvent: eventType,
        updatedAt: new Date().toISOString()
      });
      if (idx !== -1) db[idx] = updatedRecord;
      else db.push(updatedRecord);
      localStorage.setItem('ihfb_participants_db_v4', JSON.stringify(db));

      if (TRAINING_SUPABASE_URL && TRAINING_SUPABASE_KEY) {
        sanitizeAndEnforceIntegrity(user.email, user.role);
        const sbHeaders = getSbHeaders({ "Prefer": "resolution=merge-duplicates" });
        const moduleScoresSummary = roleMods.map(m => {
          const mp = ensureProgressEntry(m.id);
          const initSc = getModuleOriginalInitialScore(m.id);
          const finalSc = getModuleEffectiveFinalScore(m.id, user.role);
          const dispPct = finalSc !== null ? finalSc : (mp.practiceCompleted ? 67 : (mp.materialConfirmed ? 33 : 0));
          const metaParts = [
            `mat=${mp.materialConfirmed ? 1 : 0}`,
            `prac=${mp.practiceCompleted ? 1 : 0}`,
            `quiz=${mp.quizCompleted ? 1 : 0}`,
            `init=${initSc !== null ? initSc : ''}`
          ];
          if (mp.wasReinforced && mp.reinforcementCompleted && mp.reinforcementFinalScore !== null) {
            metaParts.push(`reinf=${formatExactScoreNumber(mp.reinforcementFinalScore)}`);
            metaParts.push(`lev=${finalSc !== null ? finalSc : ''}`);
          }
          return `${m.code}:${dispPct}%[${metaParts.join(';')}]`;
        }).join(' | ');

        const basePayload = {
          email: user.email.toLowerCase(),
          name: user.name,
          role: user.role,
          code: user.code || '',
          org: user.org || '',
          region: user.region || '',
          progress: pct,
          completed_modules: `${done}/${roleMods.length}`,
          last_event: eventType,
          updated_at: updatedRecord.updatedAt
        };

        // Legacy direct POST writes removed: all progress writes are authoritatively handled by Supabase Edge Functions & RLS
      }
    }

    // =====================================================================================
    // MÓDULO DE REFUERZO AUTOMÁTICO (PROMEDIO GLOBAL < 70%) — INTERFAZ OPTIMIZADA EN 4 PASOS
    // =====================================================================================
    let activeReinforcementModId = null;
    let reinfVideoIdx = 0;
    let reinfManualIdx = 0;
    let reinfManualExpanded = false;
    let reinfActiveStage = 1; // 1: Manuales y Videos | 2: Prácticas (Cuadrícula adaptativa) | 3: Quiz de Refuerzo | 4: Acreditación Final
    let reinfQuizQuestionsCache = [];

    function openReinfManual(mIdx) {
      reinfManualIdx = mIdx;
      reinfManualExpanded = true;
      if (activeReinforcementModId) {
        const p = ensureProgressEntry(activeReinforcementModId);
        if (!p.reinfManualRead) {
          p.reinfManualRead = true;
          saveProgressMap();
        }
      }
      renderReinforcementStudioView();
    }

    function closeReinfManualList() {
      reinfManualExpanded = false;
      renderReinforcementStudioView();
    }

    function stepReinfManual(delta) {
      const _rawReinfMods = getReinforcementModulesForUser();
      const reinfMods = (_rawReinfMods.length > 0 || !(typeof isReviewerFreeAccessUser === 'function' && isReviewerFreeAccessUser()))
        ? _rawReinfMods
        : [...getRoleModulesList(currentUser.role), ...(typeof getIndependentModulesList === 'function' ? getIndependentModulesList(currentUser.role) : [])];
      const curMod = reinfMods.find(m => m.id === activeReinforcementModId) || reinfMods[0];
      if (!curMod) return;
      const manuals = getPreloadedReinforcementAssetsForModule(curMod).manuals;
      const next = reinfManualIdx + delta;
      if (next >= 0 && next < manuals.length) {
        reinfManualIdx = next;
        renderReinforcementStudioView();
      }
    }

    function playReinfVideoAndMarkWatched(embedUrl) {
      const c = document.getElementById('reinfLessonThumbCover');
      if (c) c.classList.add('hidden');
      const f = document.getElementById('reinfLessonVideoFrame');
      if (f && embedUrl) {
        f.src = embedUrl + (embedUrl.includes('?') ? '&' : '?') + 'autoplay=1';
      }
      if (activeReinforcementModId) {
        const p = ensureProgressEntry(activeReinforcementModId);
        if (!p.reinfVideoSeen) {
          p.reinfVideoSeen = true;
          saveProgressMap();
          // Update header status badges without reloading the playing video iframe
          const vBadge = document.getElementById('reinfStepVideoBadge');
          if (vBadge) {
            vBadge.className = 'px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs font-extrabold flex items-center gap-2 cursor-pointer transition';
            vBadge.innerHTML = '<span class="w-4 h-4 rounded-full bg-[#10B981] text-white flex items-center justify-center text-[9px]"><i class="fa-solid fa-check"></i></span><span>Video revisado ✓</span>';
          }
          const nextBtn = document.getElementById('btnReinfNextToPractices');
          if (nextBtn) {
            const allDone = getReinforcementModulesForUser().every(m => {
              const mp = ensureProgressEntry(m.id);
              return mp.reinfVideoSeen && mp.reinfManualRead;
            });
            if (allDone) {
              nextBtn.className = 'px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-2 transition shadow-sm cursor-pointer bg-[#10B981] hover:bg-emerald-600 text-white';
            }
          }
        }
      }
    }

    function openReinforcementStudio(preferredModId) {
      const _rawReinfMods = getReinforcementModulesForUser();
      const reinfMods = (_rawReinfMods.length > 0 || !(typeof isReviewerFreeAccessUser === 'function' && isReviewerFreeAccessUser()))
        ? _rawReinfMods
        : [...getRoleModulesList(currentUser.role), ...(typeof getIndependentModulesList === 'function' ? getIndependentModulesList(currentUser.role) : [])];
      const evMods = getReinforcedEvidenceEntriesForUser();
      if (!reinfMods.length && evMods.length > 0) {
        reinfActiveStage = 4;
        switchTab('refuerzo');
        renderReinforcementStudioView();
        return;
      }
      if (!reinfMods.length) {
        showProAlert('Sin módulos en refuerzo', 'Tu promedio general es igual o superior al umbral configurado. No requieres módulo de refuerzo.', true);
        return;
      }
      if (preferredModId && reinfMods.some(m => m.id === preferredModId)) {
        activeReinforcementModId = preferredModId;
      } else if (!activeReinforcementModId || !reinfMods.some(m => m.id === activeReinforcementModId)) {
        const firstPending = reinfMods.find(m => {
          const p = ensureProgressEntry(m.id);
          return !(p.reinfVideoSeen && p.reinfManualRead);
        }) || reinfMods[0];
        activeReinforcementModId = firstPending.id;
      }
      reinfVideoIdx = 0;
      reinfManualIdx = 0;
      reinfManualExpanded = false;
      reinfActiveStage = 1;
      switchTab('refuerzo');
      renderReinforcementStudioView();
    }

    function selectReinforcementModule(modId) {
      activeReinforcementModId = modId;
      reinfVideoIdx = 0;
      reinfManualIdx = 0;
      reinfManualExpanded = false;
      renderReinforcementStudioView();
    }

    function toggleReinforcementCheck(kind, val) {
      if (!activeReinforcementModId) return;
      const p = ensureProgressEntry(activeReinforcementModId);
      if (kind === 'video') p.reinfVideoSeen = Boolean(val);
      if (kind === 'manual') p.reinfManualRead = Boolean(val);
      saveProgressMap();
      renderReinforcementStudioView();
    }

    function goToReinforcementPracticesGrid() {
      const _rawReinfMods = getReinforcementModulesForUser();
      const reinfMods = (_rawReinfMods.length > 0 || !(typeof isReviewerFreeAccessUser === 'function' && isReviewerFreeAccessUser()))
        ? _rawReinfMods
        : [...getRoleModulesList(currentUser.role), ...(typeof getIndependentModulesList === 'function' ? getIndependentModulesList(currentUser.role) : [])];
      if (!reinfMods.length) return;
      const allStudied = reinfMods.every(m => {
        const p = ensureProgressEntry(m.id);
        return p.reinfVideoSeen && p.reinfManualRead;
      });
     if (!allStudied && !(typeof isReviewerFreeAccessUser === 'function' && isReviewerFreeAccessUser())) {
        showProAlert('Completa los Manuales y Videos', 'Marca «Video visto» y «Manual leído» en cada módulo listado antes de avanzar a las prácticas de refuerzo.', false);
        return;
      }
      reinfActiveStage = 2;
      renderReinforcementStudioView();
    }

    function launchReinforcementPracticeForModule(modId) {
      const p = ensureProgressEntry(modId);
      p.reinfPracticeStarted = true;
      saveProgressMap();
      currentSelectedModuleId = modId;
      openPracticeStudioModal(modId, true);
    }

    function markReinforcementPracticeVerified(modId) {
      const p = ensureProgressEntry(modId);
      p.reinfPracticeDone = true;
      saveProgressMap();
      renderReinforcementStudioView();
    }

    let reinfActiveQuizModId = null;

    function collectIncorrectQuestionsForSingleModule(mod) {
      const collected = [];
      if (!mod) return collected;
      const p = ensureProgressEntry(mod.id);
      const qCfg = quizzesBank[mod.id] || { questions: [] };
      const allQs = qCfg.questions || [];
      let attemptAnswers = (p.quizAttempt && Array.isArray(p.quizAttempt.answers)) ? p.quizAttempt.answers : [];
      if (!attemptAnswers.length && currentUser && currentUser.email) {
        try {
          const savedAtt = JSON.parse(localStorage.getItem(`ihfb_quiz_attempts_v1_${currentUser.email.toLowerCase()}`) || '{}');
          if (savedAtt[mod.id] && Array.isArray(savedAtt[mod.id].answers)) {
            attemptAnswers = savedAtt[mod.id].answers;
          }
        } catch (e) {}
      }

      if (attemptAnswers.length > 0) {
        attemptAnswers.forEach((ans, idx) => {
          if (ans && ans.isCorrect === false && allQs[idx]) {
            collected.push(Object.assign({}, JSON.parse(JSON.stringify(allQs[idx])), {
              _sourceModId: mod.id,
              _sourceModCode: mod.code,
              _sourceModTitle: mod.title
            }));
          }
        });
      }
      if (!collected.length && allQs.length > 0) {
        allQs.forEach(qItem => {
          collected.push(Object.assign({}, JSON.parse(JSON.stringify(qItem)), {
            _sourceModId: mod.id,
            _sourceModCode: mod.code,
            _sourceModTitle: mod.title
          }));
        });
      }
      return collected;
    }

    function selectReinforcementQuizModule(modId) {
      const _rawReinfMods = getReinforcementModulesForUser();
      const reinfMods = (_rawReinfMods.length > 0 || !(typeof isReviewerFreeAccessUser === 'function' && isReviewerFreeAccessUser()))
        ? _rawReinfMods
        : [...getRoleModulesList(currentUser.role), ...(typeof getIndependentModulesList === 'function' ? getIndependentModulesList(currentUser.role) : [])];
      if (!reinfMods.length) return;
      const firstPending = reinfMods[0];
      if (modId !== firstPending.id) {
        showProAlert('Quiz Bloqueado', `Debes aprobar primero el Quiz de Refuerzo de ${firstPending.code} antes de continuar con los siguientes módulos.`, false);
        return;
      }
      reinfActiveQuizModId = firstPending.id;
      reinfQuizQuestionsCache = collectIncorrectQuestionsForSingleModule(firstPending);
      initQuizRuntimeForModule('REFUERZO', reinfQuizQuestionsCache);
      renderReinforcementStudioView();
    }

    function startRecoveryQuizInStudio(preferredQuizModId) {
      const _rawReinfMods = getReinforcementModulesForUser();
      const reinfMods = (_rawReinfMods.length > 0 || !(typeof isReviewerFreeAccessUser === 'function' && isReviewerFreeAccessUser()))
        ? _rawReinfMods
        : [...getRoleModulesList(currentUser.role), ...(typeof getIndependentModulesList === 'function' ? getIndependentModulesList(currentUser.role) : [])];
      if (!reinfMods.length) return;
      const allPracticesDone = reinfMods.every(m => {
        const p = ensureProgressEntry(m.id);
        return p.reinfPracticeDone || (isPracticeAt100(m.id) && p.reinfPracticeStarted);
      });
    if (!allPracticesDone && !(typeof isReviewerFreeAccessUser === 'function' && isReviewerFreeAccessUser())) {
        showProAlert('Completa las prácticas de refuerzo', 'Realiza y confirma todas las prácticas mostradas en la cuadrícula antes de presentar los Quizzes de Refuerzo.', false);
        return;
      }
      const targetMod = (preferredQuizModId && reinfMods.find(m => m.id === preferredQuizModId))
        || (reinfActiveQuizModId && reinfMods.find(m => m.id === reinfActiveQuizModId))
        || reinfMods[0];
      reinfActiveQuizModId = targetMod.id;
      reinfQuizQuestionsCache = collectIncorrectQuestionsForSingleModule(targetMod);
      initQuizRuntimeForModule('REFUERZO', reinfQuizQuestionsCache);
      reinfActiveStage = 3;
      renderReinforcementStudioView();
    }

    function submitRecoveryQuizInStudio(e) {
      e.preventDefault();
      const _rawReinfMods = getReinforcementModulesForUser();
      const reinfMods = (_rawReinfMods.length > 0 || !(typeof isReviewerFreeAccessUser === 'function' && isReviewerFreeAccessUser()))
        ? _rawReinfMods
        : [...getRoleModulesList(currentUser.role), ...(typeof getIndependentModulesList === 'function' ? getIndependentModulesList(currentUser.role) : [])];
      if (!reinfMods.length || !reinfQuizQuestionsCache.length) return;
      const targetMod = reinfMods.find(m => m.id === reinfActiveQuizModId) || reinfMods[0];
      if (!targetMod) return;

      const evalRes = evaluateQuizAnswersFromDOM(reinfQuizQuestionsCache);
      if (!evalRes) return;
      const th = getRoleThresholds(currentUser.role);
      const recoveryPct = evalRes.totalAutoPts > 0
        ? Math.round(((evalRes.earnedPts / evalRes.totalAutoPts) * 100 + Number.EPSILON) * 100) / 100
        : 100;
      const passedRecovery = recoveryPct >= th.minReinforcementPass;

      if (passedRecovery) {
        const p = ensureProgressEntry(targetMod.id);
        const initSc = getModuleOriginalInitialScore(targetMod.id);
        const modMin = getModuleMinPassForRole(targetMod.id, currentUser.role);
        const finalLeveled = Number(modMin);

        p.initialScore = initSc;
        p.previousScoreBeforeReinforcement = initSc;
        p.score = initSc; // Keep original initial grade intact!
        p.reinforcementFinalScore = recoveryPct;
        p.leveledFinalScore = finalLeveled;
        p.quizCompleted = true;
        p.needsReinforcement = false;
        p.reinforcementCompleted = true;
        p.wasReinforced = true;

        const remainingMods = getReinforcementModulesForUser();
        const allEvMods = getReinforcedEvidenceEntriesForUser();
        moduleProgressMap['__REFUERZO_EVIDENCE__'] = {
          completed: remainingMods.length === 0,
          score: recoveryPct,
          completedAt: new Date().toLocaleDateString('es-ES'),
          modules: allEvMods.map(m => m.code)
        };

        saveProgressMap();
        refreshAllWorkspaceUI();
        if (!(typeof isEphemeralAdminSession === 'function' && isEphemeralAdminSession())) {
          syncToGoogleSheetsWebhook(currentUser, `Quiz Refuerzo ${targetMod.code} Aprobado: ${recoveryPct}% (Final: ${finalLeveled}%)`);
          if (typeof persistModuleProgressToCloud === 'function') {
            persistModuleProgressToCloud(
              targetMod.id,
              `Quiz Refuerzo ${targetMod.code} Aprobado: ${recoveryPct}%`,
              {
                attemptType: 'REINFORCEMENT',
                score: recoveryPct,
                earnedPts: earnedPts,
                totalPts: totalPts,
                answers: evalRes.attemptAnswers || []
              }
            );
          }
        }

        if (typeof invokeProtectedEdgeFunction === 'function' && currentUser && currentUser.email) {
          const reinfUserAnswers = reinfQuizQuestionsCache.map((qItem, idx) => {
            const ansObj = evalRes.attemptAnswers[idx] || {};
            if (qItem.type === 'tf') {
              const selRadio = document.querySelector(`input[name="q_${idx}"]:checked`);
              return { value: selRadio ? (selRadio.value === 'true') : null, displayAnswer: ansObj.userAnswer || '' };
            }
            const selRadio = document.querySelector(`input[name="q_${idx}"]:checked`);
            const selDrop = document.querySelector(`select[name="q_${idx}"]`);
            const numVal = selRadio ? Number(selRadio.value) : (selDrop ? Number(selDrop.value) : null);
            return { value: numVal, displayAnswer: ansObj.userAnswer || '' };
          });

          invokeProtectedEdgeFunction('submit-reinforcement-quiz', {
            moduleId: targetMod.id,
            userAnswers: reinfUserAnswers
          }).catch(() => {});
        }

        if (remainingMods.length > 0) {
          reinfActiveQuizModId = remainingMods[0].id;
          reinfQuizQuestionsCache = collectIncorrectQuestionsForSingleModule(remainingMods[0]);
          initQuizRuntimeForModule('REFUERZO', reinfQuizQuestionsCache);
          reinfActiveStage = 3;
          renderReinforcementStudioView();
          showProAlert(`¡Refuerzo de ${targetMod.code} Aprobado!`, `Obtuviste ${recoveryPct}% en el refuerzo de ${targetMod.code} (Nota Inicial: ${initSc}% → Nota Final: ${finalLeveled}%). Continúa con el siguiente módulo pendiente (${remainingMods[0].code}).`, true);
        } else {
          reinfActiveStage = 4;
          renderReinforcementStudioView();
        }
      } else {
        // Retry ONLY this module's reinforcement quiz until scoring >= minReinforcementPass (80%)
        reinfQuizQuestionsCache = collectIncorrectQuestionsForSingleModule(targetMod);
        initQuizRuntimeForModule('REFUERZO', reinfQuizQuestionsCache);
        renderReinforcementStudioView();
        showProAlert(`Reintento Requerido en ${targetMod.code}`, `Obtuviste ${recoveryPct}% en el Quiz de Refuerzo de ${targetMod.code} (mínimo requerido: ${th.minReinforcementPass}%). Repasa las preguntas falladas e inténtalo de nuevo.`, false);
      }
    }

    function renderReinforcementStudioView() {
      const host = document.getElementById('reinforcementStudioContainer');
      if (!host) return;
      const _rawReinfMods = getReinforcementModulesForUser();
      const reinfMods = (_rawReinfMods.length > 0 || !(typeof isReviewerFreeAccessUser === 'function' && isReviewerFreeAccessUser()))
        ? _rawReinfMods
        : [...getRoleModulesList(currentUser.role), ...(typeof getIndependentModulesList === 'function' ? getIndependentModulesList(currentUser.role) : [])];

      if (reinfActiveStage === 4 && reinfMods.length === 0) {
        const evInfo = moduleProgressMap['__REFUERZO_EVIDENCE__'] || {};
        const evMods = getReinforcedEvidenceEntriesForUser();
        const evCodesStr = (evInfo.modules && evInfo.modules.length ? evInfo.modules : evMods.map(m => m.code)).join(', ');
        host.innerHTML = `
          <div class="min-h-[72vh] flex items-center justify-center">
            <div class="pro-card p-8 sm:p-12 max-w-2xl w-full text-center space-y-5 bg-white border-emerald-200 shadow-lg">
              <div class="w-16 h-16 rounded-2xl bg-emerald-50 text-[#10B981] mx-auto flex items-center justify-center text-3xl border border-emerald-200">
                <i class="fa-solid fa-award"></i>
              </div>
              <div class="space-y-2">
                <span class="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-extrabold uppercase tracking-wider">Evidencia de Refuerzo Registrada</span>
                <h3 class="text-xl sm:text-2xl font-extrabold text-slate-900">¡Módulo de Refuerzo Aprobado!</h3>
                <p class="text-xs sm:text-sm text-slate-600 max-w-lg mx-auto leading-relaxed">
                  Has superado el repaso, las prácticas y el Quiz de Refuerzo${evInfo.score ? ` con <strong>${evInfo.score}%</strong>` : ''}${evCodesStr ? ` (${evCodesStr})` : ''}. Tu promedio ha sido nivelado y tu diploma oficial ya está disponible.
                </p>
              </div>
              <div class="pt-2">
                <button type="button" onclick="switchTab('progreso')" class="px-6 py-3 rounded-xl bg-[#0B0F17] hover:bg-[#1A64FF] text-white text-xs sm:text-sm font-extrabold shadow-md cursor-pointer">
                  Ver Progreso y Diploma Oficial →
                </button>
              </div>
            </div>
          </div>
        `;
        return;
      }

      if (!reinfMods.length) {
        host.innerHTML = `
          <div class="pro-card p-8 text-center space-y-3 bg-white">
            <div class="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 mx-auto flex items-center justify-center text-xl">
              <i class="fa-solid fa-circle-check"></i>
            </div>
            <h3 class="text-base font-extrabold text-slate-900">¡Sin módulos pendientes de refuerzo!</h3>
            <p class="text-xs text-slate-500 max-w-md mx-auto">Tu promedio general es igual o superior al 70%. Puedes continuar con tu ruta principal de aprendizaje.</p>
            <button type="button" onclick="switchTab('modulos')" class="px-5 py-2.5 rounded-xl bg-[#0B0F17] hover:bg-[#1A64FF] text-white text-xs font-bold cursor-pointer">Ir a Módulos</button>
          </div>
        `;
        return;
      }

      if (!activeReinforcementModId || !reinfMods.some(m => m.id === activeReinforcementModId)) {
        activeReinforcementModId = reinfMods[0].id;
      }
      const curMod = reinfMods.find(m => m.id === activeReinforcementModId) || reinfMods[0];
      const curProg = ensureProgressEntry(curMod.id);

      const studiedCount = reinfMods.filter(m => {
        const p = ensureProgressEntry(m.id);
        return p.reinfVideoSeen && p.reinfManualRead;
      }).length;
      const practicesDoneCount = reinfMods.filter(m => {
        const p = ensureProgressEntry(m.id);
        return p.reinfPracticeDone || (isPracticeAt100(m.id) && p.reinfPracticeStarted);
      }).length;

      const s1Done = studiedCount === reinfMods.length;
      const s2Done = s1Done && practicesDoneCount === reinfMods.length;
      const s3Done = false;
      const s4Done = false;

      const stepperSteps = [
        { num: 1, label: 'Manuales y Videos', sub: `${studiedCount}/${reinfMods.length} módulos`, done: s1Done, active: reinfActiveStage === 1, onClick: `reinfActiveStage=1; renderReinforcementStudioView()` },
        { num: 2, label: 'Prácticas en Vivo', sub: `${practicesDoneCount}/${reinfMods.length} listas`, done: s2Done, active: reinfActiveStage === 2, onClick: `goToReinforcementPracticesGrid()` },
        { num: 3, label: 'Quiz de Refuerzo', sub: 'Preguntas falladas', done: s3Done, active: reinfActiveStage === 3, onClick: `startRecoveryQuizInStudio()` },
        { num: 4, label: 'Acreditación Final', sub: 'Diploma oficial', done: s4Done, active: reinfActiveStage === 4, onClick: (typeof isReviewerFreeAccessUser === 'function' && isReviewerFreeAccessUser()) ? `reinfActiveStage=4; renderReinforcementStudioView()` : `showProAlert('Completa el Quiz de Refuerzo', 'Aprueba primero el Quiz de Refuerzo para obtener la acreditación final.', false)` }
      ];
      const fillPct = reinfActiveStage === 4 ? 100 : (reinfActiveStage === 3 ? 67 : (reinfActiveStage === 2 ? 33 : 0));

      const admReinf = getAdminReinforcementConfigModule();
      const reinfModCode = (admReinf && admReinf.code && admReinf.code !== 'M8') ? admReinf.code : 'REF';
      const reinfModTitle = (admReinf && admReinf.title) || 'Refuerzo';
      const reinfModIcon = (admReinf && admReinf.icon) || 'fa-graduation-cap';
      const reinfModChar = (admReinf && admReinf.characterImg) || '';

      const stepperBarHTML = `
        <div class="pro-card p-4 sm:p-5 bg-white border-slate-200 shadow-sm space-y-4">
          <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div class="flex items-center gap-3 shrink-0">
              ${reinfModChar
                ? `<img src="${reinfModChar}" alt="${escapeQuizHtml(reinfModTitle)}" class="w-10 h-10 rounded-xl object-contain bg-slate-50 border border-slate-200 p-1 shrink-0">`
                : `<span class="w-9 h-9 rounded-xl bg-[#0B0F17] text-white flex items-center justify-center text-sm shadow-xs"><i class="fa-solid ${escapeQuizHtml(reinfModIcon)}"></i></span>`}
              <div>
                <div class="flex items-center gap-2">
                  <span class="font-mono text-[11px] font-extrabold text-[#1A64FF]">${escapeQuizHtml(reinfModCode)}</span>
                  <span class="text-xs font-bold text-slate-500">${reinfMods.length} módulo(s) a reforzar</span>
                </div>
                <h3 class="text-sm sm:text-base font-extrabold text-slate-900 mt-0.5">${escapeQuizHtml(reinfModTitle)}</h3>
              </div>
            </div>

            <div class="relative flex-1 max-w-2xl mx-auto w-full py-1">
              <div class="absolute top-4 left-[12%] right-[12%] h-0.5 bg-slate-200 rounded-full">
                <div class="h-full bg-[#10B981] rounded-full transition-all duration-500" style="width:${fillPct}%"></div>
              </div>
              <div class="relative z-10 grid grid-cols-4 gap-1 text-center">
                ${stepperSteps.map(st => `
                  <div onclick="${st.onClick}" class="cursor-pointer flex flex-col items-center">
                    <div class="w-7 h-7 rounded-full mx-auto flex items-center justify-center text-[11px] font-extrabold transition ${st.done ? 'bg-[#10B981] text-white' : (st.active ? 'bg-[#0B0F17] text-white ring-3 ring-slate-300' : 'bg-white border-2 border-slate-300 text-slate-500')}">
                      ${st.done ? '<i class="fa-solid fa-check"></i>' : st.num}
                    </div>
                    <div class="text-[10.5px] font-extrabold mt-1 ${st.active || st.done ? 'text-slate-900' : 'text-slate-500'} truncate max-w-full">${st.label}</div>
                    <div class="text-[9.5px] font-semibold ${st.done ? 'text-[#10B981]' : 'text-slate-400'}">${st.sub}</div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      `;

      // STAGE 2: ADAPTIVE GRID OF PRACTICES (NO PREVIOUS GRADE SHOWN!)
      if (reinfActiveStage === 2) {
        const gridColsClass = reinfMods.length === 1
          ? 'grid-cols-1 max-w-xl mx-auto'
          : (reinfMods.length === 2 ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3');

        host.innerHTML = `
          ${stepperBarHTML}
          <div class="pro-card p-6 sm:p-7 bg-white border-slate-200 shadow-lg space-y-6">
            <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <h4 class="text-base sm:text-lg font-extrabold text-slate-900">Prácticas Interactivas de Refuerzo</h4>
                <p class="text-xs text-slate-500">Completa la práctica en vivo de cada módulo listado a continuación para habilitar el Quiz de Refuerzo.</p>
              </div>
              <div class="flex items-center gap-2">
                <button type="button" onclick="reinfActiveStage=1; renderReinforcementStudioView()"
                        class="px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-700 cursor-pointer">
                  ← Manuales y Videos
                </button>
                <button type="button" onclick="startRecoveryQuizInStudio()"
                        class="px-5 py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-2 transition shadow-sm cursor-pointer ${s2Done ? 'bg-[#10B981] hover:bg-emerald-600 text-white' : 'bg-slate-200 text-slate-500'}">
                  <span>Ir a Quiz de Refuerzo (Paso 3) →</span>
                </button>
              </div>
            </div>

            <div class="grid ${gridColsClass} gap-4">
              ${reinfMods.map(m => {
                const mp = ensureProgressEntry(m.id);
                const isDone = Boolean(mp.reinfPracticeDone || (isPracticeAt100(m.id) && mp.reinfPracticeStarted));
                return `
                  <div class="p-5 rounded-2xl border ${isDone ? 'border-emerald-300 bg-emerald-50/35' : 'border-slate-200 bg-slate-50/60'} flex flex-col justify-between gap-4 transition hover:shadow-md">
                    <div class="space-y-2.5">
                      <div class="flex items-center justify-between gap-2">
                        <span class="px-2.5 py-1 rounded-lg bg-[#0B0F17] text-white font-mono text-xs font-extrabold">${m.code}</span>
                        <span class="px-2.5 py-0.5 rounded-full text-[10.5px] font-bold ${isDone ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-800'}">
                          ${isDone ? 'Práctica Completada ✓' : 'Pendiente de práctica'}
                        </span>
                      </div>
                      <h5 class="text-sm sm:text-base font-extrabold text-slate-900 leading-snug">${m.title}</h5>
                      <p class="text-xs text-slate-600 line-clamp-2">${m.desc || 'Simulación operativa guiada.'}</p>
                    </div>

                    <div class="space-y-2 pt-2 border-t border-slate-200/80">
                      <button type="button" onclick="launchReinforcementPracticeForModule('${m.id}')"
                              class="w-full py-2.5 px-4 rounded-xl bg-[#0B0F17] hover:bg-[#1A64FF] text-white text-xs font-extrabold flex items-center justify-center gap-2 transition cursor-pointer">
                        <i class="fa-solid fa-play text-[10px]"></i>
                        <span>${isDone ? 'Repetir Práctica en Vivo' : 'Iniciar Práctica en Vivo'}</span>
                      </button>

                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `;
        return;
      }

      // STAGE 3: PER-MODULE RECOVERY QUIZ (ONLY INCORRECT QUESTIONS FROM EACH MODULE < 70%)
      if (reinfActiveStage === 3) {
        const thBadge = getRoleThresholds(currentUser.role).minReinforcementPass;
        const activeQuizMod = reinfMods.find(m => m.id === reinfActiveQuizModId) || reinfMods[0];
        if (activeQuizMod && activeQuizMod.id !== reinfActiveQuizModId) {
          reinfActiveQuizModId = activeQuizMod.id;
          reinfQuizQuestionsCache = collectIncorrectQuestionsForSingleModule(activeQuizMod);
          initQuizRuntimeForModule('REFUERZO', reinfQuizQuestionsCache);
        }
        const roleModsAllForTabs = getRoleModulesList(currentUser.role).filter(m => {
          const p = ensureProgressEntry(m.id);
          const initSc = getModuleOriginalInitialScore(m.id);
          const modMin = getModuleMinPassForRole(m.id, currentUser.role);
          return p.wasReinforced || (initSc !== null && Number(initSc) < modMin);
        });

        const firstPendingModId = reinfMods[0] ? reinfMods[0].id : null;
        host.innerHTML = `
          ${stepperBarHTML}
          <div class="pro-card p-6 sm:p-8 max-w-3xl mx-auto bg-white border-slate-200 shadow-lg space-y-6">
            ${roleModsAllForTabs.length > 1 ? `
              <div class="flex flex-wrap items-center gap-2 pb-3 border-b border-slate-100">
                ${roleModsAllForTabs.map(m => {
                  const mp = ensureProgressEntry(m.id);
                  const isDoneMod = Boolean(mp.wasReinforced && mp.reinforcementCompleted);
                  const isUnlockedMod = !isDoneMod && m.id === firstPendingModId;
                  const isLockedMod = !isDoneMod && !isUnlockedMod;
                  return `
                    <button type="button" ${isDoneMod || isLockedMod ? 'disabled' : `onclick="selectReinforcementQuizModule('${m.id}')"`}
                            title="${isLockedMod ? 'Aprueba primero el módulo anterior' : ''}"
                            class="px-3 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition ${isDoneMod ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 cursor-default' : (isUnlockedMod ? 'bg-[#0B0F17] text-white shadow-xs cursor-pointer' : 'bg-slate-100 text-slate-400 border border-slate-200/80 opacity-75 cursor-not-allowed')}">
                      <span class="font-mono">${m.code}</span>
                      <span>${isDoneMod ? '✓ Aprobado' : (isUnlockedMod ? 'En curso' : '🔒 Bloqueado')}</span>
                    </button>
                  `;
                }).join('')}
              </div>
            ` : ''}

            <div class="border-b border-slate-100 pb-4 flex items-center justify-between flex-wrap gap-2">
              <div>
                <span class="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800">Quiz de Refuerzo • ${escapeQuizHtml(activeQuizMod ? activeQuizMod.code : reinfModCode)}</span>
                <h3 class="text-lg font-extrabold text-slate-900 mt-2">${escapeQuizHtml(activeQuizMod ? activeQuizMod.title : 'Refuerzo')} (${reinfQuizQuestionsCache.length} preguntas falladas)</h3>
                <p class="text-xs text-slate-500 mt-0.5">Aprueba con mínimo ${thBadge}% para nivelar este módulo.</p>
              </div>
              <div class="flex items-center gap-2">
                <span class="text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1 rounded-full">Mínimo ${thBadge}%</span>
                <button type="button" onclick="reinfActiveStage=2; renderReinforcementStudioView()"
                        class="px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-700 cursor-pointer">
                  ← Prácticas
                </button>
              </div>
            </div>

            <form onsubmit="submitRecoveryQuizInStudio(event)" class="space-y-6">
              <div class="space-y-5">
                ${buildQuizQuestionsListHTML(reinfQuizQuestionsCache)}
              </div>

              <div class="pt-4 border-t border-slate-100 flex items-center justify-between gap-3 flex-wrap">
                <span class="text-xs text-slate-500 font-medium">Si obtienes menos de ${thBadge}%, podrás reintentar este módulo.</span>
                <button type="submit" class="px-6 py-2.5 bg-[#0B0F17] hover:bg-[#1A64FF] text-white font-bold text-xs rounded-xl shadow-sm transition flex items-center gap-2 cursor-pointer">
                  <i class="fa-solid fa-check-circle"></i>
                  <span>Calificar Quiz de ${escapeQuizHtml(activeQuizMod ? activeQuizMod.code : '')}</span>
                </button>
              </div>
            </form>
          </div>
        `;
        return;
      }

      // STAGE 1: CLEAN DUAL STUDIO (COLLAPSIBLE MANUALS LIKE REGULAR MODULES + INTUITIVE REVIEW PILLS)
      const preloadedAssets = getPreloadedReinforcementAssetsForModule(curMod);
      const videos = preloadedAssets.videos;
      if (reinfVideoIdx >= videos.length) reinfVideoIdx = 0;
      const activeVid = videos[reinfVideoIdx] || { title: curMod.title, url: '' };

      const manuals = preloadedAssets.manuals;
      if (reinfManualIdx >= manuals.length) reinfManualIdx = 0;
      const activeMan = manuals[reinfManualIdx] || { title: 'Manual Operativo', url: '' };
      const pdfEmbedUrl = formatManualPdfEmbedUrl(activeMan.url);
      const hasRealPdf = pdfEmbedUrl && pdfEmbedUrl !== 'https://drive.google.com';

      const vSeen = Boolean(curProg.reinfVideoSeen);
      const mRead = Boolean(curProg.reinfManualRead);

      const rightManualColumnHTML = !reinfManualExpanded ? `
        <div class="space-y-3.5">
          <div class="text-[11px] font-extrabold uppercase tracking-widest text-slate-700 border-b border-slate-200 pb-2.5 flex items-center justify-between">
            <span><i class="fa-solid fa-book-open text-[#1A64FF] mr-1.5"></i>MANUALES RELACIONADOS (${manuals.length})</span>
            <span class="font-mono text-[10px] text-slate-400">${escapeQuizHtml(curMod.code)}</span>
          </div>
          <div class="space-y-2.5">
            ${manuals.map((mn, mIdx) => `
              <div onclick="openReinfManual(${mIdx})" class="p-4 rounded-xl bg-white border border-slate-200 hover:border-[#1A64FF] hover:shadow-md transition cursor-pointer flex items-center justify-between gap-3 group">
                <div class="flex items-center gap-3 min-w-0">
                  <span class="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-blue-50 text-slate-700 group-hover:text-[#1A64FF] font-mono text-xs font-extrabold flex items-center justify-center shrink-0 transition">${escapeQuizHtml(curMod.code)}.${mIdx + 1}</span>
                  <div class="min-w-0">
                    <div class="text-xs sm:text-sm font-extrabold text-slate-900 group-hover:text-[#1A64FF] truncate">${escapeQuizHtml(mn.title)}</div>
                    <div class="text-[11px] text-slate-400">Clic para desplegar manual PDF sin detener el video</div>
                  </div>
                </div>
                <span class="w-8 h-8 rounded-lg bg-slate-50 group-hover:bg-[#1A64FF] text-slate-500 group-hover:text-white flex items-center justify-center shrink-0 transition">
                  <i class="fa-solid fa-arrow-down text-xs"></i>
                </span>
              </div>
            `).join('')}
          </div>
        </div>
      ` : `
        <div class="flex flex-col h-full space-y-3">
          <div class="flex items-center justify-between gap-2 flex-wrap">
            <button type="button" onclick="closeReinfManualList()" class="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-[11px] font-bold text-slate-700 cursor-pointer shadow-2xs">
              ← Volver a manuales (${manuals.length})
            </button>
            ${activeMan.url ? `<a href="${activeMan.url}" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-[11px] font-bold text-[#1A64FF] shadow-2xs"><i class="fa-solid fa-arrow-up-right-from-square mr-1"></i>Abrir PDF</a>` : ''}
          </div>

          <div class="flex items-center justify-between gap-2 bg-white px-3.5 py-2 rounded-xl border border-slate-200">
            <div class="flex items-center gap-2 min-w-0">
              <span class="font-mono text-[11px] font-extrabold px-2 py-0.5 rounded bg-slate-100 text-slate-800 shrink-0">${escapeQuizHtml(curMod.code)}.${reinfManualIdx + 1}</span>
              <span class="text-xs sm:text-[13px] font-extrabold text-slate-900 truncate">${escapeQuizHtml(activeMan.title)}</span>
            </div>
            ${manuals.length > 1 ? `
              <div class="flex items-center gap-1.5 shrink-0 text-xs">
                <button type="button" onclick="stepReinfManual(-1)" ${reinfManualIdx <= 0 ? 'disabled' : ''} class="px-2 py-1 rounded-lg border border-slate-200 font-semibold disabled:opacity-40 cursor-pointer hover:bg-slate-50">‹</button>
                <span class="font-mono font-bold text-slate-600 px-1">${reinfManualIdx + 1}/${manuals.length}</span>
                <button type="button" onclick="stepReinfManual(1)" ${reinfManualIdx >= manuals.length - 1 ? 'disabled' : ''} class="px-2 py-1 rounded-lg border border-slate-200 font-semibold disabled:opacity-40 cursor-pointer hover:bg-slate-50">›</button>
              </div>
            ` : ''}
          </div>

          ${hasRealPdf ? `
            <div class="relative flex-1 min-h-[62vh] bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
              <div id="reinfPdfLoader" class="absolute inset-0 bg-slate-50 flex flex-col items-center justify-center gap-2.5 text-slate-500 z-10 pointer-events-none">
                <span class="w-8 h-8 rounded-full border-3 border-slate-200 border-t-[#1A64FF] animate-spin"></span>
                <span class="text-xs font-bold text-slate-700">Cargando documento PDF...</span>
              </div>
              <iframe src="${pdfEmbedUrl}" onload="const ld=document.getElementById('reinfPdfLoader'); if(ld) ld.classList.add('hidden');" class="relative z-20 w-full h-[62vh] bg-transparent" frameborder="0"></iframe>
            </div>
          ` : `
            <div class="flex-1 min-h-[260px] rounded-xl border border-dashed border-slate-300 bg-white p-6 flex flex-col items-center justify-center text-center space-y-2">
              <i class="fa-solid fa-book-open text-2xl text-slate-400"></i>
              <div class="text-xs font-bold text-slate-700">Guía de Repaso — ${escapeQuizHtml(curMod.code)}</div>
            </div>
          `}
        </div>
      `;

      host.innerHTML = `
        ${stepperBarHTML}

        <!-- Clean Pill Tabs ONLY for the failed (< 70%) modules -->
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex flex-wrap gap-2">
            ${reinfMods.map(m => {
              const mp = ensureProgressEntry(m.id);
              const done = mp.reinfVideoSeen && mp.reinfManualRead;
              const isAct = m.id === curMod.id;
              return `
                <button type="button" onclick="selectReinforcementModule('${m.id}')"
                        class="px-3.5 py-2 rounded-xl text-xs font-extrabold transition flex items-center gap-2 cursor-pointer ${isAct ? 'bg-[#0B0F17] text-white shadow-sm' : 'bg-white border border-slate-200 text-slate-700 hover:border-slate-400'}">
                  <span class="w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-mono ${done ? 'bg-[#10B981] text-white' : (isAct ? 'bg-[#1A64FF] text-white' : 'bg-slate-100 text-slate-600')}">
                    ${done ? '✓' : m.code}
                  </span>
                  <span>${m.title}</span>
                </button>
              `;
            }).join('')}
          </div>

          <button type="button" id="btnReinfNextToPractices" onclick="goToReinforcementPracticesGrid()"
                  class="px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-2 transition shadow-sm cursor-pointer ${s1Done ? 'bg-[#10B981] hover:bg-emerald-600 text-white' : 'bg-slate-200 text-slate-500 hover:bg-slate-300'}">
            <span>Ir a Práctica (Paso 2) →</span>
          </button>
        </div>

        <div class="pro-card overflow-hidden border-slate-200 shadow-lg bg-white">
          <div class="px-4 sm:px-5 py-3 bg-slate-50/90 border-b border-slate-200 flex items-center justify-between gap-3 flex-wrap">
            <div class="flex items-center gap-2">
              <span class="px-2.5 py-0.5 rounded-md bg-[#0B0F17] text-white font-display text-[10px] font-bold uppercase tracking-wider">${escapeQuizHtml(curMod.code)}</span>
              <span class="text-xs font-extrabold text-slate-900">${escapeQuizHtml(curMod.title)}</span>
            </div>

            <!-- Guided, intuitive verification pills (auto-marked on video play / manual open, or clickable directly) -->
            <div class="flex items-center gap-2 flex-wrap ml-auto">
              <button type="button" id="reinfStepVideoBadge" onclick="toggleReinforcementCheck('video', ${!vSeen})"
                      title="Se marca automáticamente al reproducir el video o haciendo clic aquí"
                      class="px-3 py-1.5 rounded-xl border text-xs font-extrabold transition flex items-center gap-2 cursor-pointer ${vSeen ? 'bg-emerald-50 border-emerald-300 text-emerald-800' : 'bg-amber-50/80 border-amber-300 text-amber-900 hover:bg-amber-100'}">
                <span class="w-4 h-4 rounded-full flex items-center justify-center text-[9px] shrink-0 ${vSeen ? 'bg-[#10B981] text-white' : 'bg-amber-500 text-white'}">
                  <i class="fa-solid ${vSeen ? 'fa-check' : 'fa-play'}"></i>
                </span>
                <span>${vSeen ? 'Video revisado ✓' : '1. Ver y confirmar video'}</span>
              </button>

              <button type="button" id="reinfStepManualBadge" onclick="toggleReinforcementCheck('manual', ${!mRead})"
                      title="Se marca automáticamente al desplegar el manual PDF o haciendo clic aquí"
                      class="px-3 py-1.5 rounded-xl border text-xs font-extrabold transition flex items-center gap-2 cursor-pointer ${mRead ? 'bg-emerald-50 border-emerald-300 text-emerald-800' : 'bg-amber-50/80 border-amber-300 text-amber-900 hover:bg-amber-100'}">
                <span class="w-4 h-4 rounded-full flex items-center justify-center text-[9px] shrink-0 ${mRead ? 'bg-[#10B981] text-white' : 'bg-amber-500 text-white'}">
                  <i class="fa-solid ${mRead ? 'fa-check' : 'fa-book-open'}"></i>
                </span>
                <span>${mRead ? 'Manual revisado ✓' : '2. Desplegar y confirmar manual'}</span>
              </button>
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12">
            <div class="lg:col-span-6 p-4 sm:p-5 border-b lg:border-b-0 lg:border-r border-slate-200 bg-white space-y-3">
              <div class="relative aspect-video w-full bg-[#0B0F17] rounded-2xl overflow-hidden border border-slate-200 shadow-sm group">
                <div id="reinfLessonPlayerHost" class="w-full h-full">
                  <iframe id="reinfLessonVideoFrame" class="w-full h-full" src="${preloadedAssets.generalThumbUrl ? '' : formatVideoEmbedUrl(activeVid.url)}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                </div>
                ${preloadedAssets.generalThumbUrl ? `
                  <div id="reinfLessonThumbCover" onclick="playReinfVideoAndMarkWatched('${formatVideoEmbedUrl(activeVid.url)}')"
                       class="absolute inset-0 z-10 cursor-pointer bg-[#0B0F17]">
                    <img src="${preloadedAssets.generalThumbUrl}" alt="${escapeQuizHtml(reinfModTitle)}" class="w-full h-full object-cover">
                    <div class="opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute inset-0 bg-slate-950/25 flex items-center justify-center">
                      <div class="w-14 h-14 rounded-full bg-[#0B0F17]/90 hover:bg-[#1A64FF] text-white flex items-center justify-center shadow-2xl border border-white/20 transition transform group-hover:scale-105">
                        <i class="fa-solid fa-play text-lg ml-0.5"></i>
                      </div>
                    </div>
                  </div>
                ` : ''}
              </div>
              <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
                <div class="text-[10.5px] font-bold uppercase tracking-wider text-slate-500">Material Audiovisual</div>
                <div class="text-xs font-extrabold text-slate-900">${escapeQuizHtml(activeVid.title)}</div>
                <p class="text-xs text-slate-600 leading-relaxed">${escapeQuizHtml(curMod.desc || '')}</p>
              </div>
            </div>

            <div class="lg:col-span-6 p-5 sm:p-6 bg-[#F8FAFC] flex flex-col justify-between">
              ${rightManualColumnHTML}
            </div>
          </div>
        </div>
      `;
    }
