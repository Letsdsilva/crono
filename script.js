// ==================== CONFIGURAÇÃO DO CRONOGRAMA FECHADO ====================
const START_DATE_ISO = '2026-11-24';
const EXAM_DATE_ISO = '2027-02-27';
const XP_PER_TASK = 10;
const PENALTY_MISSED_DAY = 15;
const STORAGE_KEY = 'pm_estudos_fechado_v3';

const SUBJECTS_CONFIG = [
  { key: 'portugues', name: 'Língua Portuguesa', icon: '📘', color: 'bg-blue-500' },
  { key: 'matematica', name: 'Matemática / RLM', icon: '📐', color: 'bg-indigo-500' },
  { key: 'direito', name: 'Noções de Direito', icon: '⚖️', color: 'bg-amber-500' },
  { key: 'atualidades', name: 'História, Geo & Atualidades', icon: '🌍', color: 'bg-teal-500' },
  { key: 'informatica', name: 'Noções de Informática', icon: '💻', color: 'bg-cyan-500' },
  { key: 'redacao', name: 'Redação Dissertativa', icon: '✍️', color: 'bg-rose-500' },
  { key: 'taf', name: 'Treino Físico (TAF)', icon: '🏃', color: 'bg-emerald-500' },
  { key: 'simulado', name: 'Simulados & Revisões', icon: '🎯', color: 'bg-purple-500' }
];

const PM_ESSAY_TOPICS = [
  'O papel da Polícia Militar na prevenção da violência urbana e promoção da cidadania',
  'Os desafios da segurança pública no combate ao crime organizado nas grandes cidades',
  'A importância do policiamento comunitário para o fortalecimento da confiança entre polícia e sociedade',
  'O impacto das redes sociais na disseminação de notícias falsas e a segurança pública',
  'Violência doméstica contra a mulher: avanços legais e desafios na proteção às vítimas',
  'A redução da maioridade penal como alternativa para diminuir a criminalidade no Brasil',
  'O papel da educação e da inclusão social na prevenção da criminalidade juvenil',
  'Segurança viária e a responsabilidade do cidadão na redução de acidentes de trânsito',
  'O uso de tecnologias de monitoramento e inteligência policial no combate ao crime',
  'Saúde mental dos profissionais de segurança pública: desafios e estratégias de cuidado',
  'O sistema prisional brasileiro e os desafios da ressocialização de detentos',
  'A influência do tráfico de drogas no aumento dos índices de violência urbana'
];

const HARD_INSTRUCTOR_QUOTES = [
  '"SE NÃO SE ESFORÇAR, NÃO VAI PASSAR! A vaga na Polícia Militar não é dada de presente para quem tem preguiça."',
  '"ENQUANTO VOCÊ DORME OU PROCASTINA, SEU CONCORRENTE ESTÁ RESOLVENDO 50 QUESTÕES. ACORDA!"',
  '"NO DIA DA PROVA NÃO EXISTE DESCULPA. OU VOCÊ TEM DISCIPLINA AGORA, OU VAI VER SEU NOME FORA DA LISTA."',
  '"FARDA NÃO É PARA QUEM QUER, É PARA QUEM AGUENTA O PROCESSO TODOS OS DIAS. VOLTE PARA O COMBATE!"'
];

const WEEKDAY_TEMPLATES = {
  1: [
    { subject: 'portugues', text: 'Língua Portuguesa (Teoria)', tag: 'Teoria' },
    { subject: 'portugues', text: '20 questões de Português', tag: 'Prática' },
    { subject: 'taf', text: 'Treino TAF (Corrida 12 min)', tag: 'TAF' }
  ],
  2: [
    { subject: 'matematica', text: 'Matemática / Raciocínio Lógico', tag: 'Teoria' },
    { subject: 'matematica', text: '15 questões de Matemática', tag: 'Prática' },
    { subject: 'taf', text: 'Treino TAF (Barra / Flexão)', tag: 'TAF' }
  ],
  3: [
    { subject: 'direito', text: 'Noções de Direito / Adm. Pública', tag: 'Teoria' },
    { subject: 'direito', text: '20 questões de Direito', tag: 'Prática' },
    { subject: 'taf', text: 'Descanso ativo / Alongamento', tag: 'TAF' }
  ],
  4: [
    { subject: 'portugues', text: 'Língua Portuguesa (Gramática/Texto)', tag: 'Teoria' },
    { subject: 'redacao', text: 'Redação no caderno (1 texto + foto)', tag: 'Redação' },
    { subject: 'taf', text: 'Treino TAF (Corrida)', tag: 'TAF' }
  ],
  5: [
    { subject: 'atualidades', text: 'História, Geografia e Atualidades', tag: 'Teoria' },
    { subject: 'atualidades', text: '20 questões de Atualidades', tag: 'Prática' },
    { subject: 'taf', text: 'Treino TAF (Abdominal remador)', tag: 'TAF' }
  ],
  6: [
    { subject: 'informatica', text: 'Noções de Informática', tag: 'Teoria' },
    { subject: 'simulado', text: 'Revisão dos erros da semana', tag: 'Revisão' },
    { subject: 'taf', text: 'Treino TAF (Simulado físico)', tag: 'TAF' }
  ],
  0: [
    { subject: 'simulado', text: 'Simulado Completo PM (ou Revisão Geral)', tag: 'Simulado' },
    { subject: 'simulado', text: 'Correção detalhada e caderno de erros', tag: 'Revisão' }
  ]
};

const WEEKDAY_NAMES = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];

function parseISO(isoStr) {
  const [y, m, d] = isoStr.split('-').map(Number);
  return new Date(y, m - 1, d, 12, 0, 0);
}

function toISO(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, '0');
  const d = String(dateObj.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatBR(isoStr) {
  const [y, m, d] = isoStr.split('-');
  return `${d}/${m}/${y}`;
}

function diffDays(iso1, iso2) {
  const d1 = parseISO(iso1);
  const d2 = parseISO(iso2);
  return Math.round((d2 - d1) / (1000 * 60 * 60 * 24));
}

function addDaysISO(isoStr, daysToAdd) {
  const d = parseISO(isoStr);
  d.setDate(d.getDate() + daysToAdd);
  return toISO(d);
}

function buildClosedSchedule() {
  const days = [];
  const totalDays = diffDays(START_DATE_ISO, EXAM_DATE_ISO) + 1;
  let sundayCount = 0;

  for (let i = 0; i < totalDays; i++) {
    const iso = addDaysISO(START_DATE_ISO, i);
    const dateObj = parseISO(iso);
    const dow = dateObj.getDay();

    let phase = 'Fase 1: Base Teórica';
    if (i >= 64) phase = 'Fase 3: Reta Final';
    else if (i >= 32) phase = 'Fase 2: Aprofundamento';

    let isSimuladoSunday = false;
    let tasks = [];

    if (iso === EXAM_DATE_ISO) {
      tasks = [
        { id: `${iso}-0`, subject: 'simulado', text: 'DIA DA PROVA OFICIAL PM • Missão Cumprida!', tag: 'Prova' }
      ];
    } else {
      if (dow === 0) {
        sundayCount++;
        isSimuladoSunday = (sundayCount % 2 === 1);
      }

      const template = WEEKDAY_TEMPLATES[dow];
      tasks = template.map((t, idx) => {
        let taskText = t.text;
        if (dow === 0 && idx === 0) {
          taskText = isSimuladoSunday
            ? 'Simulado Oficial PM (Fazer na aba Simulado PM)'
            : 'Revisão Geral & Resolução de Questões';
        }
        return {
          id: `${iso}-${idx}`,
          subject: t.subject,
          text: taskText,
          tag: t.tag
        };
      });
    }

    days.push({
      index: i,
      dayNumber: i + 1,
      iso,
      brDate: formatBR(iso),
      weekdayName: WEEKDAY_NAMES[dow],
      phase,
      isSimuladoSunday,
      tasks
    });
  }
  return days;
}

const CLOSED_SCHEDULE = buildClosedSchedule();

let appState = loadState();
let viewingDayIndex = 0;
let uploadedEssayImage = null;
let currentSimuladoQuestions = [];

function getRealOrInitialToday() {
  const realToday = toISO(new Date());
  if (realToday >= START_DATE_ISO && realToday <= EXAM_DATE_ISO) return realToday;
  if (realToday > EXAM_DATE_ISO) return EXAM_DATE_ISO;
  return START_DATE_ISO;
}

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        completedTasks: parsed.completedTasks || {},
        simulatedToday: parsed.simulatedToday || getRealOrInitialToday(),
        dayNotes: parsed.dayNotes || {},
        essayHistory: parsed.essayHistory || [],
        simuladoHistory: parsed.simuladoHistory || [],
        lastActiveRealDate: parsed.lastActiveRealDate || toISO(new Date()),
        customApiKey: parsed.customApiKey || ''
      };
    }
  } catch (e) {}
  return {
    completedTasks: {},
    simulatedToday: getRealOrInitialToday(),
    dayNotes: {},
    essayHistory: [],
    simuladoHistory: [],
    lastActiveRealDate: toISO(new Date()),
    customApiKey: ''
  };
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  } catch (e) {}
}

function getEffectiveTodayISO() {
  const realToday = toISO(new Date());
  if (realToday >= START_DATE_ISO && realToday <= EXAM_DATE_ISO) {
    if (realToday > appState.simulatedToday) {
      appState.simulatedToday = realToday;
      saveState();
    }
  }
  return appState.simulatedToday;
}

function getEffectiveTodayIndex() {
  const todayISO = getEffectiveTodayISO();
  const idx = CLOSED_SCHEDULE.findIndex(d => d.iso === todayISO);
  return idx >= 0 ? idx : 0;
}

function getApiKey() {
  return (appState.customApiKey && appState.customApiKey.trim()) || "";
}

function saveApiKey() {
  const val = document.getElementById('api-key-input').value.trim();
  appState.customApiKey = val;
  saveState();
  const status = document.getElementById('api-key-status');
  status.classList.remove('hidden');
  setTimeout(() => status.classList.add('hidden'), 3000);
}

function requestNotificationPermission() {
  if (!('Notification' in window)) {
    alert('Este navegador não suporta notificações. Mantenha o app fixado na tela inicial!');
    return;
  }
  Notification.requestPermission().then(permission => {
    if (permission === 'granted') {
      new Notification('🚨 INSTRUTOR PM • COBRANÇA ATIVADA', {
        body: 'Se você falhar um único dia no cronograma, eu vou cobrar. Foco total na farda!'
      });
      updateNotificationButton();
    }
  });
}

function updateNotificationButton() {
  const btn = document.getElementById('btn-enable-notifications');
  if (!btn) return;
  if ('Notification' in window && Notification.permission === 'granted') {
    btn.textContent = '🔔 Cobrança Ativa';
    btn.className = 'px-2.5 py-1.5 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-bold transition-colors';
  }
}

function triggerHardReminderNotification(missedCount) {
  if ('Notification' in window && Notification.permission === 'granted' && missedCount > 0) {
    new Notification(`🚨 ALERTA DE ATRASO (${missedCount} ${missedCount === 1 ? 'DIA' : 'DIAS'})`, {
      body: 'Você não apareceu para estudar! Se não se esforçar, não vai passar. Abra o cronograma agora!'
    });
  }
}

function evaluateProgress() {
  const todayISO = getEffectiveTodayISO();
  let earnedXP = 0;
  let missedDays = [];
  let currentStreak = 0;

  const subjectStats = {};
  SUBJECTS_CONFIG.forEach(s => {
    subjectStats[s.key] = { done: 0, total: 0 };
  });

  CLOSED_SCHEDULE.forEach(dayObj => {
    const dayCompletedCount = dayObj.tasks.filter(t => appState.completedTasks[t.id]).length;
    earnedXP += dayCompletedCount * XP_PER
