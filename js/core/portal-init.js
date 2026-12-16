<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>IHFB Self-Learning Training Portal</title>
  <link rel="preconnect" href="https://www.youtube.com">
  <link rel="preconnect" href="https://i.ytimg.com">
  <link rel="preconnect" href="https://drive.google.com">
  <link rel="preconnect" href="https://docs.google.com">

  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="preconnect" href="https://www.youtube.com">
  <link rel="preconnect" href="https://i.ytimg.com">
  <link rel="preconnect" href="https://drive.google.com">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Lato:ital,wght@0,400;0,700;1,400&family=Merriweather:ital,wght@0,400;0,700;1,400&family=Montserrat:ital,wght@0,400;0,700;1,400&family=Open+Sans:ital,wght@0,400;0,700;1,400&family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Plus+Jakarta+Sans:wght@600;700;800&family=Poppins:ital,wght@0,400;0,600;0,700;1,400&family=Roboto:ital,wght@0,400;0,700;1,400&display=swap" rel="stylesheet">

  <script>
    tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
            display: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
            mono: ['JetBrains Mono', 'monospace']
          },
          colors: {
            obsidian: '#0B0F17',
            ihfb: {
              blue: '#1A64FF',
              magenta: '#EC4899',
              emerald: '#10B981'
            }
          }
        }
      }
    }
  </script>

    <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
  <link rel="stylesheet" href="assets/css/styles.css?v=228">

  <div id="google_translate_element" style="display:none !important;"></div>
  <script type="text/javascript">
    (function() {
      try {
        var explicitLang = localStorage.getItem('ihfb_ui_lang_explicit');
        if (!explicitLang || explicitLang === 'es') {
          localStorage.setItem('ihfb_ui_lang_explicit', 'es');
          document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
          document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=' + window.location.hostname + ';';
          document.cookie = 'googtrans=/es/es; path=/;';
        } else {
          document.cookie = 'googtrans=/es/' + explicitLang + '; path=/;';
        }
      } catch (e) {}
    })();

    function googleTranslateElementInit() {
      new google.translate.TranslateElement({
        pageLanguage: 'es',
        includedLanguages: 'es,en,ko',
        autoDisplay: false
      }, 'google_translate_element');
    }
  </script>
  <script type="text/javascript" src="//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"></script>
</head>
<body class="bg-[#EBF0F7] text-slate-900 antialiased min-h-screen flex flex-col selection:bg-[#1A64FF] selection:text-white relative">

  <!-- ZERO-FLASH SESSION & OAUTH RESTORE OVERLAY -->
  <div id="trainingBootLoader" class="fixed inset-0 z-[70] bg-[#0B0F17] hidden flex-col items-center justify-center gap-4 text-white">
    <div class="w-12 h-12 rounded-2xl bg-white p-2 flex items-center justify-center shadow-lg">
      <img src="https://media.licdn.com/dms/image/v2/D560BAQHrsJvCS4HReg/company-logo_200_200/B56ZZeRENuHsAI-/0/1745338254638/i_hate_flying_bugs_el_salvador_logo?e=2147483647&v=beta&t=VUkNwS3viEJLgTmRFggDn68u7IFRo8Xt_Gew89SP9x0" alt="IHFB" class="max-w-full max-h-full object-contain">
    </div>
    <div class="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-slate-300">
      <span class="w-2 h-2 rounded-full bg-[#1A64FF] animate-ping"></span>
      <span>Cargando...</span>
    </div>
  </div>
  <script>
    (function() {
      try {
        var hasSession = !!localStorage.getItem('ihfb_user_session_v4');
        var hasOAuth = window.location.hash && window.location.hash.indexOf('access_token=') !== -1;
        window.__ihfbBootHasAuth = (hasSession || hasOAuth);
        if (window.__ihfbBootHasAuth) {
          var bl = document.getElementById('trainingBootLoader');
          if (bl) { bl.classList.remove('hidden'); bl.classList.add('flex'); }
          setTimeout(function() {
            if (window.__ihfbAuthResolved) return;
            var b = document.getElementById('trainingBootLoader');
            if (b && !b.classList.contains('hidden')) {
              b.classList.add('hidden');
              b.classList.remove('flex');
              var ag = document.getElementById('authGateScreen');
              if (ag && document.getElementById('audienceGateScreen').classList.contains('hidden') && document.getElementById('workspaceShell').classList.contains('hidden')) {
                ag.classList.remove('hidden');
              }
            }
          }, 12000);
        }
      } catch (e) {}
    })();
  </script>

  <!-- DISCREET BOTTOM-LEFT LANGUAGE DROPDOWN (AUTH & ROADMAP STAGES ONLY; WORKSPACE HAS IT DOCKED IN SIDEBAR) -->
  <div id="discreetLangSwitcher" class="fixed bottom-3.5 left-4 z-40">
    <div class="flex items-center gap-2 bg-[#0B0F17]/95 backdrop-blur-md text-slate-200 border border-slate-700/80 rounded-xl px-3 py-1.5 shadow-xl hover:border-slate-500 transition">
      <i class="fa-solid fa-globe text-[#60A5FA] text-xs"></i>
      <select id="bottomLangSelect" onchange="triggerGoogleTranslate(this.value)" aria-label="Seleccionar idioma" class="notranslate bg-transparent text-xs font-bold text-white outline-none cursor-pointer pr-1" translate="no">
        <option value="es" class="bg-[#0B0F17] text-white">Español</option>
        <option value="en" class="bg-[#0B0F17] text-white">English</option>
        <option value="ko" class="bg-[#0B0F17] text-white">한국어</option>
      </select>
    </div>
  </div>

  <!-- ======================================================================== -->
  <!-- STAGE 1: HIGH-IMPACT SPLIT-SCREEN SIGN-IN & REGISTRATION GATE            -->
  <!-- ======================================================================== -->
  <div id="authGateScreen" class="min-h-screen lg:h-screen lg:overflow-hidden flex flex-col lg:flex-row bg-[#0A0A0B]">
  <script>
    (function() {
      try {
        var hasSession = !!localStorage.getItem('ihfb_user_session_v4');
        var hasOAuth = window.location.hash && window.location.hash.indexOf('access_token=') !== -1;
        if (hasSession || hasOAuth) {
          document.getElementById('authGateScreen').classList.add('hidden');
        }
      } catch (e) {}
    })();
  </script>
    <!-- Left High-Impact Obsidian Column (Clean Architectural Gradient — Zero Coding Images) -->
    <div class="lg:w-6/12 xl:w-[53%] bg-[#0A0A0B] text-white p-5 sm:p-6 lg:px-10 lg:py-5 flex flex-col justify-between relative overflow-hidden">
      <!-- Signature IHFB Tri-Color Top Bar -->
      <div class="absolute top-0 left-0 right-0 h-1.5 flex z-20">
        <div class="flex-1 bg-[#1A64FF]"></div>
        <div class="flex-1 bg-[#EC4899]"></div>
        <div class="flex-1 bg-[#10B981]"></div>
      </div>

      <!-- Clean Architectural Ambient Radial Lighting (No programming background image) -->
      <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,#162544_0%,#0A0A0B_65%)] pointer-events-none"></div>
      <div class="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#1A64FF]/15 blur-3xl pointer-events-none"></div>
      <div class="absolute bottom-8 right-0 w-80 h-80 rounded-full bg-[#EC4899]/10 blur-3xl pointer-events-none"></div>

      <!-- Brand Identity Header -->
      <div class="relative z-10 flex items-center gap-3.5 shrink-0">
        <div class="w-10 h-10 rounded-xl bg-white p-1.5 flex items-center justify-center shadow-lg">
          <img src="https://media.licdn.com/dms/image/v2/D560BAQHrsJvCS4HReg/company-logo_200_200/B56ZZeRENuHsAI-/0/1745338254638/i_hate_flying_bugs_el_salvador_logo?e=2147483647&v=beta&t=VUkNwS3viEJLgTmRFggDn68u7IFRo8Xt_Gew89SP9x0" alt="IHFB" class="max-w-full max-h-full object-contain">
        </div>
        <div>
          <div class="text-sm sm:text-base font-extrabold text-white tracking-tight">IHFB Self-Learning Training Portal</div>
          <div class="flex items-center gap-1.5 mt-0.5">
            <span class="w-2.5 h-0.5 bg-[#1A64FF] rounded-full"></span>
            <span class="w-2.5 h-0.5 bg-[#EC4899] rounded-full"></span>
            <span class="w-2.5 h-0.5 bg-[#10B981] rounded-full"></span>
            <span class="text-[10px] font-semibold uppercase tracking-widest text-slate-300 ml-1">Global Certification</span>
          </div>
        </div>
      </div>

      <!-- Hero Editorial + Realistic Laptop Display -->
      <div class="relative z-10 my-auto py-2 max-w-xl space-y-3">
        <div class="space-y-1.5">
          <span class="inline-flex items-center gap-2 px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest bg-white/10 text-[#60A5FA] border border-white/15">
            <i class="fa-solid fa-award text-[#10B981]"></i>
            <span>Programa Oficial de Acreditación Operativa</span>
          </span>
          <h1 class="text-xl sm:text-2xl xl:text-[32px] font-extrabold text-white tracking-tight leading-[1.12]">
            Formación práctica.<br>
            <span class="text-transparent bg-clip-text bg-gradient-to-r from-[#60A5FA] via-[#F472B6] to-[#34D399]">Certificación verificable.</span>
          </h1>
          <p class="text-xs text-slate-300 leading-relaxed">
            Domina cada módulo operativo de la plataforma educativa mediante guías estándar, simuladores interactivos reales y evaluaciones acreditadas por rol.
          </p>
        </div>

        <!-- Compact Realistic Laptop Mockup displaying the Exact Cloned IHFB Platform Screen -->
        <div class="max-w-[355px] mx-auto lg:mx-0">
          <div class="rounded-t-[18px] bg-[#161922] p-2 pb-2.5 border-t border-x border-slate-600/60 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.85)] relative">
            <div class="w-1.5 h-1.5 rounded-full bg-slate-600 mx-auto mb-1.5"></div>
            <div class="bg-white rounded-lg overflow-hidden grid grid-cols-12 border border-slate-300/80 aspect-[16/9.2]">
              <!-- Left Half of Laptop Screen (#F7F8FA): Centered Headline + Centered Mascots matching image_ab2e9e.png -->
              <div class="col-span-6 p-3 sm:p-4 flex flex-col justify-center items-center text-center bg-[#F7F8FA] gap-2">
                <div>
                  <div class="text-[5.5px] font-bold uppercase tracking-widest text-slate-400">UN MUNDO POR DESCUBRIR</div>
                  <div class="text-[10.5px] sm:text-[11.5px] font-extrabold text-slate-900 leading-[1.15] mt-0.5">Aprender sin fronteras.<br>Crecer juntos</div>
                  <div class="text-[6.5px] text-slate-500 mt-0.5">Juntos, en cada paso del camino.</div>
                </div>
                <div class="flex justify-center items-center">
                  <img id="heroMonitorMascotsImg" src="" alt="Personajes Plataforma IHFB" class="h-14 sm:h-16 w-auto object-contain mx-auto">
                </div>
              </div>

              <!-- Right Half of Laptop Screen (#FFFFFF): Exact Clone of "¡Comencemos!" Sign-In Form -->
              <div class="col-span-6 bg-white p-3 sm:p-3.5 flex flex-col items-center justify-center">
                <div class="w-full max-w-[155px] space-y-1">
                  <div class="w-4 h-4 rounded-md bg-[#27272A] text-white mx-auto flex items-center justify-center"><svg class="w-2.5 h-2.5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z"/></svg></div>
                  <div class="text-[9.5px] font-extrabold text-slate-900 text-center">¡Comencemos!</div>

                  <div class="py-1 px-2 rounded border border-slate-200 bg-white text-[6.5px] font-semibold text-slate-700 flex items-center justify-center gap-1.5 shadow-2xs">
                    <svg class="w-2.5 h-2.5 shrink-0" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"/><path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"/></svg>
                    <span>Iniciar sesión con <span class="notranslate">Google</span></span>
                  </div>

                  <div class="flex items-center gap-1 py-0.5">
                    <div class="flex-1 h-px bg-slate-200"></div>
                    <span class="text-[5px] text-slate-400">O continúa con</span>
                    <div class="flex-1 h-px bg-slate-200"></div>
                  </div>

                  <div class="space-y-1">
                    <div class="text-[5.5px] font-semibold text-slate-700">Correo electrónico <span class="text-rose-500">*</span></div>
                    <div class="px-1.5 py-0.5 rounded border border-slate-200 text-[5.5px] text-slate-400 bg-white">Ingresa tu correo electrónico</div>
                    <div class="text-[5.5px] font-semibold text-slate-700">Contraseña <span class="text-rose-500">*</span></div>
                    <div class="px-1.5 py-0.5 rounded border border-slate-200 text-[5.5px] text-slate-400 bg-white">Ingresa tu contraseña</div>
                    <div class="mt-1 py-0.5 rounded bg-[#18181B] text-white text-[6px] font-bold text-center">Iniciar sesión</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <!-- Realistic Aluminum Laptop Base -->
          <div class="h-2.5 bg-gradient-to-b from-slate-300 via-slate-400 to-slate-500 rounded-b-xl mx-[-10px] shadow-lg flex items-start justify-center">
            <div class="w-16 h-1 bg-slate-600/50 rounded-b-md"></div>
          </div>
        </div>

        <!-- 3 High-Contrast Architectural Step Cards -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div class="p-3 rounded-2xl bg-white/[0.07] border border-white/10 space-y-1">
            <div class="w-7 h-7 rounded-lg bg-[#1A64FF] text-white font-mono text-xs font-extrabold flex items-center justify-center shadow-sm">01</div>
            <div class="text-xs font-bold text-white">Estudia y Confirma</div>
            <p class="text-[10.5px] text-slate-300 leading-relaxed">Revisa el video y el manual y confirma tu lectura.</p>
          </div>
          <div class="p-3 rounded-2xl bg-white/[0.07] border border-white/10 space-y-1">
            <div class="w-7 h-7 rounded-lg bg-[#EC4899] text-white font-mono text-xs font-extrabold flex items-center justify-center shadow-sm">02</div>
            <div class="text-xs font-bold text-white">Práctica en Vivo</div>
            <p class="text-[10.5px] text-slate-300 leading-relaxed">Ejecuta los pasos reales en el entorno práctico.</p>
          </div>
          <div class="p-3 rounded-2xl bg-white/[0.07] border border-white/10 space-y-1">
            <div class="w-7 h-7 rounded-lg bg-[#10B981] text-white font-mono text-xs font-extrabold flex items-center justify-center shadow-sm">03</div>
            <div class="text-xs font-bold text-white">Aprueba y Certifica</div>
            <p class="text-[10.5px] text-slate-300 leading-relaxed">Supera el quiz con ≥70% para desbloquear tu diploma.</p>
          </div>
        </div>
      </div>

      <!-- Clean Footer -->
      <div class="relative z-10 flex items-center justify-between text-[11px] text-slate-400 border-t border-white/10 pt-3 pl-28 sm:pl-32 shrink-0">
        <span>© 2026 IHFB Self-Learning Training Portal</span>
        <button type="button" id="btnDiscreetReviewerGear" onclick="openReviewerAccessModal()" title=""
                class="w-5 h-5 rounded flex items-center justify-center text-slate-500/25 hover:text-slate-300/75 transition cursor-pointer">
          <i class="fa-solid fa-gear text-[10px]"></i>
        </button>
      </div>
    </div>

    <!-- Right Column: Elevated Corporate Academic Portal Card -->
    <div class="lg:w-6/12 xl:w-[47%] bg-[#EEF2F6] p-5 sm:p-8 lg:p-10 flex items-center justify-center overflow-y-auto custom-scroll">
      <div class="w-full max-w-[490px] bg-white rounded-3xl shadow-[0_24px_60px_-15px_rgba(15,23,42,0.18)] border border-slate-200/90 overflow-hidden my-auto">
        <!-- Dark Obsidian Corporate Card Header -->
        <div class="bg-[#0A0A0B] text-white px-7 py-5 relative overflow-hidden">
          <div class="absolute top-0 left-0 right-0 h-1 flex">
            <div class="flex-1 bg-[#1A64FF]"></div>
            <div class="flex-1 bg-[#EC4899]"></div>
            <div class="flex-1 bg-[#10B981]"></div>
          </div>
          <div class="flex items-center justify-between gap-3">
            <div>
              <span class="text-[10px] font-bold uppercase tracking-widest text-[#60A5FA]">Portal de Acreditación</span>
              <h2 class="text-xl sm:text-2xl font-extrabold text-white tracking-tight mt-0.5">¡Comencemos!</h2>
              <p class="text-xs text-slate-400 mt-0.5">Accede con tu cuenta institucional o regístrate para iniciar.</p>
            </div>
            <div class="w-11 h-11 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center text-lg text-[#34D399] shrink-0">
              <i class="fa-solid fa-graduation-cap"></i>
            </div>
          </div>
        </div>

        <div class="p-6 sm:p-7 space-y-4">
          <!-- Segmented Tab Switcher -->
          <div class="grid grid-cols-2 p-1.5 bg-slate-100 rounded-xl border border-slate-200/90 gap-1.5">
            <button type="button" onclick="setAuthTab('login')" id="tabBtnLogin" class="py-2.5 px-3 text-xs font-bold rounded-lg transition text-white bg-[#0A0A0B] shadow-sm flex items-center justify-center gap-2 cursor-pointer">
              <i class="fa-solid fa-right-to-bracket text-[11px]"></i> <span>Iniciar Sesión</span>
            </button>
            <button type="button" onclick="setAuthTab('register')" id="tabBtnRegister" class="py-2.5 px-3 text-xs font-bold rounded-lg transition text-slate-600 hover:text-slate-900 flex items-center justify-center gap-2 cursor-pointer">
              <i class="fa-solid fa-user-plus text-[11px]"></i> <span>Registrarse</span>
            </button>
          </div>

          <!-- TAB 1: INICIAR SESIÓN -->
          <div id="authViewLogin" class="space-y-4">
            <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 flex items-start gap-3">
              <div class="w-9 h-9 rounded-xl bg-blue-50 border border-blue-200 text-[#1A64FF] flex items-center justify-center shrink-0 mt-0.5">
                <i class="fa-solid fa-shield-halved"></i>
              </div>
              <div class="text-xs space-y-1">
                <div class="font-bold text-slate-900">Acceso Institucional Verificado</div>
                <p class="text-slate-600 leading-relaxed text-[11.5px]">Selecciona tu cuenta Google registrada para abrir tu perfil académico y tus módulos asignados.</p>
              </div>
            </div>

            <button type="button" onclick="launchFullWindowGoogleAuth('login')" class="w-full py-3.5 px-4 rounded-xl bg-[#0A0A0B] hover:bg-[#1A64FF] text-white text-xs sm:text-[13px] font-bold flex items-center justify-center gap-3 shadow-md transition cursor-pointer">
              <svg class="w-4 h-4 shrink-0 bg-white rounded-full p-0.5" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"/><path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"/></svg>
              <span>Continuar con <span class="notranslate">Google</span></span>
              <i class="fa-solid fa-arrow-right text-xs"></i>
            </button>

            <div class="p-3.5 rounded-xl bg-blue-50/70 border border-blue-200/80 text-[11.5px] text-slate-700 flex items-start gap-2.5">
              <i class="fa-solid fa-circle-info text-[#1A64FF] mt-0.5"></i>
              <span>¿Primera vez aquí? Selecciona <strong>Registrarse</strong> arriba para crear tu cuenta institucional.</span>
            </div>
          </div>

          <!-- TAB 2: REGISTRARSE (FORMATO EJECUTIVO LIMPIO — SIN ROL POR DEFECTO) -->
          <div id="authViewRegister" class="space-y-3.5 hidden">
            <div>
              <label class="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">Nombre Completo Oficial <span class="text-rose-600">*</span></label>
              <input type="text" id="regUserName" oninput="validateRegistrationForm()" placeholder="Ej. Sofía Alejandra Ramírez" class="pro-input w-full px-3.5 py-2.5 font-medium">
            </div>

            <div>
              <label class="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">Correo Electrónico Institucional <span class="text-rose-600">*</span></label>
              <input type="email" id="regUserEmail" oninput="validateRegistrationForm()" placeholder="nombre@institucion.edu" class="pro-input w-full px-3.5 py-2.5 font-mono text-xs">
            </div>

            <div>
              <label class="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">Audiencia / Rol <span class="text-rose-600">*</span></label>
              <select id="regUserRole" onchange="onRegRoleChange()" class="pro-input w-full px-3.5 py-2.5 font-semibold text-slate-800">
                <option value="" selected disabled>Selecciona tu audiencia / rol...</option>
                <option value="Docente">Docente</option>
                <option value="Tutor">Tutor</option>
                <option value="Facilitador">Facilitador</option>
                <option value="Monitor">Monitor</option>
                <option value="Supervisor">Supervisor</option>
                <option value="Auditor">Auditor</option>
              </select>
            </div>

            <!-- CAMPOS EXCLUSIVOS SOLO SI SELECCIONA DOCENTE -->
            <div id="regDocenteFieldsBox" class="hidden p-4 rounded-2xl bg-slate-50 border border-slate-200/90 space-y-3">
              <div class="text-[10.5px] font-bold uppercase tracking-wider text-[#1A64FF] flex items-center gap-1.5">
                <i class="fa-solid fa-school"></i>
                <span>Datos del Centro Escolar</span>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label class="block text-[10.5px] font-bold uppercase tracking-wider text-slate-700 mb-1">Código del Centro Escolar <span class="text-rose-600">*</span></label>
                  <input type="text" id="regSchoolCode" oninput="validateRegistrationForm()" placeholder="Ej. 10428" class="pro-input w-full px-3 py-2 font-mono text-xs">
                </div>
                <div>
                  <label class="block text-[10.5px] font-bold uppercase tracking-wider text-slate-700 mb-1">Municipio <span class="text-rose-600">*</span></label>
                  <input type="text" id="regSchoolMunicipality" oninput="validateRegistrationForm()" placeholder="Ej. Distrito Central" class="pro-input w-full px-3 py-2 font-medium">
                </div>
              </div>
              <div>
                <label class="block text-[10.5px] font-bold uppercase tracking-wider text-slate-700 mb-1">Nombre del Centro Escolar <span class="text-rose-600">*</span></label>
                <input type="text" id="regSchoolName" oninput="validateRegistrationForm()" placeholder="Ej. Centro Escolar República de..." class="pro-input w-full px-3 py-2 font-medium">
              </div>
            </div>

            <label class="flex items-start gap-2.5 p-2.5 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer text-[11.5px] text-slate-600">
              <input type="checkbox" id="regConfirmAccuracy" onchange="validateRegistrationForm()" class="mt-0.5 w-4 h-4 accent-[#0A0A0B] rounded cursor-pointer">
              <span>Confirmo que mi correo institucional y rol son correctos para vincular mi cuenta Google.</span>
            </label>

            <div class="pt-1">
              <div id="regGoogleDisabledNotice" class="w-full py-3 px-4 bg-slate-100 border border-slate-200 text-slate-400 font-semibold rounded-xl text-xs text-center flex items-center justify-center gap-2 cursor-not-allowed">
                <i class="fa-solid fa-lock text-slate-400"></i>
                <span>Completa todos los campos obligatorios para continuar</span>
              </div>
              <div id="regGoogleActiveBox" class="hidden flex-col items-center gap-2 w-full">
                <button type="button" onclick="launchFullWindowGoogleAuth('register')" class="w-full py-3.5 px-4 rounded-xl bg-[#0A0A0B] hover:bg-[#1A64FF] text-white text-xs sm:text-[13px] font-bold flex items-center justify-center gap-3 shadow-md transition cursor-pointer">
                  <svg class="w-4 h-4 shrink-0 bg-white rounded-full p-0.5" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"/><path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"/></svg>
                  <span>Registrarse con <span class="notranslate">Google</span></span>
                </button>
              </div>
            </div>
          </div>

          <div class="pt-2.5 border-t border-slate-100 flex items-center justify-center gap-2 text-[11px] text-slate-400">
            <span class="w-2 h-2 rounded-full bg-[#10B981]"></span>
            <span>Progreso respaldado y sincronizado en tiempo real</span>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- ======================================================================== -->
  <!-- STAGE 2: RESPONSIVE ACADEMIC PROFILE & ALIGNED ROLE MODULES ROADMAP      -->
  <!-- ======================================================================== -->
  <div id="audienceGateScreen" class="hidden min-h-screen lg:h-screen lg:overflow-hidden flex-col lg:flex-row bg-[#0B0F17]">
    <!-- Left Dark Executive Panel: Compact, Refined & Ultra-Subtle Borders -->
    <div class="lg:w-5/12 xl:w-[35%] bg-[#0B0F17] text-white p-5 sm:p-7 lg:px-9 lg:py-6 flex flex-col justify-between relative overflow-hidden border-b lg:border-b-0 lg:border-r border-white/[0.07] shrink-0">
      <div class="tri-hairline absolute top-0 left-0 right-0 opacity-60"></div>

      <!-- Top Brand Header -->
      <div class="flex items-center gap-3 shrink-0">
        <div class="w-8 h-8 rounded-xl bg-white p-1 flex items-center justify-center shadow-sm shrink-0">
          <img src="https://media.licdn.com/dms/image/v2/D560BAQHrsJvCS4HReg/company-logo_200_200/B56ZZeRENuHsAI-/0/1745338254638/i_hate_flying_bugs_el_salvador_logo?e=2147483647&v=beta&t=VUkNwS3viEJLgTmRFggDn68u7IFRo8Xt_Gew89SP9x0" alt="IHFB" class="max-w-full max-h-full object-contain">
        </div>
        <div>
          <div class="text-xs sm:text-sm font-extrabold text-white tracking-tight">IHFB Self-Learning Training Portal</div>
          <div class="text-[10.5px] text-slate-400">Expediente Académico Institucional</div>
        </div>
      </div>

      <!-- Compact Middle Academic Dossier with Ultra-Subtle Cards -->
      <div class="my-auto py-4 space-y-3.5 w-full max-w-[360px] mx-auto">
        <!-- Prominent Audience Emblem + Participant Name Centered Below -->
        <div class="flex flex-col items-center justify-center text-center space-y-2.5 pb-1">
          <div class="w-28 h-28 rounded-full bg-white/[0.035] border border-white/[0.08] flex items-center justify-center shadow-xl">
            <div class="w-20 h-20 rounded-full bg-[#1A64FF]/15 border border-[#1A64FF]/30 text-slate-100 flex items-center justify-center text-4xl">
              <i id="audHeroRoleIcon" class="fa-solid fa-chalkboard-user"></i>
            </div>
          </div>
          <div class="space-y-1 max-w-full px-2">
            <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[9.5px] font-semibold bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              <span>Expediente Verificado</span>
            </div>
            <h2 id="audWelcomeName" class="text-lg sm:text-xl font-extrabold text-white tracking-tight truncate">Participante</h2>
            <p id="audUserEmailPill" class="text-[11px] text-slate-400 truncate"></p>
          </div>
        </div>

        <!-- Compact Subtle Identity Card (No Initial-Letter Avatar Box) -->
        <div class="p-4 rounded-2xl bg-white/[0.035] border border-white/[0.07] space-y-3">
          <div class="flex items-center justify-between gap-2.5">


            <div>
              <div class="text-[9.5px] font-semibold uppercase tracking-wider text-slate-400">Audiencia / Rol</div>
              <div id="audRegisteredRoleHint" class="text-sm font-extrabold text-emerald-300 mt-0.5">Docente</div>
            </div>
            <button type="button" onclick="openProfileEditModal()" class="px-3 py-1.5 rounded-xl bg-white text-slate-900 hover:bg-[#1A64FF] hover:text-white text-[11px] font-bold transition shrink-0 cursor-pointer">
              <i class="fa-solid fa-pen-to-square mr-1"></i>Editar Perfil
            </button>
          </div>

          <div id="audDocenteDetailsGrid" class="grid grid-cols-2 gap-2 pt-2.5 border-t border-white/[0.07] text-xs">
            <div class="p-2.5 rounded-xl bg-black/25 border border-white/[0.05]">
              <div class="text-[9.5px] font-medium text-slate-400">Centro Escolar</div>
              <div id="audProfileOrgDisplay" class="text-xs font-semibold text-slate-100 truncate mt-0.5">—</div>
            </div>
            <div class="p-2.5 rounded-xl bg-black/25 border border-white/[0.05]">
              <div class="text-[9.5px] font-medium text-slate-400">Código / Municipio</div>
              <div id="audProfileCodeDisplay" class="text-xs font-semibold text-slate-100 truncate mt-0.5">—</div>
            </div>
          </div>
        </div>

        <!-- Compact Subtle Certification Progress Card -->
        <div class="p-4 rounded-2xl bg-white/[0.035] border border-white/[0.07] space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-[11px] font-bold text-slate-300">Progreso de Certificación</span>
            <span id="audGlobalProgressPct" class="text-sm font-extrabold text-[#60A5FA]">0%</span>
          </div>
          <div class="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div id="audGlobalProgressBar" class="h-full bg-[#1A64FF] rounded-full transition-all duration-500" style="width: 0%;"></div>
          </div>
          <div class="flex items-center justify-between text-[10.5px] text-slate-400">
            <span id="audGlobalProgressSub">0 de 6 módulos aprobados</span>
            <span>Meta Diploma: 70%</span>
          </div>
        </div>
      </div>

      <!-- Always-Visible Bottom Bar with Logout Button -->
      <div class="pt-2.5 border-t border-white/[0.07] flex items-center justify-between gap-3 pl-28 sm:pl-32 shrink-0">
        <span class="text-[10.5px] text-slate-500 hidden xl:inline">IHFB Training</span>
        <button type="button" onclick="requestLogoutConfirmation()" class="px-3.5 py-1.5 rounded-xl bg-rose-500/15 hover:bg-rose-600 border border-rose-500/25 text-rose-200 hover:text-white text-[11px] font-bold transition flex items-center gap-1.5 cursor-pointer ml-auto">
          <i class="fa-solid fa-right-from-bracket"></i>
          <span>Cerrar Sesión</span>
        </button>
      </div>
    </div>

    <!-- Right Clean Architectural Panel: Responsive Balanced Grid (No Clipping on Small Screens, Balanced on Large Screens) -->
    <div class="lg:w-7/12 xl:w-[63%] bg-[#EBF0F7] px-5 py-7 sm:px-8 sm:py-9 lg:px-10 lg:py-8 flex flex-col justify-start lg:h-screen lg:overflow-y-auto custom-scroll">
      <div class="max-w-5xl w-full mx-auto my-auto space-y-5">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 sm:px-6 sm:py-4 rounded-2xl border border-slate-200/80 shadow-2xs">
          <div>
            <span class="text-[11px] font-bold uppercase tracking-wider text-[#1A64FF]">Ruta Curricular Asignada</span>
            <h3 id="audModulesHeaderTitle" class="text-lg sm:text-xl font-extrabold text-slate-900 mt-0.5">Módulos para Docente</h3>
            <p class="text-xs text-slate-500">Haz clic sobre un módulo habilitado para iniciar o continuar.</p>
          </div>
          <button type="button" onclick="enterWorkspaceFromRoadmap()" class="px-5 py-2.5 rounded-xl bg-[#0B0F17] hover:bg-[#1A64FF] text-white text-xs font-bold shadow-sm transition flex items-center justify-center gap-2 shrink-0 cursor-pointer self-start sm:self-center">
            <span>Entrar al Portal</span>
            <i class="fa-solid fa-arrow-right"></i>
          </button>
        </div>

        <div id="audienceCardsGrid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"></div>
      </div>
    </div>
  </div>

  <!-- ======================================================================== -->
  <!-- STAGE 3: EXECUTIVE SELF-LEARNING WORKSPACE (NO WHITE TOP HEADER BAR)     -->
  <!-- ======================================================================== -->
  <div id="workspaceShell" class="hidden flex-1 min-h-screen lg:h-screen lg:overflow-hidden flex-col lg:flex-row">
    <div id="mobileSidebarBackdrop" onclick="toggleMobileSidebar(false)" class="fixed inset-0 bg-slate-950/60 z-30 hidden lg:hidden"></div>

    <!-- Left Obsidian Sidebar with Improved Vector Icons -->
    <aside id="appSidebar" class="fixed lg:sticky top-0 left-0 h-screen w-64 bg-[#0B0F17] text-slate-400 flex flex-col justify-between shrink-0 border-r border-slate-800/80 z-40 -translate-x-full lg:translate-x-0">
      <div>
        <div class="h-16 px-4 flex items-center justify-between gap-2 border-b border-slate-800/80 sb-center">
          <div onclick="switchTab('dashboard')" title="Ir al Inicio" class="flex items-center gap-3 min-w-0 cursor-pointer">
            <div class="w-8 h-8 rounded-lg bg-white p-1 flex items-center justify-center shrink-0">
              <img src="https://media.licdn.com/dms/image/v2/D560BAQHrsJvCS4HReg/company-logo_200_200/B56ZZeRENuHsAI-/0/1745338254638/i_hate_flying_bugs_el_salvador_logo?e=2147483647&v=beta&t=VUkNwS3viEJLgTmRFggDn68u7IFRo8Xt_Gew89SP9x0" alt="IHFB" class="max-w-full max-h-full object-contain">
            </div>
            <div class="min-w-0 sb-hide">
              <div class="text-xs font-extrabold text-white tracking-tight leading-tight">IHFB Self-Learning</div>
              <div class="flex items-center gap-1 mt-1">
                <span class="w-2.5 h-0.5 bg-[#1A64FF] rounded-full"></span>
                <span class="w-2.5 h-0.5 bg-[#EC4899] rounded-full"></span>
                <span class="w-2.5 h-0.5 bg-[#10B981] rounded-full"></span>
                <span class="text-[9px] font-medium text-slate-400 uppercase tracking-widest ml-1">Portal</span>
              </div>
            </div>
          </div>
          <button type="button" onclick="toggleDesktopSidebar()" title="Contraer / Expandir" class="hidden lg:inline-flex p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition shrink-0 cursor-pointer">
            <i id="sbCollapseIcon" class="fa-solid fa-angles-left text-xs"></i>
          </button>
        </div>

        <div class="px-3 py-5 space-y-6 overflow-visible">
          <div>
            <div class="px-3 mb-2 text-[10px] font-semibold uppercase tracking-widest text-slate-500 sb-hide">Ruta de Aprendizaje</div>
            <nav class="space-y-1.5 text-[13px] font-medium">
              <div class="nav-item-wrap relative">
                <button type="button" onclick="switchTab('dashboard')" id="nav-dashboard" class="nav-btn w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-white bg-white/10 transition cursor-pointer">
                  <span class="w-7 h-7 rounded-lg bg-[#1A64FF]/20 text-[#60A5FA] flex items-center justify-center shrink-0"><i class="fa-solid fa-compass text-xs"></i></span>
                  <span class="sb-hide truncate">Inicio e Inducción</span>
                </button>
                <div class="sb-balloon pointer-events-none opacity-0 invisible -translate-x-1 transition-all duration-150 fixed left-[5.25rem] -mt-9 z-50 px-3 py-1.5 rounded-xl bg-[#0B0F17] text-white text-xs font-bold shadow-xl border border-slate-700 whitespace-nowrap">
                  Inicio e Inducción
                </div>
              </div>

              <div class="nav-item-wrap relative">
                <button type="button" onclick="switchTab('modulos')" id="nav-modulos" class="nav-btn w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-400 hover:bg-white/5 hover:text-slate-200 transition cursor-pointer">
                  <span class="w-7 h-7 rounded-lg bg-white/5 text-slate-300 flex items-center justify-center shrink-0"><i class="fa-solid fa-photo-film text-xs"></i></span>
                  <span class="sb-hide truncate">Manuales y Videos</span>
                </button>
                <div class="sb-balloon pointer-events-none opacity-0 invisible -translate-x-1 transition-all duration-150 fixed left-[5.25rem] -mt-9 z-50 px-3 py-1.5 rounded-xl bg-[#0B0F17] text-white text-xs font-bold shadow-xl border border-slate-700 whitespace-nowrap">
                  Manuales y Videos
                </div>
              </div>

              <div class="nav-item-wrap relative">
                <button type="button" onclick="switchTab('practicas')" id="nav-practicas" class="nav-btn w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-400 hover:bg-white/5 hover:text-slate-200 transition cursor-pointer">
                  <span class="w-7 h-7 rounded-lg bg-white/5 text-slate-300 flex items-center justify-center shrink-0"><i class="fa-solid fa-laptop-code text-xs"></i></span>
                  <span class="sb-hide truncate">Práctica Interactiva</span>
                </button>
                <div class="sb-balloon pointer-events-none opacity-0 invisible -translate-x-1 transition-all duration-150 fixed left-[5.25rem] -mt-9 z-50 px-3 py-1.5 rounded-xl bg-[#0B0F17] text-white text-xs font-bold shadow-xl border border-slate-700 whitespace-nowrap">
                  Práctica Interactiva
                </div>
              </div>

              <div class="nav-item-wrap relative">
                <button type="button" onclick="switchTab('quizzes')" id="nav-quizzes" class="nav-btn w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-400 hover:bg-white/5 hover:text-slate-200 transition cursor-pointer">
                  <span class="w-7 h-7 rounded-lg bg-white/5 text-slate-300 flex items-center justify-center shrink-0"><i class="fa-solid fa-file-circle-check text-xs"></i></span>
                  <span class="sb-hide truncate">Evaluación (Quiz)</span>
                </button>
                <div class="sb-balloon pointer-events-none opacity-0 invisible -translate-x-1 transition-all duration-150 fixed left-[5.25rem] -mt-9 z-50 px-3 py-1.5 rounded-xl bg-[#0B0F17] text-white text-xs font-bold shadow-xl border border-slate-700 whitespace-nowrap">
                  Evaluación (Quiz)
                </div>
              </div>

              <div class="nav-item-wrap relative">
                <button type="button" onclick="switchTab('progreso')" id="nav-progreso" class="nav-btn w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-400 hover:bg-white/5 hover:text-slate-200 transition cursor-pointer">
                  <span class="w-7 h-7 rounded-lg bg-white/5 text-slate-300 flex items-center justify-center shrink-0"><i class="fa-solid fa-award text-xs"></i></span>
                  <span class="sb-hide truncate">Progreso</span>
                </button>
                <div class="sb-balloon pointer-events-none opacity-0 invisible -translate-x-1 transition-all duration-150 fixed left-[5.25rem] -mt-9 z-50 px-3 py-1.5 rounded-xl bg-[#0B0F17] text-white text-xs font-bold shadow-xl border border-slate-700 whitespace-nowrap">
                  Progreso
                </div>
              </div>

              <div class="nav-item-wrap relative">
                <button type="button" onclick="switchTab('faq')" id="nav-faq" class="nav-btn w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-400 hover:bg-white/5 hover:text-slate-200 transition cursor-pointer">
                  <span class="w-7 h-7 rounded-lg bg-white/5 text-slate-300 flex items-center justify-center shrink-0"><i class="fa-solid fa-headset text-xs"></i></span>
                  <span class="sb-hide truncate">FAQ</span>
                </button>
                <div class="sb-balloon pointer-events-none opacity-0 invisible -translate-x-1 transition-all duration-150 fixed left-[5.25rem] -mt-9 z-50 px-3 py-1.5 rounded-xl bg-[#0B0F17] text-white text-xs font-bold shadow-xl border border-slate-700 whitespace-nowrap">
                  FAQ
                </div>
              </div>
            </nav>
          </div>

          <!-- MÓDULOS WITH HOVER FLYOUT SUB-MENU ALIGNED RIGHT NEXT TO IT -->
          <div class="pt-3 border-t border-slate-800/80 space-y-1">
            <div class="nav-item-wrap modules-hover-wrap relative">
              <button type="button" onclick="returnToAudienceGate()" class="nav-btn w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition text-xs font-bold cursor-pointer">
                <div class="flex items-center gap-3 min-w-0">
                  <span class="w-7 h-7 rounded-lg bg-[#EC4899]/20 text-[#F472B6] flex items-center justify-center shrink-0"><i class="fa-solid fa-house text-xs"></i></span>
                  <span class="sb-hide truncate">Módulos</span>
                </div>
                <i class="fa-solid fa-chevron-right text-[10px] text-slate-500 sb-hide"></i>
              </button>

              <!-- Smooth Floating Centered Sub-Menu on Desktop + Soft Accordion on Small Screens -->
              <div class="modules-flyout-menu opacity-0 invisible -translate-x-2 -translate-y-1/2 scale-95 origin-left absolute left-full top-1/2 ml-2.5 z-50 w-64 bg-[#0B0F17]/95 backdrop-blur-md border border-slate-700/80 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.45)] p-2.5 space-y-1 text-white">
                <div id="sidebarModulesFlyoutList" class="space-y-0.5 max-h-[62vh] overflow-y-auto custom-scroll pr-0.5"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="border-t border-slate-800/80 bg-black/25">
        <div class="px-3.5 pt-2.5 pb-1 sb-hide">
          <div class="flex items-center justify-between gap-2 bg-white/[0.05] border border-white/10 rounded-xl px-2.5 py-1.5">
            <span class="flex items-center gap-1.5 text-[11px] font-semibold text-slate-400">
              <i class="fa-solid fa-globe text-[#60A5FA] text-xs"></i>
              <span class="notranslate" translate="no">Idioma</span>
            </span>
            <select id="sidebarLangSelect" onchange="triggerGoogleTranslate(this.value)" aria-label="Seleccionar idioma" class="notranslate bg-transparent text-xs font-bold text-white outline-none cursor-pointer pr-1" translate="no">
              <option value="es" class="bg-[#0B0F17] text-white">Español</option>
              <option value="en" class="bg-[#0B0F17] text-white">English</option>
              <option value="ko" class="bg-[#0B0F17] text-white">한국어</option>
            </select>
          </div>
        </div>
        <div class="p-3.5">
          <div onclick="openProfileEditModal()" title="Editar Perfil o Cambiar Rol" class="flex items-center gap-3 sb-center cursor-pointer group">
          <div id="sbUserAvatar" class="w-9 h-9 rounded-xl bg-slate-800 border border-slate-700 text-slate-100 font-bold text-xs flex items-center justify-center shrink-0">U</div>
          <div class="min-w-0 flex-1 sb-hide">
            <div id="sbUserName" class="text-[13px] font-semibold text-slate-100 truncate group-hover:text-white">Usuario</div>
            <div class="mt-0.5 flex items-center gap-1.5">
              <span id="sbUserRole" class="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-[#10B981]/20 text-[#34D399]">Docente</span>
            </div>
          </div>
          <button type="button" onclick="event.stopPropagation(); requestLogoutConfirmation();" title="Cerrar sesión" class="sb-hide text-slate-400 hover:text-rose-400 p-1.5 rounded-lg hover:bg-white/10 transition cursor-pointer">
            <i class="fa-solid fa-right-from-bracket text-xs"></i>
          </button>
          </div>
        </div>
      </div>
    </aside>

    <!-- Main Content Area (Clean — No Redundant White Header) -->
    <div class="flex-1 min-w-0 flex flex-col lg:h-screen lg:overflow-hidden">
      <div class="tri-hairline shrink-0"></div>
      <!-- Mobile-only slim drawer trigger -->
      <div class="lg:hidden px-4 py-2.5 bg-[#0B0F17] text-white flex items-center justify-between">
        <button type="button" onclick="toggleMobileSidebar(true)" class="p-2 text-slate-300 hover:text-white rounded-lg hover:bg-white/10 cursor-pointer">
          <i class="fa-solid fa-bars"></i>
        </button>
        <span onclick="switchTab('dashboard')" class="text-xs font-extrabold tracking-tight cursor-pointer">IHFB Self-Learning Portal</span>
        <button type="button" onclick="openProfileEditModal()" class="px-2.5 py-1 rounded-lg bg-white/10 text-xs font-bold">Mi Perfil</button>
      </div>

      <main class="flex-1 overflow-y-auto custom-scroll px-4 pt-2 pb-6 sm:px-6 sm:pt-3 sm:pb-8 w-full space-y-4">

        <!-- ================================================================ -->
        <!-- VIEW 0: INICIO E INDUCCIÓN (CLEAN — NO REDUNDANT MODULE LIST)    -->
        <!-- ================================================================ -->
        <section id="section-dashboard" class="tab-content space-y-4">
          <!-- Slim & Subtle Executive Welcome Header -->
          <div class="pro-card bg-[#0B0F17] text-white px-5 py-3.5 sm:px-6 sm:py-4 border-slate-800 relative overflow-hidden">
            <div class="relative z-10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div class="space-y-1 min-w-0">
                <div class="flex items-center gap-2 flex-wrap">
                  <span class="px-2 py-0.5 rounded text-[9.5px] font-bold uppercase tracking-widest bg-[#1A64FF]/20 text-[#60A5FA]">Inicio e Inducción</span>
                  <span id="dashRoleTag" class="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-white/10 text-[#34D399]">Audiencia: Docente</span>
                  <span id="dashOrgTag" class="text-[11px] text-slate-400 font-mono truncate"></span>
                </div>
                <h2 class="text-lg sm:text-xl font-extrabold tracking-tight text-white">Bienvenido, <span id="dashUserGreetingName">Participante</span></h2>
              </div>
              <div class="flex items-center gap-2 shrink-0">
                <button type="button" onclick="openProfileEditModal()" class="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs border border-white/15 transition flex items-center gap-1.5 cursor-pointer">
                  <i class="fa-solid fa-user-gear text-[#60A5FA]"></i>
                  <span>Mi Perfil</span>
                </button>
                <button type="button" onclick="continueWhereLeftOff()" class="px-4 py-2 rounded-xl bg-[#1A64FF] hover:bg-blue-500 text-white font-bold text-xs shadow transition flex items-center gap-2 cursor-pointer">
                  <span id="btnContinueStepLabel">Continuar en Paso 1</span>
                  <i class="fa-solid fa-arrow-right text-[11px]"></i>
                </button>
              </div>
            </div>
          </div>

          <!-- 3 Executive KPI Cards -->
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div class="pro-card p-5 flex items-center justify-between">
              <div>
                <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Progreso de tu Rol</span>
                <div id="dashMetricProgress" class="font-mono text-3xl font-extrabold text-slate-900 mt-1">0%</div>
                <p class="text-xs text-slate-500 mt-0.5">Mínimo para diploma: 70%</p>
              </div>
              <div class="w-12 h-12 rounded-2xl bg-blue-50 text-[#1A64FF] flex items-center justify-center text-lg">
                <i class="fa-solid fa-chart-pie"></i>
              </div>
            </div>

            <div class="pro-card p-5 flex items-center justify-between">
              <div>
                <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Módulos Aprobados</span>
                <div id="dashMetricModules" class="font-mono text-3xl font-extrabold text-slate-900 mt-1">0 de 6</div>
                <p class="text-xs text-slate-500 mt-0.5">Asignados a tu perfil</p>
              </div>
              <div class="w-12 h-12 rounded-2xl bg-emerald-50 text-[#10B981] flex items-center justify-center text-lg">
                <i class="fa-solid fa-award"></i>
              </div>
            </div>

            <div class="pro-card p-5 flex items-center justify-between">
              <div class="min-w-0 pr-3">
                <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Siguiente Actividad</span>
                <div id="dashNextStepLabel" class="text-sm font-extrabold text-slate-900 mt-1.5 truncate">M1: Videos y Manuales</div>
                <button type="button" onclick="continueWhereLeftOff()" class="text-xs text-[#1A64FF] hover:underline font-semibold mt-1 inline-flex items-center gap-1 cursor-pointer">
                  <span>Continuar ahora</span> <i class="fa-solid fa-chevron-right text-[10px]"></i>
                </button>
              </div>
              <div class="w-12 h-12 rounded-2xl bg-pink-50 text-[#EC4899] flex items-center justify-center text-lg shrink-0">
                <i class="fa-solid fa-compass"></i>
              </div>
            </div>
          </div>

          <!-- Balanced Split: Left = Reglas de Acreditación | Right = Video de Inducción (No Empty Gaps) -->
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div class="lg:col-span-5 pro-card p-5 flex flex-col justify-between gap-4">
              <div class="border-b border-slate-100 pb-2.5 shrink-0">
                <span id="portalRulesKicker" class="text-[10.5px] font-bold uppercase tracking-wider text-[#EC4899]">Metodología Secuencial</span>
                <h4 id="portalRulesHeading" class="text-base font-extrabold text-slate-900 mt-0.5">Reglas de Acreditación</h4>
              </div>
              <div id="portalAccreditationRulesList" class="flex-1 flex flex-col justify-between gap-3">
                <div class="p-4 rounded-xl bg-blue-50/70 border border-blue-200/80 flex items-center justify-between gap-3.5 flex-1">
                  <div class="flex items-center gap-3 min-w-0">
                    <span class="w-8 h-8 rounded-xl bg-[#1A64FF] text-white font-mono text-xs font-extrabold flex items-center justify-center shrink-0 shadow-2xs">01</span>
                    <div class="text-xs">
                      <div class="font-extrabold text-slate-900">Estudio de Manuales y Videos</div>
                      <p class="text-[11.5px] text-slate-600 mt-0.5 leading-relaxed">Revisa el material audiovisual y los manuales PDF de cada módulo y confirma tu lectura.</p>
                    </div>
                  </div>
                  <div class="w-10 h-10 rounded-xl bg-white border border-blue-200/80 text-[#1A64FF] flex items-center justify-center text-base shrink-0 shadow-2xs">
                    <i class="fa-solid fa-photo-film"></i>
                  </div>
                </div>

                <div class="p-4 rounded-xl bg-pink-50/70 border border-pink-200/80 flex items-center justify-between gap-3.5 flex-1">
                  <div class="flex items-center gap-3 min-w-0">
                    <span class="w-8 h-8 rounded-xl bg-[#EC4899] text-white font-mono text-xs font-extrabold flex items-center justify-center shrink-0 shadow-2xs">02</span>
                    <div class="text-xs">
                      <div class="font-extrabold text-slate-900">Práctica Interactiva al 100%</div>
                      <p class="text-[11.5px] text-slate-600 mt-0.5 leading-relaxed">Ejecuta cada acción en el simulador en vivo hasta completar el 100%.</p>
                    </div>
                  </div>
                  <div class="w-10 h-10 rounded-xl bg-white border border-pink-200/80 text-[#EC4899] flex items-center justify-center text-base shrink-0 shadow-2xs">
                    <i class="fa-solid fa-laptop-code"></i>
                  </div>
                </div>

                <div class="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200/80 flex items-center justify-between gap-3.5 flex-1">
                  <div class="flex items-center gap-3 min-w-0">
                    <span class="w-8 h-8 rounded-xl bg-[#10B981] text-white font-mono text-xs font-extrabold flex items-center justify-center shrink-0 shadow-2xs">03</span>
                    <div class="text-xs">
                      <div class="font-extrabold text-slate-900">Evaluación y Refuerzo</div>
                      <p class="text-[11.5px] text-slate-600 mt-0.5 leading-relaxed">Aprueba con ≥80%. Si obtienes menos de 70%, se habilitará un <strong>Módulo de Refuerzo</strong> obligatorio.</p>
                    </div>
                  </div>
                  <div class="w-10 h-10 rounded-xl bg-white border border-emerald-200/80 text-[#10B981] flex items-center justify-center text-base shrink-0 shadow-2xs">
                    <i class="fa-solid fa-award"></i>
                  </div>
                </div>
              </div>
              <button type="button" onclick="switchTab('modulos')" class="w-full py-3 rounded-xl bg-[#0B0F17] hover:bg-[#1A64FF] text-white text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer shrink-0">
                <span id="portalRulesCtaText">Ir a Manuales y Videos</span>
                <i class="fa-solid fa-arrow-right"></i>
              </button>
            </div>

            <div class="lg:col-span-7 pro-card p-5 flex flex-col justify-between space-y-3">
              <div class="flex items-start justify-between gap-2">
                <div>
                  <span class="text-[10.5px] font-bold uppercase tracking-wider text-[#1A64FF]">Inducción al Portal</span>
                  <h4 id="portalIntroTitleHeading" class="text-base font-extrabold text-slate-900 mt-0.5">¿Cómo funciona este portal?</h4>
                  <p id="portalIntroSubtitleText" class="text-xs text-slate-500 mt-0.5">Conoce cómo navegar por los módulos, completar tus prácticas y obtener tu diploma oficial.</p>
                </div>
                <span id="portalIntroDurationBadge" class="font-mono text-[11px] font-bold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 shrink-0">2 min 40s</span>
              </div>
              <div id="inlineIntroPlayerContainer" onclick="if(document.getElementById('inlineIntroThumbImg')) playInlineIntroVideo()" class="relative w-full aspect-[16/8.6] bg-[#0B0F17] rounded-2xl overflow-hidden border border-slate-200 flex items-center justify-center group cursor-pointer">
                <img id="inlineIntroThumbImg" src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1000&auto=format&fit=crop" alt="Inducción" class="absolute inset-0 w-full h-full object-cover">
                <div class="opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute inset-0 bg-slate-950/25 flex items-center justify-center z-10">
                  <button type="button" onclick="event.stopPropagation(); playInlineIntroVideo()" class="w-14 h-14 rounded-full bg-[#0B0F17]/90 hover:bg-[#1A64FF] text-white flex items-center justify-center shadow-2xl border border-white/20 transition transform group-hover:scale-105 cursor-pointer">
                    <i class="fa-solid fa-play text-lg ml-0.5"></i>
                  </button>
                </div>
                <div class="opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute bottom-3 left-3 right-3 bg-[#0B0F17]/90 backdrop-blur-sm px-3.5 py-2 rounded-xl text-white text-xs flex items-center justify-between z-10 pointer-events-none">
                  <span class="font-medium">Guía rápida de navegación del portal</span>
                  <span class="text-[#34D399] font-semibold">Reproducir</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- ================================================================ -->
        <!-- VIEW 1: MÓDULOS Y VIDEOS (TOP SQUARE CARDS + STEPPER + PRO SPLIT)-->
        <!-- ================================================================ -->
        <section id="section-modulos" class="tab-content hidden space-y-4">
          <!-- Uniform Slim Section Header -->
          <div class="pro-card bg-[#0B0F17] text-white px-5 py-3.5 sm:px-6 sm:py-4 border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div class="flex items-center gap-2">
                <span class="px-2 py-0.5 rounded text-[9.5px] font-bold uppercase tracking-widest bg-[#1A64FF]/20 text-[#60A5FA]">Paso 1 • Manuales y Videos</span>
                <span id="modulesCompletedCount" class="font-mono text-[11px] font-bold text-[#34D399]">0 / 6 aprobados</span>
              </div>
              <h2 class="text-lg sm:text-xl font-extrabold tracking-tight mt-0.5">Manuales y Videos</h2>
            </div>
            <button type="button" onclick="openProfileEditModal()" class="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/15 shrink-0 cursor-pointer">
              <i class="fa-solid fa-user-gear text-[#60A5FA] mr-1.5"></i> Mi Perfil
            </button>
          </div>

          <!-- COMPACT CONNECTED STEPPER BAR -->
          <div id="moduleStepTrackerBanner" class="pro-card px-5 py-3.5 bg-white"></div>

          <!-- INLINE DUAL STUDIO WORKSPACE (Matching image_a8d923.png) -->
          <div id="activeModuleProSplitContainer" class="space-y-4"></div>
        </section>

        <!-- ================================================================ -->
        <!-- VIEW 1B: MÓDULO DE REFUERZO AUTOMÁTICO (< 70%)                   -->
        <!-- ================================================================ -->
        <section id="section-refuerzo" class="tab-content hidden space-y-4">
          <div id="reinforcementStudioContainer" class="space-y-4"></div>
        </section>

        <!-- ================================================================ -->
        <!-- VIEW 2: PRÁCTICAS INTERACTIVAS                                   -->
        <!-- ================================================================ -->
        <section id="section-practicas" class="tab-content hidden space-y-4">
          <div class="pro-card bg-[#0B0F17] text-white px-5 py-3.5 sm:px-6 sm:py-4 border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
            <div>
              <span class="px-2 py-0.5 rounded text-[9.5px] font-bold uppercase tracking-widest bg-[#EC4899]/20 text-[#F472B6]">Paso 2 • Práctica Interactiva</span>
              <h2 class="text-lg sm:text-xl font-extrabold tracking-tight mt-0.5">Entorno Práctico de Plataforma</h2>
            </div>
            <div class="flex items-center gap-2.5 shrink-0">
              <label class="text-xs font-bold text-slate-300">Módulo:</label>
              <select id="selectPracticeModule" onchange="loadPracticeByModule(this.value)" class="pro-input px-3.5 py-2 text-xs font-bold text-slate-900"></select>
            </div>
          </div>

          <div id="practiceStepTrackerBanner" class="pro-card px-5 py-3.5 bg-white"></div>

          <div id="practiceContentContainer" class="pro-card p-5 sm:p-7 space-y-5 w-full"></div>
        </section>

        <!-- ================================================================ -->
        <!-- VIEW 3: EVALUACIONES (QUIZZES — NO RETRY + MULTIPLE TEMPLATES)   -->
        <!-- ================================================================ -->
        <section id="section-quizzes" class="tab-content hidden space-y-4">
          <div class="pro-card bg-[#0B0F17] text-white px-5 py-3.5 sm:px-6 sm:py-4 border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
            <div>
              <span class="px-2 py-0.5 rounded text-[9.5px] font-bold uppercase tracking-widest bg-[#10B981]/20 text-[#34D399]">Paso 3 • Validación de Conocimientos</span>
              <h2 class="text-lg sm:text-xl font-extrabold tracking-tight mt-0.5">Evaluación Modular (Quiz)</h2>
            </div>
            <div class="flex items-center gap-2.5 shrink-0">
              <label class="text-xs font-bold text-slate-300">Módulo:</label>
              <select id="selectQuizModule" onchange="loadQuizByModule(this.value)" class="pro-input px-3.5 py-2 text-xs font-bold text-slate-900"></select>
            </div>
          </div>

          <div id="quizStepTrackerBanner" class="pro-card px-5 py-3.5 bg-white"></div>

          <div class="pro-card p-6 sm:p-8 max-w-3xl mx-auto space-y-6">
            <div class="border-b border-slate-100 pb-4 flex items-center justify-between flex-wrap gap-2">
              <div>
                <span id="quizBadgeHeader" class="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800">Evaluación: M1</span>
                <h3 id="quizTitleHeader" class="text-lg font-extrabold text-slate-900 mt-2">Evaluación: Acceso e Inicio de Sesión</h3>
              </div>
              <span id="quizMinPassBadge" class="text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1 rounded-full">Mínimo 70% • Intento Único</span>
            </div>

            <div id="quizExitWarningBanner" class="hidden p-4 rounded-xl bg-amber-50 border border-amber-300 text-amber-950 text-xs flex items-start gap-2.5">
              <i class="fa-solid fa-triangle-exclamation text-amber-600 text-sm mt-0.5 shrink-0"></i>
              <div id="quizExitWarningText" class="leading-relaxed"></div>
            </div>

            <form id="quizForm" onsubmit="submitQuiz(event)" class="space-y-6">
              <div id="quizQuestionsContainer" class="space-y-5"></div>
              <div class="pt-4 border-t border-slate-100 flex items-center justify-between">
                <span class="text-xs text-slate-500 font-medium">Revisa tus respuestas antes de enviar (no se permiten reintentos).</span>
                <button type="submit" id="btnSubmitQuiz" class="px-6 py-2.5 bg-[#0B0F17] hover:bg-[#1A64FF] text-white font-bold text-xs rounded-xl shadow-sm transition flex items-center gap-2 cursor-pointer">
                  <i class="fa-solid fa-check-circle"></i>
                  <span>Calificar y Registrar</span>
                </button>
              </div>
            </form>

            <div id="quizResultBox" class="hidden p-5 rounded-2xl border text-xs space-y-3"></div>
          </div>
        </section>

        <!-- ================================================================ -->
        <!-- VIEW 4: PROGRESO Y DIPLOMA VERTICAL (ULTRA-PRO ANALYTICS + COLLAPSIBLE DIPLOMA) -->
        <!-- ================================================================ -->
        <section id="section-progreso" class="tab-content hidden space-y-4">
          <div class="pro-card bg-[#0B0F17] text-white px-5 py-3.5 sm:px-6 sm:py-4 border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
            <div>
              <span class="px-2 py-0.5 rounded text-[9.5px] font-bold uppercase tracking-widest bg-[#10B981]/20 text-[#34D399]">Historial Académico y Acreditación</span>
              <h2 class="text-lg sm:text-xl font-extrabold tracking-tight mt-0.5">Progreso y Certificación</h2>
            </div>
            <div class="flex flex-wrap items-center gap-2.5 shrink-0">
              <!-- Subtle Top Diploma Button (Ver / Descargar) -->
              <button type="button" id="btnTopDiplomaAction" onclick="handleTopDiplomaClick()" class="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-slate-300 border border-white/15 text-xs font-bold transition flex items-center gap-2 cursor-pointer">
                <i class="fa-solid fa-award text-sm text-slate-400" id="btnTopDiplomaIcon"></i>
                <span id="btnTopDiplomaLabel">Diploma (Mín. 70%)</span>
              </button>

              <div class="flex items-center gap-3 bg-white/10 border border-white/15 px-3.5 py-2 rounded-xl shrink-0">
                <div>
                  <div id="progresoPorcentajeTotal" class="font-mono text-xl font-extrabold text-white leading-none">0%</div>
                  <div class="text-[9px] uppercase font-bold text-slate-300 tracking-wider mt-0.5">Avance</div>
                </div>
                <div class="w-20 h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div id="progresoBarraGeneral" class="h-full bg-[#10B981] transition-all duration-500" style="width: 0%;"></div>
                </div>
              </div>
            </div>
          </div>

          <!-- 2-Tab Sub-Navigation: Flujo de Acreditación vs Módulos Independientes -->
          <div id="progresoTrackTabsBar" class="pro-card px-5 pt-3 pb-0">
            <div class="flex items-center gap-6 border-b border-slate-200">
              <button type="button" onclick="setUserProgresoTrackTab('FLOW')" id="userProgTab-FLOW"
                      class="pb-2.5 text-xs sm:text-sm font-extrabold text-slate-900 border-b-2 border-slate-900 transition cursor-pointer">
                Flujo de Acreditación
              </button>
              <button type="button" onclick="setUserProgresoTrackTab('INDEPENDENT')" id="userProgTab-INDEPENDENT"
                      class="pb-2.5 text-xs sm:text-sm font-semibold text-slate-500 hover:text-slate-900 border-b-2 border-transparent transition cursor-pointer">
                Módulos Independientes
              </button>
            </div>
          </div>

          <div id="progresoFlowTrackPanel" class="space-y-5">
          <!-- 3 Executive Analytics Summary Cards -->
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div class="pro-card p-5 flex items-center justify-between">
              <div>
                <span class="text-[10.5px] font-bold uppercase tracking-wider text-slate-400">Promedio de Calificaciones</span>
                <div id="progAvgScoreKpi" class="font-mono text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">—</div>
                <p class="text-[11px] text-slate-500 mt-0.5">Evaluaciones registradas</p>
              </div>
              <div class="w-11 h-11 rounded-2xl bg-blue-50 text-[#1A64FF] flex items-center justify-center text-lg">
                <i class="fa-solid fa-star"></i>
              </div>
            </div>

            <div class="pro-card p-5 flex items-center justify-between">
              <div>
                <span class="text-[10.5px] font-bold uppercase tracking-wider text-slate-400">Módulos Acreditados</span>
                <div id="progCompletedRatioKpi" class="font-mono text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">0 / 6</div>
                <p class="text-[11px] text-slate-500 mt-0.5">Ruta curricular de tu rol</p>
              </div>
              <div class="w-11 h-11 rounded-2xl bg-emerald-50 text-[#10B981] flex items-center justify-center text-lg">
                <i class="fa-solid fa-circle-check"></i>
              </div>
            </div>

            <div class="pro-card p-5 flex items-center justify-between">
              <div>
                <span class="text-[10.5px] font-bold uppercase tracking-wider text-slate-400">Estado de Acreditación</span>
                <div id="progCertStatusKpi" class="text-sm sm:text-base font-extrabold text-slate-900 mt-1.5">En Curso</div>
                <p class="text-[11px] text-slate-500 mt-0.5">Meta mínima: 70%</p>
              </div>
              <div class="w-11 h-11 rounded-2xl bg-slate-100 text-slate-700 flex items-center justify-center text-lg">
                <i class="fa-solid fa-award"></i>
              </div>
            </div>
          </div>

          <!-- SUBTLE COLLAPSIBLE DIPLOMA DRAWER (OPENED VIA TOP DIPLOMA BUTTON) -->
          <div id="certificateLockedCard" class="hidden"></div>
          <div id="certificateUnlockedContainer" class="hidden">
            <div id="diplomaCollapsibleBody" class="hidden pro-card p-5 sm:p-7 bg-white border-slate-200 shadow-md space-y-4">
              <div class="flex items-center justify-between border-b border-slate-100 pb-3">
                <div class="flex items-center gap-2.5">
                  <span class="w-8 h-8 rounded-lg bg-emerald-50 text-[#10B981] flex items-center justify-center"><i class="fa-solid fa-award"></i></span>
                  <div>
                    <h4 class="text-sm font-extrabold text-slate-900">Diploma Oficial y Boletín de Notas</h4>
                    <p class="text-[11px] text-slate-500">Vista previa verificada lista para descargar en PDF.</p>
                  </div>
                </div>
                <div class="flex items-center gap-2">
                  <button type="button" id="btnPrintCertificate" onclick="downloadVerticalDiplomaPDF()" class="px-4 py-2 rounded-xl bg-[#0B0F17] hover:bg-[#1A64FF] text-white font-bold text-xs shadow-sm transition flex items-center gap-1.5 cursor-pointer">
                    <i class="fa-solid fa-file-arrow-down"></i>
                    <span>Descargar PDF</span>
                  </button>
                  <button type="button" onclick="toggleDiplomaDrawer()" class="w-8 h-8 rounded-lg border border-slate-200 text-slate-500 hover:text-slate-900 flex items-center justify-center text-xs cursor-pointer">
                    <i class="fa-solid fa-xmark"></i>
                  </button>
                </div>
              </div>

              <div id="printableDiplomaArea" class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                <!-- LEFT 7 COLS: VERTICAL PORTRAIT DIPLOMA -->
                <div class="lg:col-span-7 bg-white text-slate-900 rounded-2xl p-8 sm:p-10 border-[6px] border-double border-slate-900 shadow-lg flex flex-col justify-between min-h-[540px] relative overflow-hidden">
                  <div class="text-center space-y-4">
                    <img src="https://media.licdn.com/dms/image/v2/D560BAQHrsJvCS4HReg/company-logo_200_200/B56ZZeRENuHsAI-/0/1745338254638/i_hate_flying_bugs_el_salvador_logo?e=2147483647&v=beta&t=VUkNwS3viEJLgTmRFggDn68u7IFRo8Xt_Gew89SP9x0" class="w-14 h-14 object-contain rounded-xl border border-slate-200 p-1.5 mx-auto" alt="Logo">
                    <div class="text-xs font-extrabold tracking-widest uppercase text-slate-500">IHFB SELF-LEARNING TRAINING PORTAL</div>
                    <div class="pt-2">
                      <p class="text-[11px] uppercase tracking-widest font-bold text-slate-400">Otorga el presente</p>
                      <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight mt-1">DIPLOMA DE ACREDITACIÓN</h2>
                    </div>
                  </div>

                  <div class="my-6 py-6 border-y border-slate-200 text-center space-y-2">
                    <p class="text-xs text-slate-500">Conferido a:</p>
                    <h3 id="certParticipantName" class="text-2xl font-extrabold text-slate-950 uppercase tracking-wide">PARTICIPANTE</h3>
                    <p class="text-xs font-bold text-[#1A64FF]" id="certParticipantRole">Audiencia: Docente</p>
                    <p class="text-[11px] text-slate-500" id="certParticipantOrg">Institución • Región</p>
                    <p class="text-[11px] text-slate-400 font-mono" id="certParticipantEmail">usuario@dominio.com</p>
                    <p class="text-xs text-slate-600 pt-3 max-w-md mx-auto leading-relaxed">
                      Por haber completado satisfactoriamente el programa de capacitación operativa en <strong>Gestión y Operación de Plataforma Educativa Digital</strong>.
                    </p>
                  </div>

                  <div class="flex items-end justify-between text-xs text-slate-500 pt-2">
                    <div>
                      <div>Emisión: <strong id="certDate" class="text-slate-800">--/--/----</strong></div>
                      <div class="font-mono text-[10px] mt-0.5">Folio: <strong id="certFolio" class="text-slate-800">IHFB-CERT</strong></div>
                    </div>
                    <div class="text-right">
                      <div class="w-32 border-t border-slate-400 pt-1 font-bold text-slate-800 text-[11px]">Comité Académico IHFB</div>
                      <div class="text-[10px] text-emerald-700 font-bold">Certificación Verificada</div>
                    </div>
                  </div>
                </div>

                <!-- RIGHT 5 COLS: MODULE SCORES & GLOBAL GRADE SUMMARY -->
                <div class="lg:col-span-5 bg-slate-50 text-slate-900 rounded-2xl p-6 sm:p-8 border border-slate-200 flex flex-col justify-between space-y-5">
                  <div class="space-y-4">
                    <div class="border-b border-slate-200 pb-3 flex items-center justify-between">
                      <div>
                        <span class="text-[10px] font-bold uppercase tracking-widest text-[#1A64FF]">Registro Académico</span>
                        <h4 class="text-base font-extrabold text-slate-900">Calificaciones por Módulo</h4>
                      </div>
                      <i class="fa-solid fa-list-check text-slate-400 text-lg"></i>
                    </div>
                    <div id="certGradesBreakdownList" class="space-y-2.5 text-xs"></div>
                  </div>

                  <div class="p-4 rounded-2xl bg-[#0B0F17] text-white flex items-center justify-between">
                    <div>
                      <div class="text-[10px] font-bold uppercase tracking-widest text-slate-400">Promedio Global Final</div>
                      <div class="text-xs text-emerald-400 font-semibold mt-0.5">Aprobado con Distinción</div>
                    </div>
                    <div id="certGlobalAverageScore" class="font-mono text-3xl font-extrabold text-[#34D399]">100%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div id="progresoGradingGuideSlot"></div>

          <!-- PRO MODULAR PROGRESS CARDS & TABLE -->
          <div class="pro-card overflow-hidden">
            <div class="px-6 py-4 bg-slate-50/80 border-b border-slate-200 flex items-center justify-between">
              <div class="flex items-center gap-2">
                <i class="fa-solid fa-chart-bar text-[#1A64FF]"></i>
                <h3 class="text-xs font-extrabold uppercase text-slate-800 tracking-wider">Desglose Detallado de Calificaciones por Módulo (Flujo Base)</h3>
              </div>
              <span id="progRoleModulesCount" class="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-600">6 módulos</span>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-left text-[13px] text-slate-700">
                <thead class="bg-white text-slate-500 uppercase font-bold text-[11px] tracking-wider border-b border-slate-200">
                  <tr>
                    <th class="px-5 py-3.5">Módulo</th>
                    <th class="px-4 py-3.5">Avance</th>
                    <th class="px-4 py-3.5">Material</th>
                    <th class="px-4 py-3.5">Práctica</th>
                    <th class="px-4 py-3.5">Quiz</th>
                    <th class="px-4 py-3.5">Calificación</th>
                    <th class="px-4 py-3.5">Nivelación</th>
                    <th class="px-4 py-3.5">Nota Final</th>
                    <th class="px-5 py-3.5 text-right">Estado</th>
                  </tr>
                </thead>
                <tbody id="progressTableBody" class="divide-y divide-slate-100"></tbody>
              </table>
            </div>
          </div>

          </div><!-- /progresoFlowTrackPanel -->

          <!-- INDEPENDENT / EXTRA MODULES KPI & PROGRESS SECTION -->
          <div id="progresoIndependentModulesSection" class="hidden space-y-4">
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div class="pro-card p-4 flex items-center justify-between border-l-4 border-l-[#1A64FF]">
                <div>
                  <span class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Promedio Módulos Independientes</span>
                  <div id="indepAvgScoreKpi" class="font-mono text-2xl font-extrabold text-slate-900 mt-0.5">—</div>
                  <p class="text-[11px] text-slate-500">Nota independiente del flujo</p>
                </div>
                <div class="w-10 h-10 rounded-xl bg-blue-50 text-[#1A64FF] flex items-center justify-center text-base"><i class="fa-solid fa-layer-group"></i></div>
              </div>
              <div class="pro-card p-4 flex items-center justify-between border-l-4 border-l-emerald-500">
                <div>
                  <span class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Módulos Extra Completados</span>
                  <div id="indepCompletedRatioKpi" class="font-mono text-2xl font-extrabold text-slate-900 mt-0.5">0 / 0</div>
                  <p class="text-[11px] text-slate-500">Actualizaciones aprobadas</p>
                </div>
                <div class="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-base"><i class="fa-solid fa-check-double"></i></div>
              </div>
              <div class="pro-card p-4 flex items-center justify-between border-l-4 border-l-slate-700">
                <div>
                  <span class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Estado Actualizaciones</span>
                  <div id="indepStatusKpi" class="text-sm font-extrabold text-slate-900 mt-1">Disponible</div>
                  <p class="text-[11px] text-slate-500">Certificación complementaria</p>
                </div>
                <div class="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center text-base"><i class="fa-solid fa-sparkles"></i></div>
              </div>
            </div>

            <div class="pro-card overflow-hidden">
              <div class="px-6 py-4 bg-slate-50/80 border-b border-slate-200 flex items-center justify-between">
                <div class="flex items-center gap-2">
                  <i class="fa-solid fa-puzzle-piece text-[#1A64FF]"></i>
                  <h3 class="text-xs font-extrabold uppercase text-slate-800 tracking-wider">Módulos Independientes y Actualizaciones</h3>
                </div>
                <span id="progIndependentModulesCount" class="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-blue-50 text-[#1A64FF] border border-blue-200">0 módulos</span>
              </div>
              <div class="overflow-x-auto">
                <table class="w-full text-left text-[13px] text-slate-700">
                  <thead class="bg-white text-slate-500 uppercase font-bold text-[11px] tracking-wider border-b border-slate-200">
                    <tr>
                      <th class="px-5 py-3.5">Módulo Independiente</th>
                      <th class="px-4 py-3.5">Avance</th>
                      <th class="px-4 py-3.5">Calificación Inicial</th>
                      <th class="px-4 py-3.5">Nivelación</th>
                      <th class="px-4 py-3.5">Nota Final</th>
                      <th class="px-5 py-3.5 text-right">Estado / Acción</th>
                    </tr>
                  </thead>
                  <tbody id="independentProgressTableBody" class="divide-y divide-slate-100"></tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        <!-- VIEW 5: AYUDA Y SOPORTE (INTERACTIVE COLLAPSIBLE FAQ ACCORDION BARS) -->
        <!-- ================================================================ -->
        <section id="section-faq" class="tab-content hidden space-y-4">
          <div class="pro-card bg-[#0B0F17] text-white px-5 py-3.5 sm:px-6 sm:py-4 border-slate-800">
            <span class="px-2 py-0.5 rounded text-[9.5px] font-bold uppercase tracking-widest bg-[#1A64FF]/20 text-[#60A5FA]">Centro de Asistencia • FAQ</span>
            <h2 class="text-lg sm:text-xl font-extrabold tracking-tight mt-0.5">Preguntas Frecuentes (FAQ)</h2>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <!-- Left 7 Cols: Clickable Accordion Question Bars -->
            <div class="lg:col-span-7 space-y-3" id="faqAccordionContainer">
              <div class="pro-card overflow-hidden">
                <button type="button" onclick="toggleFaqItem(0)" class="w-full px-5 py-4 bg-white hover:bg-slate-50 flex items-center justify-between gap-3 text-left transition cursor-pointer">
                  <div class="flex items-center gap-3 min-w-0">
                    <span class="w-7 h-7 rounded-lg bg-blue-50 text-[#1A64FF] font-mono text-xs font-extrabold flex items-center justify-center shrink-0">01</span>
                    <span class="text-xs sm:text-sm font-extrabold text-slate-900">¿Cómo estudio los videos y manuales PDF en cada módulo?</span>
                  </div>
                  <i id="faqIcon-0" class="fa-solid fa-chevron-down text-xs text-slate-500 shrink-0 transition-transform"></i>
                </button>
                <div id="faqBody-0" class="hidden px-5 pb-4 pt-3 border-t border-slate-100 bg-slate-50/60 text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                  Ingresa a <strong>Manuales y Videos</strong>. A la izquierda puedes reproducir el video tutorial y a la derecha encontrarás la lista de <strong>Manuales Relacionados</strong>. Al hacer clic en cualquier manual se desplegará el PDF completo a la par sin detener el video. Al finalizar, presiona <strong>Confirmar Lectura → Paso 2</strong>.
                </div>
              </div>

              <div class="pro-card overflow-hidden">
                <button type="button" onclick="toggleFaqItem(1)" class="w-full px-5 py-4 bg-white hover:bg-slate-50 flex items-center justify-between gap-3 text-left transition cursor-pointer">
                  <div class="flex items-center gap-3 min-w-0">
                    <span class="w-7 h-7 rounded-lg bg-blue-50 text-[#1A64FF] font-mono text-xs font-extrabold flex items-center justify-center shrink-0">02</span>
                    <span class="text-xs sm:text-sm font-extrabold text-slate-900">¿Qué ocurre si obtengo menos de 70% en un Quiz?</span>
                  </div>
                  <i id="faqIcon-1" class="fa-solid fa-chevron-down text-xs text-slate-500 shrink-0 transition-transform"></i>
                </button>
                <div id="faqBody-1" class="hidden px-5 pb-4 pt-3 border-t border-slate-100 bg-slate-50/60 text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                  Los quizzes son de intento único. Si tu calificación es menor al <strong>70%</strong>, se activará automáticamente un <strong>Módulo de Refuerzo</strong> obligatorio donde deberás repasar los puntos clave y confirmar su dominio para desbloquear el siguiente módulo.
                </div>
              </div>

              <div class="pro-card overflow-hidden">
                <button type="button" onclick="toggleFaqItem(2)" class="w-full px-5 py-4 bg-white hover:bg-slate-50 flex items-center justify-between gap-3 text-left transition cursor-pointer">
                  <div class="flex items-center gap-3 min-w-0">
                    <span class="w-7 h-7 rounded-lg bg-blue-50 text-[#1A64FF] font-mono text-xs font-extrabold flex items-center justify-center shrink-0">03</span>
                    <span class="text-xs sm:text-sm font-extrabold text-slate-900">¿Cuándo se habilita y cómo descargo mi Diploma Oficial?</span>
                  </div>
                  <i id="faqIcon-2" class="fa-solid fa-chevron-down text-xs text-slate-500 shrink-0 transition-transform"></i>
                </button>
                <div id="faqBody-2" class="hidden px-5 pb-4 pt-3 border-t border-slate-100 bg-slate-50/60 text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                  El diploma vertical y el boletín oficial de notas se desbloquean automáticamente en la sección <strong>Progreso</strong> al alcanzar al menos el <strong>80%</strong> de avance en los módulos asignados a tu rol. Haz clic en la barra del diploma para desplegarlo o presiona <strong>Descargar PDF</strong>.
                </div>
              </div>

              <div class="pro-card overflow-hidden">
                <button type="button" onclick="toggleFaqItem(3)" class="w-full px-5 py-4 bg-white hover:bg-slate-50 flex items-center justify-between gap-3 text-left transition cursor-pointer">
                  <div class="flex items-center gap-3 min-w-0">
                    <span class="w-7 h-7 rounded-lg bg-blue-50 text-[#1A64FF] font-mono text-xs font-extrabold flex items-center justify-center shrink-0">04</span>
                    <span class="text-xs sm:text-sm font-extrabold text-slate-900">¿Puedo cambiar mi rol o audiencia después de registrarme?</span>
                  </div>
                  <i id="faqIcon-3" class="fa-solid fa-chevron-down text-xs text-slate-500 shrink-0 transition-transform"></i>
                </button>
                <div id="faqBody-3" class="hidden px-5 pb-4 pt-3 border-t border-slate-100 bg-slate-50/60 text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                  Sí, puedes modificar tu rol <strong>una única vez (1/1)</strong> haciendo clic en <strong>Mi Perfil</strong> (o en <strong>Editar Perfil</strong> dentro de tu expediente). Una vez confirmado el cambio, tu ruta curricular se actualizará automáticamente y el rol quedará fijado.
                </div>
              </div>

              <div class="pro-card overflow-hidden">
                <button type="button" onclick="toggleFaqItem(4)" class="w-full px-5 py-4 bg-white hover:bg-slate-50 flex items-center justify-between gap-3 text-left transition cursor-pointer">
                  <div class="flex items-center gap-3 min-w-0">
                    <span class="w-7 h-7 rounded-lg bg-blue-50 text-[#1A64FF] font-mono text-xs font-extrabold flex items-center justify-center shrink-0">05</span>
                    <span class="text-xs sm:text-sm font-extrabold text-slate-900">¿Mi avance queda guardado si cierro sesión o cambio de computadora?</span>
                  </div>
                  <i id="faqIcon-4" class="fa-solid fa-chevron-down text-xs text-slate-500 shrink-0 transition-transform"></i>
                </button>
                <div id="faqBody-4" class="hidden px-5 pb-4 pt-3 border-t border-slate-100 bg-slate-50/60 text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                  Sí. Cada paso completado (lectura de manuales, práctica interactiva y calificación de quiz) se guarda en tiempo real y se vincula a tu correo institucional de Google para que continúes desde cualquier equipo.
                </div>
              </div>
            </div>

            <!-- Right 5 Cols: Technical Support Contact Card + User Replies History -->
            <div class="lg:col-span-5 space-y-4">
              <div class="pro-card p-6">
                <h3 class="text-sm font-bold text-slate-900 mb-1">Enviar Consulta Técnica</h3>
                <p class="text-xs text-slate-500 mb-4">¿No encontraste tu respuesta arriba? Escríbenos tu comentario o consulta directamente.</p>
                <form onsubmit="handleSupportSubmit(event)" class="space-y-3">
                  <input type="text" id="supName" required placeholder="Nombre Completo" class="pro-input w-full px-3.5 py-2 text-xs">
                  <input type="email" id="supEmail" required placeholder="Correo institucional" class="pro-input w-full px-3.5 py-2 text-xs">
                  <textarea id="supMsg" required rows="3" placeholder="Describe tu consulta..." class="pro-input w-full px-3.5 py-2 text-xs"></textarea>



                  <button type="submit" class="w-full py-2.5 bg-[#0B0F17] hover:bg-[#1A64FF] text-white font-bold text-xs rounded-xl transition cursor-pointer">
                    Enviar Consulta
                  </button>
                </form>
                <div id="supSuccessMsg" class="hidden mt-3 p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl">
                  Consulta enviada con éxito al equipo de soporte.
                </div>
              </div>

              <!-- User's Own Inquiries & Admin Replies -->
              <div id="userSupportHistoryBox" class="hidden pro-card p-5 space-y-3">
                <div class="flex items-center justify-between border-b border-slate-100 pb-2.5">
                  <div class="flex items-center gap-2">
                    <span class="w-6 h-6 rounded-lg bg-blue-50 text-[#1A64FF] flex items-center justify-center text-[11px]"><i class="fa-solid fa-comments"></i></span>
                    <span class="text-xs font-extrabold text-slate-900">Mis Consultas y Respuestas</span>
                  </div>
                  <span id="userSupportHistoryCount" class="font-mono text-[10.5px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-600">0</span>
                </div>
                <div id="userSupportHistoryList" class="space-y-2.5 max-h-80 overflow-y-auto custom-scroll pr-0.5"></div>
              </div>
            </div>
          </div>
        </section>

      </main>
    </div>
  </div>

  <!-- ======================================================================== -->
  <!-- LARGE STUDIO MODAL: VIDEO (LEFT) + INTERACTIVE MANUAL VIEWER (RIGHT)     -->
  <!-- ======================================================================== -->
  <!-- ======================================================================== -->
  <!-- FULL-SCREEN PRACTICE STUDIO MODAL: LEFT BRIEFING/FEEDBACK + RIGHT AIDT   -->
  <!-- ======================================================================== -->
  <div id="practiceFullStudioModal" class="fixed inset-0 bg-slate-950/85 modal-glass z-50 hidden flex-col p-2 sm:p-3.5">
    <div class="bg-white rounded-2xl overflow-hidden w-full h-full shadow-2xl border border-slate-700/60 flex flex-col lg:flex-row">
      <!-- LEFT EXECUTIVE GUIDE & LIVE ERROR/PROGRESS RAIL (~295px) -->
      <div id="studioLeftRailScroll" class="lg:w-[295px] xl:w-[315px] bg-[#0B0F17] text-white p-4 sm:p-5 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-800 shrink-0 overflow-y-auto custom-scroll">
        <div class="space-y-3">
          <div class="flex items-center justify-between gap-2 border-b border-slate-800 pb-2.5">
            <div class="flex items-center gap-2 min-w-0">
              <span id="studioModBadge" class="px-2 py-0.5 rounded bg-[#EC4899]/20 text-[#F472B6] font-mono text-[10.5px] font-extrabold shrink-0">M1</span>
              <span class="text-xs font-extrabold text-white truncate">Laboratorio en Vivo</span>
            </div>
            <button type="button" onclick="closePracticeStudioModal()" title="Cerrar ventana de práctica" class="w-7 h-7 rounded-lg bg-white/10 hover:bg-rose-600 text-slate-300 hover:text-white flex items-center justify-center text-xs transition cursor-pointer shrink-0">
              <i class="fa-solid fa-xmark"></i>
            </button>
          </div>

          <!-- Module Title & Objective -->
          <div class="space-y-1">
            <h4 id="studioModTitle" class="text-sm sm:text-base font-extrabold text-white leading-snug">Acceso e inicio de sesión</h4>
            <div class="flex items-center gap-2 text-[11px] text-slate-400 font-mono">
              <i class="fa-regular fa-clock text-[#60A5FA]"></i>
              <span id="studioModTime">3 - 5 min</span>
            </div>
          </div>

          <!-- Progressive Step-by-Step Instructions with Live Checkmarks (Scrolls upward automatically so active step is never hidden) -->
          <div class="p-3 rounded-xl bg-white/[0.05] border border-white/10 space-y-2.5">
            <div class="flex items-center justify-between">
              <span class="text-[10px] font-bold uppercase tracking-widest text-[#60A5FA]">Indicaciones Paso a Paso</span>
              <span id="studioStepCountBadge" class="font-mono text-[10px] font-bold text-slate-400">0/0</span>
            </div>
            <div id="studioProgressiveChecklist" class="space-y-2 max-h-[260px] overflow-y-auto custom-scroll pr-1"></div>
          </div>

          <!-- Reserved fixed-space slot for Revisión de acción so layout never jumps -->
          <div class="min-h-[82px] flex flex-col justify-start">
            <div id="simMistakeBanner" class="hidden p-3 rounded-xl bg-rose-500/20 border border-rose-500/50 text-rose-100 text-xs space-y-1">
              <div class="font-extrabold text-rose-300 flex items-center gap-1.5">
                <i class="fa-solid fa-circle-exclamation"></i>
                <span>Revisa tu acción</span>
              </div>
              <p id="simMistakeText" class="leading-relaxed text-[11.5px]"></p>
            </div>
          </div>

          <!-- Live Progress Bar inside Left Rail (spaced cleanly below) -->
          <div class="p-3 rounded-xl bg-white/[0.05] border border-white/10 space-y-1.5 mt-2">
            <div class="flex items-center justify-between text-xs">
              <span class="text-slate-300 font-semibold">Progreso Práctica</span>
              <span id="simLivePctText" class="font-mono text-sm font-extrabold text-[#34D399]">0%</span>
            </div>
            <div class="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div id="simLivePctBar" class="h-full bg-[#10B981] rounded-full transition-all duration-300" style="width:0%;"></div>
            </div>
          </div>
        </div>

        <!-- Bottom Studio Actions -->
        <div class="pt-3 border-t border-slate-800 space-y-2 shrink-0 mt-3">
          <button type="button" id="btnStudioFinalizePractice" aria-disabled="true" onclick="handleStudioFinalizePracticeClick()"
                  class="w-full py-3.5 px-4 rounded-xl bg-slate-800 text-slate-500 border border-slate-700 text-sm font-extrabold tracking-wide transition flex items-center justify-center gap-2.5 cursor-not-allowed">
            <i class="fa-solid fa-circle-check text-base"></i>
            <span>Finalizar práctica</span>
          </button>
          <button type="button" onclick="resetPracticeSimulator(currentSelectedModuleId)" class="w-full py-2 px-3 rounded-xl bg-white/10 hover:bg-white/15 text-slate-200 text-xs font-bold border border-white/10 transition flex items-center justify-center gap-2 cursor-pointer">
            <i class="fa-solid fa-rotate-right"></i>
            <span>Reiniciar Simulación</span>
          </button>
          <button type="button" onclick="closePracticeStudioModal()" class="w-full py-2 px-3 rounded-xl bg-transparent hover:bg-white/10 text-slate-400 hover:text-white text-xs font-semibold transition flex items-center justify-center gap-1.5 cursor-pointer">
            <i class="fa-solid fa-arrow-left"></i>
            <span>Volver a Vista Resumen</span>
          </button>
        </div>
      </div>

      <!-- RIGHT EXPANSIVE CLONED AIDT.APP BROWSER VIEWPORT -->
      <div class="flex-1 min-w-0 bg-[#F1F3F4] flex flex-col h-full overflow-hidden">
        <!-- Browser Tabs Bar (Above Address Bar) -->
        <div id="studioBrowserTabsTopBar" class="hidden px-2.5 pt-1.5 bg-[#DEE1E6] border-b border-slate-300 flex items-end gap-1 text-[11px] select-none shrink-0"></div>
        <!-- Chrome Top Bar -->
        <div id="studioBrowserChromeBar" class="px-4 py-2 bg-[#E8EAED] border-b border-slate-300 flex items-center gap-3 shrink-0 relative">
          <div class="flex items-center gap-2 text-slate-500 text-xs shrink-0">
            <i class="fa-solid fa-arrow-left"></i>
            <i class="fa-solid fa-arrow-right"></i>
            <i class="fa-solid fa-rotate-right"></i>
          </div>
          <div class="flex-1 bg-white border border-slate-300/80 rounded-full px-3.5 py-1 font-mono text-[11.5px] text-slate-700 flex items-center gap-2 truncate shadow-2xs">
            <i class="fa-solid fa-lock text-emerald-600 text-[10px]"></i>
            <span id="studioBrowserUrlText" class="truncate">https://aidt.app</span>
          </div>
          <div id="studioChromeDownloadIcon" class="hidden w-7 h-7 rounded-full bg-blue-100 text-[#1A64FF] items-center justify-center text-xs shrink-0">
            <i class="fa-solid fa-arrow-down"></i>
          </div>

          <!-- Realistic Chrome Top-Right Download Notification Bubble (matching image_3a5ff6.png) -->
          <div id="studioChromeDownloadBubble" style="background-color:#FFFFFF;"
               class="hidden absolute right-3 top-11 z-[120] w-80 bg-white rounded-2xl border border-slate-200/95 shadow-[0_12px_32px_rgba(15,23,42,0.18)] p-3.5">
            <div class="flex items-center justify-between text-[11px] font-bold text-slate-600 pb-2 border-b border-slate-100">
              <span>Descargas recientes</span>
              <button type="button" onclick="const b=document.getElementById('studioChromeDownloadBubble'); if(b) b.classList.add('hidden');"
                      class="w-5 h-5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 flex items-center justify-center text-xs cursor-pointer">×</button>
            </div>
            <div class="pt-2.5 flex items-start gap-3">
              <div class="w-9 h-9 rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] flex items-center justify-center shrink-0 mt-0.5 relative">
                <i class="fa-regular fa-file-excel text-[#107C41] text-lg"></i>
                <span class="absolute -bottom-1 -left-1 px-1 rounded bg-[#107C41] text-white text-[8px] font-extrabold leading-tight">X</span>
              </div>
              <div class="min-w-0 flex-1">
                <div id="studioChromeDownloadFileName" class="text-xs font-semibold text-slate-900 leading-snug break-words">
                  20261127-Clase de Lenguaje-Estado de asistencia.xlsx
                </div>
                <div class="text-[11px] text-slate-500 mt-0.5">23.8 KB • Listo</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Full-Height Cloned Platform Canvas -->
        <div id="practiceStudioViewport" class="relative flex-1 flex flex-col overflow-y-scroll bg-white"></div>
      </div>
    </div>
  </div>

  <div id="proVideoManualModal" onclick="if(event.target===this) closeProVideoModal()" class="fixed inset-0 bg-slate-950/75 modal-glass z-50 flex items-center justify-center p-2 sm:p-5 hidden">
    <div class="bg-white rounded-2xl overflow-hidden w-[96vw] max-w-7xl h-[90vh] shadow-2xl border border-slate-200 flex flex-col">
      <div class="px-6 py-3.5 bg-white border-b border-slate-200 flex justify-between items-center shrink-0">
        <div class="flex items-center gap-3 min-w-0">
          <span id="proModalTag" class="font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#1A64FF]">VIDEO 1</span>
          <span id="proModalHeaderTitle" class="text-slate-900 text-sm sm:text-base font-extrabold truncate">Lección</span>
        </div>
        <button type="button" onclick="closeProVideoModal()" class="w-8 h-8 rounded-full border border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-100 flex items-center justify-center transition cursor-pointer">
          <i class="fa-solid fa-xmark text-sm"></i>
        </button>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 flex-1 overflow-hidden">
        <!-- LEFT 6 COLS: VIDEO PLAYER + VIDEO CONTENTS -->
        <div class="lg:col-span-6 p-6 sm:p-7 border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col justify-between overflow-y-auto custom-scroll bg-white space-y-5">
          <div class="space-y-4">
            <div class="relative aspect-video w-full bg-[#0B0F17] rounded-xl overflow-hidden border border-slate-200 shadow-sm">
              <iframe id="proVideoIframe" class="w-full h-full" src="" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
              <a id="btnExternalVideoLink" href="#" target="_blank" title="Abrir video en pestaña nueva" class="absolute top-3 right-3 w-8 h-8 rounded-lg bg-slate-900/80 hover:bg-[#1A64FF] text-white flex items-center justify-center text-xs shadow transition">
                <i class="fa-solid fa-arrow-up-right-from-square"></i>
              </a>
            </div>
            <div class="pt-2 space-y-2.5">
              <div class="text-[11px] font-bold uppercase tracking-widest text-slate-400">CONTENIDO DEL VIDEO</div>
              <ul id="proVideoPointsList" class="space-y-2 text-xs sm:text-[13px] text-slate-700"></ul>
            </div>
          </div>
          <div class="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>Revisa el video y el manual adjunto antes de continuar.</span>
          </div>
        </div>

        <!-- RIGHT 6 COLS: RELATED MANUAL VIEWER -->
        <div class="lg:col-span-6 bg-[#F8FAFC] flex flex-col h-full overflow-hidden">
          <div class="px-6 py-3.5 bg-white border-b border-slate-200 flex items-center justify-between gap-2 shrink-0">
            <div class="flex items-center gap-2.5 min-w-0">
              <button type="button" id="btnBackToManualList" onclick="toggleManualListMode(true)" class="hidden px-2.5 py-1 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-[11px] font-semibold text-slate-600 cursor-pointer shrink-0">
                ← Manuales
              </button>
              <span id="proManualCodeBadge" class="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-blue-50 text-[#1A64FF] shrink-0">M1.1</span>
              <span id="proManualName" class="text-xs sm:text-sm font-extrabold text-slate-900 truncate">Manual Operativo</span>
            </div>
            <a id="btnExternalManualLink" href="#" target="_blank" title="Abrir PDF completo" class="w-8 h-8 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 flex items-center justify-center text-xs shrink-0">
              <i class="fa-solid fa-arrow-up-right-from-square"></i>
            </a>
          </div>

          <div id="manualPaginationBar" class="px-6 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-xs shrink-0">
            <button type="button" id="btnPrevManualCard" onclick="stepManualCard(-1)" class="px-3 py-1 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 font-semibold disabled:opacity-40 cursor-pointer">
              ‹ Manual anterior
            </button>
            <span id="manualPageCounter" class="font-mono text-xs font-bold text-slate-600">1 / 1</span>
            <button type="button" id="btnNextManualCard" onclick="stepManualCard(1)" class="px-3 py-1 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 font-semibold disabled:opacity-40 cursor-pointer">
              Siguiente manual ›
            </button>
          </div>

          <div id="manualReaderViewport" class="flex-1 overflow-y-auto custom-scroll p-6 space-y-4"></div>
        </div>
      </div>

      <div class="px-6 py-3.5 bg-white border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-3 shrink-0">
        <span class="text-xs text-slate-600 font-medium">Paso 1 de 3: Confirma tu lectura de videos y manuales para habilitar la práctica.</span>
        <button type="button" id="btnModalConfirmAndPractice" class="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#0B0F17] hover:bg-[#1A64FF] text-white font-bold text-xs shadow-sm transition flex items-center justify-center gap-2 cursor-pointer">
          <i class="fa-solid fa-check-double"></i>
          <span>Confirmar Lectura e Ir a Práctica (Paso 2)</span>
        </button>
      </div>
    </div>
  </div>

  <!-- ======================================================================== -->
  <!-- MODAL: EDITAR PERFIL & CAMBIO ÚNICO DE ROL (1 VEZ)                       -->
  <!-- ======================================================================== -->
  <div id="profileEditModal" onclick="if(event.target===this) closeProfileEditModal()" class="fixed inset-0 bg-slate-950/70 modal-glass z-50 flex items-center justify-center p-4 hidden">
    <div class="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200">
      <div class="tri-hairline"></div>
      <div class="px-6 py-4 bg-[#0B0F17] text-white flex items-center justify-between">
        <h4 class="text-sm font-bold flex items-center gap-2">
          <i class="fa-solid fa-user-pen text-[#60A5FA]"></i> Expediente y Cambio de Rol
        </h4>
        <button type="button" onclick="closeProfileEditModal()" class="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/10 cursor-pointer">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>

      <form onsubmit="saveUserProfile(event)" class="p-6 space-y-4 text-xs">
        <div id="profileRoleOnceWarning" class="p-3.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-950 text-[11.5px] leading-relaxed flex items-start gap-2.5">
          <i class="fa-solid fa-triangle-exclamation text-amber-600 text-sm mt-0.5 shrink-0"></i>
          <div>
            <strong>Advertencia Importante:</strong> Solo puedes cambiar tu rol <strong>una única vez</strong>. Una vez que confirmes el cambio de rol, ya no se podrá revertir ni volver a modificar.
          </div>
        </div>

        <div>
          <label class="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">Correo Google Vinculado</label>
          <input type="text" id="profileEmailDisplay" disabled class="w-full px-3.5 py-2 bg-slate-100 border border-slate-200 rounded-xl text-slate-500 font-mono">
        </div>

        <div>
          <label class="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">Nombre Completo Oficial *</label>
          <input type="text" id="profileNameInput" required class="pro-input w-full px-3.5 py-2 font-semibold">
        </div>

        <div>
          <div class="flex items-center justify-between mb-1">
            <label class="block text-[11px] font-bold uppercase tracking-wider text-slate-700">Audiencia / Rol *</label>
            <span id="profileRoleLockBadge" class="hidden text-[10.5px] font-bold text-rose-600"><i class="fa-solid fa-lock mr-1"></i>Cambio único ya utilizado (1/1)</span>
          </div>
          <select id="profileRoleSelect" onchange="onProfileRoleSelectChange()" class="pro-input w-full px-3.5 py-2 font-semibold disabled:bg-slate-100 disabled:text-slate-500 disabled:cursor-not-allowed">
            <option value="Docente">Docente</option>
            <option value="Tutor">Tutor</option>
            <option value="Facilitador">Facilitador</option>
            <option value="Monitor">Monitor</option>
            <option value="Supervisor">Supervisor</option>
            <option value="Auditor">Auditor</option>
          </select>
        </div>

        <div id="profDocenteFieldsBox" class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block text-[10.5px] font-bold uppercase tracking-wider text-slate-700 mb-1">Código del Centro Escolar *</label>
              <input type="text" id="profSchoolCodeInput" class="pro-input w-full px-3 py-2 font-mono">
            </div>
            <div>
              <label class="block text-[10.5px] font-bold uppercase tracking-wider text-slate-700 mb-1">Municipio *</label>
              <input type="text" id="profSchoolMunicipalityInput" class="pro-input w-full px-3 py-2 font-medium">
            </div>
          </div>
          <div>
            <label class="block text-[10.5px] font-bold uppercase tracking-wider text-slate-700 mb-1">Nombre del Centro Escolar *</label>
            <input type="text" id="profSchoolNameInput" class="pro-input w-full px-3 py-2 font-medium">
          </div>
        </div>

        <div class="pt-3 border-t border-slate-100 flex justify-end gap-2">
          <button type="button" onclick="closeProfileEditModal()" class="px-4 py-2 rounded-xl border border-slate-300 text-slate-600 hover:bg-slate-50 font-semibold cursor-pointer">Cancelar</button>
          <button type="submit" class="px-5 py-2 rounded-xl bg-[#0B0F17] hover:bg-[#1A64FF] text-white font-bold shadow-sm transition cursor-pointer">Guardar Cambios</button>
        </div>
      </form>
    </div>
  </div>

  <!-- MODAL: CONFIRMACIÓN CERRAR SESIÓN -->
  <div id="logoutConfirmModal" onclick="if(event.target===this) closeLogoutModal()" class="fixed inset-0 bg-slate-950/70 modal-glass z-50 flex items-center justify-center p-4 hidden">
    <div class="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl border border-slate-200 text-center space-y-4">
      <div class="w-12 h-12 rounded-2xl bg-rose-50 border border-rose-200 text-rose-600 mx-auto flex items-center justify-center text-xl">
        <i class="fa-solid fa-right-from-bracket"></i>
      </div>
      <div>
        <h4 class="text-base font-extrabold text-slate-900">¿Cerrar sesión?</h4>
        <p class="text-xs text-slate-500 mt-1.5 leading-relaxed">Tu progreso está guardado y respaldado. Podrás volver a ingresar con tu cuenta de Google cuando desees.</p>
      </div>
      <div class="flex gap-2.5 pt-2">
        <button type="button" onclick="closeLogoutModal()" class="w-1/2 py-2.5 text-xs font-semibold rounded-xl border border-slate-300 text-slate-600 hover:bg-slate-50 cursor-pointer">Cancelar</button>
        <button type="button" onclick="confirmLogoutAction()" class="w-1/2 py-2.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl cursor-pointer">Sí, Cerrar Sesión</button>
      </div>
    </div>
  </div>

  <!-- MODAL: ALERTA PROFESIONAL -->
  <div id="proAlertModal" onclick="if(event.target===this) closeProAlertModal()" class="fixed inset-0 bg-slate-950/70 modal-glass z-50 flex items-center justify-center p-4 hidden">
    <div class="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl border border-slate-200 text-center space-y-4">
      <div id="proAlertIconBox" class="w-12 h-12 rounded-2xl bg-blue-50 text-[#1A64FF] mx-auto flex items-center justify-center text-xl">
        <i id="proAlertIcon" class="fa-solid fa-circle-check"></i>
      </div>
      <div>
        <h4 id="proAlertTitle" class="text-base font-extrabold text-slate-900">Notificación</h4>
        <p id="proAlertMessage" class="text-xs text-slate-600 mt-1.5 leading-relaxed"></p>
      </div>
      <button type="button" onclick="closeProAlertModal()" class="w-full py-2.5 bg-[#0B0F17] hover:bg-[#1A64FF] text-white text-xs font-bold rounded-xl transition cursor-pointer">
        Entendido
      </button>
    </div>
  </div>

  <!-- ======================================================================== -->
  <!-- JAVASCRIPT ENGINE                                                        -->
  <!-- ======================================================================== -->
  <script src="js/core/portal-init.js?v=228"></script>
  <script src="js/core/aidt-ui-kit.js?v=228"></script>
  <script src="js/core/aidt-scene-builder.js?v=228"></script>
  <script src="js/core/practice-engine.js?v=228"></script>
  <script src="js/practices/practice-m1.js?v=228"></script>
  <script src="js/practices/practice-m2.js?v=228"></script>
  <script src="js/practices/practice-m3.js?v=228"></script>
  <script src="js/practices/practice-m4.js?v=228"></script>
  <script src="js/practices/practice-m5.js?v=228"></script>
  <script src="js/practices/practice-m6.js?v=228"></script>
  <script src="js/practices/practice-m7.js?v=228"></script>
  <script src="js/core/quizzes-progress.js?v=228"></script>


  <!-- Discreet QA / Reviewer Access Modal (triggered via Ctrl+Alt+R or subtle footer gear) -->
  <div id="reviewerAccessModal" onclick="if(event.target===this) closeReviewerAccessModal()"
       class="fixed inset-0 z-[120] hidden items-center justify-center bg-slate-950/70 backdrop-blur-xs p-4">
    <div style="background-color:#FFFFFF;" class="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-sm w-full p-6 space-y-4">
      <div class="flex items-center justify-between border-b border-slate-100 pb-3">
        <div class="flex items-center gap-2">
          <span class="w-7 h-7 rounded-lg bg-slate-900 text-white flex items-center justify-center text-xs"><i class="fa-solid fa-key"></i></span>
          <span class="font-extrabold text-slate-900 text-sm">Acceso de Revisión</span>
        </div>
        <button type="button" onclick="closeReviewerAccessModal()" class="text-slate-400 hover:text-slate-700 text-base cursor-pointer">×</button>
      </div>
      <div class="space-y-3 text-xs">
        <div>
          <label class="block font-bold text-slate-700 mb-1">Correo electrónico</label>
          <input type="email" id="reviewerEmailInput" placeholder="correo@dominio.com" autocomplete="off"
                 class="pro-input w-full px-3 py-2 font-medium text-slate-800">
        </div>
        <div>
          <label class="block font-bold text-slate-700 mb-1">Contraseña</label>
          <div class="relative">
            <input type="password" id="reviewerPassInput" placeholder="••••••••" autocomplete="off"
                   onkeydown="if(event.key==='Enter') submitReviewerAccessLogin()"
                   class="pro-input w-full pl-3 pr-9 py-2 font-medium text-slate-800">
            <button type="button" onclick="toggleReviewerPassVisibility()" title="Mostrar / ocultar contraseña"
                    class="w-7 h-7 rounded-lg text-slate-400 hover:text-slate-700 flex items-center justify-center absolute right-1.5 top-1/2 -translate-y-1/2 cursor-pointer">
              <i id="reviewerPassEyeIcon" class="fa-regular fa-eye text-xs"></i>
            </button>
          </div>
        </div>
        <div id="reviewerLoginError" class="hidden text-[11px] font-semibold text-rose-600 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
          Credenciales de revisión incorrectas.
        </div>
      </div>
      <div class="flex items-center justify-end gap-2 pt-1">
        <button type="button" onclick="closeReviewerAccessModal()" class="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer">Cancelar</button>
        <button type="button" onclick="submitReviewerAccessLogin()" class="px-4 py-2 rounded-xl bg-slate-900 hover:bg-[#1A64FF] text-white text-xs font-bold cursor-pointer">Ingresar</button>
      </div>
    </div>
  </div>

</body>
</html>
