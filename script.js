const START_DATE_ISO = '2026-11-28';
const CALC_BASE_DATE_ISO = '2026-11-30';
const TARGET_END_DATE_ISO = '2027-02-27';
const XP_PER_LESSON = 10;
const SIMULADO_EVERY_N_DAYS = 7;
const STORAGE_KEY = 'pm_estudos_completo_v9';

const CHARGE_CONFIGS = {
  '09:00': {
    icon: '🚨',
    title: 'COBRANÇA DAS 09H • HORA DE ASSISTIR AULA!',
    badge: 'Chamada 09:00',
    message: 'As aulas começam às 09h00! Abra a matéria, assista a aula do curso, faça 15 perguntas + TAF e marque aqui.',
    quotes: [
      '"JÁ DEU 09H! PARA DE ENROLAR E VAI ASSISTIR AULA AGORA!"',
      '"09H NA CONTA! QUEM QUER FARDA NÃO ESPERA VONTADE, TIQUE SUA MISSÃO."'
    ]
  },
  '17:00': {
    icon: '⏰',
    title: 'COBRANÇA DAS 17H • NÃO DEIXE ACUMULAR!',
    badge: 'Chamada 17:00',
    message: 'Já são 17h! Garanta a aula do curso, responda as 15 perguntas e cumpra o TAF de hoje.',
    quotes: [
      '"17H NA TELA! SE AINDA NÃO FEZ A MISSÃO DE HOJE, VAI ACUMULAR!"',
      '"JÁ SÃO 17H! BATE A META E MARQUE O XP."'
    ]
  },
  '21:00': {
    icon: '🛑',
    title: 'HORA LIMITE 21H • ÚLTIMA CHAMADA DO DIA!',
    badge: 'Limite 21:00',
    message: 'Hora limite das 21h00! Feche a aula do curso, as 15 perguntas e o TAF antes de encerrar o dia.',
    quotes: [
      '"HORA LIMITE 21H! ÚLTIMA CHANCE DO DIA PRA TIQUEAR A MISSÃO!"',
      '"21H • HORA LIMITE! FOCO TOTAL E DEVER CUMPRIDO."'
    ]
  }
};

const TAF_PLANS = [
  {
    resumo: 'TAF: 20 min de corrida leve/moderada + 3x20 abdominais remador + 3x10 flexões de braço.',
    detalhes: 'Aqueça 5 min caminhando, faça 20 min de trote constante, depois 3x20 abdominais e 3x10 flexões.'
  },
  {
    resumo: 'TAF: Tiros de velocidade (6x50m) + 3x25 abdominais supra + 30s de prancha.',
    detalhes: 'Faça 6 tiros curtos de 50m com 1 min de pausa, 3x25 abdominais supra e 30s de prancha abdominal.'
  },
  {
    resumo: 'TAF: Corrida contínua 25 min + 4x15 abdominais infra + 3x8 flexões de braço.',
    detalhes: 'Mantenha ritmo estável por 25 min na corrida, 4x15 abdominais infra e 3x8 flexões.'
  },
  {
    resumo: 'TAF: Barra/remada (3x até a falha) + 3x20 agachamentos + 15 min corrida.',
    detalhes: 'Faça 3 séries de barra ou remada na mesa/fita, 3x20 agachamentos e 15 min de corrida.'
  },
  {
    resumo: 'TAF: Corrida de 12 minutos + alongamento geral de 8 min.',
    detalhes: 'Aqueça 5 min, corra 12 min marcando ritmo/distância, caminhe 3 min e alongue o corpo todo.'
  }
];

function getTafPlanForLesson(subjectKey, index) {
  return TAF_PLANS[(subjectKey.charCodeAt(0) + index) % TAF_PLANS.length];
}

function buildLessonsList(subjectLabel, total) {
  return Array.from({ length: total }, (_, i) => {
    const num = String(i + 1).padStart(2, '0');
    const posInCycle = (i % 3) + 1;
    const role = posInCycle === 1 ? 'Teórica' : `Fixação (${posInCycle - 1}/2)`;
    return { code: `Aula ${num}`, subjectLabel, role };
  });
}

const SUBJECTS_CONFIG = [
  { key: 'portugues', name: 'Língua Portuguesa', icon: '📘', color: 'bg-blue-600', lessons: buildLessonsList('Língua Portuguesa', 23) },
  { key: 'matematica', name: 'Matemática / RLM', icon: '📐', color: 'bg-indigo-600', lessons: buildLessonsList('Matemática / RLM', 30) },
  { key: 'direito', name: 'Noções de Direito', icon: '⚖️', color: 'bg-amber-500', lessons: buildLessonsList('Noções de Direito', 20) },
  { key: 'atualidades', name: 'História, Geo & Atualidades', icon: '🌍', color: 'bg-teal-600', lessons: buildLessonsList('História, Geo & Atualidades', 15) },
  { key: 'informatica', name: 'Noções de Informática', icon: '💻', color: 'bg-cyan-600', lessons: buildLessonsList('Noções de Informática', 12) },
  { key: 'redacao', name: 'Redação', icon: '✍️', color: 'bg-rose-600', lessons: buildLessonsList('Redação', 10) },
  { key: 'taf', name: 'Treino Físico (TAF)', icon: '🏃', color: 'bg-emerald-600', lessons: buildLessonsList('Treino Físico (TAF)', 10) }
];

const PM_ESSAY_TOPICS = [
  'O papel da Polícia Militar na prevenção da violência urbana e promoção da cidadania',
  'Os desafios da segurança pública no combate ao crime organizado nas grandes cidades',
  'A importância do policiamento comunitário para o fortalecimento da confiança entre polícia e sociedade',
  'O impacto das redes sociais na disseminação de notícias falsas e a segurança pública',
  'Violência doméstica contra a mulher: avanços legais e desafios na proteção às vítimas',
  'O papel da educação e da inclusão social na prevenção da criminalidade juvenil'
];

function parseISO(isoStr) {
  const [y, m, d] = isoStr.split('-').map(Number);
  return new Date(y, m - 1, d, 12, 0, 0);
}
function formatBR(isoStr) {
  const [y, m, d] = isoStr.split('-');
  return `${d}/${m}/${y}`;
}
function getTodayBR() {
  const now = new Date();
  return `${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}/${now.getFullYear()}`;
}
function getRealTodayISO() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}
function getDaysUntilTarget(fromISO = CALC_BASE_DATE_ISO, toISO = TARGET_END_DATE_ISO) {
  return Math.max(0, Math.round((parseISO(toISO) - parseISO(fromISO)) / 86400000) + 1);
}
function getElapsedDaysFromStart(startISO = START_DATE_ISO, currentISO = getRealTodayISO()) {
  return Math.max(0, Math.round((parseISO(currentISO) - parseISO(startISO)) / 86400000));
}

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        startedAt: parsed.startedAt || START_DATE_ISO,
        activeSubjectKey: parsed.activeSubjectKey || 'portugues',
        completedLessons: parsed.completedLessons || {},
        missionSteps: parsed.missionSteps || {},
        subjectNotes: parsed.subjectNotes || {},
        essayHistory: parsed.essayHistory || [],
        simuladoHistory: parsed.simuladoHistory || [],
        customApiKey: parsed.customApiKey || '',
        notifiedSlots: parsed.notifiedSlots || {}
      };
    }
  } catch (e) {}
  return {
    startedAt: START_DATE_ISO,
    activeSubjectKey: 'portugues',
    completedLessons: {},
    missionSteps: {},
    subjectNotes: {},
    essayHistory: [],
    simuladoHistory: [],
    customApiKey: '',
    notifiedSlots: {}
  };
}

function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(appState)); } catch (e) {}
}

let appState = loadState();
let uploadedEssayImage = null;
let currentSimuladoQuestions = [];

function getApiKey() {
  return (appState.customApiKey && appState.customApiKey.trim()) || '';
}
function saveApiKey() {
  appState.customApiKey = document.getElementById('api-key-input').value.trim();
  saveState();
  const status = document.getElementById('api-key-status');
  status.classList.remove('hidden');
  setTimeout(() => status.classList.add('hidden'), 2500);
}

function emitAlertSoundAndVibrate(slotKey) {
  try {
    if (navigator.vibrate) {
      navigator.vibrate(slotKey === '21:00' ? [300, 120, 300] : [250, 120, 250]);
    }
  } catch (e) {}
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(slotKey === '21:00' ? 880 : 660, now);
    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.26);
  } catch (e) {}
}

function enableAlertsAndSound() {
  emitAlertSoundAndVibrate('09:00');
  if (!('Notification' in window)) return;
  Notification.requestPermission().then(() => updateAlertsButton());
}

function updateAlertsButton() {
  const btn = document.getElementById('btn-enable-alerts');
  if (btn && 'Notification' in window && Notification.permission === 'granted') {
    btn.textContent = '🔔 09h/17h/21h Ativos';
  }
}

function getBannerSlotForCurrentHour(hour) {
  if (hour >= 21) return '21:00';
  if (hour >= 17) return '17:00';
  if (hour >= 9) return '09:00';
  return null;
}

function triggerScheduleCharge(slotKey = '09:00', forceBanner = false) {
  const cfg = CHARGE_CONFIGS[slotKey] || CHARGE_CONFIGS['09:00'];
  const stats = evaluateProgress();
  const quote = cfg.quotes[stats.totalDone % cfg.quotes.length];
  const banner = document.getElementById('schedule-charge-alert');
  if (banner) {
    document.getElementById('charge-alert-icon').textContent = cfg.icon;
    document.getElementById('charge-alert-title').textContent = cfg.title;
    document.getElementById('charge-alert-badge').textContent = cfg.badge;
    document.getElementById('charge-alert-message').textContent = `${cfg.message} (${stats.totalDone}/${stats.totalAvailable} missões)`;
    document.getElementById('charge-alert-quote').textContent = quote;
    banner.classList.remove('hidden');
    if (forceBanner) banner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
  emitAlertSoundAndVibrate(slotKey);
  showToast(`${cfg.icon} ${cfg.badge}`, 'Alerta emitido!');
}

function checkScheduleAlerts() {
  const now = new Date();
  const bannerSlot = getBannerSlotForCurrentHour(now.getHours());
  const banner = document.getElementById('schedule-charge-alert');
  const stats = evaluateProgress();
  if (!bannerSlot) {
    if (banner) banner.classList.add('hidden');
  } else if (banner) {
    const cfg = CHARGE_CONFIGS[bannerSlot];
    document.getElementById('charge-alert-icon').textContent = cfg.icon;
    document.getElementById('charge-alert-title').textContent = cfg.title;
    document.getElementById('charge-alert-badge').textContent = cfg.badge;
    document.getElementById('charge-alert-message').textContent = `${cfg.message} (${stats.totalDone}/${stats.totalAvailable} missões)`;
    document.getElementById('charge-alert-quote').textContent = cfg.quotes[stats.totalDone % cfg.quotes.length];
    banner.classList.remove('hidden');
  }
}

function evaluateProgress() {
  let totalDone = 0;
  let totalAvailable = 0;
  const perSubject = {};
  SUBJECTS_CONFIG.forEach(subj => {
    const done = subj.lessons.filter((_, idx) => !!appState.completedLessons[`${subj.key}-aula-${idx + 1}`]).length;
    const total = subj.lessons.length;
    perSubject[subj.key] = { done, total };
    totalDone += done;
    totalAvailable += total;
  });
  const elapsedDays = getElapsedDaysFromStart(appState.startedAt, getRealTodayISO());
  const dayInCycle = (elapsedDays % SIMULADO_EVERY_N_DAYS) + 1;
  const simuladoDueToday = elapsedDays > 0 && elapsedDays % SIMULADO_EVERY_N_DAYS === 0;
  const daysUntilNextSimulado = simuladoDueToday ? 0 : SIMULADO_EVERY_N_DAYS - (elapsedDays % SIMULADO_EVERY_N_DAYS);
  const xp = totalDone * XP_PER_LESSON;
  const daysWindow = getDaysUntilTarget(CALC_BASE_DATE_ISO, TARGET_END_DATE_ISO);
  const remainingLessons = Math.max(0, totalAvailable - totalDone);
  const recommendedPerDay = daysWindow > 0 ? (remainingLessons / daysWindow).toFixed(1) : remainingLessons;
  return { totalDone, totalAvailable, perSubject, xp, elapsedDays, dayInCycle, simuladoDueToday, daysUntilNextSimulado, daysWindow, recommendedPerDay };
}

function ensureMissionSteps(lessonId) {
  if (!appState.missionSteps) appState.missionSteps = {};
  const doneAll = !!appState.completedLessons[lessonId];
  if (!appState.missionSteps[lessonId]) {
    appState.missionSteps[lessonId] = { aula: doneAll, perguntas15: doneAll, taf: doneAll };
  }
  return appState.missionSteps[lessonId];
}

function renderApp() {
  const stats = evaluateProgress();
  document.getElementById('header-start-date').textContent = formatBR(appState.startedAt);
  document.getElementById('total-lessons-done-big').textContent = `${stats.totalDone} / ${stats.totalAvailable}`;
  document.getElementById('lessons-window-summary').textContent = `missões feitas • ${stats.daysWindow} dias • ~${stats.recommendedPerDay}/dia`;
  document.getElementById('total-xp').textContent = stats.xp;
  document.getElementById('simulados-completed-count').textContent = appState.simuladoHistory.length;

  let rank = 'Recruta', badge = '🎖️';
  if (stats.xp >= 800) { rank = 'Tenente'; badge = '🌟'; }
  else if (stats.xp >= 500) { rank = 'Sargento'; badge = '⭐'; }
  else if (stats.xp >= 250) { rank = 'Cabo'; badge = '🛡️'; }
  else if (stats.xp >= 100) { rank = 'Soldado'; badge = '⚔️'; }
  document.getElementById('rank-name').textContent = rank;
  document.getElementById('rank-badge').textContent = badge;

  document.getElementById('cycle-progress-label').textContent = `Dia ${stats.dayInCycle}/7`;
  document.getElementById('simulado-cycle-bar').style.width = `${Math.round((stats.dayInCycle / 7) * 100)}%`;

  const cycleText = document.getElementById('simulado-cycle-text');
  const simInfo = document.getElementById('simulado-schedule-info');
  if (stats.simuladoDueToday) {
    cycleText.textContent = `🎯 HOJE É DIA DE SIMULADO PM! Ciclo de 7 dias completo.`;
    if (simInfo) simInfo.textContent = 'Hoje completou o ciclo de 7 dias! Gere seu Simulado PM.';
  } else {
    const plural = stats.daysUntilNextSimulado === 1 ? 'dia' : 'dias';
    cycleText.textContent = `Próximo Simulado PM em ${stats.daysUntilNextSimulado} ${plural} (ciclo a cada 7 dias).`;
    if (simInfo) simInfo.textContent = `O Simulado PM dispara a cada 7 dias (próximo em ${stats.daysUntilNextSimulado} ${plural}).`;
  }

  const essaysCount = appState.essayHistory.length;
  document.getElementById('weekly-essay-status-text').textContent =
    `✍️ Redação semanal: 1x na semana • ${essaysCount} ${essaysCount === 1 ? 'redação avaliada' : 'redações avaliadas'}.`;

  renderSubjectTabs(stats.perSubject);
  renderActiveSubjectLessons(stats.perSubject);
  renderSubjectsProgressGrid(stats.perSubject, stats.totalDone, stats.totalAvailable);
  renderEssayHistory();
  renderSimuladoHistory();
  checkScheduleAlerts();
}

function renderSubjectTabs(perSubject) {
  const bar = document.getElementById('subject-tabs-bar');
  bar.innerHTML = SUBJECTS_CONFIG.map(subj => {
    const isActive = subj.key === appState.activeSubjectKey;
    const { done, total } = perSubject[subj.key];
    return `
      <button type="button" onclick="selectSubject('${subj.key}')" class="subject-pill-btn ${isActive ? 'is-active' : ''}">
        <span class="truncate">${subj.icon} ${subj.name}</span>
        <span class="px-1.5 py-0.5 rounded-md text-[10px] shrink-0 ${isActive ? 'bg-slate-700 text-emerald-300' : 'bg-white text-slate-700 border border-slate-200'}">${done}/${total}</span>
      </button>
    `;
  }).join('');
}

function renderActiveSubjectLessons(perSubject) {
  const subj = SUBJECTS_CONFIG.find(s => s.key === appState.activeSubjectKey) || SUBJECTS_CONFIG[0];
  const { done, total } = perSubject[subj.key];
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  document.getElementById('active-subject-title').textContent = `${subj.icon} ${subj.name}`;
  document.getElementById('active-subject-counter').textContent = `${done} / ${total} missões`;
  document.getElementById('active-subject-percent').textContent = `${pct}%`;

  const bar = document.getElementById('active-subject-bar');
  bar.className = `h-full ${subj.color} rounded-full transition-all duration-300`;
  bar.style.width = `${pct}%`;

  const list = document.getElementById('subject-lessons-list');
  list.innerHTML = subj.lessons.map((lessonObj, idx) => {
    const lessonId = `${subj.key}-aula-${idx + 1}`;
    const isChecked = !!appState.completedLessons[lessonId];
    const taf = getTafPlanForLesson(subj.key, idx);
    const steps = ensureMissionSteps(lessonId);
    const doneStepsCount = [steps.aula, steps.perguntas15, steps.taf].filter(Boolean).length;

    return `
      <div
        onclick="openMissionModal('${subj.key}', ${idx})"
        role="button"
        tabindex="0"
        onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openMissionModal('${subj.key}', ${idx});}"
        class="mission-card-clickable p-4 rounded-xl border transition-all ${isChecked ? 'bg-emerald-50/70 border-emerald-200' : 'bg-slate-50 border-slate-200'}"
      >
        <div class="flex items-start gap-3.5">
          <input
            type="checkbox"
            id="${lessonId}"
            ${isChecked ? 'checked' : ''}
            onclick="event.stopPropagation()"
            onchange="toggleLesson('${lessonId}', this.checked)"
            class="mt-1 w-5 h-5 rounded-md border-slate-300 text-slate-900 cursor-pointer shrink-0"
          />
          <div class="flex-1 min-w-0 space-y-2">
            <div class="flex items-start justify-between gap-2">
              <div>
                <span class="text-sm font-black ${isChecked ? 'line-through text-slate-400' : 'text-slate-900'}">
                  ${lessonObj.subjectLabel} • ${lessonObj.code}
                </span>
                <span class="ml-1.5 text-[11px] font-bold px-2 py-0.5 rounded-md bg-slate-200/80 text-slate-700">
                  ${lessonObj.role}
                </span>
              </div>
              <span class="text-xs font-extrabold px-2.5 py-1 rounded-lg shrink-0 ${isChecked ? 'bg-emerald-100 text-emerald-800' : 'bg-white border border-slate-200 text-slate-600'}">
                ${isChecked ? '+10 XP ✓' : `${doneStepsCount}/3 • +10 XP`}
              </span>
            </div>

            <div class="flex flex-wrap gap-1.5" onclick="event.stopPropagation()">
              <button type="button" onclick="toggleMissionStep('${subj.key}', ${idx}, 'aula', false)" class="px-2.5 py-1 rounded-lg text-xs font-bold border ${steps.aula ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-slate-300 text-slate-700'}">
                ${steps.aula ? '✓ Aula do curso' : '☐ Aula do curso'}
              </button>
              <button type="button" onclick="toggleMissionStep('${subj.key}', ${idx}, 'perguntas15', false)" class="px-2.5 py-1 rounded-lg text-xs font-bold border ${steps.perguntas15 ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-slate-300 text-slate-700'}">
                ${steps.perguntas15 ? '✓ 15 perguntas' : '☐ 15 perguntas'}
              </button>
              <button type="button" onclick="toggleMissionStep('${subj.key}', ${idx}, 'taf', false)" class="px-2.5 py-1 rounded-lg text-xs font-bold border ${steps.taf ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-slate-300 text-slate-700'}">
                ${steps.taf ? '✓ TAF' : '☐ TAF'}
              </button>
            </div>

            <p class="text-xs text-slate-600 bg-white/90 border border-slate-200/80 rounded-lg p-2.5 leading-relaxed">
              🏃 <strong>${taf.resumo}</strong> — ${taf.detalhes}
            </p>
          </div>
        </div>
      </div>
    `;
  }).join('');

  document.getElementById('subject-notes-input').value = appState.subjectNotes[subj.key] || '';
}

function openMissionModal(subjectKey, index) {
  const subj = SUBJECTS_CONFIG.find(s => s.key === subjectKey) || SUBJECTS_CONFIG[0];
  const lessonObj = subj.lessons[index];
  const lessonId = `${subj.key}-aula-${index + 1}`;
  const taf = getTafPlanForLesson(subj.key, index);
  const steps = ensureMissionSteps(lessonId);
  const isCompleted = !!appState.completedLessons[lessonId];

  document.getElementById('mission-modal-content').innerHTML = `
    <div class="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
      <div>
        <span class="text-xs font-extrabold uppercase tracking-wider text-indigo-700">${subj.icon} ${lessonObj.subjectLabel}</span>
        <h3 class="text-base sm:text-lg font-black text-slate-900 mt-0.5">${lessonObj.code} • ${lessonObj.role}</h3>
      </div>
      <button type="button" onclick="closeMissionModal()" class="text-xs font-bold text-slate-500 hover:text-slate-900 px-2.5 py-1 rounded-lg bg-slate-100">Fechar</button>
    </div>

    <div class="space-y-2.5">
      <button type="button" onclick="toggleMissionStep('${subjectKey}', ${index}, 'aula', true)" class="w-full p-3.5 rounded-xl border text-left flex items-center justify-between gap-3 ${steps.aula ? 'bg-emerald-50 border-emerald-300' : 'bg-slate-50 border-slate-200'}">
        <div>
          <span class="block text-xs sm:text-sm font-black">${lessonObj.subjectLabel} • Aula do curso</span>
          <span class="block text-xs text-slate-600">Etapa: ${lessonObj.role}</span>
        </div>
        <span class="text-xs font-extrabold px-2.5 py-1 rounded-lg ${steps.aula ? 'bg-emerald-600 text-white' : 'bg-white border border-slate-300'}">${steps.aula ? 'Feito ✓' : 'Ticar'}</span>
      </button>

      <button type="button" onclick="toggleMissionStep('${subjectKey}', ${index}, 'perguntas15', true)" class="w-full p-3.5 rounded-xl border text-left flex items-center justify-between gap-3 ${steps.perguntas15 ? 'bg-emerald-50 border-emerald-300' : 'bg-slate-50 border-slate-200'}">
        <div>
          <span class="block text-xs sm:text-sm font-black">${lessonObj.subjectLabel} • 15 perguntas</span>
          <span class="block text-xs text-slate-600">Resolver 15 questões da aula</span>
        </div>
        <span class="text-xs font-extrabold px-2.5 py-1 rounded-lg ${steps.perguntas15 ? 'bg-emerald-600 text-white' : 'bg-white border border-slate-300'}">${steps.perguntas15 ? 'Feito ✓' : 'Ticar'}</span>
      </button>

      <button type="button" onclick="toggleMissionStep('${subjectKey}', ${index}, 'taf', true)" class="w-full p-3.5 rounded-xl border text-left flex items-start justify-between gap-3 ${steps.taf ? 'bg-emerald-50 border-emerald-300' : 'bg-slate-50 border-slate-200'}">
        <div class="space-y-1">
          <span class="block text-xs sm:text-sm font-black">${lessonObj.subjectLabel} • ${taf.resumo}</span>
          <span class="block text-xs text-slate-600 leading-relaxed">🏃 ${taf.detalhes}</span>
        </div>
        <span class="text-xs font-extrabold px-2.5 py-1 rounded-lg shrink-0 ${steps.taf ? 'bg-emerald-600 text-white' : 'bg-white border border-slate-300'}">${steps.taf ? 'Feito ✓' : 'Ticar'}</span>
      </button>
    </div>

    <div class="pt-2 border-t border-slate-100 flex flex-wrap gap-2">
      <button type="button" onclick="setWholeMissionCompleted('${lessonId}', ${!isCompleted}, '${subjectKey}', ${index})" class="flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-extrabold ${isCompleted ? 'bg-slate-200 text-slate-800' : 'bg-emerald-600 text-white'}">
        ${isCompleted ? 'Desmarcar Aula (+10 XP)' : 'Concluir Aula Completa (+10 XP)'}
      </button>
      <button type="button" onclick="closeMissionModal(); switchTab('simulado');" class="py-2.5 px-4 rounded-xl bg-purple-600 text-white text-xs sm:text-sm font-extrabold">
        Simulado PM
      </button>
    </div>
  `;
  document.getElementById('mission-modal').classList.remove('hidden');
}

function closeMissionModal(event) {
  if (event && event.target && event.target.id !== 'mission-modal') return;
  document.getElementById('mission-modal').classList.add('hidden');
}

function toggleMissionStep(subjectKey, index, stepKey, reopenModal = false) {
  const subj = SUBJECTS_CONFIG.find(s => s.key === subjectKey) || SUBJECTS_CONFIG[0];
  const lessonId = `${subj.key}-aula-${index + 1}`;
  const steps = ensureMissionSteps(lessonId);
  steps[stepKey] = !steps[stepKey];

  const allDone = steps.aula && steps.perguntas15 && steps.taf;
  if (allDone && !appState.completedLessons[lessonId]) {
    appState.completedLessons[lessonId] = true
