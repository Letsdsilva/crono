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

function getApiKey() { return (appState.customApiKey ||
