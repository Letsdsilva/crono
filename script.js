const START_DATE_ISO = '2026-11-28';
const CALC_BASE_DATE_ISO = '2026-11-30';
const TARGET_END_DATE_ISO = '2027-02-27';
const XP_PER_LESSON = 10;
const SIMULADO_EVERY_N_DAYS = 7;
const STORAGE_KEY = 'pm_estudos_v12';

const TAF_PLANS = [
  { resumo: 'TAF: 20 min corrida leve/moderada + 3x20 remador + 3x10 flexões.', detalhes: 'Aqueça 5 min, corra 20 min no ritmo e faça abdominais e flexões.' },
  { resumo: 'TAF: 6 tiros de 50m + 3x25 abdominal supra + 30s prancha.', detalhes: 'Pausa de 1 min entre os tiros e mantenha o abdômen firme na prancha.' },
  { resumo: 'TAF: 25 min corrida contínua + 4x15 abdominal infra + 3x8 flexões.', detalhes: 'Ritmo constante por 25 min e séries controladas de abdômen e braço.' },
  { resumo: 'TAF: Barra/remada (3x falha) + 3x20 agachamentos + 15 min corrida.', detalhes: 'Postura firme no agachamento e trote leve de 15 min ao final.' },
  { resumo: 'TAF: Corrida de 12 minutos + alongamento geral de 8 min.', detalhes: 'Aqueça 5 min, corra 12 min marcando ritmo e alongue bem.' }
];

function getTafPlanForLesson(subjectKey, index) {
  return TAF_PLANS[(subjectKey.charCodeAt(0) + index) % TAF_PLANS.length];
}

function buildLessonsList(subjectLabel, total) {
  return Array.from({ length: total }, (_, i) => {
    const num = String(i + 1).padStart(2, '0');
    const pos = (i % 3) + 1;
    const role = pos === 1 ? 'Teórica' : `Fixação (${pos - 1}/2)`;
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
  { key: 'legislacao_pm', name: 'Legislação PM', icon: '🎖️', color: 'bg-slate-800', lessons: buildLessonsList('Legislação PM', 12) },
  { key: 'historia', name: 'História', icon: '🏛️', color: 'bg-emerald-700', lessons: buildLessonsList('História', 12) },
  { key: 'geografia', name: 'Geografia', icon: '🗺️', color: 'bg-teal-600', lessons: buildLessonsList('Geografia', 12) },
  { key: 'atualidades', name: 'Atualidades', icon: '📰', color: 'bg-cyan-700', lessons: buildLessonsList('Atualidades', 12) },
  { key: 'informatica', name: 'Informática', icon: '💻', color: 'bg-blue-700', lessons: buildLessonsList('Informática', 12) },
  { key: 'admin_publica', name: 'Administração Pública', icon: '📊', color: 'bg-fuchsia-700', lessons: buildLessonsList('Administração Pública', 10) },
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

function parseISO(s) { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d, 12, 0, 0); }
function formatBR(s) { const [y, m, d] = s.split('-'); return `${d}/${m}/${y}`; }
function getTodayBR() { const n = new Date(); return `${String(n.getDate()).padStart(2, '0')}/${String(n.getMonth() + 1).padStart(2, '0')}/${n.getFullYear()}`; }
function getRealTodayISO() { const n = new Date(); return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`; }
function getDaysUntilTarget(a = CALC_BASE_DATE_ISO, b = TARGET_END_DATE_ISO) { return Math.max(0, Math.round((parseISO(b) - parseISO(a)) / 86400000) + 1); }
function getElapsedDaysFromStart(a = START_DATE_ISO, b = getRealTodayISO()) { return Math.max(0, Math.round((parseISO(b) - parseISO(a)) / 86400000)); }

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      return {
        startedAt: p.startedAt || START_DATE_ISO,
        activeSubjectKey: p.activeSubjectKey || 'portugues',
        completedLessons: p.completedLessons || {},
        missionSteps: p.missionSteps || {},
        subjectNotes: p.subjectNotes || {},
        essayHistory: p.essayHistory || [],
        simuladoHistory: p.simuladoHistory || [],
        customApiKey: p.customApiKey || ''
      };
    }
  } catch (e) {}
  return { startedAt: START_DATE_ISO, activeSubjectKey: 'portugues', completedLessons: {}, missionSteps: {}, subjectNotes: {}, essayHistory: [], simuladoHistory: [], customApiKey: '' };
}
function saveState() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(appState)); } catch (e) {} }

let appState = loadState();
let uploadedEssayImage = null;
let currentSimuladoQuestions = [];

function getApiKey() { return (appState.customApiKey || '').trim(); }
function saveApiKey() {
  appState.customApiKey = document.getElementById('api-key-input').value.trim();
  saveState();
  const el = document.getElementById('api-key-status');
  if (el) { el.classList.remove('hidden'); setTimeout(() => el.classList.add('hidden'), 2000); }
}

function evaluateProgress() {
  let totalDone = 0, totalAvailable = 0;
  const perSubject = {};
  SUBJECTS_CONFIG.forEach(s => {
    const done = s.lessons.filter((_, i) => !!appState.completedLessons[`${s.key}-aula-${i + 1}`]).length;
    perSubject[s.key] = { done, total: s.lessons.length };
    totalDone += done;
    totalAvailable += s.lessons.length;
  });
  const elapsedDays = getElapsedDaysFromStart(appState.startedAt, getRealTodayISO());
  const dayInCycle = (elapsedDays % SIMULADO_EVERY_N_DAYS) + 1;
  const simuladoDueToday = elapsedDays > 0 && elapsedDays % SIMULADO_EVERY_N_DAYS === 0;
  const daysUntilNextSimulado = simuladoDueToday ? 0 : SIMULADO_EVERY_N_DAYS - (elapsedDays % SIMULADO_EVERY_N_DAYS);
  const xp = totalDone * XP_PER_LESSON;
  const daysWindow = getDaysUntilTarget();
  const recommendedPerDay = daysWindow > 0 ? (Math.max(0, totalAvailable - totalDone) / daysWindow).toFixed(1) : 0;
  return { totalDone, totalAvailable, perSubject, xp, dayInCycle, simuladoDueToday, daysUntilNextSimulado, daysWindow, recommendedPerDay };
}

function ensureMissionSteps(lessonId) {
  const doneAll = !!appState.completedLessons[lessonId];
  if (!appState.missionSteps[lessonId]) appState.missionSteps[lessonId] = { aula: doneAll, perguntas15: doneAll, taf: doneAll };
  return appState.missionSteps[lessonId];
}

function setText(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

function renderApp() {
  const st = evaluateProgress();
  setText('header-start-date', formatBR(appState.startedAt));
  setText('total-lessons-done-big', `${st.totalDone} / ${st.totalAvailable}`);
  setText('lessons-window-summary', `missões feitas • ${st.daysWindow} dias • ~${st.recommendedPerDay}/dia`);
  setText('total-xp', st.xp);
  setText('simulados-completed-count', appState.simuladoHistory.length);

  let rank = 'Recruta';
  if (st.xp >= 800) rank = 'Tenente';
  else if (st.xp >= 500) rank = 'Sargento';
  else if (st.xp >= 250) rank = 'Cabo';
  else if (st.xp >= 100) rank = 'Soldado';
  setText('rank-name', rank);

  setText('cycle-progress-label', `Dia ${st.dayInCycle}/7`);
  const cycleBar = document.getElementById('simulado-cycle-bar');
  if (cycleBar) cycleBar.style.width = `${Math.round((st.dayInCycle / 7) * 100)}%`;

  const pl = st.daysUntilNextSimulado === 1 ? 'dia' : 'dias';
  const simMsg = st.simuladoDueToday ? '🎯 HOJE É DIA DE SIMULADO PM!' : `Próximo Simulado PM em ${st.daysUntilNextSimulado} ${pl}.`;
  setText('simulado-cycle-text', simMsg);
  setText('simulado-schedule-info', simMsg);

  const nRed = appState.essayHistory.length;
  setText('weekly-essay-status-text', `✍️ Redação semanal: 1x na semana • ${nRed} ${nRed === 1 ? 'avaliada' : 'avaliadas'}.`);

  renderSubjectTabs(st.perSubject);
  renderActiveSubjectLessons(st.perSubject);
  renderSubjectsProgressGrid(st.perSubject, st.totalDone, st.totalAvailable);
  renderEssayHistory();
  renderSimuladoHistory();
}

function renderSubjectTabs(perSubject) {
  const bar = document.getElementById('subject-tabs-bar');
  if (!bar) return;
  bar.innerHTML = SUBJECTS_CONFIG.map(s => {
    const active = s.key === appState.activeSubjectKey;
    const { done, total } = perSubject[s.key];
    return `<button type="button" onclick="selectSubject('${s.key}')" class="subject-pill-btn ${active ? 'is-active' : ''}"><span class="truncate">${s.icon} ${s.name}</span><span class="px-1.5 py-0.5 rounded text-[10px] shrink-0 ${active ? 'bg-slate-700 text-emerald-300' : 'bg-white text-slate-700 border'}">${done}/${total}</span></button>`;
  }).join('');
}

function renderActiveSubjectLessons(perSubject) {
  const subj = SUBJECTS_CONFIG.find(s => s.key === appState.activeSubjectKey) || SUBJECTS_CONFIG[0];
  const { done, total } = perSubject[subj.key];
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  setText('active-subject-title', `${subj.icon} ${subj.name}`);
  setText('active-subject-counter', `${done} / ${total} missões`);
  setText('active-subject-percent', `${pct}%`);
  const bar = document.getElementById('active-subject-bar');
  if (bar) { bar.className = `h-full ${subj.color} rounded-full transition-all`; bar.style.width = `${pct}%`; }

  const list = document.getElementById('subject-lessons-list');
  if (!list) return;
  list.innerHTML = subj.lessons.map((l, idx) => {
    const id = `${subj.key}-aula-${idx + 1}`;
    const checked = !!appState.completedLessons[id];
    const taf = getTafPlanForLesson(subj.key, idx);
    const steps = ensureMissionSteps(id);
    const countDone = [steps.aula, steps.perguntas15, steps.taf].filter(Boolean).length;

    return `
      <div onclick="openMissionModal('${subj.key}', ${idx})" class="mission-card-clickable p-4 rounded-xl border ${checked ? 'bg-emerald-50/70 border-emerald-200' : 'bg-slate-50 border-slate-200'} space-y-2">
        <div class="flex items-start gap-3">
          <input type="checkbox" ${checked ? 'checked' : ''} onclick="event.stopPropagation()" onchange="toggleLesson('${id}', this.checked)" class="mt-1 w-5 h-5 rounded cursor-pointer" />
          <div class="flex-1 min-w-0 space-y-2">
            <div class="flex items-center justify-between gap-2">
              <div>
                <span class="text-sm font-black ${checked ? 'line-through text-slate-400' : 'text-slate-900'}">${l.subjectLabel} • ${l.code}</span>
                <span class="ml-1.5 text-[11px] font-bold px-2 py-0.5 rounded bg-slate-200 text-slate-700">${l.role}</span>
              </div>
              <span class="text-xs font-extrabold px-2.5 py-1 rounded-lg ${checked ? 'bg-emerald-100 text-emerald-800' : 'bg-white border text-slate-600'}">${checked ? '+10 XP ✓' : `${countDone}/3`}</span>
            </div>
            <div class="flex flex-wrap gap-1.5" onclick="event.stopPropagation()">
              <button type="button" onclick="toggleMissionStep('${subj.key}', ${idx}, 'aula', false)" class="px-2.5 py-1 rounded-lg text-xs font-bold border ${steps.aula ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-slate-300'}">${steps.aula ? '✓ Aula do curso' : '☐ Aula do curso'}</button>
              <button type="button" onclick="toggleMissionStep('${subj.key}', ${idx}, 'perguntas15', false)" class="px-2.5 py-1 rounded-lg text-xs font-bold border ${steps.perguntas15 ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-slate-300'}">${steps.perguntas15 ? '✓ 15 perguntas' : '☐ 15 perguntas'}</button>
              <button type="button" onclick="toggleMissionStep('${subj.key}', ${idx}, 'taf', false)" class="px-2.5 py-1 rounded-lg text-xs font-bold border ${steps.taf ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-slate-300'}">${steps.taf ? '✓ TAF' : '☐ TAF'}</button>
            </div>
            <p class="text-xs text-slate-600 bg-white border rounded-lg p-2.5">🏃 <strong>${taf.resumo}</strong> — ${taf.detalhes}</p>
          </div>
        </div>
      </div>
    `;
  }).join('');

  const notesEl = document.getElementById('subject-notes-input');
  if (notesEl) notesEl.value = appState.subjectNotes[subj.key] || '';
}

function openMissionModal(subjectKey, index) {
  const subj = SUBJECTS_CONFIG.find(s => s.key === subjectKey) || SUBJECTS_CONFIG[0];
  const l = subj.lessons[index];
  const id = `${subj.key}-aula-${index + 1}`;
  const taf = getTafPlanForLesson(subj.key, index);
  const steps = ensureMissionSteps(id);
  const doneAll = !!appState.completedLessons[id];
  const modalContent = document.getElementById('mission-modal-content');
  const modal = document.getElementById('mission-modal');
  if (!modalContent || !modal) return;

  modalContent.innerHTML = `
    <div class="flex justify-between items-start border-b pb-3">
      <div>
        <span class="text-xs font-extrabold uppercase text-indigo-700">${subj.icon} ${l.subjectLabel}</span>
        <h3 class="text-base font-black text-slate-900">${l.code} • ${l.role}</h3>
      </div>
      <button type="button" onclick="closeMissionModal()" class="text-xs font-bold bg-slate-100 px-2.5 py-1 rounded-lg">Fechar</button>
    </div>
    <div class="space-y-2">
      <button type="button" onclick="toggleMissionStep('${subjectKey}', ${index}, 'aula', true)" class="w-full p-3 rounded-xl border text-left flex justify-between items-center ${steps.aula ? 'bg-emerald-50 border-emerald-300' : 'bg-slate-50'}">
        <span class="text-xs sm:text-sm font-black">1. Aula do curso (${l.role})</span>
        <span class="text-xs font-extrabold px-2 py-1 rounded ${steps.aula ? 'bg-emerald-600 text-white' : 'bg-white border'}">${steps.aula ? 'Feito ✓' : 'Ticar'}</span>
      </button>
      <button type="button" onclick="toggleMissionStep('${subjectKey}', ${index}, 'perguntas15', true)" class="w-full p-3 rounded-xl border text-left flex justify-between items-center ${steps.perguntas15 ? 'bg-emerald-50 border-emerald-300' : 'bg-slate-50'}">
        <span class="text-xs sm:text-sm font-black">2. Resolver 15 perguntas</span>
        <span class="text-xs font-extrabold px-2 py-1 rounded ${steps.perguntas15 ? 'bg-emerald-600 text-white' : 'bg-white border'}">${steps.perguntas15 ? 'Feito ✓' : 'Ticar'}</span>
      </button>
      <button type="button" onclick="toggleMissionStep('${subjectKey}', ${index}, 'taf', true)" class="w-full p-3 rounded-xl border text-left flex justify-between items-start gap-2 ${steps.taf ? 'bg-emerald-50 border-emerald-300' : 'bg-slate-50'}">
        <div><span class="block text-xs sm:text-sm font-black">3. ${taf.resumo}</span><span class="text-xs text-slate-600">${taf.detalhes}</span></div>
        <span class="text-xs font-extrabold px-2 py-1 rounded shrink-0 ${steps.taf ? 'bg-emerald-600 text-white' : 'bg-white border'}">${steps.taf ? 'Feito ✓' : 'Ticar'}</span>
      </button>
    </div>
    <button type="button" onclick="setWholeMissionCompleted('${id}', ${!doneAll}, '${subjectKey}', ${index})" class="w-full py-2.5 rounded-xl text-xs sm:text-sm font-extrabold ${doneAll ? 'bg-slate-200 text-slate-800' : 'bg-emerald-600 text-white'}">
      ${doneAll ? 'Desmarcar Aula' : 'Concluir Aula Completa (+10 XP)'}
    </button>
  `;
  modal.classList.remove('hidden');
}

function closeMissionModal(e) {
  if (e && e.target && e.target.id !== 'mission-modal') return;
  const modal = document.getElementById('mission-modal');
  if (modal) modal.classList.add('hidden');
}

function toggleMissionStep(subjectKey, index, stepKey, reopen = false) {
  const subj = SUBJECTS_CONFIG.find(s => s.key === subjectKey) || SUBJECTS_CONFIG[0];
  const id = `${subj.key}-aula-${index + 1}`;
  const steps = ensureMissionSteps(id);
  steps[stepKey] = !steps[stepKey];
  if (steps.aula && steps.perguntas15 && steps.taf) {
    if (!appState.completedLessons[id]) { appState.completedLessons[id] = true; showToast('+10 XP', '3 missões concluídas!'); }
  } else {
    delete appState.completedLessons[id];
  }
  saveState();
  renderApp();
  if (reopen) openMissionModal(subjectKey, index);
}

function setWholeMissionCompleted(id, complete, subjectKey, index) {
  const steps = ensureMissionSteps(id);
  steps.aula = complete; steps.perguntas15 = complete; steps.taf = complete;
  if (complete) { appState.completedLessons[id] = true; showToast('+10 XP', 'Aula concluída!'); }
  else { delete appState.completedLessons[id]; }
  saveState();
  renderApp();
  openMissionModal(subjectKey, index);
}

function renderSubjectsProgressGrid(perSubject, doneAll, totalAll) {
  const grid = document.getElementById('subjects-progress-grid');
  if (grid) {
    grid.innerHTML = SUBJECTS_CONFIG.map(s => {
      const { done, total } = perSubject[s.key];
      const pct = total > 0 ? Math.round((done / total) * 100) : 0;
      return `<button type="button" onclick="selectSubject('${s.key}')" class="p-3.5 rounded-xl bg-slate-50 border text-left space-y-2"><div class="flex justify-between text-xs sm:text-sm font-bold"><span>${s.icon} ${s.name}</span><span>${done}/${total}</span></div><div class="w-full h-2 bg-slate-200 rounded-full overflow-hidden"><div class="h-full ${s.color}" style="width:${pct}%"></div></div></button>`;
    }).join('');
  }
  setText('overall-lessons-badge', `${doneAll} / ${totalAll} missões`);
}

function selectSubject(key) { appState.activeSubjectKey = key; saveState(); renderApp(); }
function toggleLesson(id, checked) {
  const steps = ensureMissionSteps(id);
  steps.aula = checked; steps.perguntas15 = checked; steps.taf = checked;
  if (checked) { appState.completedLessons[id] = true; showToast('+10 XP', 'Concluída!'); }
  else { delete appState.completedLessons[id]; }
  saveState();
  renderApp();
}

let noteTimer;
function saveSubjectNote() {
  const notesEl = document.getElementById('subject-notes-input');
  if (notesEl) appState.subjectNotes[appState.activeSubjectKey] = notesEl.value;
  saveState();
  const b = document.getElementById('notes-saved-badge');
  if (b) { b.classList.remove('opacity-0'); clearTimeout(noteTimer); noteTimer = setTimeout(() => b.classList.add('opacity-0'), 1500); }
}

async function generateSimulado() {
  const err = document.getElementById('simulado-error');
  if (err) err.classList.add('hidden');
  const key = getApiKey();
  if (!key) { if (err) { err.textContent = '⚠️ Salve sua Chave API Gemini em "🔑 IA / Backup".'; err.classList.remove('hidden'); } return; }
  const count = parseInt(document.getElementById('simulado-q-count')?.value || '10', 10) || 10;
  const btn = document.getElementById('btn-generate-simulado');
  if (btn) { btn.disabled = true; btn.textContent = 'Gerando...'; }
  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${key}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: `Banca PM. Gere ${count} questões de múltipla escolha (5 alternativas A-E) sobre Português, Matemática, RLM, Direito, História, Geografia, Atualidades e Informática.` }] }],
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
                    materia: { type: 'STRING' },
                    enunciado: { type: 'STRING' },
                    alternativas: { type: 'ARRAY', items: { type: 'STRING' } },
                    corretaIndex: { type: 'INTEGER' },
                    explicacao: { type: 'STRING' }
                  },
                  required: ['materia', 'enunciado', 'alternativas', 'corretaIndex', 'explicacao']
                }
              }
            },
            required: ['questoes']
          }
        }
      })
    });
    const j = await res.json();
    currentSimuladoQuestions = JSON.parse(j?.candidates?.[0]?.content?.parts?.[0]?.text || '{}').questoes || [];
    const letters = ['A', 'B', 'C', 'D', 'E'];
    const qList = document.getElementById('simulado-questions-list');
    if (qList) {
      qList.innerHTML = currentSimuladoQuestions.map((q, qi) => `
        <div class="p-4 rounded-xl border bg-slate-50 space-y-2.5">
          <div class="flex justify-between text-xs font-extrabold"><span class="bg-slate-900 text-white px-2 py-0.5 rounded">Q${qi + 1}</span><span class="text-indigo-700">${q.materia}</span></div>
          <p class="text-sm font-semibold">${q.enunciado}</p>
          ${q.alternativas.map((alt, ai) => `<label class="flex items-start gap-2.5 p-2.5 rounded-lg bg-white border cursor-pointer text-xs sm:text-sm"><input type="radio" name="sim-q-${qi}" value="${ai}" class="mt-0.5" /><span><strong>${letters[ai]})</strong> ${alt.replace(/^[A-E]\)\s*/i, '')}</span></label>`).join('')}
        </div>
      `).join('');
    }
    document.getElementById('simulado-result-box')?.classList.add('hidden');
    document.getElementById('simulado-quiz-container')?.classList.remove('hidden');
  } catch (e) {
    if (err) { err.textContent = 'Erro ao gerar simulado. Confira a chave.'; err.classList.remove('hidden'); }
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = '🎯 Gerar Simulado'; }
  }
}

function submitSimulado() {
  const err = document.getElementById('simulado-error');
  if (err) err.classList.add('hidden');
  const ans = [];
  for (let i = 0; i < currentSimuladoQuestions.length; i++) {
    const s = document.querySelector(`input[name="sim-q-${i}"]:checked`);
    if (!s) { if (err) { err.textContent = `Responda a Questão ${i + 1}.`; err.classList.remove('hidden'); } return; }
    ans.push(parseInt(s.value, 10));
  }
  let okCount = 0;
  const letters = ['A', 'B', 'C', 'D', 'E'];
  const rev = document.getElementById('simulado-review-list');
  if (rev) {
    rev.innerHTML = currentSimuladoQuestions.map((q, i) => {
      const ok = ans[i] === q.corretaIndex;
      if (ok) okCount++;
      return `<div class="p-3 rounded-xl border text-xs ${ok ? 'bg-emerald-50 border-emerald-200' : 'bg-rose-50 border-rose-200'}"><strong>${ok ? '✅' : '❌'} Q${i + 1} (${q.materia})</strong> • Sua: ${letters[ans[i]]} | Gab: ${letters[q.corretaIndex]}<p class="mt-1 text-slate-700">${q.explicacao}</p></div>`;
    }).join('');
  }
  const score = Math.round((okCount / currentSimuladoQuestions.length) * 100);
  setText('simulado-final-score', score);
  setText('simulado-verdict-title', score >= 60 ? 'BOM DESEMPENHO!' : 'CONTINUE REVISANDO!');
  setText('simulado-instructor-feedback', `Acertou ${okCount} de ${currentSimuladoQuestions.length}.`);
  appState.simuladoHistory.unshift({ date: getTodayBR(), score, correctCount: okCount, total: currentSimuladoQuestions.length });
  saveState();
  renderSimuladoHistory();
  document.getElementById('simulado-quiz-container')?.classList.add('hidden');
  document.getElementById('simulado-result-box')?.classList.remove('hidden');
}

function renderSimuladoHistory() {
  const box = document.getElementById('simulado-history-box');
  const list = document.getElementById('simulado-history-list');
  if (!box || !list) return;
  if (!appState.simuladoHistory.length) { box.classList.add('hidden'); return; }
  box.classList.remove('hidden');
  list.innerHTML = appState.simuladoHistory.slice(0, 5).map(i => `<div class="flex justify-between p-3 rounded-xl bg-slate-50 border text-xs sm:text-sm font-bold"><span>${i.correctCount}/${i.total} • ${i.date}</span><span>${i.score}/100</span></div>`).join('');
}

function populateEssayTopics() {
  const sel = document.getElementById('essay-topic-select');
  if (!sel) return;
  PM_ESSAY_TOPICS.forEach(t => { const o = document.createElement('option'); o.value = t; o.textContent = t; sel.appendChild(o); });
}
function selectPresetTopic(v) { const el = document.getElementById('essay-topic'); if (v && el) el.value = v; }
function pickRandomTopic() {
  const t = PM_ESSAY_TOPICS[Math.floor(Math.random() * PM_ESSAY_TOPICS.length)];
  const sel = document.getElementById('essay-topic-select');
  const inp = document.getElementById('essay-topic');
  if (sel) sel.value = t;
  if (inp) inp.value = t;
}

function handleImageUpload(e) {
  const file = e.target.files[0];
  if (!file) return;
  const r = new FileReader();
  r.onload = ev => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas');
      let w = img.width, h = img.height, max = 1400;
      if (w > h && w > max) { h = Math.round(h * max / w); w = max; } else if (h > max) { w = Math.round(w * max / h); h = max; }
      c.width = w; c.height = h;
      c.getContext('2d').drawImage(img, 0, 0, w, h);
      const url = c.toDataURL('image/jpeg', 0.85);
      uploadedEssayImage = { base64: url.split(',')[1], mimeType: 'image/jpeg', fileName: file.name };
      const pImg = document.getElementById('photo-preview-img');
      if (pImg) pImg.src = url;
      setText('photo-file-name', file.name);
      document.getElementById('photo-upload-controls')?.classList.add('hidden');
      document.getElementById('photo-preview-container')?.classList.remove('hidden');
    };
    img.src = ev.target.result;
  };
  r.readAsDataURL(file);
}
function clearUploadedImage() {
  uploadedEssayImage = null;
  document.getElementById('photo-preview-container')?.classList.add('hidden');
  document.getElementById('photo-upload-controls')?.classList.remove('hidden');
}

async function correctEssay() {
  const err = document.getElementById('essay-error');
  if (err) err.classList.add('hidden');
  const key = getApiKey();
  if (!key) { if (err) { err.textContent = '⚠️ Salve sua Chave API Gemini em "🔑 IA / Backup".'; err.classList.remove('hidden'); } return; }
  const topic = (document.getElementById('essay-topic')?.value || '').trim();
  const text = (document.getElementById('essay-text')?.value || '').trim();
  if (!uploadedEssayImage && text.length < 20) { if (err) { err.textContent = 'Envie uma foto ou escreva o texto.'; err.classList.remove('hidden'); } return; }
  const btn = document.getElementById('btn-correct-essay');
  if (btn) { btn.disabled = true; btn.textContent = 'Corrigindo...'; }
  const parts = [];
  if (uploadedEssayImage) parts.push({ inlineData: { mimeType: uploadedEssayImage.mimeType, data: uploadedEssayImage.base64 } });
  parts.push({ text: `Corretor de redação PM. Tema: ${topic || 'Livre'}. ${text ? 'Texto: ' + text : 'Transcreva a imagem e avalie de 0 a 100.'}` });
  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${key}`, {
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
    const j = await res.json();
    const d = JSON.parse(j?.candidates?.[0]?.content?.parts?.[0]?.text || '{}');
    setText('result-score', d.notaFinal || 0);
    setText('result-summary', d.resumoGeral || '');
    const tb = document.getElementById('transcription-box');
    if (tb) {
      if (uploadedEssayImage && d.transcricao) { tb.textContent = d.transcricao; tb.classList.remove('hidden'); }
      else tb.classList.add('hidden');
    }
    setText('score-gramatica', `${d.gramatica?.nota ?? 0}/30`);
    setText('comment-gramatica', d.gramatica?.comentario || '');
    setText('score-estrutura', `${d.estrutura?.nota ?? 0}/30`);
    setText('comment-estrutura', d.estrutura?.comentario || '');
    setText('score-argumentacao', `${d.argumentacao?.nota ?? 0}/40`);
    setText('comment-argumentacao', d.argumentacao?.comentario || '');
    const strEl = document.getElementById('result-strengths');
    const impEl = document.getElementById('result-improvements');
    if (strEl) strEl.innerHTML = (d.pontosFortes || []).map(x => `<li>${x}</li>`).join('');
    if (impEl) impEl.innerHTML = (d.ondeMelhorar || []).map(x => `<li>${x}</li>`).join('');
    appState.essayHistory.unshift({ date: getTodayBR(), topic: topic || 'Tema livre', score: d.notaFinal || 0 });
    saveState();
    renderEssayHistory();
    document.getElementById('essay-result')?.classList.remove('hidden');
  } catch (e) {
    if (err) { err.textContent = 'Erro ao corrigir redação.'; err.classList.remove('hidden'); }
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = 'Corrigir Redação'; }
  }
}

function renderEssayHistory() {
  const box = document.getElementById('essay-history-box');
  const list = document.getElementById('essay-history-list');
  if (!box || !list) return;
  if (!appState.essayHistory.length) { box.classList.add('hidden'); return; }
  box.classList.remove('hidden');
  list.innerHTML = appState.essayHistory.slice(0, 5).map(i => `<div class="flex justify-between p-3 rounded-xl bg-slate-50 border text-xs sm:text-sm font-bold"><span class="truncate">${i.topic}</span><span>${i.score}/100</span></div>`).join('');
}

function switchTab(tab) {
  ['cronograma', 'simulado', 'redacao'].forEach(t => {
    document.getElementById(`section-${t}`)?.classList.toggle('hidden', t !== tab);
    const btn = document.getElementById(`tab-btn-${t}`);
    if (btn) btn.className = `px-3 py-2 rounded-xl text-xs sm:text-sm font-bold ${t === tab ? 'tab-active' : 'tab-inactive'}`;
  });
}

function openAppModal() {
  const inp = document.getElementById('api-key-input');
  if (inp) inp.value = appState.customApiKey || '';
  document.getElementById('app-modal')?.classList.remove('hidden');
}
function closeAppModal() { document.getElementById('app-modal')?.classList.add('hidden'); }

function exportBackupCode() {
  const c = btoa(unescape(encodeURIComponent(JSON.stringify(appState))));
  if (navigator.clipboard) navigator.clipboard.writeText(c).then(() => alert('Backup copiado!')); else prompt('Copie:', c);
}
function importBackupCode() {
  const c = prompt('Cole o código:');
  if (!c) return;
  try { appState = { ...appState, ...JSON.parse(decodeURIComponent(escape(atob(c.trim())))) }; saveState(); closeAppModal(); renderApp(); } catch (e) { alert('Código inválido.'); }
}
function resetAllProgress() {
  if (!confirm('Zerar progresso?')) return;
  const k = appState.customApiKey || '';
  localStorage.removeItem(STORAGE_KEY);
  appState = loadState(); appState.customApiKey = k; saveState(); closeAppModal(); renderApp();
}

let toastTimer;
function showToast(badge, msg) {
  const t = document.getElementById('xp-toast');
  if (!t) return;
  setText('toast-badge', badge);
  setText('toast-msg', msg);
  t.classList.remove('translate-y-20', 'opacity-0');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.add('translate-y-20', 'opacity-0'), 2000);
}

populateEssayTopics();
renderApp();
