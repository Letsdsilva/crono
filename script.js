const START_DATE_ISO = '2026-11-28';
const CALC_BASE_DATE_ISO = '2026-11-30';
const TARGET_END_DATE_ISO = '2027-02-27';
const XP_PER_LESSON = 10;
const SIMULADO_EVERY_N_DAYS = 7;
const STORAGE_KEY = 'pm_estudos_completo_v11';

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
  { key: 'matematica', name: 'Matemática', icon: '📐', color: 'bg-indigo-600', lessons: buildLessonsList('Matemática', 20) },
  { key: 'rlm', name: 'Raciocínio Lógico (RLM)', icon: '🧩', color: 'bg-violet-600', lessons: buildLessonsList('Raciocínio Lógico (RLM)', 15) },
  { key: 'dir_constitucional', name: 'Direito Constitucional', icon: '📜', color: 'bg-amber-600', lessons: buildLessonsList('Direito Constitucional', 15) },
  { key: 'dir_administrativo', name: 'Direito Administrativo', icon: '🏛️', color: 'bg-yellow-600', lessons: buildLessonsList('Direito Administrativo', 15) },
  { key: 'dir_penal', name: 'Direito Penal', icon: '⚖️', color: 'bg-orange-600', lessons: buildLessonsList('Direito Penal', 15) },
  { key: 'dir_processual_penal', name: 'Processo Penal', icon: '🔍', color: 'bg-amber-700', lessons: buildLessonsList('Processo Penal', 12) },
  { key: 'dir_humanos', name: 'Direitos Humanos', icon: '🤝', color: 'bg-sky-600', lessons: buildLessonsList('Direitos Humanos', 10) },
  { key: 'legislacao_pm', name: 'Legislação PM / Institucional', icon: '🎖️', color: 'bg-slate-800', lessons: buildLessonsList('Legislação PM / Institucional', 12) },
  { key: 'historia', name: 'História', icon: '🏛️', color: 'bg-emerald-700', lessons: buildLessonsList('História', 12) },
  { key: 'geografia', name: 'Geografia', icon: '🗺️', color: 'bg-teal-600', lessons: buildLessonsList('Geografia', 12) },
  { key: 'atualidades', name: 'Atualidades', icon: '📰', color: 'bg-cyan-700', lessons: buildLessonsList('Atualidades', 12) },
  { key: 'informatica', name: 'Noções de Informática', icon: '💻', color: 'bg-blue-700', lessons: buildLessonsList('Noções de Informática', 12) },
  { key: 'administracao_publica', name: 'Administração Pública', icon: '📊', color: 'bg-fuchsia-700', lessons: buildLessonsList('Administração Pública', 10) },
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
        customApiKey: parsed.customApiKey || ''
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
    customApiKey: ''
  };
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  } catch (e) {}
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
