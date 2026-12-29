    (function () {
      const STORAGE_KEY = "super_bingo_tv_v3";
      const MASCOT_SRC = "img/mascot.jpg";
      const TROPHY_SRC = "img/trophy.jpg";

      const DECADE_COLORS = [
        { main: "#ef4444", dark: "#b91c1c", light: "#fecaca" },
        { main: "#f97316", dark: "#c2410c", light: "#fed7aa" },
        { main: "#eab308", dark: "#a16207", light: "#fef08a" },
        { main: "#22c55e", dark: "#15803d", light: "#bbf7d0" },
        { main: "#06b6d4", dark: "#0e7490", light: "#a5f3fc" },
        { main: "#3b82f6", dark: "#1d4ed8", light: "#bfdbfe" },
        { main: "#8b5cf6", dark: "#6d28d9", light: "#ddd6fe" },
        { main: "#ec4899", dark: "#be185d", light: "#fbcfe8" },
        { main: "#14b8a6", dark: "#0f766e", light: "#99f6e4" }
      ];

      const BINGO_75_COLORS = {
        B: { main: "#ef4444", dark: "#b91c1c", light: "#fecaca" },
        I: { main: "#f59e0b", dark: "#b45309", light: "#fde68a" },
        N: { main: "#22c55e", dark: "#15803d", light: "#bbf7d0" },
        G: { main: "#0ea5e9", dark: "#0369a1", light: "#bae6fd" },
        O: { main: "#ec4899", dark: "#be185d", light: "#fbcfe8" }
      };

      const FUN_PHRASES = [
        "¡Mira qué número!",
        "¿Lo tienes en tu cartón?",
        "¡A buscar rápido!",
        "¡Qué emoción!",
        "¡Ojo al cartón!"
      ];

      const SPANISH_MOTES = {
        1: "El galán", 2: "El patito", 3: "San Cono", 4: "La cama", 5: "El gato",
        6: "El perro", 7: "La espada", 8: "El incendio", 9: "El arroyo", 10: "La rosa",
        11: "Los dos palillos", 12: "El soldado", 13: "La mala suerte", 14: "El borracho",
        15: "La niña bonita", 16: "El anillo", 17: "La desgracia", 18: "La sangre",
        19: "El pescado", 20: "La fiesta", 21: "La mujer", 22: "Los dos patitos",
        23: "El cocinero", 24: "Nochebuena", 25: "Navidad", 26: "La misa", 27: "El peine",
        28: "El cerro", 29: "San Pedro", 30: "Santa Rosa", 31: "La luz", 32: "El dinero",
        33: "La edad de Cristo", 34: "La cabeza", 35: "El pajarito", 36: "La castaña",
        37: "El dentista", 38: "Las piedras", 39: "La lluvia", 40: "El cura",
        41: "El cuchillo", 42: "La zapatilla", 43: "El balcón", 44: "La cárcel",
        45: "El vino", 46: "Los tomates", 47: "El muerto", 48: "El muerto que habla",
        49: "La carne", 50: "El pan", 51: "El serrucho", 52: "Madre e hijo",
        53: "El barco", 54: "La vaca", 55: "La música", 56: "La caída", 57: "El jorobado",
        58: "El ahogado", 59: "La planta", 60: "La virgen", 61: "La escopeta",
        62: "La inundación", 63: "El casamiento", 64: "El llanto", 65: "El cazador",
        66: "La lombriz", 67: "La mordida", 68: "Los sobrinos", 69: "Los vicios",
        70: "El sueño", 71: "Excremento? No, ¡el sombrero!", 72: "La sorpresa",
        73: "El hospital", 74: "Gente negra", 75: "Los besos", 76: "Las llamas",
        77: "Las piernas de mujer", 78: "La ramera", 79: "El ladrón", 80: "La bocha",
        81: "Las flores", 82: "La pelea", 83: "El mal tiempo", 84: "La iglesia",
        85: "La linterna", 86: "El humo", 87: "Los piojos", 88: "Las dos calabazas",
        89: "La rata", 90: "El abuelo"
      };
      // Clean kid-friendly versions for traditional numbers
      SPANISH_MOTES[13] = "La yeta";
      SPANISH_MOTES[14] = "El agua";
      SPANISH_MOTES[17] = "La suerte";
      SPANISH_MOTES[47] = "El tesoro";
      SPANISH_MOTES[48] = "El fantasma";
      SPANISH_MOTES[71] = "El sombrero";
      SPANISH_MOTES[74] = "La luna";
      SPANISH_MOTES[78] = "La guitarra";
      SPANISH_MOTES[79] = "El zorro";
      SPANISH_MOTES[87] = "Los pajarillos";

      const PATTERN_75_LABELS = {
        line: "Línea / Diagonal",
        corners: "4 esquinas",
        x: "En forma de X",
        frame: "Marco completo"
      };

      const VALID_THEMES = ["kids", "selva", "oceano", "atardecer", "galaxia", "clasico"];
      const VALID_MODES = [60, 75, 90];
      const VALID_AVATARS = ["🐶", "🐱", "🚀", "🍕", "👑", "🎮", "🦁", "🌟", "🐸", "🦄"];
      const STATS_KEY = "bingo_stats_v1";
      const AVATAR_KEY = "bingo_player_avatar";
      const THEME_META_COLORS = {
        kids: "#38bdf8",
        selva: "#16a34a",
        oceano: "#0e7490",
        atardecer: "#f97316",
        galaxia: "#1e1b4b",
        clasico: "#0b101b"
      };
      const VALID_PATTERNS_75 = ["line", "corners", "x", "frame"];
      const PLAYER_SESSION_KEY = "bingo_player_session_v1";

      const state = {
        theme: "kids",
        mode: 90,
        pattern75: "line",
        drawn: [],
        soundOn: true,
        voiceOn: true,
        voiceURI: "",
        useCustomAudio: true,
        useMotes: true,
        showSuspense: true,
        sfxVolume: 1,
        voiceVolume: 1,
        winners: [],
        autoRunning: false,
        autoMs: 5000
      };

      let isDrawingAnim = false;
      let rollTimer = null;
      let rollRafId = null;
      let autoTimer = null;
      let progressRafId = null;
      let autoStartTime = 0;
      let audioCtx = null;
      let activeCustomAudio = null;
      let fxFrame = null;
      let particles = [];
      let availableSpanishVoices = [];
      let justLandedNumber = null;
      let boardBuiltMode = null;
      let boardBuiltTheme = null;
      let boardCellsMap = {};
      let prevLatestBoardNum = null;
      let renderedRecentMode = null;
      let renderedRecentTheme = null;
      let renderedRecentCount = -1;
      let renderedRecentLast = null;

      // DOM elements
      const starsWrap = document.getElementById("starsWrap");
      const balloonsLayer = document.getElementById("balloonsLayer");
      const modeBadge = document.getElementById("modeBadge");
      const drawnCountEl = document.getElementById("drawnCount");
      const totalCountEl = document.getElementById("totalCount");
      const historyCountEl = document.getElementById("historyCount");
      const soundToggle = document.getElementById("soundToggle");
      const voiceToggle = document.getElementById("voiceToggle");
      const fullscreenBtn = document.getElementById("fullscreenBtn");
      const settingsBtn = document.getElementById("settingsBtn");
      const mascotBadge = document.getElementById("mascotBadge");
      const sparkleBurst = document.getElementById("sparkleBurst");
      const currentBallEl = document.getElementById("currentBall");
      const ballLetterEl = document.getElementById("ballLetter");
      const ballNumberEl = document.getElementById("ballNumber");
      const ballHintEl = document.getElementById("ballHint");
      const ballSubhintEl = document.getElementById("ballSubhint");
      const autoProgressEl = document.getElementById("autoProgress");
      const autoProgressFill = document.getElementById("autoProgressFill");
      const recentListEl = document.getElementById("recentList");
      const boardContainer = document.getElementById("boardContainer");
      const drawBtn = document.getElementById("drawBtn");
      const autoBtn = document.getElementById("autoBtn");
      const speedSelect = document.getElementById("speedSelect");
      const repeatBtn = document.getElementById("repeatBtn");
      const undoBtn = document.getElementById("undoBtn");
      const lineBtn = document.getElementById("lineBtn");
      const bingoBtn = document.getElementById("bingoBtn");
      const resetBtn = document.getElementById("resetBtn");
      const suspenseBadge = document.getElementById("suspenseBadge");
      const winnersBox = document.getElementById("winnersBox");
      const winnersListEl = document.getElementById("winnersList");
      const clearWinnersBtn = document.getElementById("clearWinnersBtn");
      const celebrationOverlay = document.getElementById("celebrationOverlay");
      const celebrationImg = document.getElementById("celebrationImg");
      const celebrationTitle = document.getElementById("celebrationTitle");
      const celebrationSubtitle = document.getElementById("celebrationSubtitle");
      const celebrationWinnerCard = document.getElementById("celebrationWinnerCard");
      const applauseBtn = document.getElementById("applauseBtn");
      const closeCelebrationBtn = document.getElementById("closeCelebrationBtn");
      const openStatsBtn = document.getElementById("openStatsBtn");
      const settingsStatsBtn = document.getElementById("settingsStatsBtn");
      const settingsCheckBtn = document.getElementById("settingsCheckBtn");
      const checkPaperBtn = document.getElementById("checkPaperBtn");
      const checkerModal = document.getElementById("checkerModal");
      const checkerInput = document.getElementById("checkerInput");
      const checkerResult = document.getElementById("checkerResult");
      const clearCheckerBtn = document.getElementById("clearCheckerBtn");
      const closeCheckerModalBtn = document.getElementById("closeCheckerModalBtn");
      const statsModal = document.getElementById("statsModal");
      const statsGrid = document.getElementById("statsGrid");
      const statsHotBalls = document.getElementById("statsHotBalls");
      const statsRanking = document.getElementById("statsRanking");
      const resetStatsBtn = document.getElementById("resetStatsBtn");
      const closeStatsModalBtn = document.getElementById("closeStatsModalBtn");
      const settingsModal = document.getElementById("settingsModal");
      const closeSettingsBtn = document.getElementById("closeSettingsBtn");
      const themePills = document.getElementById("themePills");
      const themeSegmented = document.getElementById("themeSegmented");
      const modeSegmented = document.getElementById("modeSegmented");
      const pattern75Row = document.getElementById("pattern75Row");
      const pattern75Segmented = document.getElementById("pattern75Segmented");
      const voiceSelect = document.getElementById("voiceSelect");
      const testVoiceBtn = document.getElementById("testVoiceBtn");
      const customAudioToggle = document.getElementById("customAudioToggle");
      const motesToggle = document.getElementById("motesToggle");
      const suspenseToggle = document.getElementById("suspenseToggle");
      const sfxVolumeRange = document.getElementById("sfxVolumeRange");
      const voiceVolumeRange = document.getElementById("voiceVolumeRange");
      const sfxVolLabel = document.getElementById("sfxVolLabel");
      const voiceVolLabel = document.getElementById("voiceVolLabel");
      const resetModal = document.getElementById("resetModal");
      const cancelResetBtn = document.getElementById("cancelResetBtn");
      const confirmResetBtn = document.getElementById("confirmResetBtn");
      const toastEl = document.getElementById("toast");
      const confettiCanvas = document.getElementById("confettiCanvas");
      const ctx = confettiCanvas.getContext("2d");

      // Create galaxy twinkling stars once
      for (let i = 0; i < 36; i++) {
        const s = document.createElement("div");
        s.className = "twinkle";
        s.style.left = (Math.random() * 98) + "%";
        s.style.top = (Math.random() * 96) + "%";
        s.style.animationDelay = (Math.random() * 3).toFixed(2) + "s";
        const size = 3 + Math.random() * 5;
        s.style.width = size + "px";
        s.style.height = size + "px";
        starsWrap.appendChild(s);
      }

      function getLetterFor75(num) {
        if (num <= 15) return "B";
        if (num <= 30) return "I";
        if (num <= 45) return "N";
        if (num <= 60) return "G";
        return "O";
      }

      function getColorForNumber(num) {
        if (state.mode === 75) return BINGO_75_COLORS[getLetterFor75(num)];
        if (state.theme === "clasico") {
          return { main: "#d97706", dark: "#92400e", light: "#fde68a" };
        }
        return DECADE_COLORS[Math.min(8, Math.floor(num / 10))];
      }

      function applyTheme(theme) {
        if (VALID_THEMES.indexOf(theme) === -1) theme = "kids";
        state.theme = theme;
        document.documentElement.setAttribute("data-theme", theme);
        const metaTheme = document.querySelector('meta[name="theme-color"]');
        if (metaTheme && THEME_META_COLORS[theme]) metaTheme.setAttribute("content", THEME_META_COLORS[theme]);
        Array.from(themePills.querySelectorAll("button")).forEach(function (b) {
          b.classList.toggle("active", b.getAttribute("data-theme-btn") === theme);
        });
        Array.from(themeSegmented.querySelectorAll("button")).forEach(function (b) {
          b.classList.toggle("selected", b.getAttribute("data-theme-opt") === theme);
        });
        saveState();
        renderUI(false);
      }

      function loadState() {
        try {
          const raw = localStorage.getItem(STORAGE_KEY);
          if (!raw) return;
          const saved = JSON.parse(raw);
          if (VALID_THEMES.indexOf(saved.theme) !== -1) state.theme = saved.theme;
          if (VALID_MODES.indexOf(saved.mode) !== -1) state.mode = saved.mode;
          if (VALID_PATTERNS_75.indexOf(saved.pattern75) !== -1) state.pattern75 = saved.pattern75;
          if (Array.isArray(saved.drawn)) {
            const seen = new Set();
            state.drawn = saved.drawn.filter(function (n) {
              if (!Number.isInteger(n) || n < 1 || n > state.mode || seen.has(n)) return false;
              seen.add(n);
              return true;
            });
          }
          if (typeof saved.soundOn === "boolean") state.soundOn = saved.soundOn;
          if (typeof saved.voiceOn === "boolean") state.voiceOn = saved.voiceOn;
          if (typeof saved.voiceURI === "string") state.voiceURI = saved.voiceURI;
          if (typeof saved.useCustomAudio === "boolean") state.useCustomAudio = saved.useCustomAudio;
          if (typeof saved.useMotes === "boolean") state.useMotes = saved.useMotes;
          if (typeof saved.showSuspense === "boolean") state.showSuspense = saved.showSuspense;
          if (typeof saved.sfxVolume === "number" && saved.sfxVolume >= 0 && saved.sfxVolume <= 1) state.sfxVolume = saved.sfxVolume;
          if (typeof saved.voiceVolume === "number" && saved.voiceVolume >= 0 && saved.voiceVolume <= 1) state.voiceVolume = saved.voiceVolume;
          if (Array.isArray(saved.winners)) state.winners = saved.winners.slice(0, 20);
          if ([3000, 5000, 7000, 10000].indexOf(saved.autoMs) !== -1) state.autoMs = saved.autoMs;
        } catch (err) {}
      }

      function saveState() {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify({
            theme: state.theme,
            mode: state.mode,
            pattern75: state.pattern75,
            drawn: state.drawn,
            soundOn: state.soundOn,
            voiceOn: state.voiceOn,
            voiceURI: state.voiceURI,
            useCustomAudio: state.useCustomAudio,
            useMotes: state.useMotes,
            showSuspense: state.showSuspense,
            sfxVolume: state.sfxVolume,
            voiceVolume: state.voiceVolume,
            winners: state.winners,
            autoMs: state.autoMs
          }));
        } catch (err) {}
      }

      // Screen Wake Lock API (evita que la TV, tablet o móvil se suspendan jugando)
      let wakeLockSentinel = null;
      function requestWakeLock() {
        if (!("wakeLock" in navigator) || document.visibilityState !== "visible") return;
        if (wakeLockSentinel && !wakeLockSentinel.released) return;
        navigator.wakeLock.request("screen").then(function (sentinel) {
          wakeLockSentinel = sentinel;
          sentinel.addEventListener("release", function () { wakeLockSentinel = null; });
        }).catch(function () {});
      }
      document.addEventListener("visibilitychange", function () {
        if (document.visibilityState === "visible") requestWakeLock();
      });

      function renderWinnersBox() {
        if (!winnersBox || !winnersListEl) return;
        if (!state.winners.length) {
          winnersBox.style.display = "none";
          return;
        }
        winnersBox.style.display = "flex";
        winnersListEl.innerHTML = "";
        state.winners.forEach(function (w) {
          const pill = document.createElement("span");
          pill.className = "winner-pill";
          pill.textContent = (w.avatar ? (w.avatar + " ") : (w.type === "bingo" ? "🏆 " : "🎉 ")) + w.name + (w.type === "bingo" ? " (Bingo)" : " (Línea)");
          winnersListEl.appendChild(pill);
        });
      }

      function addWinnerRecord(type, name, avatar) {
        const clean = String(name || "Jugador").trim().slice(0, 18) || "Jugador";
        const av = avatar && VALID_AVATARS.indexOf(avatar) !== -1 ? avatar : "";
        state.winners.unshift({ type: type === "bingo" ? "bingo" : "line", name: clean, avatar: av, ts: Date.now() });
        if (state.winners.length > 20) state.winners = state.winners.slice(0, 20);
        saveState();
        renderWinnersBox();
        recordStatWin(type, clean);
      }

      function showToast(msg) {
        toastEl.textContent = msg;
        toastEl.classList.add("show");
        clearTimeout(showToast._t);
        showToast._t = setTimeout(function () {
          toastEl.classList.remove("show");
        }, 2300);
      }

      function ensureAudio() {
        if (!audioCtx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (AC) audioCtx = new AC();
        }
        if (audioCtx && audioCtx.state === "suspended") {
          audioCtx.resume().catch(function () {});
        }
      }

      // Night statistics persistence
      let nightStats = { rounds: 0, bingoTurns: [], ballCounts: {}, winsByPlayer: {} };
      function loadNightStats() {
        try {
          const raw = localStorage.getItem(STATS_KEY);
          if (raw) {
            const parsed = JSON.parse(raw);
            if (typeof parsed.rounds === "number") nightStats.rounds = parsed.rounds;
            if (Array.isArray(parsed.bingoTurns)) nightStats.bingoTurns = parsed.bingoTurns.slice(-50);
            if (parsed.ballCounts && typeof parsed.ballCounts === "object") nightStats.ballCounts = parsed.ballCounts;
            if (parsed.winsByPlayer && typeof parsed.winsByPlayer === "object") nightStats.winsByPlayer = parsed.winsByPlayer;
          }
        } catch (e) {}
      }
      function saveNightStats() {
        try { localStorage.setItem(STATS_KEY, JSON.stringify(nightStats)); } catch (e) {}
      }
      function recordStatBall(n) {
        const key = String(n);
        nightStats.ballCounts[key] = (nightStats.ballCounts[key] || 0) + 1;
        saveNightStats();
      }
      function recordStatWin(type, name) {
        if (type === "bingo") {
          nightStats.rounds++;
          if (state.drawn.length > 0) nightStats.bingoTurns.push(state.drawn.length);
        }
        const clean = String(name || "Jugador").trim().slice(0, 18) || "Jugador";
        nightStats.winsByPlayer[clean] = (nightStats.winsByPlayer[clean] || 0) + 1;
        saveNightStats();
      }
      function renderStatsModal() {
        const avgTurns = nightStats.bingoTurns.length
          ? (nightStats.bingoTurns.reduce(function (a, b) { return a + b; }, 0) / nightStats.bingoTurns.length).toFixed(1)
          : "—";
        const totalBalls = Object.values(nightStats.ballCounts).reduce(function (a, b) { return a + b; }, 0);
        statsGrid.innerHTML =
          '<div class="stat-card"><strong>' + nightStats.rounds + '</strong><span>Rondas ganadas</span></div>' +
          '<div class="stat-card"><strong>' + avgTurns + '</strong><span>Media bolas/Bingo</span></div>' +
          '<div class="stat-card"><strong>' + totalBalls + '</strong><span>Bolas sacadas</span></div>';

        const hot = Object.entries(nightStats.ballCounts)
          .sort(function (a, b) { return b[1] - a[1]; })
          .slice(0, 6);
        statsHotBalls.innerHTML = hot.length
          ? hot.map(function (kv) { return '<span class="stats-chip">Bola ' + kv[0] + ' (' + kv[1] + '×)</span>'; }).join("")
          : '<span>Aún no hay suficientes bolas.</span>';

        const rank = Object.entries(nightStats.winsByPlayer)
          .sort(function (a, b) { return b[1] - a[1]; })
          .slice(0, 6);
        statsRanking.innerHTML = rank.length
          ? rank.map(function (kv) { return '<span class="stats-chip">🏅 ' + kv[0] + ': ' + kv[1] + '</span>'; }).join("")
          : '<span>Aún no hay victorias registradas.</span>';
      }

      // Realistic Web Audio drum roll tick & crowd applause
      let noiseBuffer = null;
      function getNoiseBuffer() {
        if (!audioCtx) return null;
        if (noiseBuffer) return noiseBuffer;
        const len = Math.floor(audioCtx.sampleRate * 1.4);
        const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
        noiseBuffer = buf;
        return buf;
      }

      function playTickSound() {
        if (!state.soundOn || state.sfxVolume <= 0) return;
        ensureAudio();
        if (!audioCtx) return;
        const now = audioCtx.currentTime;
        // Soft plastic/wooden ball clack inside drum
        const nb = getNoiseBuffer();
        if (nb) {
          const src = audioCtx.createBufferSource();
          src.buffer = nb;
          const filter = audioCtx.createBiquadFilter();
          filter.type = "bandpass";
          filter.frequency.setValueAtTime(900 + Math.random() * 650, now);
          filter.Q.setValueAtTime(3.2, now);
          const gain = audioCtx.createGain();
          gain.gain.setValueAtTime(Math.max(0.001, 0.14 * state.sfxVolume), now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
          src.connect(filter);
          filter.connect(gain);
          gain.connect(audioCtx.destination);
          src.start(now, Math.random() * 0.8, 0.06);
        }
        const osc = audioCtx.createOscillator();
        const og = audioCtx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(240 + Math.random() * 110, now);
        osc.frequency.exponentialRampToValueAtTime(110, now + 0.04);
        og.gain.setValueAtTime(Math.max(0.001, 0.06 * state.sfxVolume), now);
        og.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
        osc.connect(og);
        og.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.05);
      }

      function playApplauseSound() {
        if (!state.soundOn || state.sfxVolume <= 0) return;
        ensureAudio();
        if (!audioCtx) return;
        const nb = getNoiseBuffer();
        if (!nb) return;
        const now = audioCtx.currentTime;
        for (let i = 0; i < 16; i++) {
          const src = audioCtx.createBufferSource();
          src.buffer = nb;
          const filter = audioCtx.createBiquadFilter();
          filter.type = "bandpass";
          filter.frequency.setValueAtTime(1000 + Math.random() * 1400, now);
          filter.Q.setValueAtTime(1.1, now);
          const gain = audioCtx.createGain();
          const t = now + Math.random() * 1.1;
          const peak = Math.max(0.002, (0.08 + Math.random() * 0.07) * state.sfxVolume);
          gain.gain.setValueAtTime(0.001, t);
          gain.gain.linearRampToValueAtTime(peak, t + 0.015);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.14 + Math.random() * 0.1);
          src.connect(filter);
          filter.connect(gain);
          gain.connect(audioCtx.destination);
          src.start(t, Math.random() * 0.6, 0.25);
        }
      }

      function playDrawSound() {
        if (!state.soundOn || state.sfxVolume <= 0) return;
        ensureAudio();
        if (!audioCtx) return;
        const now = audioCtx.currentTime;
        [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = i === 0 ? "triangle" : "sine";
          const t = now + i * 0.05;
          osc.frequency.setValueAtTime(f, t);
          gain.gain.setValueAtTime(Math.max(0.001, 0.15 * state.sfxVolume), t);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(t);
          osc.stop(t + 0.27);
        });
      }

      function playCelebrationSound(isBingo) {
        if (!state.soundOn || state.sfxVolume <= 0) return;
        ensureAudio();
        if (!audioCtx) return;
        const notes = isBingo
          ? [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.5]
          : [440, 554.37, 659.25, 880];
        const now = audioCtx.currentTime;
        notes.forEach(function (freq, idx) {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = "triangle";
          const start = now + idx * 0.095;
          osc.frequency.setValueAtTime(freq, start);
          gain.gain.setValueAtTime(Math.max(0.001, 0.18 * state.sfxVolume), start);
          gain.gain.exponentialRampToValueAtTime(0.001, start + 0.5);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(start);
          osc.stop(start + 0.52);
        });
      }

      function scoreVoice(v) {
        const name = (v.name || "").toLowerCase();
        const lang = (v.lang || "").toLowerCase();
        let score = 0;
        if (lang === "es-es") score += 40;
        else if (lang.startsWith("es-")) score += 25;
        else return -1;
        if (name.includes("natural")) score += 100;
        if (name.includes("neural")) score += 95;
        if (name.includes("online")) score += 60;
        if (name.includes("enhanced") || name.includes("mejorada") || name.includes("premium")) score += 70;
        if (name.includes("google")) score += 50;
        if (name.includes("elvira") || name.includes("alvaro") || name.includes("álvaro") || name.includes("monica") || name.includes("mónica") || name.includes("lucia") || name.includes("lucía") || name.includes("paulina")) score += 35;
        if (name.includes("microsoft")) score += 20;
        if (v.localService === false) score += 10;
        return score;
      }

      function populateVoices() {
        if (!("speechSynthesis" in window)) return;
        const all = window.speechSynthesis.getVoices() || [];
        availableSpanishVoices = all
          .map(function (v) { return { voice: v, score: scoreVoice(v) }; })
          .filter(function (item) { return item.score >= 0; })
          .sort(function (a, b) { return b.score - a.score; })
          .map(function (item) { return item.voice; });

        const currentValue = state.voiceURI;
        voiceSelect.innerHTML = "";
        const autoOpt = document.createElement("option");
        autoOpt.value = "";
        autoOpt.textContent = availableSpanishVoices.length
          ? ("Automática (" + availableSpanishVoices[0].name + ")")
          : "Automática (voz del sistema)";
        voiceSelect.appendChild(autoOpt);

        availableSpanishVoices.forEach(function (v) {
          const opt = document.createElement("option");
          opt.value = v.voiceURI;
          opt.textContent = v.name + " (" + v.lang + ")";
          voiceSelect.appendChild(opt);
        });

        voiceSelect.value = currentValue || "";
        if (voiceSelect.value !== (currentValue || "")) voiceSelect.value = "";
      }

      function speakWithTTS(text) {
        if (!("speechSynthesis" in window)) return;
        try {
          window.speechSynthesis.cancel();
          const utter = new SpeechSynthesisUtterance(text);
          utter.lang = "es-ES";
          utter.rate = 0.96;
          utter.pitch = 1.06;
          utter.volume = Math.max(0, Math.min(1, state.voiceVolume));
          let chosen = state.voiceURI
            ? availableSpanishVoices.find(function (v) { return v.voiceURI === state.voiceURI; })
            : null;
          if (!chosen && availableSpanishVoices.length > 0) chosen = availableSpanishVoices[0];
          if (chosen) {
            utter.voice = chosen;
            utter.lang = chosen.lang || "es-ES";
          }
          window.speechSynthesis.speak(utter);
        } catch (err) {}
      }

      function playVoiceOrAudio(fileKey, fallbackText, forceTTS) {
        if (!state.voiceOn || state.voiceVolume <= 0) return;
        if (activeCustomAudio) {
          activeCustomAudio.pause();
          activeCustomAudio = null;
        }
        if (state.useCustomAudio && !forceTTS) {
          const audio = new Audio("audio/" + fileKey + ".mp3");
          audio.volume = Math.max(0, Math.min(1, state.voiceVolume));
          activeCustomAudio = audio;
          audio.addEventListener("error", function () { speakWithTTS(fallbackText); }, { once: true });
          const p = audio.play();
          if (p && typeof p.catch === "function") p.catch(function () { speakWithTTS(fallbackText); });
          return;
        }
        speakWithTTS(fallbackText);
      }

      function getPhraseForBall(n, count, remaining) {
        if (remaining === 0) return "¡Ya salieron todas las bolas!";
        if (state.useMotes && state.mode === 90 && SPANISH_MOTES[n]) {
          return "«" + SPANISH_MOTES[n] + "»";
        }
        return FUN_PHRASES[count % FUN_PHRASES.length];
      }

      function speakBallNumber(n) {
        const mote = (state.useMotes && state.mode === 90 && SPANISH_MOTES[n]) ? (" " + SPANISH_MOTES[n]) : "";
        const spoken = state.mode === 75
          ? ("¡" + getLetterFor75(n) + ", " + n + "!")
          : ("¡El " + n + "!" + mote);
        // En 75 bolas los MP3 propios solo dicen el número sin la letra B/I/N/G/O
        playVoiceOrAudio(String(n), spoken, state.mode === 75);
      }

      function repeatLastBall() {
        if (!state.drawn.length) return;
        const last = state.drawn[state.drawn.length - 1];
        ensureAudio();
        const prevVoice = state.voiceOn;
        state.voiceOn = true;
        speakBallNumber(last);
        state.voiceOn = prevVoice;
        currentBallEl.classList.remove("pop");
        void currentBallEl.offsetWidth;
        currentBallEl.classList.add("pop");
        showToast("Repitiendo el " + (state.mode === 75 ? (getLetterFor75(last) + "-" + last) : last));
      }

      function triggerSparklesAndMascot() {
        sparkleBurst.classList.remove("active");
        void sparkleBurst.offsetWidth;
        sparkleBurst.classList.add("active");

        mascotBadge.classList.remove("jump");
        void mascotBadge.offsetWidth;
        mascotBadge.classList.add("jump");
      }

      function createBoardCell(n, c) {
        const cell = document.createElement("div");
        cell.className = "cell";
        cell.style.setProperty("--c-main", c.main);
        cell.style.setProperty("--c-dark", c.dark);
        const ball = document.createElement("span");
        ball.className = "cell-ball";
        const num = document.createElement("span");
        num.className = "cell-num";
        num.textContent = String(n);
        ball.appendChild(num);
        cell.appendChild(ball);
        boardCellsMap[n] = cell;
        return cell;
      }

      function ensureBoardBuilt() {
        if (boardBuiltMode === state.mode) {
          if (boardBuiltTheme !== state.theme) {
            boardBuiltTheme = state.theme;
            for (let n = 1; n <= state.mode; n++) {
              const cell = boardCellsMap[n];
              if (cell) {
                const c = getColorForNumber(n);
                cell.style.setProperty("--c-main", c.main);
                cell.style.setProperty("--c-dark", c.dark);
              }
            }
          }
          return;
        }
        boardCellsMap = {};
        prevLatestBoardNum = null;
        boardBuiltMode = state.mode;
        boardBuiltTheme = state.theme;

        if (state.mode === 90 || state.mode === 60) {
          const grid = document.createElement("div");
          grid.className = state.mode === 60 ? "board-grid-60" : "board-grid-90";
          for (let n = 1; n <= state.mode; n++) {
            grid.appendChild(createBoardCell(n, getColorForNumber(n)));
          }
          boardContainer.innerHTML = "";
          boardContainer.appendChild(grid);
        } else {
          const letters = ["B", "I", "N", "G", "O"];
          const wrap = document.createElement("div");
          wrap.className = "board-grid-75";
          letters.forEach(function (letter, idx) {
            const row = document.createElement("div");
            row.className = "bingo-row-75";
            const lc = BINGO_75_COLORS[letter];
            const label = document.createElement("div");
            label.className = "row-letter";
            label.style.setProperty("--c-main", lc.main);
            label.style.setProperty("--c-dark", lc.dark);
            label.textContent = letter;
            row.appendChild(label);

            const start = idx * 15 + 1;
            for (let n = start; n < start + 15; n++) {
              row.appendChild(createBoardCell(n, lc));
            }
            wrap.appendChild(row);
          });
          boardContainer.innerHTML = "";
          boardContainer.appendChild(wrap);
        }
      }

      function renderBoard() {
        const prevMode = boardBuiltMode;
        ensureBoardBuilt();
        const latest = state.drawn.length ? state.drawn[state.drawn.length - 1] : null;
        const fastSingleStep =
          prevMode === state.mode &&
          justLandedNumber !== null &&
          justLandedNumber === latest &&
          prevLatestBoardNum !== latest;

        if (fastSingleStep) {
          if (prevLatestBoardNum !== null && boardCellsMap[prevLatestBoardNum]) {
            const oldCell = boardCellsMap[prevLatestBoardNum];
            oldCell.classList.remove("latest", "just-landed");
            oldCell.classList.add("called");
          }
          const newCell = boardCellsMap[latest];
          if (newCell) {
            newCell.classList.remove("called", "just-landed");
            newCell.classList.add("latest");
            void newCell.offsetWidth;
            newCell.classList.add("just-landed");
          }
          prevLatestBoardNum = latest;
          justLandedNumber = null;
          return;
        }

        const calledSet = new Set(state.drawn);
        for (let n = 1; n <= state.mode; n++) {
          const cell = boardCellsMap[n];
          if (!cell) continue;
          cell.classList.remove("called", "latest", "just-landed");
          if (n === latest) {
            cell.classList.add("latest");
            if (n === justLandedNumber) cell.classList.add("just-landed");
          } else if (calledSet.has(n)) {
            cell.classList.add("called");
          }
        }
        prevLatestBoardNum = latest;
        justLandedNumber = null;
      }

      function createMiniBall(n, isLatest, popIn) {
        const col = getColorForNumber(n);
        const b = document.createElement("div");
        b.className = "mini-ball" + (isLatest ? " is-latest" : "") + (popIn ? " pop-in" : "");
        b.style.setProperty("--m-main", col.main);
        b.style.setProperty("--m-dark", col.dark);
        const inner = document.createElement("div");
        inner.className = "inner-num";
        if (state.mode === 75) {
          const sub = document.createElement("span");
          sub.className = "sub";
          sub.textContent = getLetterFor75(n);
          const num = document.createElement("span");
          num.textContent = String(n);
          inner.appendChild(sub);
          inner.appendChild(num);
        } else {
          inner.textContent = String(n);
        }
        b.appendChild(inner);
        return b;
      }

      function updateRecentList(animatePop) {
        const count = state.drawn.length;
        const latest = count ? state.drawn[count - 1] : null;
        const sameContext = renderedRecentMode === state.mode && renderedRecentTheme === state.theme;

        if (sameContext && count === renderedRecentCount && latest === renderedRecentLast) {
          return;
        }

        // Fast path: prepend only the newly drawn ball
        if (sameContext && count === renderedRecentCount + 1 && count > 0) {
          const empty = recentListEl.querySelector(".mini-empty");
          if (empty) empty.remove();
          const prevFirst = recentListEl.firstElementChild;
          if (prevFirst && prevFirst.classList.contains("mini-ball")) {
            prevFirst.classList.remove("is-latest", "pop-in");
          }
          recentListEl.insertBefore(createMiniBall(latest, true, animatePop), recentListEl.firstChild);
          renderedRecentCount = count;
          renderedRecentLast = latest;
          return;
        }

        // Fast path: remove only the latest ball on undo
        if (sameContext && count === renderedRecentCount - 1) {
          const first = recentListEl.firstElementChild;
          if (first && first.classList.contains("mini-ball")) first.remove();
          if (count === 0) {
            recentListEl.innerHTML = "";
            const empty = document.createElement("span");
            empty.className = "mini-empty";
            empty.textContent = "Cuando salga la primera bola aparecerá aquí en grande";
            recentListEl.appendChild(empty);
          } else {
            const newFirst = recentListEl.firstElementChild;
            if (newFirst && newFirst.classList.contains("mini-ball")) {
              newFirst.classList.add("is-latest");
            }
          }
          renderedRecentCount = count;
          renderedRecentLast = latest;
          return;
        }

        // Full render (initial load, mode switch, theme switch, reset)
        renderedRecentMode = state.mode;
        renderedRecentTheme = state.theme;
        renderedRecentCount = count;
        renderedRecentLast = latest;

        const frag = document.createDocumentFragment();
        if (count === 0) {
          const empty = document.createElement("span");
          empty.className = "mini-empty";
          empty.textContent = "Cuando salga la primera bola aparecerá aquí en grande";
          frag.appendChild(empty);
        } else {
          for (let i = count - 1; i >= 0; i--) {
            frag.appendChild(createMiniBall(state.drawn[i], i === count - 1, false));
          }
        }
        recentListEl.innerHTML = "";
        recentListEl.appendChild(frag);
      }

      function renderUI(animatePop) {
        const count = state.drawn.length;
        const latest = count ? state.drawn[count - 1] : null;
        const remaining = state.mode - count;

        modeBadge.textContent = state.mode + " BOLAS";
        drawnCountEl.textContent = String(count);
        totalCountEl.textContent = String(state.mode);
        historyCountEl.textContent = String(count);
        speedSelect.value = String(state.autoMs);

        soundToggle.classList.toggle("active", state.soundOn);
        voiceToggle.classList.toggle("active-purple", state.voiceOn);
        customAudioToggle.classList.toggle("on", state.useCustomAudio);
        customAudioToggle.textContent = state.useCustomAudio ? "Activado" : "Desactivado";
        motesToggle.classList.toggle("on", state.useMotes);
        motesToggle.textContent = state.useMotes ? "Activado" : "Desactivado";
        suspenseToggle.classList.toggle("on", state.showSuspense);
        suspenseToggle.textContent = state.showSuspense ? "Activado" : "Desactivado";
        sfxVolumeRange.value = String(Math.round(state.sfxVolume * 100));
        voiceVolumeRange.value = String(Math.round(state.voiceVolume * 100));
        sfxVolLabel.textContent = Math.round(state.sfxVolume * 100) + "%";
        voiceVolLabel.textContent = Math.round(state.voiceVolume * 100) + "%";
        pattern75Row.style.display = state.mode === 75 ? "flex" : "none";
        Array.from(pattern75Segmented.querySelectorAll("button")).forEach(function (btn) {
          btn.classList.toggle("selected", btn.getAttribute("data-pat") === state.pattern75);
        });

        drawBtn.disabled = remaining === 0 || isDrawingAnim;
        repeatBtn.disabled = count === 0 || isDrawingAnim;
        undoBtn.disabled = count === 0 || isDrawingAnim;
        autoBtn.disabled = remaining === 0 && !state.autoRunning;

        Array.from(modeSegmented.querySelectorAll("button")).forEach(function (btn) {
          btn.classList.toggle("selected", Number(btn.getAttribute("data-mode")) === state.mode);
        });

        if (latest === null) {
          currentBallEl.classList.add("idle");
          currentBallEl.classList.remove("pop", "rolling");
          ballLetterEl.textContent = "";
          ballNumberEl.classList.remove("tick");
          ballNumberEl.textContent = "?";
          ballHintEl.textContent = "¡Listos para jugar!";
          ballSubhintEl.textContent = "Pulsa «Sacar bola» o Espacio";
        } else {
          const col = getColorForNumber(latest);
          currentBallEl.classList.remove("idle", "rolling");
          currentBallEl.style.setProperty("--ball-main", col.main);
          currentBallEl.style.setProperty("--ball-dark", col.dark);
          currentBallEl.style.setProperty("--ball-light", col.light);
          ballLetterEl.textContent = state.mode === 75 ? getLetterFor75(latest) : "";
          ballNumberEl.classList.remove("tick");
          ballNumberEl.textContent = String(latest);
          ballHintEl.textContent = getPhraseForBall(latest, count, remaining);
          ballSubhintEl.textContent = remaining === 0
            ? "Podéis empezar una partida nueva"
            : ("Quedan " + remaining + (remaining === 1 ? " bola" : " bolas"));
          if (animatePop) {
            currentBallEl.classList.remove("pop");
            void currentBallEl.offsetWidth;
            currentBallEl.classList.add("pop");
            triggerSparklesAndMascot();
          }
        }

        updateRecentList(animatePop);
        renderBoard();
        renderWinnersBox();
        updateSuspenseBadge();
      }

      function cryptoRandomInt(max) {
        if (max <= 1) return 0;
        if (window.crypto && typeof window.crypto.getRandomValues === "function") {
          const range = 0x100000000;
          const limit = range - (range % max);
          const buf = new Uint32Array(1);
          do {
            window.crypto.getRandomValues(buf);
          } while (buf[0] >= limit);
          return buf[0] % max;
        }
        return Math.floor(Math.random() * max);
      }

      // Smooth GPU-composited rolling animation (no per-tick gradient repaints for TVs)
      function drawBall() {
        if (isDrawingAnim) return;
        if (state.drawn.length >= state.mode) {
          stopAuto();
          return;
        }
        const drawnSet = new Set(state.drawn);
        const pool = [];
        for (let i = 1; i <= state.mode; i++) {
          if (!drawnSet.has(i)) pool.push(i);
        }
        const next = pool[cryptoRandomInt(pool.length)];

        isDrawingAnim = true;
        drawBtn.disabled = true;
        undoBtn.disabled = true;
        currentBallEl.classList.remove("idle", "pop");
        currentBallEl.classList.add("rolling");
        ballHintEl.textContent = "¡Girando el bombo...!";

        const totalDuration = 560;
        const tickInterval = 90;
        const startTs = performance.now();
        let lastTickTs = 0;

        if (rollRafId) { cancelAnimationFrame(rollRafId); rollRafId = null; }
        clearInterval(rollTimer);
        rollTimer = null;

        function step(now) {
          const elapsed = now - startTs;
          if (elapsed >= totalDuration) {
            rollRafId = null;
            isDrawingAnim = false;
            state.drawn.push(next);
            recordStatBall(next);
            justLandedNumber = next;
            saveState();
            playDrawSound();
            speakBallNumber(next);
            renderUI(true);
            if (hostRoomCode) broadcastStateToPlayers();

            if (state.drawn.length >= state.mode) {
              stopAuto();
              showToast("¡Han salido todas las bolas!");
            }
            return;
          }

          if (now - lastTickTs >= tickInterval) {
            lastTickTs = now;
            const fake = pool[cryptoRandomInt(pool.length)];
            ballLetterEl.textContent = state.mode === 75 ? getLetterFor75(fake) : "";
            ballNumberEl.textContent = String(fake);
            ballNumberEl.classList.remove("tick");
            void ballNumberEl.offsetWidth;
            ballNumberEl.classList.add("tick");
            playTickSound();
          }

          rollRafId = requestAnimationFrame(step);
        }

        rollRafId = requestAnimationFrame(step);
      }

      function undoBall() {
        if (!state.drawn.length || isDrawingAnim) return;
        const removed = state.drawn.pop();
        saveState();
        renderUI(false);
        if (hostRoomCode) broadcastStateToPlayers();
        showToast("Se quitó el " + removed);
      }

      function startAuto() {
        if (state.drawn.length >= state.mode) return;
        stopAuto();
        state.autoRunning = true;
        autoBtn.textContent = "⏸ Pausar";
        autoBtn.classList.add("active-auto");
        autoProgressEl.classList.add("active");
        autoStartTime = performance.now();
        autoProgressFill.style.transform = "scaleX(0)";

        autoTimer = setInterval(function () {
          drawBall();
          autoStartTime = performance.now();
        }, state.autoMs);

        function updateProgressBar(now) {
          if (!state.autoRunning) return;
          const pct = Math.min(1, (now - autoStartTime) / state.autoMs);
          autoProgressFill.style.transform = "scaleX(" + pct.toFixed(3) + ")";
          progressRafId = requestAnimationFrame(updateProgressBar);
        }
        progressRafId = requestAnimationFrame(updateProgressBar);
      }

      function stopAuto() {
        state.autoRunning = false;
        if (autoTimer) { clearInterval(autoTimer); autoTimer = null; }
        if (progressRafId) { cancelAnimationFrame(progressRafId); progressRafId = null; }
        autoBtn.textContent = "▶ Auto";
        autoBtn.classList.remove("active-auto");
        autoProgressEl.classList.remove("active");
        autoProgressFill.style.transform = "scaleX(0)";
      }

      function toggleAuto() {
        if (state.autoRunning) stopAuto();
        else startAuto();
      }

      function resetGame(newMode) {
        stopAuto();
        if (rollRafId) { cancelAnimationFrame(rollRafId); rollRafId = null; }
        if (rollTimer) { clearInterval(rollTimer); rollTimer = null; }
        isDrawingAnim = false;
        if (VALID_MODES.indexOf(newMode) !== -1) state.mode = newMode;
        state.drawn = [];
        hostRoundId = Date.now();
        hostRoundEnded = false;
        saveState();
        renderUI(false);
        if (hostRoomCode) {
          broadcastStateToPlayers();
          fbDelete("salas/" + hostRoomCode + "/claims");
          fbPut("salas/" + hostRoomCode + "/notice", {
            text: "🔄 ¡Nueva partida! Genera un cartón nuevo para empezar.",
            ts: Date.now()
          }).catch(function () {});
        }
        showToast("¡Partida nueva lista! (" + state.mode + " bolas)");
      }

      // Confetti Cannons + Fireworks
      function resizeConfetti() {
        confettiCanvas.width = window.innerWidth;
        confettiCanvas.height = window.innerHeight;
      }

      function fireCannon(originX, originY, count, spreadRad, baseAngle) {
        const colors = ["#ef4444", "#f59e0b", "#22c55e", "#0ea5e9", "#a855f7", "#ec4899", "#fde047"];
        for (let i = 0; i < count; i++) {
          const angle = baseAngle + (Math.random() - 0.5) * spreadRad;
          const speed = 7 + Math.random() * 11;
          particles.push({
            x: originX,
            y: originY,
            w: 8 + Math.random() * 10,
            h: 10 + Math.random() * 12,
            color: colors[Math.floor(Math.random() * colors.length)],
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            gravity: 0.24,
            angle: Math.random() * Math.PI * 2,
            spin: (Math.random() - 0.5) * 0.25,
            shape: Math.random() > 0.35 ? "rect" : "circle",
            life: 1
          });
        }
        if (!fxFrame) animateFX();
      }

      function fireFirework(cx, cy, count) {
        const colors = ["#fde047", "#f472b6", "#38bdf8", "#34d399", "#c084fc", "#fb923c"];
        const color = colors[Math.floor(Math.random() * colors.length)];
        for (let i = 0; i < count; i++) {
          const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.15;
          const speed = 3 + Math.random() * 6.5;
          particles.push({
            x: cx,
            y: cy,
            w: 7,
            h: 7,
            color: Math.random() > 0.25 ? color : "#ffffff",
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            gravity: 0.08,
            angle: 0,
            spin: 0,
            shape: "circle",
            life: 1
          });
        }
        if (!fxFrame) animateFX();
      }

      function launchBalloons(count) {
        const emojis = ["🎈", "🎉", "⭐", "🎊", "🎈", "🌟"];
        for (let i = 0; i < count; i++) {
          const b = document.createElement("div");
          b.className = "balloon";
          b.textContent = emojis[Math.floor(Math.random() * emojis.length)];
          b.style.left = (4 + Math.random() * 90) + "%";
          b.style.animationDelay = (Math.random() * 1.1).toFixed(2) + "s";
          b.style.fontSize = (3 + Math.random() * 2.5).toFixed(1) + "rem";
          balloonsLayer.appendChild(b);
          setTimeout(function () { b.remove(); }, 5600);
        }
      }

      function animateFX() {
        ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        particles = particles.filter(function (p) {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += p.gravity;
          p.vx *= 0.99;
          p.angle += p.spin;
          p.life -= 0.0065;
          ctx.save();
          ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
          ctx.translate(p.x, p.y);
          ctx.rotate(p.angle);
          ctx.fillStyle = p.color;
          if (p.shape === "circle") {
            ctx.beginPath();
            ctx.arc(0, 0, p.w * 0.55, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          }
          ctx.restore();
          return p.life > 0 && p.y < confettiCanvas.height + 60;
        });
        if (particles.length > 0) {
          fxFrame = requestAnimationFrame(animateFX);
        } else {
          fxFrame = null;
          ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        }
      }

      function triggerCelebration(type) {
        stopAuto();
        resizeConfetti();
        const isBingo = type === "bingo";
        if (isBingo && hostRoomCode) {
          hostRoundEnded = true;
          broadcastStateToPlayers();
          fbPut("salas/" + hostRoomCode + "/notice", {
            text: "🏆 ¡BINGO! Partida terminada. Ya podéis generar un cartón nuevo.",
            ts: Date.now()
          }).catch(function () {});
        }
        if (celebrationWinnerCard) { celebrationWinnerCard.style.display = "none"; celebrationWinnerCard.innerHTML = ""; }
        celebrationImg.src = isBingo ? TROPHY_SRC : MASCOT_SRC;
        celebrationTitle.textContent = isBingo ? "¡BINGO!" : "¡LÍNEA!";
        celebrationSubtitle.textContent = isBingo
          ? "¡Campeones! Vamos a comprobar el cartón en la tele."
          : "¡Muy bien! Comprobad la línea y seguimos jugando.";
        celebrationOverlay.classList.add("show");
        playCelebrationSound(isBingo);
        playApplauseSound();
        playVoiceOrAudio(isBingo ? "bingo" : "linea", isBingo ? "¡Bingo! ¡Felicidades!" : "¡Línea! ¡Muy bien!");

        // Dual confetti cannons
        const w = confettiCanvas.width;
        const h = confettiCanvas.height;
        fireCannon(0, h * 0.85, isBingo ? 90 : 60, 0.9, -Math.PI * 0.32);
        fireCannon(w, h * 0.85, isBingo ? 90 : 60, 0.9, -Math.PI * 0.68);
        launchBalloons(isBingo ? 14 : 7);

        if (isBingo) {
          fireFirework(w * 0.25, h * 0.25, 36);
          setTimeout(function () { fireFirework(w * 0.75, h * 0.22, 36); }, 320);
          setTimeout(function () { fireFirework(w * 0.5, h * 0.18, 42); }, 650);
          setTimeout(function () {
            fireCannon(w * 0.15, h * 0.9, 60, 0.8, -Math.PI * 0.42);
            fireCannon(w * 0.85, h * 0.9, 60, 0.8, -Math.PI * 0.58);
          }, 900);
        }
      }

      // Events
      Array.from(themePills.querySelectorAll("button")).forEach(function (btn) {
        btn.addEventListener("click", function () {
          applyTheme(btn.getAttribute("data-theme-btn"));
        });
      });

      Array.from(themeSegmented.querySelectorAll("button")).forEach(function (btn) {
        btn.addEventListener("click", function () {
          applyTheme(btn.getAttribute("data-theme-opt"));
        });
      });

      drawBtn.addEventListener("click", function () { ensureAudio(); requestWakeLock(); drawBall(); });
      autoBtn.addEventListener("click", function () { ensureAudio(); requestWakeLock(); toggleAuto(); });
      speedSelect.addEventListener("change", function () {
        state.autoMs = Number(speedSelect.value);
        saveState();
        if (state.autoRunning) startAuto();
      });
      repeatBtn.addEventListener("click", repeatLastBall);
      undoBtn.addEventListener("click", undoBall);
      clearWinnersBtn.addEventListener("click", function () {
        state.winners = [];
        saveState();
        renderWinnersBox();
        showToast("Marcador de ganadores limpiado");
      });
      lineBtn.addEventListener("click", function () { ensureAudio(); triggerCelebration("line"); });
      bingoBtn.addEventListener("click", function () { ensureAudio(); triggerCelebration("bingo"); });
      closeCelebrationBtn.addEventListener("click", function () { celebrationOverlay.classList.remove("show"); });
      applauseBtn.addEventListener("click", function () {
        ensureAudio();
        playApplauseSound();
        fireCannon(0, confettiCanvas.height * 0.85, 40, 0.9, -Math.PI * 0.32);
        fireCannon(confettiCanvas.width, confettiCanvas.height * 0.85, 40, 0.9, -Math.PI * 0.68);
      });

      function renderCheckerResult() {
        const raw = String(checkerInput.value || "").trim();
        if (!raw) {
          checkerResult.textContent = "Escribe los números para comprobarlos al instante.";
          return;
        }
        const tokens = raw.split(/[\s,;.\-]+/).filter(Boolean);
        const drawnSet = new Set(state.drawn);
        const hits = [];
        const misses = [];
        const invalid = [];
        const seen = new Set();
        tokens.forEach(function (tok) {
          const n = Number(tok);
          if (!Number.isInteger(n) || n < 1 || n > state.mode) {
            invalid.push(tok);
            return;
          }
          if (seen.has(n)) return;
          seen.add(n);
          if (drawnSet.has(n)) hits.push(n);
          else misses.push(n);
        });
        let html = "";
        if (hits.length + misses.length > 0) {
          if (misses.length === 0) {
            html += "<div>✅ <strong>¡TODOS HAN SALIDO! (" + hits.length + " de " + hits.length + ")</strong></div>";
          } else {
            html += "<div>⏳ Han salido <strong>" + hits.length + "</strong> · Faltan <strong>" + misses.length + "</strong></div>";
          }
          html += '<div class="checker-pills">';
          hits.forEach(function (n) { html += '<span class="chk-pill ok">✓ ' + n + '</span>'; });
          misses.forEach(function (n) { html += '<span class="chk-pill miss">✗ ' + n + '</span>'; });
          invalid.forEach(function (t) { html += '<span class="chk-pill invalid">? ' + t + '</span>'; });
          html += '</div>';
        } else {
          html = "No hay números válidos (1–" + state.mode + ").";
        }
        checkerResult.innerHTML = html;
      }

      function openCheckerModal() {
        settingsModal.classList.remove("show");
        checkerModal.classList.add("show");
        renderCheckerResult();
        setTimeout(function () { checkerInput.focus(); }, 60);
      }
      function openStatsModal() {
        settingsModal.classList.remove("show");
        renderStatsModal();
        statsModal.classList.add("show");
      }
      checkPaperBtn.addEventListener("click", openCheckerModal);
      settingsCheckBtn.addEventListener("click", openCheckerModal);
      checkerInput.addEventListener("input", renderCheckerResult);
      clearCheckerBtn.addEventListener("click", function () { checkerInput.value = ""; renderCheckerResult(); checkerInput.focus(); });
      closeCheckerModalBtn.addEventListener("click", function () { checkerModal.classList.remove("show"); });
      checkerModal.addEventListener("click", function (e) { if (e.target === checkerModal) checkerModal.classList.remove("show"); });
      openStatsBtn.addEventListener("click", openStatsModal);
      settingsStatsBtn.addEventListener("click", openStatsModal);
      closeStatsModalBtn.addEventListener("click", function () { statsModal.classList.remove("show"); });
      statsModal.addEventListener("click", function (e) { if (e.target === statsModal) statsModal.classList.remove("show"); });
      resetStatsBtn.addEventListener("click", function () {
        nightStats = { rounds: 0, bingoTurns: [], ballCounts: {}, winsByPlayer: {} };
        saveNightStats();
        renderStatsModal();
        showToast("Estadísticas reiniciadas");
      });

      soundToggle.addEventListener("click", function () {
        state.soundOn = !state.soundOn;
        saveState();
        renderUI(false);
        showToast(state.soundOn ? "Sonidos activados" : "Sonidos silenciados");
      });

      voiceToggle.addEventListener("click", function () {
        state.voiceOn = !state.voiceOn;
        saveState();
        renderUI(false);
        showToast(state.voiceOn ? "Voz activada" : "Voz desactivada");
      });

      fullscreenBtn.addEventListener("click", function () {
        try {
          if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(function () {
              showToast("Pulsa F11 en la tele o navegador para pantalla completa");
            });
          } else {
            document.exitFullscreen().catch(function () {});
          }
        } catch (err) {
          showToast("Pulsa F11 en la tele o navegador para pantalla completa");
        }
      });

      settingsBtn.addEventListener("click", function () {
        populateVoices();
        settingsModal.classList.add("show");
      });
      closeSettingsBtn.addEventListener("click", function () { settingsModal.classList.remove("show"); });
      settingsModal.addEventListener("click", function (e) {
        if (e.target === settingsModal) settingsModal.classList.remove("show");
      });

      voiceSelect.addEventListener("change", function () {
        state.voiceURI = voiceSelect.value;
        saveState();
      });
      testVoiceBtn.addEventListener("click", function () {
        ensureAudio();
        playVoiceOrAudio("24", "¡El 24! ¡Qué emoción!");
      });
      customAudioToggle.addEventListener("click", function () {
        state.useCustomAudio = !state.useCustomAudio;
        saveState();
        renderUI(false);
      });
      motesToggle.addEventListener("click", function () {
        state.useMotes = !state.useMotes;
        saveState();
        renderUI(false);
      });
      suspenseToggle.addEventListener("click", function () {
        state.showSuspense = !state.showSuspense;
        saveState();
        updateSuspenseBadge();
        renderUI(false);
      });
      sfxVolumeRange.addEventListener("input", function () {
        state.sfxVolume = Number(sfxVolumeRange.value) / 100;
        sfxVolLabel.textContent = sfxVolumeRange.value + "%";
        saveState();
      });
      voiceVolumeRange.addEventListener("input", function () {
        state.voiceVolume = Number(voiceVolumeRange.value) / 100;
        voiceVolLabel.textContent = voiceVolumeRange.value + "%";
        saveState();
      });
      Array.from(pattern75Segmented.querySelectorAll("button")).forEach(function (btn) {
        btn.addEventListener("click", function () {
          const pat = btn.getAttribute("data-pat");
          if (VALID_PATTERNS_75.indexOf(pat) !== -1 && pat !== state.pattern75) {
            state.pattern75 = pat;
            saveState();
            renderUI(false);
            if (hostRoomCode) broadcastStateToPlayers();
            showToast("Patrón 75 bolas: " + PATTERN_75_LABELS[pat]);
          }
        });
      });

      Array.from(modeSegmented.querySelectorAll("button")).forEach(function (btn) {
        btn.addEventListener("click", function () {
          const mode = Number(btn.getAttribute("data-mode"));
          if (mode !== state.mode) {
            resetGame(mode);
            settingsModal.classList.remove("show");
          }
        });
      });

      resetBtn.addEventListener("click", function () {
        if (state.drawn.length === 0) {
          showToast("La partida ya está lista para empezar");
          return;
        }
        resetModal.classList.add("show");
      });
      cancelResetBtn.addEventListener("click", function () { resetModal.classList.remove("show"); });
      resetModal.addEventListener("click", function (e) {
        if (e.target === resetModal) resetModal.classList.remove("show");
      });
      confirmResetBtn.addEventListener("click", function () {
        resetModal.classList.remove("show");
        resetGame();
      });

      window.addEventListener("resize", resizeConfetti);
      if ("speechSynthesis" in window) {
        window.speechSynthesis.addEventListener("voiceschanged", populateVoices);
      }

      document.addEventListener("keydown", function (e) {
        if (e.target.tagName === "INPUT" || e.target.tagName === "SELECT" || e.target.tagName === "TEXTAREA") return;
        if (playerView.classList.contains("show")) return;
        if (celebrationOverlay.classList.contains("show")) {
          if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            celebrationOverlay.classList.remove("show");
          }
          return;
        }
        if (
          settingsModal.classList.contains("show") ||
          resetModal.classList.contains("show") ||
          roomModal.classList.contains("show") ||
          cardModal.classList.contains("show") ||
          legalModal.classList.contains("show") ||
          checkerModal.classList.contains("show") ||
          statsModal.classList.contains("show")
        ) {
          if (e.key === "Escape") {
            settingsModal.classList.remove("show");
            resetModal.classList.remove("show");
            roomModal.classList.remove("show");
            cardModal.classList.remove("show");
            legalModal.classList.remove("show");
            checkerModal.classList.remove("show");
            statsModal.classList.remove("show");
          }
          return;
        }
        if (e.key === "ArrowRight" || e.key === "ArrowLeft" || e.key === "ArrowDown" || e.key === "ArrowUp") {
          const focusables = Array.from(document.querySelectorAll(".app button:not(:disabled), .app select:not(:disabled)")).filter(function (el) {
            return el.offsetParent !== null;
          });
          if (!focusables.length) return;
          e.preventDefault();
          const idx = focusables.indexOf(document.activeElement);
          const step = (e.key === "ArrowRight" || e.key === "ArrowDown") ? 1 : -1;
          const nextIdx = idx === -1 ? 0 : (idx + step + focusables.length) % focusables.length;
          focusables[nextIdx].focus();
          return;
        }
        if (e.code === "Space" || e.key === "Enter") {
          e.preventDefault();
          ensureAudio();
          requestWakeLock();
          drawBall();
        } else if (e.key.toLowerCase() === "r") {
          repeatLastBall();
        } else if (e.key.toLowerCase() === "a") {
          ensureAudio();
          requestWakeLock();
          toggleAuto();
        } else if (e.key.toLowerCase() === "z") {
          undoBall();
        }
      });


      // ===== Official Bingo Card Generator =====
      function shuffle(arr) {
        const a = arr.slice();
        for (let i = a.length - 1; i > 0; i--) {
          const j = cryptoRandomInt(i + 1);
          const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
        }
        return a;
      }

      // Official Spanish 90-ball card: 3x9, 15 numbers total, 5 per row,
      // 1-2 numbers per column (6 cols of 2 + 3 cols of 1), sorted ascending top-to-bottom.
      function generateCard90() {
        const ranges = [
          [1, 9], [10, 19], [20, 29], [30, 39], [40, 49],
          [50, 59], [60, 69], [70, 79], [80, 90]
        ];
        // Choose row-occupancy pattern matching exact constraints (each row=5, each col=1 or 2)
        let grid = null;
        for (let attempt = 0; attempt < 200; attempt++) {
          const colCounts = shuffle([2, 2, 2, 2, 2, 2, 1, 1, 1]);
          const rowCounts = [0, 0, 0];
          const mat = [
            [0,0,0,0,0,0,0,0,0],
            [0,0,0,0,0,0,0,0,0],
            [0,0,0,0,0,0,0,0,0]
          ];
          // Assign columns with count 2 first for high success rate
          const order = [0,1,2,3,4,5,6,7,8].sort(function (a, b) { return colCounts[b] - colCounts[a]; });
          let ok = true;
          for (let k = 0; k < order.length; k++) {
            const c = order[k];
            const need = colCounts[c];
            const avail = [0, 1, 2].filter(function (r) { return rowCounts[r] < 5; });
            if (avail.length < need) { ok = false; break; }
            // Prefer rows with fewest assigned so far (randomized on ties)
            const picked = shuffle(avail).sort(function (a, b) { return rowCounts[a] - rowCounts[b]; }).slice(0, need);
            picked.forEach(function (r) { mat[r][c] = 1; rowCounts[r]++; });
          }
          if (ok && rowCounts[0] === 5 && rowCounts[1] === 5 && rowCounts[2] === 5) {
            grid = mat;
            break;
          }
        }
        // Fallback deterministic safe pattern shuffled by columns if needed
        if (!grid) {
          grid = [
            [1,1,1,1,1,0,0,0,0],
            [1,1,0,0,0,1,1,1,0],
            [0,0,1,1,1,1,0,0,1]
          ];
        }
        // Fill numbers sorted top-to-bottom per column
        const card = [
          [null,null,null,null,null,null,null,null,null],
          [null,null,null,null,null,null,null,null,null],
          [null,null,null,null,null,null,null,null,null]
        ];
        for (let c = 0; c < 9; c++) {
          const min = ranges[c][0], max = ranges[c][1];
          const pool = [];
          for (let n = min; n <= max; n++) pool.push(n);
          const rowsWithNum = [0, 1, 2].filter(function (r) { return grid[r][c] === 1; });
          const nums = shuffle(pool).slice(0, rowsWithNum.length).sort(function (a, b) { return a - b; });
          rowsWithNum.forEach(function (r, idx) { card[r][c] = nums[idx]; });
        }
        return card;
      }

      // Quick 60-ball card: 3x3, 9 unique numbers (cols: 1-20, 21-40, 41-60), sorted ascending per col
      function generateCard60() {
        const card = [[null, null, null], [null, null, null], [null, null, null]];
        for (let c = 0; c < 3; c++) {
          const min = c * 20 + 1;
          const pool = [];
          for (let n = min; n < min + 20; n++) pool.push(n);
          const nums = shuffle(pool).slice(0, 3).sort(function (a, b) { return a - b; });
          for (let r = 0; r < 3; r++) card[r][c] = nums[r];
        }
        return card;
      }

      function generateCardForMode(mode) {
        if (mode === 60) return generateCard60();
        if (mode === 75) return generateCard75();
        return generateCard90();
      }

      // Official American 75-ball card: 5x5, B(1-15) I(16-30) N(31-45) G(46-60) O(61-75), center FREE
      function generateCard75() {
        const card = Array.from({ length: 5 }, function () { return [null, null, null, null, null]; });
        for (let c = 0; c < 5; c++) {
          const min = c * 15 + 1;
          const pool = [];
          for (let n = min; n < min + 15; n++) pool.push(n);
          const nums = shuffle(pool).slice(0, 5);
          for (let r = 0; r < 5; r++) {
            card[r][c] = (r === 2 && c === 2) ? "FREE" : nums[r];
          }
        }
        return card;
      }

      // Official Spanish 90-ball 6-card strip (serie): uses all numbers 1..90 EXACTLY ONCE across 6 cards
      function assignRowsForCounts90(colCounts) {
        const mat = [
          [0,0,0,0,0,0,0,0,0],
          [0,0,0,0,0,0,0,0,0],
          [0,0,0,0,0,0,0,0,0]
        ];
        const rowCounts = [0, 0, 0];
        // Place 3-count columns first (one in each row), then 2-count, then 1-count
        const order = [0,1,2,3,4,5,6,7,8].sort(function (a, b) { return colCounts[b] - colCounts[a]; });
        for (let k = 0; k < order.length; k++) {
          const c = order[k];
          const need = colCounts[c];
          const avail = [0, 1, 2].filter(function (r) { return rowCounts[r] < 5; });
          if (avail.length < need) return null;
          const picked = shuffle(avail).sort(function (a, b) { return rowCounts[a] - rowCounts[b]; }).slice(0, need);
          picked.forEach(function (r) { mat[r][c] = 1; rowCounts[r]++; });
        }
        return (rowCounts[0] === 5 && rowCounts[1] === 5 && rowCounts[2] === 5) ? mat : null;
      }

      function generateSeries90() {
        const ranges = [
          [1, 9], [10, 19], [20, 29], [30, 39], [40, 49],
          [50, 59], [60, 69], [70, 79], [80, 90]
        ];
        const colSizes = ranges.map(function (r) { return r[1] - r[0] + 1; }); // [9,10,10,10,10,10,10,10,11]

        for (let attempt = 0; attempt < 400; attempt++) {
          const counts = Array.from({ length: 6 }, function () { return [1,1,1,1,1,1,1,1,1]; });
          const totals = [9, 9, 9, 9, 9, 9];
          let ok = true;

          // Distribute remaining numbers per column across cards with <15 total and <3 in that col
          const colOrder = shuffle([0,1,2,3,4,5,6,7,8]).sort(function (a, b) { return colSizes[b] - colSizes[a]; });
          for (let ci = 0; ci < colOrder.length; ci++) {
            const c = colOrder[ci];
            let rem = colSizes[c] - 6;
            while (rem > 0) {
              const eligible = [0,1,2,3,4,5].filter(function (k) { return totals[k] < 15 && counts[k][c] < 3; });
              if (!eligible.length) { ok = false; break; }
              // Prefer cards with lowest total so distribution balances cleanly
              const minTotal = eligible.reduce(function (m, k) { return Math.min(m, totals[k]); }, 99);
              const best = eligible.filter(function (k) { return totals[k] <= minTotal + 1; });
              const pick = best[cryptoRandomInt(best.length)];
              counts[pick][c]++;
              totals[pick]++;
              rem--;
            }
            if (!ok) break;
          }
          if (!ok) continue;

          // Convert column counts per card into valid 3x9 occupancy matrices
          const mats = [];
          for (let k = 0; k < 6; k++) {
            let mat = null;
            for (let t = 0; t < 20; t++) {
              mat = assignRowsForCounts90(counts[k]);
              if (mat) break;
            }
            if (!mat) { ok = false; break; }
            mats.push(mat);
          }
          if (!ok) continue;

          // Fill every number 1..90 exactly once across the 6 cards
          const cards = Array.from({ length: 6 }, function () {
            return [[null,null,null,null,null,null,null,null,null],[null,null,null,null,null,null,null,null,null],[null,null,null,null,null,null,null,null,null]];
          });
          for (let c = 0; c < 9; c++) {
            const pool = [];
            for (let n = ranges[c][0]; n <= ranges[c][1]; n++) pool.push(n);
            const shuffledPool = shuffle(pool);
            let cursor = 0;
            for (let k = 0; k < 6; k++) {
              const rowsWithNum = [0,1,2].filter(function (r) { return mats[k][r][c] === 1; });
              const slice = shuffledPool.slice(cursor, cursor + rowsWithNum.length).sort(function (a, b) { return a - b; });
              cursor += rowsWithNum.length;
              rowsWithNum.forEach(function (r, idx) { cards[k][r][c] = slice[idx]; });
            }
          }
          return cards;
        }
        // Fallback: 6 independent official cards
        return Array.from({ length: 6 }, generateCard90);
      }

      function buildSixCardsPrintHTML(mode) {
        const cards = mode === 90 ? generateSeries90() : Array.from({ length: 6 }, function () { return generateCardForMode(mode); });
        const serial = String(Math.floor(10000 + Math.random() * 90000));
        const subtitle = mode === 90
          ? "Serie oficial de 6 cartones (contiene todos los números del 1 al 90 sin repetir)"
          : (mode === 60
              ? "Hoja de 6 cartones rápidos de 60 bolas (3×3, 9 números cada uno)"
              : "Hoja de 6 cartones de Bingo de 75 bolas (B-I-N-G-O)");
        const cardsHtml = cards.map(function (card, idx) {
          if (mode === 90) {
            const cells = card.map(function (row) {
              return row.map(function (val) {
                return val === null
                  ? '<div class="c empty"></div>'
                  : '<div class="c">' + val + '</div>';
              }).join("");
            }).join("");
            return '<div class="ticket"><div class="thead"><span>¡Súper Bingo TV!</span><span>Cartón ' + (idx + 1) + ' · #' + serial + '</span></div><div class="g90">' + cells + '</div></div>';
          }
          if (mode === 60) {
            const cells = card.map(function (row) {
              return row.map(function (val) { return '<div class="c">' + val + '</div>'; }).join("");
            }).join("");
            return '<div class="ticket"><div class="thead"><span>¡Súper Bingo TV! · Rápida</span><span>Cartón ' + (idx + 1) + ' · #' + serial + '</span></div><div class="g60">' + cells + '</div></div>';
          }
          const heads = ["B","I","N","G","O"].map(function (l) { return '<div class="h75">' + l + '</div>'; }).join("");
          const cells = card.map(function (row) {
            return row.map(function (val) {
              if (val === "FREE") return '<div class="c free">★</div>';
              return '<div class="c">' + val + '</div>';
            }).join("");
          }).join("");
          return '<div class="ticket"><div class="thead"><span>¡Súper Bingo TV!</span><span>Cartón ' + (idx + 1) + ' · #' + serial + '</span></div><div class="g75">' + heads + cells + '</div></div>';
        }).join("");

        return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>6 Cartones de Bingo (${mode} bolas) #${serial}</title>
<style>
  @page { size: A4 ${mode === 90 ? "portrait" : "landscape"}; margin: 10mm; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: ui-rounded, "Nunito", "Segoe UI", system-ui, sans-serif; color: #0f172a; background: #f1f5f9; padding: 14px; }
  .bar { display: flex; align-items: center; justify-content: space-between; gap: 10px; max-width: ${mode === 90 ? "780px" : "1040px"}; margin: 0 auto 12px; flex-wrap: wrap; }
  .bar h1 { font-size: 1.2rem; color: #0369a1; }
  .bar p { font-size: 0.82rem; color: #475569; font-weight: 700; }
  .bar button { font-family: inherit; font-weight: 900; border: none; border-radius: 999px; padding: 9px 18px; cursor: pointer; font-size: 0.92rem; }
  .b-print { background: #0ea5e9; color: #fff; }
  .b-new { background: #fbbf24; color: #451a03; }
  .sheet { max-width: ${mode === 90 ? "780px" : "1040px"}; margin: 0 auto; display: grid; grid-template-columns: ${mode === 90 ? "1fr" : "repeat(3, 1fr)"}; gap: ${mode === 90 ? "8px" : "12px"}; }
  .ticket { background: #fff; border: 2.5px solid #0284c7; border-radius: 10px; padding: 6px 8px 8px; page-break-inside: avoid; break-inside: avoid; }
  .thead { display: flex; justify-content: space-between; font-size: 0.72rem; font-weight: 900; color: #0369a1; margin-bottom: 4px; text-transform: uppercase; letter-spacing: 0.03em; }
  .g90 { display: grid; grid-template-columns: repeat(9, 1fr); border: 1.5px solid #0284c7; }
  .g75 { display: grid; grid-template-columns: repeat(5, 1fr); border: 1.5px solid #0284c7; }
  .g60 { display: grid; grid-template-columns: repeat(3, 1fr); border: 1.5px solid #0284c7; }
  .h75 { background: #0ea5e9; color: #fff; font-weight: 900; font-size: 1rem; text-align: center; padding: 4px 0; border: 1px solid #0284c7; }
  .c { border: 1px solid #64748b; display: flex; align-items: center; justify-content: center; font-weight: 900; font-size: ${mode === 90 ? "1.25rem" : "1.15rem"}; height: ${mode === 90 ? "40px" : "44px"}; }
  .c.empty { background: #bae6fd; }
  .c.free { background: #fef08a; font-size: 1.3rem; }
  @media print {
    body { background: #fff; padding: 0; }
    .bar { display: none; }
    .ticket { border-color: #0f172a; }
    .g90, .g75, .h75, .c { border-color: #0f172a; }
    .c.empty { background: #e2e8f0; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    .c.free { background: #fef08a; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    .h75 { background: #0284c7; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  }
</style>
</head>
<body>
  <div class="bar">
    <div>
      <h1>🎟️ ¡Súper Bingo TV! · 6 cartones</h1>
      <p>${subtitle}</p>
    </div>
    <div style="display:flex; gap:8px;">
      <button class="b-new" onclick="if(window.opener&&window.opener.__bingoPrint6){window.opener.__bingoPrint6();window.close();}">🎲 Otros 6</button>
      <button class="b-print" onclick="window.print()">🖨️ Imprimir A4</button>
    </div>
  </div>
  <div class="sheet">${cardsHtml}</div>
</body>
</html>`;
      }

      function openSixCardsPrintWindow() {
        const html = buildSixCardsPrintHTML(state.mode);
        const win = window.open("", "_blank", "width=980,height=720");
        if (win && !win.closed) {
          win.document.open();
          win.document.write(html);
          win.document.close();
          showToast("Hoja de 6 cartones lista para imprimir");
        } else {
          showToast("Permite ventanas emergentes para imprimir los 6 cartones");
        }
      }
      window.__bingoPrint6 = openSixCardsPrintWindow;

      function getPatternGroups75(pattern) {
        const groups = [];
        if (pattern === "corners") {
          groups.push([[0,0],[0,4],[4,0],[4,4]]);
        } else if (pattern === "x") {
          groups.push([[0,0],[1,1],[2,2],[3,3],[4,4],[0,4],[1,3],[3,1],[4,0]]);
        } else if (pattern === "frame") {
          const coords = [];
          for (let i = 0; i < 5; i++) {
            coords.push([0, i]);
            coords.push([4, i]);
            if (i > 0 && i < 4) {
              coords.push([i, 0]);
              coords.push([i, 4]);
            }
          }
          groups.push(coords);
        } else {
          for (let r = 0; r < 5; r++) groups.push([[r,0],[r,1],[r,2],[r,3],[r,4]]);
          for (let c = 0; c < 5; c++) groups.push([[0,c],[1,c],[2,c],[3,c],[4,c]]);
          groups.push([[0,0],[1,1],[2,2],[3,3],[4,4]]);
          groups.push([[0,4],[1,3],[2,2],[3,1],[4,0]]);
        }
        return groups;
      }

      function evaluateCardLines(card, mode, isHitFn, pattern75) {
        let fullLines = 0;
        let total = 0;
        let hit = 0;
        const rows = card.length;
        const cols = card[0] ? card[0].length : 0;

        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const val = card[r][c];
            if (val !== null && val !== "FREE") {
              total++;
              if (isHitFn(r, c, val)) hit++;
            }
          }
        }

        if (mode === 75 && rows === 5 && cols === 5) {
          const groups = getPatternGroups75(pattern75 || state.pattern75 || "line");
          groups.forEach(function (coords) {
            let ok = true;
            for (let i = 0; i < coords.length; i++) {
              const rc = coords[i];
              const v = card[rc[0]][rc[1]];
              if (v !== null && v !== "FREE" && !isHitFn(rc[0], rc[1], v)) { ok = false; break; }
            }
            if (ok) fullLines++;
          });
        } else {
          for (let r = 0; r < rows; r++) {
            let rt = 0; let rm = 0;
            for (let c = 0; c < cols; c++) {
              const val = card[r][c];
              if (val !== null && val !== "FREE") {
                rt++;
                if (isHitFn(r, c, val)) rm++;
              }
            }
            if (rt > 0 && rm === rt) fullLines++;
          }
        }

        return { fullLines: fullLines, total: total, hit: hit };
      }

      function buildStandaloneCardHTML(mode) {
        const cardData = generateCardForMode(mode);
        const serial = String(Math.floor(1000 + Math.random() * 9000));
        const json = JSON.stringify(cardData);
        return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Cartón de Bingo ${mode} bolas #${serial}</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    font-family: ui-rounded, "Nunito", "Trebuchet MS", system-ui, sans-serif;
    min-height: 100vh;
    background: linear-gradient(160deg, #38bdf8, #e0f2fe 60%, #fef9c3);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 16px;
    color: #0f172a;
  }
  .sheet {
    background: #ffffff;
    border: 6px solid #fbbf24;
    border-radius: 28px;
    padding: 20px 24px;
    box-shadow: 0 18px 46px rgba(14, 116, 144, 0.24);
    max-width: ${mode === 90 ? "880px" : "480px"};
    width: 100%;
  }
  .top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 14px;
    gap: 10px;
    flex-wrap: wrap;
  }
  h1 { font-size: clamp(1.3rem, 3vw, 2rem); color: #0369a1; font-weight: 900; }
  .badge {
    background: #fef3c7;
    border: 2px solid #f59e0b;
    color: #92400e;
    font-weight: 900;
    padding: 4px 12px;
    border-radius: 999px;
    font-size: 0.92rem;
  }
  .grid-90 {
    display: grid;
    grid-template-columns: repeat(9, 1fr);
    gap: 7px;
    background: #bae6fd;
    padding: 10px;
    border-radius: 18px;
    border: 3px solid #0284c7;
  }
  .grid-75 {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 7px;
    background: #bae6fd;
    padding: 10px;
    border-radius: 18px;
    border: 3px solid #0284c7;
  }
  .grid-60 {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
    background: #bae6fd;
    padding: 12px;
    border-radius: 18px;
    border: 3px solid #0284c7;
    max-width: 360px;
    margin: 0 auto;
  }
  .head {
    background: linear-gradient(135deg, #0ea5e9, #0284c7);
    color: #fff;
    font-size: 1.6rem;
    font-weight: 900;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 8px 0;
  }
  .cell {
    aspect-ratio: 1 / 1;
    border-radius: 12px;
    background: #ffffff;
    border: 2px solid #cbd5e1;
    font-size: clamp(1.1rem, 2.8vw, 2.1rem);
    font-weight: 900;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    user-select: none;
    transition: transform 0.1s ease, background 0.15s ease;
  }
  .cell.empty {
    background: rgba(14, 165, 233, 0.22);
    border-color: rgba(14, 165, 233, 0.35);
    cursor: default;
  }
  .cell.free { background: #fef08a; border-color: #eab308; font-size: 1.6rem; }
  .cell.marked {
    background: linear-gradient(135deg, #ec4899, #f59e0b);
    color: #fff;
    border-color: #fef08a;
    transform: scale(0.95);
  }
  .status {
    text-align: center;
    font-weight: 900;
    font-size: 1.15rem;
    color: #0369a1;
    margin-top: 14px;
    min-height: 1.4em;
  }
  .actions {
    display: flex;
    justify-content: center;
    gap: 10px;
    margin-top: 14px;
    flex-wrap: wrap;
  }
  button {
    font-family: inherit;
    font-weight: 900;
    font-size: 1rem;
    padding: 10px 20px;
    border-radius: 999px;
    border: 3px solid #fff;
    cursor: pointer;
    box-shadow: 0 4px 0 rgba(0,0,0,0.16);
  }
  .b-new { background: linear-gradient(180deg, #fbbf24, #f59e0b); color: #451a03; }
  .b-print { background: linear-gradient(180deg, #38bdf8, #0ea5e9); color: #fff; }
  .rules {
    margin-top: 12px;
    text-align: center;
    font-size: 0.82rem;
    color: #64748b;
    font-weight: 700;
  }
  @media print {
    body { background: #fff; padding: 0; }
    .actions, .status, .rules { display: none; }
    .sheet { box-shadow: none; border-width: 3px; }
  }
</style>
</head>
<body>
  <div class="sheet">
    <div class="top">
      <h1>🎟️ ¡Súper Cartón de Bingo!</h1>
      <span class="badge">${mode} bolas · #${serial}</span>
    </div>
    <div id="grid" class="grid-${mode}"></div>
    <div class="status" id="status">Toca los números que salgan para tacharlos</div>
    <div class="actions">
      <button class="b-new" id="newStandaloneBtn" type="button">🎲 Nuevo cartón</button>
      <button class="b-print" id="printStandaloneBtn" type="button">🖨️ Imprimir</button>
      <button class="b-new" id="print6StandaloneBtn" type="button">📄 6 cartones (A4)</button>
    </div>
    <div class="rules">${mode === 90
      ? "Reglas oficiales: 3 filas × 9 columnas · 15 números (5 por fila) · ordenados por decena."
      : "Reglas oficiales: 5×5 · B(1-15) I(16-30) N(31-45) G(46-60) O(61-75) · centro libre · línea horizontal, vertical o diagonal."}</div>
  </div>
<script>
  const mode = ${mode};
  let card = ${json};
  const grid = document.getElementById("grid");
  const status = document.getElementById("status");
  const badge = document.querySelector(".badge");
  let els = [];
  function cryptoRandInt(max) {
    if (max <= 1) return 0;
    if (window.crypto && typeof window.crypto.getRandomValues === "function") {
      const range = 0x100000000;
      const limit = range - (range % max);
      const buf = new Uint32Array(1);
      do { window.crypto.getRandomValues(buf); } while (buf[0] >= limit);
      return buf[0] % max;
    }
    return Math.floor(Math.random() * max);
  }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = cryptoRandInt(i + 1);
      const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }
  function genCard90() {
    const ranges = [[1,9],[10,19],[20,29],[30,39],[40,49],[50,59],[60,69],[70,79],[80,90]];
    let mat = null;
    for (let attempt = 0; attempt < 200; attempt++) {
      const colCounts = shuffle([2,2,2,2,2,2,1,1,1]);
      const rowCounts = [0,0,0];
      const tmp = [[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0]];
      const order = [0,1,2,3,4,5,6,7,8].sort((a, b) => colCounts[b] - colCounts[a]);
      let ok = true;
      for (const c of order) {
        const need = colCounts[c];
        const avail = [0,1,2].filter(r => rowCounts[r] < 5);
        if (avail.length < need) { ok = false; break; }
        const picked = shuffle(avail).sort((a, b) => rowCounts[a] - rowCounts[b]).slice(0, need);
        picked.forEach(r => { tmp[r][c] = 1; rowCounts[r]++; });
      }
      if (ok && rowCounts[0] === 5 && rowCounts[1] === 5 && rowCounts[2] === 5) { mat = tmp; break; }
    }
    if (!mat) mat = [[1,1,1,1,1,0,0,0,0],[1,1,0,0,0,1,1,1,0],[0,0,1,1,1,1,0,0,1]];
    const out = [[null,null,null,null,null,null,null,null,null],[null,null,null,null,null,null,null,null,null],[null,null,null,null,null,null,null,null,null]];
    for (let c = 0; c < 9; c++) {
      const pool = [];
      for (let n = ranges[c][0]; n <= ranges[c][1]; n++) pool.push(n);
      const rowsWithNum = [0,1,2].filter(r => mat[r][c] === 1);
      const nums = shuffle(pool).slice(0, rowsWithNum.length).sort((a, b) => a - b);
      rowsWithNum.forEach((r, idx) => { out[r][c] = nums[idx]; });
    }
    return out;
  }
  function genCard75() {
    const out = Array.from({ length: 5 }, () => [null,null,null,null,null]);
    for (let c = 0; c < 5; c++) {
      const pool = [];
      for (let n = c * 15 + 1; n < c * 15 + 16; n++) pool.push(n);
      const nums = shuffle(pool).slice(0, 5);
      for (let r = 0; r < 5; r++) out[r][c] = (r === 2 && c === 2) ? "FREE" : nums[r];
    }
    return out;
  }
  function genCard60() {
    const out = [[null,null,null],[null,null,null],[null,null,null]];
    for (let c = 0; c < 3; c++) {
      const pool = [];
      for (let n = c * 20 + 1; n < c * 20 + 21; n++) pool.push(n);
      const nums = shuffle(pool).slice(0, 3).sort((a, b) => a - b);
      for (let r = 0; r < 3; r++) out[r][c] = nums[r];
    }
    return out;
  }
  function renderCard() {
    grid.innerHTML = "";
    if (mode === 75) {
      ["B","I","N","G","O"].forEach(l => {
        const h = document.createElement("div");
        h.className = "head"; h.textContent = l; grid.appendChild(h);
      });
    }
    els = [];
    card.forEach((row, r) => {
      els[r] = [];
      row.forEach((val, c) => {
        const d = document.createElement("div");
        if (val === null) {
          d.className = "cell empty";
        } else if (val === "FREE") {
          d.className = "cell free marked"; d.textContent = "⭐";
        } else {
          d.className = "cell"; d.textContent = val;
          d.onclick = () => { d.classList.toggle("marked"); checkWin(); };
        }
        grid.appendChild(d);
        els[r][c] = d;
      });
    });
    status.textContent = "Toca los números que salgan para tacharlos";
  }
  function checkWin() {
    let fullLines = 0, total = 0, marked = 0;
    const isHit = (r, c) => els[r][c].classList.contains("marked");
    card.forEach((row, r) => {
      let rt = 0, rm = 0;
      row.forEach((val, c) => {
        if (val !== null && val !== "FREE") {
          rt++; total++;
          if (isHit(r, c)) { rm++; marked++; }
        }
      });
      if (rt > 0 && rm === rt) fullLines++;
    });
    if (mode === 75) {
      for (let c = 0; c < 5; c++) {
        let ok = true;
        for (let r = 0; r < 5; r++) {
          const v = card[r][c];
          if (v !== null && v !== "FREE" && !isHit(r, c)) { ok = false; break; }
        }
        if (ok) fullLines++;
      }
      let d1 = true, d2 = true;
      for (let i = 0; i < 5; i++) {
        if (card[i][i] !== "FREE" && !isHit(i, i)) d1 = false;
        if (card[i][4 - i] !== "FREE" && !isHit(i, 4 - i)) d2 = false;
      }
      if (d1) fullLines++;
      if (d2) fullLines++;
    }
    if (marked === total) status.textContent = "🏆 ¡¡¡BINGO!!! ¡Todos los números tachados!";
    else if (fullLines >= 1) status.textContent = "🎉 ¡LÍNEA! (" + marked + " de " + total + " tachados)";
    else status.textContent = marked + " de " + total + " números tachados";
  }
  document.getElementById("newStandaloneBtn").onclick = () => {
    card = mode === 90 ? genCard90() : (mode === 75 ? genCard75() : genCard60());
    const s = String(Math.floor(1000 + Math.random() * 9000));
    if (badge) badge.textContent = mode + " bolas · #" + s;
    document.title = "Cartón de Bingo " + mode + " bolas #" + s;
    renderCard();
  };
  document.getElementById("printStandaloneBtn").onclick = () => window.print();
  document.getElementById("print6StandaloneBtn").onclick = () => {
    if (window.opener && window.opener.__bingoPrint6) window.opener.__bingoPrint6();
  };
  renderCard();
<\/script>
</body>
</html>`;
      }

      const cardBtn = document.getElementById("cardBtn");
      const cardModal = document.getElementById("cardModal");
      const cardModalTitle = document.getElementById("cardModalTitle");
      const cardModalBody = document.getElementById("cardModalBody");
      const cardModalStatus = document.getElementById("cardModalStatus");
      const closeCardModalBtn = document.getElementById("closeCardModalBtn");
      const newCardBtn = document.getElementById("newCardBtn");
      const print6CardsBtn = document.getElementById("print6CardsBtn");
      const openNewWinBtn = document.getElementById("openNewWinBtn");

      function renderModalCard() {
        const card = generateCardForMode(state.mode);
        cardModalTitle.textContent = "🎟️ Cartón de Bingo (" + state.mode + " bolas)";
        const grid = document.createElement("div");
        grid.className = state.mode === 90 ? "card-grid-90" : (state.mode === 75 ? "card-grid-75" : "card-grid-60");
        if (state.mode === 75) {
          ["B", "I", "N", "G", "O"].forEach(function (l) {
            const h = document.createElement("div");
            h.className = "card-head";
            h.textContent = l;
            grid.appendChild(h);
          });
        }
        const els = [];
        function checkWin() {
          const res = evaluateCardLines(card, state.mode, function (r, c) {
            return els[r][c].classList.contains("marked");
          }, state.pattern75);
          const lineLabel = state.mode === 75 ? (PATTERN_75_LABELS[state.pattern75] || "LÍNEA").toUpperCase() : "LÍNEA";
          if (res.hit === res.total) cardModalStatus.textContent = "🏆 ¡¡¡BINGO!!! ¡Todos los números tachados!";
          else if (res.fullLines >= 1) cardModalStatus.textContent = "🎉 ¡" + lineLabel + "! (" + res.hit + " de " + res.total + " tachados)";
          else cardModalStatus.textContent = res.hit + " de " + res.total + " números tachados";
        }
        card.forEach(function (row, r) {
          els[r] = [];
          row.forEach(function (val, c) {
            const d = document.createElement("div");
            if (val === null) {
              d.className = "card-cell empty";
            } else if (val === "FREE") {
              d.className = "card-cell free marked";
              d.textContent = "⭐";
            } else {
              d.className = "card-cell";
              d.textContent = String(val);
              d.addEventListener("click", function () {
                d.classList.toggle("marked");
                checkWin();
              });
            }
            grid.appendChild(d);
            els[r][c] = d;
          });
        });
        cardModalBody.innerHTML = "";
        cardModalBody.appendChild(grid);
        cardModalStatus.textContent = "Toca los números para tacharlos";
      }

      function openCardWindow() {
        const html = buildStandaloneCardHTML(state.mode);
        let win = null;
        try {
          win = window.open("", "_blank", "width=920,height=560");
        } catch (err) {
          win = null;
        }
        if (win && !win.closed) {
          try {
            win.document.open();
            win.document.write(html);
            win.document.close();
            showToast("Cartón abierto en una ventana nueva");
            return;
          } catch (err) {
            // Fall through to modal
          }
        }
        renderModalCard();
        cardModal.classList.add("show");
      }

      cardBtn.addEventListener("click", openCardWindow);
      closeCardModalBtn.addEventListener("click", function () { cardModal.classList.remove("show"); });
      cardModal.addEventListener("click", function (e) { if (e.target === cardModal) cardModal.classList.remove("show"); });
      newCardBtn.addEventListener("click", renderModalCard);
      print6CardsBtn.addEventListener("click", openSixCardsPrintWindow);
      openNewWinBtn.addEventListener("click", function () {
        cardModal.classList.remove("show");
        openCardWindow();
      });


      // ===== Multiplayer Sync (TV Host + Mobile Phone Cards via Firebase REST API) =====
      const FIREBASE_DB_URL = "https://gen-lang-client-0151093925-default-rtdb.europe-west1.firebasedatabase.app";
      // Pega aquí tu Web API Key de Firebase Console (Configuración del proyecto -> General -> Clave de API web)
      // y activa Authentication -> Sign-in method -> Anónimo para usar las reglas estrictas de database.rules.json.
      const FIREBASE_API_KEY = "AIzaSyAmPGR4rx18NnundboMjPUn42Ui7Cb31dM";
      const FB_AUTH_KEY = "bingo_fb_auth_v1";
      let fbAuth = null; // { uid, idToken, refreshToken, expiresAt }
      let fbAuthPromise = null;

      const roomBtn = document.getElementById("roomBtn");
      const roomBtnLabel = document.getElementById("roomBtnLabel");
      const roomModal = document.getElementById("roomModal");
      const closeRoomModalBtn = document.getElementById("closeRoomModalBtn");
      const createRoomBtn = document.getElementById("createRoomBtn");
      const showJoinFormBtn = document.getElementById("showJoinFormBtn");
      const roomStartArea = document.getElementById("roomStartArea");
      const roomActiveArea = document.getElementById("roomActiveArea");
      const roomJoinForm = document.getElementById("roomJoinForm");
      const roomCodeDisplay = document.getElementById("roomCodeDisplay");
      const roomQrWrap = document.getElementById("roomQrWrap");
      const roomStatusText = document.getElementById("roomStatusText");
      const connectedCountEl = document.getElementById("connectedCount");
      const playersChipsEl = document.getElementById("playersChips");
      const copyRoomLinkBtn = document.getElementById("copyRoomLinkBtn");
      const shareWhatsappBtn = document.getElementById("shareWhatsappBtn");
      const closeRoomBtn = document.getElementById("closeRoomBtn");
      const joinCodeInput = document.getElementById("joinCodeInput");
      const joinNameInput = document.getElementById("joinNameInput");
      const avatarPicker = document.getElementById("avatarPicker");
      const backToRoomStartBtn = document.getElementById("backToRoomStartBtn");
      const joinRoomConfirmBtn = document.getElementById("joinRoomConfirmBtn");

      // Player View DOM
      const playerView = document.getElementById("playerView");
      const pvPlayerName = document.getElementById("pvPlayerName");
      const pvConnBadge = document.getElementById("pvConnBadge");
      const pvLatestBall = document.getElementById("pvLatestBall");
      const pvRecentBalls = document.getElementById("pvRecentBalls");
      const pvCardContainer = document.getElementById("pvCardContainer");
      const pvHighlightBtn = document.getElementById("pvHighlightBtn");
      const pvAutoMarkBtn = document.getElementById("pvAutoMarkBtn");
      const pvPatternTag = document.getElementById("pvPatternTag");
      const pvFeedback = document.getElementById("pvFeedback");
      const pvClaimLineBtn = document.getElementById("pvClaimLineBtn");
      const pvClaimBingoBtn = document.getElementById("pvClaimBingoBtn");
      const pvNewCardBtn = document.getElementById("pvNewCardBtn");
      const pvRetryBtn = document.getElementById("pvRetryBtn");
      const pvLeaveBtn = document.getElementById("pvLeaveBtn");

      const pvNewRoundBanner = document.getElementById("pvNewRoundBanner");

      let hostRoomCode = "";
      let hostPollTimer = null;
      let hostPlayersMap = {};
      let processedClaims = new Set();
      let hostRoundId = 1;
      let hostRoundEnded = false;

      let playerId = "";
      let playerRoomCode = "";
      let playerPollTimer = null;
      let playerStateSource = null;
      let playerNoticeTimer = null;
      let playerClaimTimer = null;
      let playerName = "";
      let playerAvatar = "🐶";
      let playerMode = 90;
      let playerPattern75 = "line";
      let playerCard = null;
      let playerMarked = new Set();
      let playerDrawnSet = new Set();
      let playerPrevDrawnCount = 0;
      let playerHighlightHints = false;
      let playerAutoMark = false;
      let playerLastNoticeTs = 0;
      let playerCurrentRoundId = null;
      let playerCanChangeCard = true;

      function vibrateDevice(pattern) {
        try {
          if (navigator.vibrate) navigator.vibrate(pattern);
        } catch (e) {}
      }

      function savePlayerSession() {
        if (!playerRoomCode || !playerCard) return;
        try {
          localStorage.setItem(PLAYER_SESSION_KEY, JSON.stringify({
            code: playerRoomCode,
            playerId: playerId,
            name: playerName,
            avatar: playerAvatar,
            mode: playerMode,
            card: playerCard,
            marked: Array.from(playerMarked),
            roundId: playerCurrentRoundId,
            highlight: playerHighlightHints,
            autoMark: playerAutoMark
          }));
        } catch (e) {}
      }

      function clearPlayerSession() {
        try { localStorage.removeItem(PLAYER_SESSION_KEY); } catch (e) {}
      }

      function loadStoredAuth() {
        if (fbAuth) return fbAuth;
        try {
          const raw = sessionStorage.getItem(FB_AUTH_KEY);
          if (raw) fbAuth = JSON.parse(raw);
        } catch (e) {}
        return fbAuth;
      }

      function saveStoredAuth(authObj) {
        fbAuth = authObj;
        try { sessionStorage.setItem(FB_AUTH_KEY, JSON.stringify(authObj)); } catch (e) {}
      }

      function ensureFirebaseAuth() {
        if (!FIREBASE_API_KEY) return Promise.resolve(null);
        const cur = loadStoredAuth();
        if (cur && cur.idToken && cur.uid && cur.expiresAt > Date.now() + 60000) {
          return Promise.resolve(cur);
        }
        if (fbAuthPromise) return fbAuthPromise;

        const doRefresh = cur && cur.refreshToken
          ? fetch("https://securetoken.googleapis.com/v1/token?key=" + encodeURIComponent(FIREBASE_API_KEY), {
              method: "POST",
              headers: { "Content-Type": "application/x-www-form-urlencoded" },
              body: "grant_type=refresh_token&refresh_token=" + encodeURIComponent(cur.refreshToken)
            }).then(function (r) {
              if (!r.ok) throw new Error("refresh_failed");
              return r.json();
            }).then(function (d) {
              const next = {
                uid: d.user_id,
                idToken: d.id_token,
                refreshToken: d.refresh_token,
                expiresAt: Date.now() + Number(d.expires_in || 3600) * 1000
              };
              saveStoredAuth(next);
              return next;
            })
          : Promise.reject(new Error("no_refresh"));

        fbAuthPromise = doRefresh.catch(function () {
          return fetch("https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=" + encodeURIComponent(FIREBASE_API_KEY), {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ returnSecureToken: true })
          }).then(function (r) {
            if (!r.ok) throw new Error("AUTH HTTP " + r.status);
            return r.json();
          }).then(function (d) {
            const next = {
              uid: d.localId,
              idToken: d.idToken,
              refreshToken: d.refreshToken,
              expiresAt: Date.now() + Number(d.expiresIn || 3600) * 1000
            };
            saveStoredAuth(next);
            return next;
          });
        }).then(function (res) {
          fbAuthPromise = null;
          return res;
        }, function (err) {
          fbAuthPromise = null;
          throw err;
        });
        return fbAuthPromise;
      }

      function fbUrl(path, token) {
        const base = FIREBASE_DB_URL.replace(/\/+$/, "") + "/" + path.replace(/^\/+/, "") + ".json";
        return token ? (base + "?auth=" + encodeURIComponent(token)) : base;
      }

      function fbRequest(method, path, body, extraOpts) {
        return ensureFirebaseAuth().then(function (auth) {
          const token = auth ? auth.idToken : "";
          const opts = Object.assign({ method: method, cache: "no-store" }, extraOpts || {});
          if (body !== undefined) {
            opts.headers = Object.assign({ "Content-Type": "application/json" }, opts.headers || {});
            opts.body = JSON.stringify(body);
          }
          return fetch(fbUrl(path, token), opts).then(function (r) {
            if (!r.ok) throw new Error("HTTP " + r.status);
            if (method === "DELETE") return null;
            return r.json();
          });
        });
      }

      function fbGet(path) {
        return fbRequest("GET", path);
      }

      function fbPut(path, body) {
        return fbRequest("PUT", path, body);
      }

      function fbPatch(path, body) {
        return fbRequest("PATCH", path, body);
      }

      function fbPost(path, body) {
        return fbRequest("POST", path, body);
      }

      function fbDelete(path) {
        return fbRequest("DELETE", path).catch(function () {});
      }

      function updateHostPlayersUI() {
        const list = Object.values(hostPlayersMap || {});
        connectedCountEl.textContent = String(list.length);
        roomBtnLabel.textContent = hostRoomCode ? ("Sala " + hostRoomCode + " (" + list.length + ")") : "Sala";
        roomBtn.classList.toggle("room-btn-live", !!hostRoomCode);
        playersChipsEl.innerHTML = "";
        if (list.length === 0) {
          const span = document.createElement("span");
          span.style.cssText = "font-size:0.82rem; color:#64748b; font-weight:700;";
          span.textContent = "Esperando móviles…";
          playersChipsEl.appendChild(span);
          return;
        }
        list.forEach(function (p) {
          const chip = document.createElement("span");
          chip.className = "player-chip";
          const av = (p.avatar && VALID_AVATARS.indexOf(p.avatar) !== -1) ? p.avatar : "🟢";
          chip.textContent = av + " " + (p.name || "Jugador");
          playersChipsEl.appendChild(chip);
        });
      }

      function updateSuspenseBadge() {
        if (!suspenseBadge) return;
        if (!state.showSuspense || !hostRoomCode || state.drawn.length === 0 || hostRoundEnded) {
          suspenseBadge.style.display = "none";
          return;
        }
        const players = Object.values(hostPlayersMap || {});
        if (!players.length) {
          suspenseBadge.style.display = "none";
          return;
        }
        let closeBingo = 0;
        let closeLine = 0;
        const drawnSet = new Set(state.drawn);
        players.forEach(function (p) {
          const card = normalizeCardMatrix(p && p.card);
          if (!card.length) return;
          const totalCheck = verifyClaimOnHost("bingo", card, state.drawn);
          if (!totalCheck.ok && totalCheck.missing.length === 1) closeBingo++;
          const lineCheck = verifyClaimOnHost("line", card, state.drawn);
          if (!lineCheck.ok && lineCheck.missing.length === 1) closeLine++;
        });
        if (closeBingo > 0) {
          suspenseBadge.textContent = "🔥 ¡" + closeBingo + (closeBingo === 1 ? " jugador" : " jugadores") + " a 1 de BINGO!";
          suspenseBadge.style.display = "inline-flex";
        } else if (closeLine > 0) {
          suspenseBadge.textContent = "🔥 ¡" + closeLine + (closeLine === 1 ? " jugador" : " jugadores") + " a 1 de LÍNEA!";
          suspenseBadge.style.display = "inline-flex";
        } else {
          suspenseBadge.style.display = "none";
        }
      }

      function broadcastStateToPlayers() {
        if (!hostRoomCode) return;
        fbPut("salas/" + hostRoomCode + "/state", {
          mode: state.mode,
          pattern75: state.pattern75,
          drawn: state.drawn,
          roundId: hostRoundId,
          roundEnded: hostRoundEnded,
          updatedAt: Date.now()
        }).catch(function () {});
      }

      function normalizeCardMatrix(rawCard) {
        if (!rawCard || typeof rawCard !== "object") return [];
        const rawRows = Array.isArray(rawCard)
          ? rawCard
          : Object.keys(rawCard)
              .sort(function (a, b) { return Number(a) - Number(b); })
              .map(function (k) { return rawCard[k]; });
        if (!rawRows.length) return [];
        let maxCols = 0;
        const parsedRows = rawRows.map(function (row) {
          const out = {};
          if (!row || typeof row !== "object") return out;
          if (Array.isArray(row)) {
            for (let c = 0; c < row.length; c++) {
              const v = row[c];
              if (v === "FREE" || (typeof v === "number" && isFinite(v))) {
                out[c] = v;
                if (c + 1 > maxCols) maxCols = c + 1;
              }
            }
          } else {
            Object.keys(row).forEach(function (k) {
              const c = Number(k);
              const v = row[k];
              if (isFinite(c) && c >= 0 && (v === "FREE" || (typeof v === "number" && isFinite(v)))) {
                out[c] = v;
                if (c + 1 > maxCols) maxCols = c + 1;
              }
            });
          }
          return out;
        });
        const expectedCols = state.mode === 90 ? Math.max(maxCols, 9) : (state.mode === 75 ? Math.max(maxCols, 5) : Math.max(maxCols, 3));
        return parsedRows.map(function (rowMap) {
          const dense = new Array(expectedCols);
          for (let c = 0; c < expectedCols; c++) {
            dense[c] = Object.prototype.hasOwnProperty.call(rowMap, c) ? rowMap[c] : null;
          }
          return dense;
        });
      }

      function verifyClaimOnHost(claimType, rawCard, drawnArr) {
        const card = normalizeCardMatrix(rawCard);
        if (!card.length) return { ok: false, missing: [] };
        const drawnSet = new Set(drawnArr);
        if (claimType === "line") {
          let bestMissing = null;
          const considerGroup = function (coords) {
            const miss = [];
            let hasNum = false;
            coords.forEach(function (rc) {
              const row = card[rc[0]];
              const v = row ? row[rc[1]] : null;
              if (typeof v === "number" && isFinite(v)) {
                hasNum = true;
                if (!drawnSet.has(v)) miss.push(v);
              }
            });
            if (hasNum && miss.length === 0) return true;
            if (hasNum && (bestMissing === null || miss.length < bestMissing.length)) {
              bestMissing = miss;
            }
            return false;
          };

          const rows = card.length;
          const cols = card[0] ? card[0].length : 0;
          if (state.mode === 75 && rows === 5 && cols === 5) {
            const groups = getPatternGroups75(state.pattern75 || "line");
            for (let g = 0; g < groups.length; g++) {
              if (considerGroup(groups[g])) return { ok: true, missing: [] };
            }
          } else {
            for (let r = 0; r < rows; r++) {
              const coords = [];
              for (let c = 0; c < cols; c++) coords.push([r, c]);
              if (considerGroup(coords)) return { ok: true, missing: [] };
            }
          }
          return { ok: false, missing: bestMissing || [] };
        }
        const missing = [];
        for (let r = 0; r < card.length; r++) {
          for (let c = 0; c < card[r].length; c++) {
            const v = card[r][c];
            if (typeof v === "number" && isFinite(v) && !drawnSet.has(v)) missing.push(v);
          }
        }
        return { ok: missing.length === 0, missing: missing.slice(0, 8) };
      }

      function renderCelebrationWinnerCard(rawCard, drawnArr) {
        if (!celebrationWinnerCard) return;
        const card = normalizeCardMatrix(rawCard);
        if (!card.length) {
          celebrationWinnerCard.style.display = "none";
          celebrationWinnerCard.innerHTML = "";
          return;
        }
        const drawnSet = new Set(drawnArr || []);
        const rows = card.length;
        const cols = card[0] ? card[0].length : 0;
        const grid = document.createElement("div");
        grid.className = cols === 9 ? "celeb-grid-90" : (cols === 5 ? "celeb-grid-75" : "celeb-grid-60");
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const v = card[r][c];
            const d = document.createElement("div");
            if (v === null || v === undefined) d.className = "celeb-cell empty";
            else if (v === "FREE") { d.className = "celeb-cell free"; d.textContent = "★"; }
            else {
              d.className = "celeb-cell" + (drawnSet.has(v) ? " hit" : "");
              d.textContent = String(v);
            }
            grid.appendChild(d);
          }
        }
        celebrationWinnerCard.innerHTML = "";
        celebrationWinnerCard.appendChild(grid);
        celebrationWinnerCard.style.display = "block";
      }

      function triggerVerifiedCelebration(claimType, winnerName, winningCard, avatar) {
        stopAuto();
        resizeConfetti();
        const isBingo = claimType === "bingo";
        const av = (avatar && VALID_AVATARS.indexOf(avatar) !== -1) ? avatar : (isBingo ? "🏆" : "🎉");
        addWinnerRecord(claimType, winnerName, av);
        celebrationImg.src = isBingo ? TROPHY_SRC : MASCOT_SRC;
        celebrationTitle.textContent = av + " " + (isBingo ? "¡BINGO" : "¡LÍNEA") + " DE " + String(winnerName || "JUGADOR").toUpperCase() + "!";
        celebrationSubtitle.textContent = "✅ Comprobado en la tele: todos los números han salido.";
        renderCelebrationWinnerCard(winningCard, state.drawn);
        celebrationOverlay.classList.add("show");
        playCelebrationSound(isBingo);
        playApplauseSound();
        playVoiceOrAudio(
          isBingo ? "bingo" : "linea",
          isBingo ? ("¡Bingo de " + winnerName + "! ¡Felicidades!") : ("¡Línea de " + winnerName + "! ¡Muy bien!")
        );
        const w = confettiCanvas.width;
        const h = confettiCanvas.height;
        fireCannon(0, h * 0.85, isBingo ? 90 : 60, 0.9, -Math.PI * 0.32);
        fireCannon(w, h * 0.85, isBingo ? 90 : 60, 0.9, -Math.PI * 0.68);
        launchBalloons(isBingo ? 14 : 7);
        if (isBingo) {
          fireFirework(w * 0.25, h * 0.25, 36);
          setTimeout(function () { fireFirework(w * 0.75, h * 0.22, 36); }, 320);
          setTimeout(function () { fireFirework(w * 0.5, h * 0.18, 42); }, 650);
        }
      }

      function getRoomUrl(code) {
        let overrideBase = "";
        try {
          overrideBase = (typeof window.BINGO_HOSTED_URL === "string" && window.BINGO_HOSTED_URL.trim())
            ? window.BINGO_HOSTED_URL.trim()
            : (localStorage.getItem("bingo_hosted_web_url") || "").trim();
        } catch (e) {}
        if (overrideBase && /^https?:\/\//i.test(overrideBase)) {
          return overrideBase.replace(/\/+$/, "") + "/?sala=" + encodeURIComponent(code);
        }
        if (location.protocol === "file:" || location.protocol === "wgt:") return "";
        return location.origin + location.pathname + "?sala=" + encodeURIComponent(code);
      }

      function renderRoomQR(url) {
        roomQrWrap.innerHTML = "";
        if (!url) {
          const txt = document.createElement("div");
          txt.style.cssText = "font-size:0.78rem; color:#92400e; text-align:center; padding:8px; font-weight:700;";
          txt.textContent = "El QR requiere abrir la web desde HTTP/HTTPS (Netlify, GitHub Pages, etc.), no como archivo local.";
          roomQrWrap.appendChild(txt);
          return;
        }
        if (typeof window.qrcode === "function") {
          const qr = window.qrcode(0, "M");
          qr.addData(url);
          qr.make();
          roomQrWrap.innerHTML = qr.createImgTag(5, 4);
        } else {
          const txt = document.createElement("div");
          txt.style.cssText = "font-size:0.78rem; color:#475569; text-align:center; padding:8px; font-weight:700;";
          txt.textContent = "QR no disponible sin internet. Usa el código de arriba.";
          roomQrWrap.appendChild(txt);
        }
      }

      function pollHostRoom() {
        if (!hostRoomCode) return;
        const activeCode = hostRoomCode;
        fbGet("salas/" + activeCode + "/players").then(function (players) {
          if (hostRoomCode !== activeCode) return;
          const prevKeys = Object.keys(hostPlayersMap);
          hostPlayersMap = players || {};
          updateHostPlayersUI();
          updateSuspenseBadge();
          Object.keys(hostPlayersMap).forEach(function (pid) {
            if (prevKeys.indexOf(pid) === -1 && hostPlayersMap[pid] && hostPlayersMap[pid].name) {
              showToast("📱 " + hostPlayersMap[pid].name + " se ha unido a la partida");
            }
          });
        }).catch(function () {});

        fbGet("salas/" + activeCode + "/claims").then(function (claims) {
          if (!claims || hostRoomCode !== activeCode) return;
          Object.keys(claims).forEach(function (cid) {
            if (processedClaims.has(cid)) return;
            const data = claims[cid];
            if (!data || data.status !== "pending") return;
            processedClaims.add(cid);
            stopAuto();
            const claimType = data.claim === "bingo" ? "bingo" : "line";
            const pid = String(data.playerId || "");
            const playerRecord = pid && hostPlayersMap[pid] ? hostPlayersMap[pid] : null;
            const name = String((playerRecord && playerRecord.name) || data.name || "Jugador");

            if (hostRoundEnded || (data.roundId && Number(data.roundId) !== Number(hostRoundId))) {
              fbPatch("salas/" + activeCode + "/claims/" + cid, {
                status: "bad",
                missing: [],
                reason: "round_mismatch"
              }).catch(function () {});
              showToast("Aviso ignorado de " + name + ": pertenece a una ronda distinta");
              return;
            }

            // Verificar siempre contra el cartón oficial registrado en Firebase para ese jugador
            const cardPromise = pid
              ? fbGet("salas/" + activeCode + "/players/" + pid + "/card")
              : Promise.resolve(null);

            cardPromise.then(function (rawOfficialCard) {
              if (hostRoomCode !== activeCode) return;
              const officialCard = normalizeCardMatrix(rawOfficialCard);
              if (!officialCard.length) {
                fbPatch("salas/" + activeCode + "/claims/" + cid, {
                  status: "bad",
                  missing: [],
                  reason: "no_registered_card"
                }).catch(function () {});
                showToast("No se encontró el cartón registrado de " + name);
                return;
              }
              const res = verifyClaimOnHost(claimType, officialCard, state.drawn);
              fbPatch("salas/" + activeCode + "/claims/" + cid, {
                status: res.ok ? "ok" : "bad",
                missing: res.missing
              }).catch(function () {});
              if (res.ok) {
                if (claimType === "bingo") {
                  hostRoundEnded = true;
                  broadcastStateToPlayers();
                }
                const avatar = playerRecord && playerRecord.avatar ? playerRecord.avatar : "";
                triggerVerifiedCelebration(claimType, name, officialCard, avatar);
                fbPut("salas/" + activeCode + "/notice", {
                  text: (claimType === "bingo"
                    ? ("🏆 ¡BINGO de " + name + "! Ya podéis generar un cartón nuevo.")
                    : ("🎉 ¡LÍNEA de " + name + "! Partida en pausa.")),
                  ts: Date.now()
                }).catch(function () {});
              } else {
                const missTxt = res.missing.length ? res.missing.join(", ") : "números";
                showToast("⏸️ Partida en pausa: " + name + " cantó " + (claimType === "bingo" ? "Bingo" : "Línea") + ", pero faltan: " + missTxt);
              }
            }).catch(function () {
              processedClaims.delete(cid);
            });
          });
        }).catch(function () {});
      }

      function findFreeRoomCode(attempt) {
        if (attempt >= 6) return Promise.resolve(String(100000 + cryptoRandomInt(900000)));
        const candidate = String(1000 + cryptoRandomInt(9000));
        return fbGet("salas/" + candidate + "/state").then(function (existing) {
          if (!existing) {
            return candidate;
          }
          return findFreeRoomCode(attempt + 1);
        }).catch(function () {
          return candidate;
        });
      }

      function startHostRoom() {
        closeHostRoom();
        roomStartArea.style.display = "none";
        roomJoinForm.style.display = "none";
        roomActiveArea.style.display = "block";
        roomCodeDisplay.textContent = "----";
        roomStatusText.textContent = "Creando sala en Firebase…";

        return ensureFirebaseAuth().then(function (auth) {
          return findFreeRoomCode(0).then(function (code) {
            hostRoomCode = code;
            hostPlayersMap = {};
            processedClaims.clear();
            hostRoundId = Date.now();
            hostRoundEnded = false;

            roomCodeDisplay.textContent = code;
            renderRoomQR(getRoomUrl(code));
            updateHostPlayersUI();

            const payload = {
              state: { mode: state.mode, pattern75: state.pattern75, drawn: state.drawn, roundId: hostRoundId, roundEnded: false, updatedAt: Date.now() },
              createdAt: Date.now()
            };
            if (auth && auth.uid) payload.hostUid = auth.uid;

            return fbPut("salas/" + code, payload).then(function () {
              roomStatusText.textContent = (auth && auth.uid
                ? "🔒 Sala " + code + " protegida con sesión anónima"
                : "🟢 Sala " + code + " activa (funciona en Wi-Fi y 4G/5G)");
              hostPollTimer = setInterval(pollHostRoom, 1500);
            });
          });
        }).catch(function (err) {
          hostRoomCode = "";
          updateHostPlayersUI();
          roomStatusText.textContent = "⚠️ Error al crear sala (" + (err && err.message ? err.message : "red") + "). Revisa la API Key y las reglas de Firebase.";
        });
      }

      function closeHostRoom() {
        const prevCode = hostRoomCode;
        if (hostPollTimer) { clearInterval(hostPollTimer); hostPollTimer = null; }
        hostRoomCode = "";
        hostPlayersMap = {};
        processedClaims.clear();
        roomActiveArea.style.display = "none";
        roomStartArea.style.display = "flex";
        updateHostPlayersUI();
        updateSuspenseBadge();
        if (prevCode) {
          fbDelete("salas/" + prevCode);
        }
      }

      // ===== Mobile Player Functions (Firebase REST API) =====
      function renderPlayerCard() {
        pvHighlightBtn.classList.toggle("active", playerHighlightHints);
        pvAutoMarkBtn.classList.toggle("active", playerAutoMark);
        if (playerMode === 75) {
          pvPatternTag.style.display = "inline-flex";
          pvPatternTag.textContent = "Patrón: " + (PATTERN_75_LABELS[playerPattern75] || "Línea");
        } else {
          pvPatternTag.style.display = "none";
        }
        const grid = document.createElement("div");
        grid.className = playerMode === 90 ? "card-grid-90" : (playerMode === 75 ? "card-grid-75" : "card-grid-60");
        if (playerMode === 75) {
          ["B", "I", "N", "G", "O"].forEach(function (l) {
            const h = document.createElement("div");
            h.className = "card-head";
            h.textContent = l;
            grid.appendChild(h);
          });
        }
        playerCard.forEach(function (row) {
          row.forEach(function (val) {
            const d = document.createElement("div");
            if (val === null) {
              d.className = "card-cell empty";
            } else if (val === "FREE") {
              d.className = "card-cell free marked";
              d.textContent = "⭐";
            } else {
              const isMarked = playerMarked.has(val);
              const isHint = playerHighlightHints && playerDrawnSet.has(val);
              d.className = "card-cell" + (isMarked ? " marked" : "") + (isHint ? " called-hint" : "");
              d.textContent = String(val);
              d.addEventListener("click", function () {
                if (playerMarked.has(val)) playerMarked.delete(val);
                else playerMarked.add(val);
                d.classList.toggle("marked");
                vibrateDevice(20);
                savePlayerSession();
              });
            }
            grid.appendChild(d);
          });
        });
        pvCardContainer.innerHTML = "";
        pvCardContainer.appendChild(grid);
      }

      function updateCardLockUI(canChange, showPrompt) {
        playerCanChangeCard = canChange;
        pvNewCardBtn.disabled = !canChange;
        pvNewCardBtn.style.opacity = canChange ? "1" : "0.45";
        pvNewCardBtn.title = canChange ? "Generar un cartón nuevo" : "No puedes cambiar de cartón con la partida empezada";
        pvNewCardBtn.classList.toggle("pv-new-card-prompt", !!showPrompt && canChange);
        pvNewRoundBanner.classList.toggle("show", !!showPrompt && canChange);
      }

      function regeneratePlayerCard(force) {
        if (!force && !playerCanChangeCard) {
          showToast("No puedes cambiar de cartón durante la partida");
          return;
        }
        playerMarked.clear();
        playerCard = generateCardForMode(playerMode);
        renderPlayerCard();
        pvFeedback.className = "pv-feedback";
        pvFeedback.textContent = "Cartón nuevo listo. ¡Suerte!";
        pvNewRoundBanner.classList.remove("show");
        pvNewCardBtn.classList.remove("pv-new-card-prompt");
        savePlayerSession();
        if (playerRoomCode && playerId) {
          fbPut("salas/" + playerRoomCode + "/players/" + playerId + "/card", playerCard).catch(function () {});
        }
      }

      function formatBallForMode(n, mode) {
        return mode === 75 ? (getLetterFor75(n) + "-" + n) : String(n);
      }

      function updatePlayerLiveStrip(drawn) {
        const latest = drawn.length ? drawn[drawn.length - 1] : null;
        pvLatestBall.textContent = latest === null ? "?" : formatBallForMode(latest, playerMode);
        pvLatestBall.style.fontSize = (latest !== null && playerMode === 75) ? "1.25rem" : "1.9rem";
        if (latest !== null) {
          const c = getColorForNumber(latest);
          pvLatestBall.style.background = "radial-gradient(circle at 30% 25%, #fff, " + c.main + " 58%, " + c.dark + ")";
          pvLatestBall.style.color = "#ffffff";
        }
        const recent = drawn.slice(0, -1).slice(-5).reverse();
        pvRecentBalls.innerHTML = "";
        if (!recent.length) {
          pvRecentBalls.innerHTML = '<span style="font-size:0.84rem; color:#64748b; font-weight:700;">' + (latest === null ? "Esperando primera bola…" : "Primera bola sacada") + '</span>';
          return;
        }
        recent.forEach(function (n) {
          const p = document.createElement("span");
          p.className = "pv-recent-pill";
          p.textContent = formatBallForMode(n, playerMode);
          pvRecentBalls.appendChild(p);
        });
      }

      function stopPlayerSync() {
        if (playerPollTimer) { clearInterval(playerPollTimer); playerPollTimer = null; }
        if (playerNoticeTimer) { clearInterval(playerNoticeTimer); playerNoticeTimer = null; }
        if (playerStateSource) {
          try { playerStateSource.close(); } catch (e) {}
          playerStateSource = null;
        }
      }

      function applyPlayerRoomState(st, activeCode) {
        if (playerRoomCode !== activeCode) return;
        if (!st) {
          stopPlayerSync();
          clearPlayerSession();
          pvConnBadge.className = "pv-conn err";
          pvConnBadge.textContent = "🔴 Sala cerrada";
          pvFeedback.className = "pv-feedback bad";
          pvFeedback.textContent = "La TV ha cerrado esta sala.";
          pvRetryBtn.style.display = "inline-flex";
          return;
        }
        const drawn = Array.isArray(st.drawn) ? st.drawn : [];
        const newRound = st.roundId && playerCurrentRoundId !== null && st.roundId !== playerCurrentRoundId;
        const modeChanged = VALID_MODES.indexOf(st.mode) !== -1 && st.mode !== playerMode;
        const patternChanged = VALID_PATTERNS_75.indexOf(st.pattern75) !== -1 && st.pattern75 !== playerPattern75;
        if (patternChanged) playerPattern75 = st.pattern75;
        if (modeChanged) {
          playerMode = st.mode;
          regeneratePlayerCard(true);
        }
        if (st.roundId) playerCurrentRoundId = st.roundId;

        const prevSet = playerDrawnSet;
        playerDrawnSet = new Set(drawn);
        const latestBall = drawn.length ? drawn[drawn.length - 1] : null;
        let cardChanged = patternChanged;
        let hitNewBall = false;

        if (drawn.length > playerPrevDrawnCount && latestBall !== null && !prevSet.has(latestBall) && Array.isArray(playerCard)) {
          for (let r = 0; r < playerCard.length; r++) {
            for (let c = 0; c < playerCard[r].length; c++) {
              if (playerCard[r][c] === latestBall) {
                hitNewBall = true;
                if (playerAutoMark && !playerMarked.has(latestBall)) {
                  playerMarked.add(latestBall);
                  cardChanged = true;
                }
              }
            }
          }
          if (hitNewBall) vibrateDevice([45, 30, 45]);
        }
        if (playerAutoMark && drawn.length > 0 && Array.isArray(playerCard)) {
          playerCard.forEach(function (row) {
            row.forEach(function (val) {
              if (typeof val === "number" && playerDrawnSet.has(val) && !playerMarked.has(val)) {
                playerMarked.add(val);
                cardChanged = true;
              }
            });
          });
        }
        playerPrevDrawnCount = drawn.length;
        if (cardChanged || (playerHighlightHints && drawn.length > 0)) {
          renderPlayerCard();
        }
        savePlayerSession();

        const canChange = (drawn.length === 0) || !!st.roundEnded;
        const shouldPrompt = newRound || !!st.roundEnded;
        updateCardLockUI(canChange, shouldPrompt);
        if (newRound) {
          pvNewRoundBanner.textContent = "🔄 ¡Nueva partida! Pulsa «Nuevo cartón» para empezar con otro cartón.";
          pvNewRoundBanner.classList.add("show");
          pvNewCardBtn.classList.add("pv-new-card-prompt");
          showToast("🔄 ¡Nueva partida! Genera un cartón nuevo");
        } else if (st.roundEnded) {
          pvNewRoundBanner.textContent = "🏆 ¡Partida terminada! Pulsa «Nuevo cartón» para la siguiente ronda.";
          pvNewRoundBanner.classList.add("show");
          pvNewCardBtn.classList.add("pv-new-card-prompt");
        } else if (drawn.length > 0) {
          pvNewRoundBanner.classList.remove("show");
          pvNewCardBtn.classList.remove("pv-new-card-prompt");
        }
        updatePlayerLiveStrip(drawn);
      }

      function pollPlayerRoom() {
        if (!playerRoomCode) return;
        const activeCode = playerRoomCode;
        fbGet("salas/" + activeCode + "/state").then(function (st) {
          applyPlayerRoomState(st, activeCode);
        }).catch(function () {});
      }

      function pollPlayerNotice() {
        if (!playerRoomCode) return;
        const activeCode = playerRoomCode;
        fbGet("salas/" + activeCode + "/notice").then(function (n) {
          if (playerRoomCode !== activeCode) return;
          if (n && n.text && n.ts && n.ts > playerLastNoticeTs) {
            playerLastNoticeTs = n.ts;
            showToast(n.text);
          }
        }).catch(function () {});
      }

      function startPlayerRealtimeSync(activeCode) {
        stopPlayerSync();
        playerNoticeTimer = setInterval(pollPlayerNotice, 2500);

        if ("EventSource" in window) {
          ensureFirebaseAuth().then(function (auth) {
            if (playerRoomCode !== activeCode) return;
            const token = auth ? auth.idToken : "";
            const url = fbUrl("salas/" + activeCode + "/state", token);
            const es = new EventSource(url);
            playerStateSource = es;

            es.addEventListener("put", function (ev) {
              try {
                const msg = JSON.parse(ev.data);
                if (msg && msg.path === "/") {
                  applyPlayerRoomState(msg.data, activeCode);
                } else {
                  pollPlayerRoom();
                }
              } catch (e) {}
            });
            es.addEventListener("patch", function () {
              pollPlayerRoom();
            });
            es.onerror = function () {
              // Fallback automático a polling HTTP si el navegador/red corta SSE
              if (playerStateSource === es) {
                try { es.close(); } catch (e) {}
                playerStateSource = null;
              }
              if (playerRoomCode === activeCode && !playerPollTimer) {
                playerPollTimer = setInterval(pollPlayerRoom, 1400);
              }
            };
          }).catch(function () {
            if (playerRoomCode === activeCode && !playerPollTimer) {
              playerPollTimer = setInterval(pollPlayerRoom, 1400);
            }
          });
        } else {
          playerPollTimer = setInterval(pollPlayerRoom, 1400);
        }
      }

      function joinRoomAsPlayer(code, name, restoredSession) {
        code = String(code || "").replace(/\D/g, "").slice(0, 6);
        name = String(name || "Jugador").trim().slice(0, 18) || "Jugador";
        if (code.length !== 4 && code.length !== 6) {
          showToast("Introduce el código numérico de la TV (4 o 6 dígitos)");
          return;
        }
        stopPlayerSync();
        requestWakeLock();
        playerRoomCode = code;
        playerName = name;
        playerAvatar = (restoredSession && VALID_AVATARS.indexOf(restoredSession.avatar) !== -1) ? restoredSession.avatar : playerAvatar;
        playerId = (restoredSession && restoredSession.playerId) || ("p_" + Math.random().toString(36).slice(2, 10));
        playerLastNoticeTs = Date.now();
        playerCurrentRoundId = (restoredSession && restoredSession.roundId) || null;
        playerMode = (restoredSession && VALID_MODES.indexOf(restoredSession.mode) !== -1) ? restoredSession.mode : 90;
        playerHighlightHints = !!(restoredSession && restoredSession.highlight);
        playerAutoMark = !!(restoredSession && restoredSession.autoMark);
        playerDrawnSet = new Set();
        playerPrevDrawnCount = 0;
        pvNewRoundBanner.classList.remove("show");
        pvNewCardBtn.classList.remove("pv-new-card-prompt");
        try {
          localStorage.setItem("bingo_player_name", name);
          localStorage.setItem(AVATAR_KEY, playerAvatar);
        } catch (e) {}

        roomModal.classList.remove("show");
        playerView.classList.add("show");
        pvPlayerName.textContent = playerAvatar + " " + name + " · Sala " + code;
        pvConnBadge.className = "pv-conn";
        pvConnBadge.textContent = "🟡 Conectando…";
        pvFeedback.className = "pv-feedback";
        pvFeedback.textContent = "Conectando a la sala " + code + "…";
        pvRetryBtn.style.display = "none";

        if (restoredSession && Array.isArray(restoredSession.card)) {
          playerCard = restoredSession.card;
          playerMarked = new Set(Array.isArray(restoredSession.marked) ? restoredSession.marked : []);
        } else {
          playerCard = generateCardForMode(playerMode);
          playerMarked.clear();
        }
        renderPlayerCard();

        ensureFirebaseAuth().then(function (auth) {
          playerId = (auth && auth.uid) ? auth.uid : playerId;
          return fbGet("salas/" + code + "/state");
        }).then(function (st) {
          if (!st) {
            clearPlayerSession();
            pvConnBadge.className = "pv-conn err";
            pvConnBadge.textContent = "🔴 Sala no encontrada";
            pvFeedback.className = "pv-feedback bad";
            pvFeedback.textContent = "No se encontró la sala " + code + ". Comprueba que esté abierta en la TV.";
            pvRetryBtn.style.display = "inline-flex";
            return;
          }
          if (VALID_PATTERNS_75.indexOf(st.pattern75) !== -1) playerPattern75 = st.pattern75;
          const sameRestoredRound = restoredSession && Array.isArray(restoredSession.card) &&
            st.mode === restoredSession.mode &&
            (!restoredSession.roundId || !st.roundId || Number(restoredSession.roundId) === Number(st.roundId));

          if (!sameRestoredRound) {
            if (VALID_MODES.indexOf(st.mode) !== -1) playerMode = st.mode;
            playerCard = generateCardForMode(playerMode);
            playerMarked.clear();
          }
          const initialDrawn = Array.isArray(st.drawn) ? st.drawn : [];
          playerDrawnSet = new Set(initialDrawn);
          playerPrevDrawnCount = initialDrawn.length;
          playerCurrentRoundId = st.roundId || null;
          renderPlayerCard();
          updateCardLockUI(initialDrawn.length === 0 || !!st.roundEnded, !!st.roundEnded);
          updatePlayerLiveStrip(initialDrawn);
          savePlayerSession();

          return (sameRestoredRound
            ? fbPatch("salas/" + code + "/players/" + playerId, { name: playerName, avatar: playerAvatar, joinedAt: Date.now() })
            : fbPut("salas/" + code + "/players/" + playerId, {
                name: playerName,
                avatar: playerAvatar,
                card: playerCard,
                joinedAt: Date.now()
              })
          ).then(function () {
            pvConnBadge.className = "pv-conn online";
            pvConnBadge.textContent = "🟢 En directo con la TV";
            pvFeedback.textContent = sameRestoredRound
              ? "¡Cartón recuperado! Seguimos en partida"
              : "¡Conectado! Toca los números que salgan en la tele";
            startPlayerRealtimeSync(code);
          });
        }).catch(function (err) {
          pvConnBadge.className = "pv-conn err";
          pvConnBadge.textContent = "🔴 Error de conexión";
          pvFeedback.className = "pv-feedback bad";
          pvFeedback.textContent = "No se pudo conectar (" + (err && err.message ? err.message : "red") + ").";
          pvRetryBtn.style.display = "inline-flex";
        });
      }

      function sendPlayerClaim(claimType) {
        if (!playerRoomCode || !playerId) {
          showToast("No estás conectado a la TV");
          return;
        }
        if (playerClaimTimer) { clearInterval(playerClaimTimer); playerClaimTimer = null; }
        pvFeedback.className = "pv-feedback";
        pvFeedback.textContent = "Comprobando tu " + (claimType === "bingo" ? "Bingo" : "Línea") + " en la tele…";

        fbPost("salas/" + playerRoomCode + "/claims", {
          playerId: playerId,
          name: playerName,
          claim: claimType,
          roundId: playerCurrentRoundId,
          status: "pending",
          ts: Date.now()
        }).then(function (resp) {
          const cid = resp && resp.name;
          if (!cid) return;
          let tries = 0;
          playerClaimTimer = setInterval(function () {
            tries++;
            if (tries > 20) {
              clearInterval(playerClaimTimer);
              playerClaimTimer = null;
              pvFeedback.className = "pv-feedback bad";
              pvFeedback.textContent = "La tele no respondió todavía. Comprueba que siga abierta la sala.";
              return;
            }
            fbGet("salas/" + playerRoomCode + "/claims/" + cid).then(function (val) {
              if (!val || val.status === "pending") return;
              clearInterval(playerClaimTimer);
              playerClaimTimer = null;
              if (val.status === "ok") {
                pvFeedback.className = "pv-feedback ok";
                pvFeedback.textContent = claimType === "bingo"
                  ? "🏆 ¡¡¡BINGO VERIFICADO EN LA TV!!! ¡Enhorabuena!"
                  : "🎉 ¡LÍNEA VERIFICADA EN LA TV! ¡Muy bien!";
                vibrateDevice(claimType === "bingo" ? [120, 60, 120, 60, 220] : [90, 50, 90]);
                if (claimType === "bingo") updateCardLockUI(true, true);
                launchBalloons(claimType === "bingo" ? 12 : 6);
              } else if (val.reason === "round_mismatch") {
                pvFeedback.className = "pv-feedback bad";
                pvFeedback.textContent = "⚠️ La partida cambió o terminó. Genera un cartón nuevo.";
              } else if (val.reason === "no_registered_card") {
                pvFeedback.className = "pv-feedback bad";
                pvFeedback.textContent = "⚠️ Tu cartón no estaba registrado en la TV. Vuelve a entrar a la sala.";
              } else {
                const miss = Array.isArray(val.missing) && val.missing.length ? val.missing.join(", ") : "algunos números";
                pvFeedback.className = "pv-feedback bad";
                pvFeedback.textContent = "❌ Aún no es " + (claimType === "bingo" ? "Bingo" : "Línea") + ". Faltan: " + miss;
              }
            }).catch(function () {});
          }, 700);
        }).catch(function () {
          pvFeedback.className = "pv-feedback bad";
          pvFeedback.textContent = "No se pudo enviar el aviso. Comprueba tu conexión.";
        });
      }

      function leavePlayerView() {
        stopPlayerSync();
        if (playerClaimTimer) { clearInterval(playerClaimTimer); playerClaimTimer = null; }
        if (playerRoomCode && playerId) {
          fbDelete("salas/" + playerRoomCode + "/players/" + playerId);
        }
        clearPlayerSession();
        playerRoomCode = "";
        playerView.classList.remove("show");
      }

      window.addEventListener("beforeunload", function () {
        if (playerRoomCode && playerId) {
          try {
            const token = (fbAuth && fbAuth.idToken) ? fbAuth.idToken : "";
            fetch(fbUrl("salas/" + playerRoomCode + "/players/" + playerId, token), {
              method: "DELETE",
              keepalive: true
            }).catch(function () {});
          } catch (e) {}
        }
      });

      // Wire room buttons
      roomBtn.addEventListener("click", function () {
        roomJoinForm.style.display = "none";
        roomStartArea.style.display = hostRoomCode ? "none" : "flex";
        roomActiveArea.style.display = hostRoomCode ? "block" : "none";
        roomModal.classList.add("show");
      });
      closeRoomModalBtn.addEventListener("click", function () { roomModal.classList.remove("show"); });
      roomModal.addEventListener("click", function (e) { if (e.target === roomModal) roomModal.classList.remove("show"); });
      createRoomBtn.addEventListener("click", startHostRoom);
      showJoinFormBtn.addEventListener("click", function () {
        roomStartArea.style.display = "none";
        roomActiveArea.style.display = "none";
        roomJoinForm.style.display = "block";
        try {
          joinNameInput.value = localStorage.getItem("bingo_player_name") || "";
          const savedAv = localStorage.getItem(AVATAR_KEY);
          if (savedAv && VALID_AVATARS.indexOf(savedAv) !== -1) playerAvatar = savedAv;
        } catch (e) {}
        Array.from(avatarPicker.querySelectorAll("button")).forEach(function (b) {
          b.classList.toggle("selected", b.getAttribute("data-avatar") === playerAvatar);
        });
      });
      Array.from(avatarPicker.querySelectorAll("button")).forEach(function (btn) {
        btn.addEventListener("click", function () {
          const av = btn.getAttribute("data-avatar");
          if (VALID_AVATARS.indexOf(av) !== -1) {
            playerAvatar = av;
            try { localStorage.setItem(AVATAR_KEY, av); } catch (e) {}
            Array.from(avatarPicker.querySelectorAll("button")).forEach(function (b) {
              b.classList.toggle("selected", b.getAttribute("data-avatar") === av);
            });
          }
        });
      });
      backToRoomStartBtn.addEventListener("click", function () {
        roomJoinForm.style.display = "none";
        roomStartArea.style.display = hostRoomCode ? "none" : "flex";
        roomActiveArea.style.display = hostRoomCode ? "block" : "none";
      });
      joinRoomConfirmBtn.addEventListener("click", function () {
        joinRoomAsPlayer(joinCodeInput.value, joinNameInput.value);
      });
      [joinCodeInput, joinNameInput].forEach(function (inp) {
        inp.addEventListener("keydown", function (e) {
          if (e.key === "Enter") {
            e.preventDefault();
            joinRoomAsPlayer(joinCodeInput.value, joinNameInput.value);
          }
        });
      });
      shareWhatsappBtn.addEventListener("click", function () {
        const url = getRoomUrl(hostRoomCode);
        if (!url) {
          showToast("El enlace de WhatsApp solo funciona cuando la web está publicada (HTTP/HTTPS)");
          return;
        }
        const msg = "¡Únete a nuestra partida de ¡Súper Bingo TV! 🎉\nCódigo de sala: " + hostRoomCode + "\nEntra aquí con tu móvil: " + url;
        window.open("https://wa.me/?text=" + encodeURIComponent(msg), "_blank", "noopener");
      });
      closeRoomBtn.addEventListener("click", closeHostRoom);
      copyRoomLinkBtn.addEventListener("click", function () {
        const url = getRoomUrl(hostRoomCode);
        if (!url) {
          showToast("El enlace solo funciona cuando la web está publicada (HTTP/HTTPS)");
          return;
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(function () { showToast("Enlace copiado"); }).catch(function () {});
        } else {
          const inp = document.createElement("input");
          inp.value = url;
          document.body.appendChild(inp);
          inp.select();
          try { document.execCommand("copy"); showToast("Enlace copiado"); } catch (e) {}
          inp.remove();
        }
      });

      pvHighlightBtn.addEventListener("click", function () {
        playerHighlightHints = !playerHighlightHints;
        renderPlayerCard();
        savePlayerSession();
      });
      pvAutoMarkBtn.addEventListener("click", function () {
        playerAutoMark = !playerAutoMark;
        if (playerAutoMark && Array.isArray(playerCard)) {
          playerCard.forEach(function (row) {
            row.forEach(function (val) {
              if (typeof val === "number" && playerDrawnSet.has(val)) playerMarked.add(val);
            });
          });
        }
        renderPlayerCard();
        savePlayerSession();
        showToast(playerAutoMark ? "Auto-tachado activado" : "Auto-tachado desactivado");
      });
      pvClaimLineBtn.addEventListener("click", function () { sendPlayerClaim("line"); });
      pvClaimBingoBtn.addEventListener("click", function () { sendPlayerClaim("bingo"); });
      pvNewCardBtn.addEventListener("click", function () { regeneratePlayerCard(false); });
      pvRetryBtn.addEventListener("click", function () { joinRoomAsPlayer(playerRoomCode, playerName); });
      pvLeaveBtn.addEventListener("click", leavePlayerView);

      // Auto-open join prompt when scanned from QR (?sala=1234) or restore active mobile session
      (function checkUrlRoom() {
        try {
          const params = new URLSearchParams(window.location.search);
          const sala = params.get("sala");
          let savedSession = null;
          try {
            const raw = localStorage.getItem(PLAYER_SESSION_KEY);
            if (raw) savedSession = JSON.parse(raw);
          } catch (e) {}

          if (savedSession && savedSession.code && (!sala || sala === savedSession.code)) {
            joinRoomAsPlayer(savedSession.code, savedSession.name, savedSession);
            return;
          }
          if (sala && /^\d{4}(\d{2})?$/.test(sala)) {
            joinCodeInput.value = sala;
            try {
              joinNameInput.value = localStorage.getItem("bingo_player_name") || "";
              const savedAv = localStorage.getItem(AVATAR_KEY);
              if (savedAv && VALID_AVATARS.indexOf(savedAv) !== -1) playerAvatar = savedAv;
            } catch (e) {}
            Array.from(avatarPicker.querySelectorAll("button")).forEach(function (b) {
              b.classList.toggle("selected", b.getAttribute("data-avatar") === playerAvatar);
            });
            roomStartArea.style.display = "none";
            roomActiveArea.style.display = "none";
            roomJoinForm.style.display = "block";
            roomModal.classList.add("show");
          }
        } catch (err) {}
      })();

      // ===== Cookie Notice & Legal Modal =====
      const COOKIE_KEY = "bingo_cookie_notice_v1";
      const cookieBanner = document.getElementById("cookieBanner");
      const cookieAcceptBtn = document.getElementById("cookieAcceptBtn");
      const cookieMoreBtn = document.getElementById("cookieMoreBtn");
      const legalBtn = document.getElementById("legalBtn");
      const legalModal = document.getElementById("legalModal");
      const closeLegalModalBtn = document.getElementById("closeLegalModalBtn");
      const reopenCookieBannerBtn = document.getElementById("reopenCookieBannerBtn");
      const legalTabs = document.getElementById("legalTabs");

      function showLegalTab(tabName) {
        Array.from(legalTabs.querySelectorAll("button")).forEach(function (b) {
          b.classList.toggle("active", b.getAttribute("data-legal-tab") === tabName);
        });
        ["aviso", "privacidad", "cookies"].forEach(function (name) {
          const pane = document.getElementById("pane-" + name);
          if (pane) pane.classList.toggle("active", name === tabName);
        });
      }

      function saveCookieChoice(choice) {
        try { localStorage.setItem(COOKIE_KEY, choice); } catch (e) {}
        cookieBanner.classList.remove("show");
      }

      cookieAcceptBtn.addEventListener("click", function () { saveCookieChoice("acknowledged"); });
      cookieMoreBtn.addEventListener("click", function () {
        showLegalTab("cookies");
        legalModal.classList.add("show");
      });
      legalBtn.addEventListener("click", function () {
        showLegalTab("aviso");
        legalModal.classList.add("show");
      });
      closeLegalModalBtn.addEventListener("click", function () { legalModal.classList.remove("show"); });
      legalModal.addEventListener("click", function (e) { if (e.target === legalModal) legalModal.classList.remove("show"); });
      reopenCookieBannerBtn.addEventListener("click", function () {
        legalModal.classList.remove("show");
        cookieBanner.classList.add("show");
      });
      Array.from(legalTabs.querySelectorAll("button")).forEach(function (btn) {
        btn.addEventListener("click", function () {
          showLegalTab(btn.getAttribute("data-legal-tab"));
        });
      });

      (function initCookieBanner() {
        try {
          if (!localStorage.getItem(COOKIE_KEY)) {
            cookieBanner.classList.add("show");
          }
        } catch (e) {
          cookieBanner.classList.add("show");
        }
      })();

      // Optional bridge for Samsung Tizen TV remote control (tizen-tv.js)
      window.__bingoTV = {
        draw: function () { ensureAudio(); requestWakeLock(); drawBall(); },
        toggleAuto: function () { ensureAudio(); requestWakeLock(); toggleAuto(); },
        repeat: repeatLastBall,
        undo: undoBall,
        celebrateLine: function () { ensureAudio(); triggerCelebration("line"); },
        celebrateBingo: function () { ensureAudio(); triggerCelebration("bingo"); },
        openRoom: function () {
          roomJoinForm.style.display = "none";
          roomStartArea.style.display = hostRoomCode ? "none" : "flex";
          roomActiveArea.style.display = hostRoomCode ? "block" : "none";
          roomModal.classList.add("show");
          if (!hostRoomCode) startHostRoom();
        },
        closeTopModal: function () {
          if (celebrationOverlay.classList.contains("show")) { celebrationOverlay.classList.remove("show"); return true; }
          if (settingsModal.classList.contains("show")) { settingsModal.classList.remove("show"); return true; }
          if (resetModal.classList.contains("show")) { resetModal.classList.remove("show"); return true; }
          if (roomModal.classList.contains("show")) { roomModal.classList.remove("show"); return true; }
          if (cardModal.classList.contains("show")) { cardModal.classList.remove("show"); return true; }
          if (legalModal.classList.contains("show")) { legalModal.classList.remove("show"); return true; }
          if (checkerModal.classList.contains("show")) { checkerModal.classList.remove("show"); return true; }
          if (statsModal.classList.contains("show")) { statsModal.classList.remove("show"); return true; }
          return false;
        },
        showToast: showToast
      };

      // Register PWA Service Worker (only on HTTPS or localhost)
      if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
        window.addEventListener("load", function () {
          navigator.serviceWorker.register("sw.js").catch(function () {});
        });
      }

      // Init
      loadState();
      loadNightStats();
      applyTheme(state.theme);
      populateVoices();
      resizeConfetti();
      requestWakeLock();
    })();
