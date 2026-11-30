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
    `✍️ Redação semanal: 1x na semana • ${essaysCount} ${essaysCount === 1 ? 'redação avaliada' : 'redações avaliadas'}.`;

  renderSubjectTabs(stats.perSubject);
  renderActiveSubjectLessons(stats.perSubject);
  renderSubjectsProgressGrid(stats.perSubject, stats.totalDone, stats.totalAvailable);
  renderEssayHistory();
  renderSimuladoHistory();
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
    appState.completedLessons[lessonId] = true;
    showToast('+10 XP', '3 missões concluídas!');
  } else if (!allDone && appState.completedLessons[lessonId]) {
    delete appState.completedLessons[lessonId];
  }
  saveState();
  renderApp();
  if (reopenModal) openMissionModal(subjectKey, index);
}

function setWholeMissionCompleted(lessonId, complete, subjectKey, index) {
  const steps = ensureMissionSteps(lessonId);
  steps.aula = complete;
  steps.perguntas15 = complete;
  steps.taf = complete;
  if (complete) {
    appState.completedLessons[lessonId] = true;
    showToast('+10 XP', 'Aula concluída!');
  } else {
    delete appState.completedLessons[lessonId];
  }
  saveState();
  renderApp();
  openMissionModal(subjectKey, index);
}

function renderSubjectsProgressGrid(perSubject, totalDoneAll, totalAvailableAll) {
  document.getElementById('subjects-progress-grid').innerHTML = SUBJECTS_CONFIG.map(subj => {
    const { done, total } = perSubject[subj.key];
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    return `
      <button type="button" onclick="selectSubject('${subj.key}')" class="p-3.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200/90 space-y-2 text-left transition-all">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2 min-w-0">
            <span class="text-base">${subj.icon}</span>
            <span class="text-xs sm:text-sm font-bold text-slate-800 truncate">${subj.name}</span>
          </div>
          <span class="text-xs font-extrabold text-slate-900 shrink-0">${done}/${total}</span>
        </div>
        <div class="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
          <div class="h-full ${subj.color} rounded-full transition-all duration-300" style="width: ${pct}%"></div>
        </div>
      </button>
    `;
  }).join('');
  document.getElementById('overall-lessons-badge').textContent = `${totalDoneAll} / ${totalAvailableAll} missões totais`;
}

function selectSubject(key) {
  appState.activeSubjectKey = key;
  saveState();
  renderApp();
}

function toggleLesson(lessonId, isChecked) {
  const steps = ensureMissionSteps(lessonId);
  steps.aula = isChecked;
  steps.perguntas15 = isChecked;
  steps.taf = isChecked;
  if (isChecked) {
    appState.completedLessons[lessonId] = true;
    showToast('+10 XP', 'Missão concluída!');
  } else {
    delete appState.completedLessons[lessonId];
  }
  saveState();
  renderApp();
}

let noteTimeout;
function saveSubjectNote() {
  appState.subjectNotes[appState.activeSubjectKey] = document.getElementById('subject-notes-input').value;
  saveState();
  const badge = document.getElementById('notes-saved-badge');
  badge.classList.remove('opacity-0');
  clearTimeout(noteTimeout);
  noteTimeout = setTimeout(() => badge.classList.add('opacity-0'), 1500);
}

async function generateSimulado() {
  const errBox = document.getElementById('simulado-error');
  errBox.classList.add('hidden');
  const apiKey = getApiKey();
  if (!apiKey) {
    errBox.textContent = '⚠️ Configure sua Chave API Gemini em "📲 App / IA".';
    errBox.classList.remove('hidden');
    return;
  }
  const count = parseInt(document.getElementById('simulado-q-count').value, 10) || 10;
  const btn = document.getElementById('btn-generate-simulado');
  btn.disabled = true;
  btn.textContent = 'Gerando simulado...';
  document.getElementById('simulado-quiz-container').classList.add('hidden');
  document.getElementById('simulado-result-box').classList.add('hidden');

  const prompt = `Banca PM (estilo VUNESP). Gere ${count} questões de múltipla escolha (5 alternativas A-E) sobre Português, Matemática, RLM, Direito Constitucional, Direito Administrativo, Direito Penal, Processo Penal, Direitos Humanos, História, Geografia, Atualidades e Informática.`;
  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: 'OBJECT',
            properties: {
              questoes: {
                type: 'ARRAY',
                items: {
                  type: 'OBJECT',
                  properties: {
                    numero: { type: 'INTEGER' },
                    materia: { type: 'STRING' },
                    enunciado: { type: 'STRING' },
                    alternativas: { type: 'ARRAY', items: { type: 'STRING' } },
                    corretaIndex: { type: 'INTEGER' },
                    explicacao: { type: 'STRING' }
                  },
                  required: ['numero', 'materia', 'enunciado', 'alternativas', 'corretaIndex', 'explicacao']
                }
              }
            },
            required: ['questoes']
          }
        }
      })
    });
    const json = await res.json();
    const parsed = JSON.parse(json?.candidates?.[0]?.content?.parts?.[0]?.text || '{}');
    currentSimuladoQuestions = parsed.questoes || [];
    renderSimuladoQuestions();
  } catch (e) {
    errBox.textContent = 'Erro ao gerar simulado. Confira sua chave de API.';
    errBox.classList.remove('hidden');
  } finally {
    btn.disabled = false;
    btn.textContent = '🎯 Gerar Novo Simulado PM';
  }
}

function renderSimuladoQuestions() {
  const letters = ['A', 'B', 'C', 'D', 'E'];
  document.getElementById('simulado-questions-list').innerHTML = currentSimuladoQuestions.map((q, qIdx) => `
    <div class="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-3">
      <div class="flex items-center justify-between gap-2">
        <span class="text-xs font-extrabold uppercase px-2.5 py-0.5 rounded-md bg-slate-900 text-white">Questão ${qIdx + 1}</span>
        <span class="text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-md">${q.materia}</span>
      </div>
      <p class="text-sm font-semibold text-slate-900">${q.enunciado}</p>
      <div class="space-y-2">
        ${q.alternativas.map((alt, aIdx) => `
          <label class="flex items-start gap-3 p-3 rounded-xl bg-white border border-slate-200 cursor-pointer">
            <input type="radio" name="sim-q-${qIdx}" value="${aIdx}" class="mt-0.5" />
            <span class="text-xs sm:text-sm text-slate-800"><strong>${letters[aIdx]})</strong> ${alt.replace(/^[A-E]\)\s*/i, '')}</span>
          </label>
        `).join('')}
      </div>
    </div>
  `).join('');
  document.getElementById('simulado-quiz-container').classList.remove('hidden');
}

function submitSimulado() {
  const errBox = document.getElementById('simulado-error');
  errBox.classList.add('hidden');
  const answers = [];
  for (let i = 0; i < currentSimuladoQuestions.length; i++) {
    const sel = document.querySelector(`input[name="sim-q-${i}"]:checked`);
    if (!sel) {
      errBox.textContent = `Responda a Questão ${i + 1} antes de finalizar.`;
      errBox.classList.remove('hidden');
      return;
    }
    answers.push(parseInt(sel.value, 10));
  }
  let correct = 0;
  const letters = ['A', 'B', 'C', 'D', 'E'];
  document.getElementById('simulado-review-list').innerHTML = currentSimuladoQuestions.map((q, idx) => {
    const ok = answers[idx] === q.corretaIndex;
    if (ok) correct++;
    return `
      <div class="p-4 rounded-xl border ${ok ? 'bg-emerald-50 border-emerald-200' : 'bg-rose-50 border-rose-200'} space-y-1">
        <div class="flex justify-between text-xs font-extrabold"><span>${ok ? '✅ Acertou' : '❌ Errou'} • Q${idx + 1} (${q.materia})</span><span>Sua: ${letters[answers[idx]]} | Gab: ${letters[q.corretaIndex]}</span></div>
        <p class="text-xs text-slate-700">${q.explicacao}</p>
      </div>
    `;
  }).join('');
  const score = Math.round((correct / currentSimuladoQuestions.length) * 100);
  document.getElementById('simulado-final-score').textContent = score;
  document.getElementById('simulado-verdict-title').textContent = score >= 60 ? 'BOM DESEMPENHO NO SIMULADO!' : 'REVISE E CONTINUE!';
  document.getElementById('simulado-instructor-feedback').textContent = `Você acertou ${correct} de ${currentSimuladoQuestions.length} questões.`;
  document.getElementById('simulado-tips-list').innerHTML = '<li>Reforce os tópicos que errou e mantenha o ciclo de 7 dias.</li>';
  appState.simuladoHistory.unshift({ date: getTodayBR(), score, correctCount: correct, total: currentSimuladoQuestions.length });
  saveState();
  renderSimuladoHistory();
  document.getElementById('simulado-quiz-container').classList.add('hidden');
  document.getElementById('simulado-result-box').classList.remove('hidden');
}

function renderSimuladoHistory() {
  const box = document.getElementById('simulado-history-box');
  if (!appState.simuladoHistory.length) { box.classList.add('hidden'); return; }
  box.classList.remove('hidden');
  document.getElementById('simulado-history-list').innerHTML = appState.simuladoHistory.slice(0, 6).map(item => `
    <div class="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs sm:text-sm">
      <span class="font-bold">Simulado (${item.correctCount}/${item.total}) • ${item.date}</span>
      <span class="font-extrabold px-2.5 py-1 rounded-lg bg-slate-900 text-white">${item.score}/100</span>
    </div>
  `).join('');
}

function populateEssayTopics() {
  const select = document.getElementById('essay-topic-select');
  PM_ESSAY_TOPICS.forEach(t => {
    const opt = document.createElement('option');
    opt.value = t;
    opt.textContent = t;
    select.appendChild(opt);
  });
}
function selectPresetTopic(val) { if (val) document.getElementById('essay-topic').value = val; }
function pickRandomTopic() {
  const t = PM_ESSAY_TOPICS[Math.floor(Math.random() * PM_ESSAY_TOPICS.length)];
  document.getElementById('essay-topic-select').value = t;
  document.getElementById('essay-topic').value = t;
}

function handleImageUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const maxDim = 1600;
      let w = img.width, h = img.height;
      if (w > h && w > maxDim) { h = Math.round(h * maxDim / w); w = maxDim; }
      else if (h > maxDim) { w = Math.round(w * maxDim / h); h = maxDim; }
      canvas.width = w; canvas.height = h;
      canvas.getContext('2d').drawImage(img, 0, 0, w, h);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
      uploadedEssayImage = { base64: dataUrl.split(',')[1], mimeType: 'image/jpeg', fileName: file.name };
      document.getElementById('photo-preview-img').src = dataUrl;
      document.getElementById('photo-file-name').textContent = file.name;
      document.getElementById('photo-upload-controls').classList.add('hidden');
      document.getElementById('photo-preview-container').classList.remove('hidden');
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

function clearUploadedImage() {
  uploadedEssayImage = null;
  document.getElementById('photo-preview-container').classList.add('hidden');
  document.getElementById('photo-upload-controls').classList.remove('hidden');
}

async function correctEssay() {
  const errEl = document.getElementById('essay-error');
  errEl.classList.add('hidden');
  const apiKey = getApiKey();
  if (!apiKey) {
    errEl.textContent = '⚠️ Configure sua Chave API Gemini em "📲 App / IA".';
    errEl.classList.remove('hidden');
    return;
  }
  const topic = document.getElementById('essay-topic').value.trim();
  const text = document.getElementById('essay-text').value.trim();
  if (!uploadedEssayImage && (!text || text.length < 30)) {
    errEl.textContent = 'Envie uma foto da redação ou digite um texto.';
    errEl.classList.remove('hidden');
    return;
  }
  const btn = document.getElementById('btn-correct-essay');
  btn.disabled = true;
  btn.textContent = 'Corrigindo...';
  const parts = [];
  if (uploadedEssayImage) parts.push({ inlineData: { mimeType: uploadedEssayImage.mimeType, data: uploadedEssayImage.base64 } });
  parts.push({ text: `Corretor de redação PM. Tema: ${topic || 'Livre'}. ${text ? 'Texto: ' + text : 'Transcreva a foto e avalie de 0 a 100.'}` });

  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts }],
        generationConfig: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: 'OBJECT',
            properties: {
              transcricao: { type: 'STRING' },
              notaFinal: { type: 'INTEGER' },
              resumoGeral: { type: 'STRING' },
              gramatica: { type: 'OBJECT', properties: { nota: { type: 'INTEGER' }, comentario: { type: 'STRING' } }, required: ['nota', 'comentario'] },
              estrutura: { type: 'OBJECT', properties: { nota: { type: 'INTEGER' }, comentario: { type: 'STRING' } }, required: ['nota', 'comentario'] },
              argumentacao: { type: 'OBJECT', properties: { nota: { type: 'INTEGER' }, comentario: { type: 'STRING' } }, required: ['nota', 'comentario'] },
              pontosFortes: { type: 'ARRAY', items: { type: 'STRING' } },
              ondeMelhorar: { type: 'ARRAY', items: { type: 'STRING' } }
            },
            required: ['notaFinal', 'resumoGeral', 'gramatica', 'estrutura', 'argumentacao', 'pontosFortes', 'ondeMelhorar']
          }
        }
      })
    });
    const json = await res.json();
    const data = JSON.parse(json?.candidates?.[0]?.content?.parts?.[0]?.text || '{}');
    document.getElementById('result-score').textContent = data.notaFinal || 0;
    document.getElementById('result-summary').textContent = data.resumoGeral || '';
    const tBox = document.getElementById('transcription-box');
    if (uploadedEssayImage && data.transcricao) {
      document.getElementById('result-transcription').textContent = data.transcricao;
      tBox.classList.remove('hidden');
    } else { tBox.classList.add('hidden'); }
    document.getElementById('score-gramatica').textContent = `${data.gramatica?.nota ?? 0}/30`;
    document.getElementById('comment-gramatica').textContent = data.gramatica?.comentario || '';
    document.getElementById('score-estrutura').textContent = `${data.estrutura?.nota ?? 0}/30`;
    document.getElementById('comment-estrutura').textContent = data.estrutura?.comentario || '';
    document.getElementById('score-argumentacao').textContent = `${data.argumentacao?.nota ?? 0}/40`;
    document.getElementById('comment-argumentacao').textContent = data.argumentacao?.comentario || '';
    document.getElementById('result-strengths').innerHTML = (data.pontosFortes || []).map(i => `<li>${i}</li>`).join('');
    document.getElementById('result-improvements').innerHTML = (data.ondeMelhorar || []).map(i => `<li>${i}</li>`).join('');
    appState.essayHistory.unshift({ date: getTodayBR(), topic: topic || 'Tema livre', score: data.notaFinal || 0 });
    saveState();
    renderEssayHistory();
    document.getElementById('essay-result').classList.remove('hidden');
  } catch (e) {
    errEl.textContent = 'Erro ao corrigir redação. Confira sua chave de API.';
    errEl.classList.remove('hidden');
  } finally {
    btn.disabled = false;
    btn.textContent = 'Corrigir Redação';
  }
}

function renderEssayHistory() {
  const box = document.getElementById('essay-history-box');
  if (!appState.essayHistory.length) { box.classList.add('hidden'); return; }
  box.classList.remove('hidden');
  document.getElementById('essay-history-list').innerHTML = appState.essayHistory.slice(0, 6).map(item => `
    <div class="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs sm:text-sm">
      <span class="font-bold truncate">${item.topic}</span>
      <span class="font-extrabold px-2.5 py-1 rounded-lg bg-slate-900 text-white shrink-0">${item.score}/100</span>
    </div>
  `).join('');
}

function switchTab(tab) {
  ['cronograma', 'simulado', 'redacao'].forEach(t => {
    document.getElementById(`section-${t}`).classList.toggle('hidden', t !== tab);
    document.getElementById(`tab-btn-${t}`).className = `flex-1 sm:flex-none px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${t === tab ? 'tab-active' : 'tab-inactive'}`;
  });
}

function openAppModal() {
  document.getElementById('api-key-input').value = appState.customApiKey || '';
  document.getElementById('app-modal').classList.remove('hidden');
}
function closeAppModal() { document.getElementById('app-modal').classList.add('hidden'); }

function exportBackupCode() {
  const code = btoa(unescape(encodeURIComponent(JSON.stringify(appState))));
  if (navigator.clipboard) navigator.clipboard.writeText(code).then(() => alert('Backup copiado!'));
  else prompt('Copie:', code);
}
function importBackupCode() {
  const code = prompt('Cole o código de backup:');
  if (!code) return;
  try {
    const parsed = JSON.parse(decodeURIComponent(escape(atob(code.trim()))));
    appState = { ...appState, ...parsed };
    saveState();
    closeAppModal();
    renderApp();
  } catch (e) { alert('Código inválido.'); }
}
function resetAllProgress() {
  if (!confirm('Zerar progresso?')) return;
  const keepKey = appState.customApiKey || '';
  localStorage.removeItem(STORAGE_KEY);
  appState = loadState();
  appState.customApiKey = keepKey;
  saveState();
  closeAppModal();
  renderApp();
}

let toastTimeout;
function showToast(badge, msg) {
  const toast = document.getElementById('xp-toast');
  document.getElementById('toast-badge').textContent = badge;
  document.getElementById('toast-msg').textContent = msg;
  toast.classList.remove('translate-y-20', 'opacity-0');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.add('translate-y-20', 'opacity-0'), 2200);
}

function initApp() {
  populateEssayTopics();
  renderApp();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
