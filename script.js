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
  return appState.simulatedToday || START_DATE_ISO;
}

function getEffectiveTodayIndex() {
  const todayISO = getEffectiveTodayISO();
  const idx = CLOSED_SCHEDULE.findIndex(d => d.iso === todayISO);
  return idx >= 0 ? idx : 0;
}

function getApiKey() {
  return (appState.customApiKey && appState.customApiKey.trim()) || '';
}

function saveApiKey() {
  const input = document.getElementById('api-key-input');
  if (!input) return;
  appState.customApiKey = input.value.trim();
  saveState();
  const status = document.getElementById('api-key-status');
  if (status) {
    status.classList.remove('hidden');
    setTimeout(() => status.classList.add('hidden'), 3000);
  }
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
    earnedXP += dayCompletedCount * XP_PER_TASK;

    dayObj.tasks.forEach(t => {
      if (subjectStats[t.subject]) {
        subjectStats[t.subject].total += 1;
        if (appState.completedTasks[t.id]) {
          subjectStats[t.subject].done += 1;
        }
      }
    });

    if (dayCompletedCount > 0) {
      currentStreak += 1;
    }
  });

  return {
    todayISO,
    netXP: earnedXP,
    missedDays,
    currentStreak,
    subjectStats
  };
}

function renderApp() {
  const stats = evaluateProgress();
  const todayIndex = getEffectiveTodayIndex();
  const currentDay = CLOSED_SCHEDULE[viewingDayIndex];

  const daysLeft = Math.max(0, diffDays(stats.todayISO, EXAM_DATE_ISO));
  document.getElementById('countdown-days').textContent = daysLeft;
  document.getElementById('simulated-today-label').textContent = formatBR(stats.todayISO);
  document.getElementById('phase-badge').textContent = CLOSED_SCHEDULE[todayIndex].phase;
  document.getElementById('total-xp').textContent = stats.netXP;
  document.getElementById('streak-count').textContent = stats.currentStreak;
  document.getElementById('missed-count').textContent = stats.missedDays.length;

  const xp = stats.netXP;
  let rank = 'Recruta', badge = '🎖️';
  if (xp >= 1200) { rank = 'Tenente'; badge = '🌟'; }
  else if (xp >= 750) { rank = 'Sargento'; badge = '⭐'; }
  else if (xp >= 350) { rank = 'Cabo'; badge = '🛡️'; }
  else if (xp >= 120) { rank = 'Soldado'; badge = '⚔️'; }
  document.getElementById('rank-name').textContent = rank;
  document.getElementById('rank-badge').textContent = badge;

  const alertBox = document.getElementById('inactivity-alert');
  alertBox.classList.add('hidden');

  document.getElementById('btn-prev-day').disabled = viewingDayIndex <= 0;
  const btnNext = document.getElementById('btn-next-day');
  if (viewingDayIndex >= CLOSED_SCHEDULE.length - 1) {
    btnNext.disabled = true;
    btnNext.innerHTML = '<span>Fim</span>';
    btnNext.title = 'Último dia do cronograma';
  } else {
    btnNext.disabled = false;
    btnNext.innerHTML = '<span>Próximo →</span>';
    btnNext.title = 'Ir para o próximo dia';
  }

  document.getElementById('day-number-badge').textContent = `Dia ${currentDay.dayNumber} de ${CLOSED_SCHEDULE.length}`;
  document.getElementById('day-full-title').textContent = `${currentDay.brDate} • ${currentDay.weekdayName}`;

  const doneCount = currentDay.tasks.filter(t => appState.completedTasks[t.id]).length;
  const totalCount = currentDay.tasks.length;
  const isToday = currentDay.iso === stats.todayISO;
  const isPast = currentDay.iso < stats.todayISO;
  const isComplete = doneCount === totalCount;

  const statusPill = document.getElementById('day-status-pill');
  const missionCard = document.getElementById('daily-mission-card');
  const overdueBanner = document.getElementById('day-overdue-banner');
  const pastReviewBanner = document.getElementById('past-review-banner');

  if (isPast) {
    pastReviewBanner.classList.remove('hidden');
  } else {
    pastReviewBanner.classList.add('hidden');
    document.getElementById('ai-review-box').classList.add('hidden');
  }

  overdueBanner.classList.add('hidden');

  if (isComplete) {
    statusPill.textContent = 'CONCLUÍDO ✓';
    statusPill.className = 'text-xs font-extrabold uppercase px-2.5 py-0.5 rounded-md bg-emerald-100 text-emerald-800';
    missionCard.className = 'bg-white border-2 border-emerald-400 rounded-2xl p-5 sm:p-6 shadow-sm space-y-5 transition-all';
  } else if (isToday) {
    statusPill.textContent = 'MISSÃO DE HOJE';
    statusPill.className = 'text-xs font-extrabold uppercase px-2.5 py-0.5 rounded-md bg-indigo-100 text-indigo-800';
    missionCard.className = 'bg-white border-2 border-slate-900 rounded-2xl p-5 sm:p-6 shadow-sm space-y-5 transition-all';
  } else {
    statusPill.textContent = 'DISPONÍVEL';
    statusPill.className = 'text-xs font-extrabold uppercase px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700';
    missionCard.className = 'bg-white border-2 border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-5 transition-all';
  }

  const simCta = document.getElementById('simulado-day-cta');
  if (currentDay.isSimuladoSunday) {
    simCta.classList.remove('hidden');
  } else {
    simCta.classList.add('hidden');
  }

  const dayPercent = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;
  document.getElementById('day-task-counter').textContent = `${doneCount} de ${totalCount} concluídas`;
  document.getElementById('day-progress-bar').style.width = `${dayPercent}%`;

  const tasksList = document.getElementById('daily-tasks-list');
  tasksList.innerHTML = currentDay.tasks.map(task => {
    const isChecked = !!appState.completedTasks[task.id];
    const subj = SUBJECTS_CONFIG.find(s => s.key === task.subject);
    return `
      <label class="flex items-center gap-3.5 p-3.5 rounded-xl border transition-all cursor-pointer select-none ${
        isChecked
          ? 'bg-emerald-50/50 border-emerald-200'
          : 'bg-slate-50 hover:bg-slate-100 border-slate-200'
      }">
        <input
          type="checkbox"
          ${isChecked ? 'checked' : ''}
          onchange="toggleTask('${task.id}', this.checked)"
          class="w-5 h-5 rounded-md border-slate-300 text-slate-900 focus:ring-slate-900 cursor-pointer shrink-0"
        />
        <div class="flex-1 min-w-0">
          <p class="text-sm font-bold leading-snug ${isChecked ? 'line-through text-slate-400' : 'text-slate-900'}">
            ${task.text}
          </p>
          <span class="text-[11px] font-semibold text-slate-500">${subj ? subj.icon + ' ' + subj.name : task.tag}</span>
        </div>
        <span class="text-xs font-extrabold px-2.5 py-1 rounded-lg shrink-0 ${
          isChecked ? 'bg-emerald-100 text-emerald-800' : 'bg-white border border-slate-200 text-slate-600'
        }">
          ${isChecked ? '+10 XP ✓' : '+10 XP'}
        </span>
      </label>
    `;
  }).join('');

  document.getElementById('day-notes-input').value = appState.dayNotes[currentDay.iso] || '';

  renderSubjectsProgress(stats.subjectStats);
  renderEssayHistory();
  renderSimuladoHistory();
}

function renderSubjectsProgress(subjectStats) {
  const grid = document.getElementById('subjects-progress-grid');
  let totalDoneAll = 0;
  let totalLessonsAll = 0;

  grid.innerHTML = SUBJECTS_CONFIG.map(subj => {
    const stat = subjectStats[subj.key] || { done: 0, total: 0 };
    totalDoneAll += stat.done;
    totalLessonsAll += stat.total;
    const pct = stat.total > 0 ? Math.round((stat.done / stat.total) * 100) : 0;

    return `
      <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2 min-w-0">
            <span class="text-base">${subj.icon}</span>
            <span class="text-xs sm:text-sm font-bold text-slate-800 truncate">${subj.name}</span>
          </div>
          <span class="text-xs font-extrabold text-slate-900 shrink-0">${stat.done}/${stat.total}</span>
        </div>
        <div class="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
          <div class="h-full ${subj.color} rounded-full transition-all duration-300" style="width: ${pct}%"></div>
        </div>
      </div>
    `;
  }).join('');

  document.getElementById('overall-lessons-badge').textContent = `${totalDoneAll} / ${totalLessonsAll} lições totais`;
}

function toggleTask(taskId, isChecked) {
  if (isChecked) {
    appState.completedTasks[taskId] = true;
    showToast('+10 XP', 'Lição marcada como concluída!');
  } else {
    delete appState.completedTasks[taskId];
    showToast('Desmarcado', 'Lição desmarcada.');
  }
  saveState();
  renderApp();
}

function changeViewingDay(delta) {
  const nextIndex = viewingDayIndex + delta;
  if (nextIndex < 0 || nextIndex >= CLOSED_SCHEDULE.length) return;
  viewingDayIndex = nextIndex;
  renderApp();
}

function goToToday() {
  viewingDayIndex = getEffectiveTodayIndex();
  renderApp();
}

function advanceOneDay() {
  const nextISO = addDaysISO(appState.simulatedToday, 1);
  if (nextISO > EXAM_DATE_ISO) {
    showToast('🏁 Fim', 'Você já chegou à data da prova (27/02/2027)!');
    return;
  }
  appState.simulatedToday = nextISO;
  saveState();
  viewingDayIndex = getEffectiveTodayIndex();
  renderApp();
  showToast('📅 Novo Dia', `Data atualizada para ${formatBR(nextISO)}`);
}

let noteTimeout;
function saveDayNote() {
  const currentDay = CLOSED_SCHEDULE[viewingDayIndex];
  appState.dayNotes[currentDay.iso] = document.getElementById('day-notes-input').value;
  saveState();
  const badge = document.getElementById('notes-saved-badge');
  badge.classList.remove('opacity-0');
  clearTimeout(noteTimeout);
  noteTimeout = setTimeout(() => badge.classList.add('opacity-0'), 1500);
}

async function generateDayReviewAI() {
  const currentDay = CLOSED_SCHEDULE[viewingDayIndex];
  const btn = document.getElementById('btn-ai-review');
  const box = document.getElementById('ai-review-box');
  const content = document.getElementById('ai-review-content');

  const apiKey = getApiKey();
  if (!apiKey) {
    box.classList.remove('hidden');
    content.textContent = '⚠️ Configure sua Chave API Gemini no botão "📲 App / IA" no topo da tela para usar a Flash-Revisão.';
    return;
  }

  btn.disabled = true;
  btn.textContent = '⏳ Gerando...';
  box.classList.remove('hidden');
  content.textContent = 'Preparando resumo rápido e 2 perguntas de revisão para você fixar o conteúdo deste dia...';

  const topicsList = currentDay.tasks.map(t => t.text).join('; ');
  const userNotes = appState.dayNotes[currentDay.iso] || 'Nenhuma anotação pessoal.';
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

  const prompt = `Você é um instrutor preparatório para concurso da Polícia Militar (PM).
O aluno está revisando o dia ${currentDay.brDate} (${currentDay.weekdayName}).
Tópicos estudados neste dia: ${topicsList}.
Anotações do aluno: ${userNotes}.

Crie uma Flash-Revisão objetiva e direta ao ponto (máximo 12 linhas) contendo:
1. 3 bizus essenciais que mais caem na prova sobre essas matérias;
2. 2 perguntas rápidas de verificação com resposta curta logo abaixo.`;

  try {
    const res = await fetchWithBackoff(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
    });
    const data = await res.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || 'Não foi possível gerar a revisão.';
    content.textContent = reply;
  } catch (e) {
    content.textContent = 'Erro ao conectar com a IA. Verifique sua chave de API e tente novamente.';
  } finally {
    btn.disabled = false;
    btn.innerHTML = '<span>✨ Flash-Revisão IA</span>';
  }
}

function openCalendarModal() {
  const todayISO = getEffectiveTodayISO();
  const container = document.getElementById('calendar-grid-container');

  container.innerHTML = CLOSED_SCHEDULE.map(d => {
    const done = d.tasks.filter(t => appState.completedTasks[t.id]).length;
    const total = d.tasks.length;
    const isToday = d.iso === todayISO;
    const isComplete = done === total;

    let styleClass = 'border-slate-200 bg-white hover:border-slate-400';
    let label = `Dia ${d.dayNumber} • ${done}/${total}`;
    if (isToday) {
      styleClass = 'border-slate-900 bg-slate-900 text-white';
      label = `HOJE • ${done}/${total}`;
    } else if (isComplete) {
      styleClass = 'border-emerald-300 bg-emerald-50 text-emerald-900';
      label = 'CONCLUÍDO ✓';
    }

    return `
      <button
        onclick="selectDayFromCalendar(${d.index})"
        class="p-3 rounded-xl border text-left transition-all ${styleClass}"
      >
        <div class="flex items-center justify-between">
          <span class="text-xs font-extrabold">${d.brDate}</span>
          <span class="text-[10px] font-bold opacity-75">#${d.dayNumber}</span>
        </div>
        <p class="text-[11px] opacity-80 truncate mt-0.5">${d.weekdayName}</p>
        <span class="inline-block mt-1.5 text-[10px] font-extrabold uppercase">${label}</span>
      </button>
    `;
  }).join('');

  document.getElementById('calendar-modal').classList.remove('hidden');
}

function closeCalendarModal() {
  document.getElementById('calendar-modal').classList.add('hidden');
}

function selectDayFromCalendar(idx) {
  if (idx < 0 || idx >= CLOSED_SCHEDULE.length) return;
  viewingDayIndex = idx;
  closeCalendarModal();
  renderApp();
}

async function generateSimulado() {
  const errBox = document.getElementById('simulado-error');
  errBox.classList.add('hidden');

  const apiKey = getApiKey();
  if (!apiKey) {
    errBox.textContent = '⚠️ Configure sua Chave API Gemini no botão "📲 App / IA" no topo da tela para gerar o Simulado.';
    errBox.classList.remove('hidden');
    return;
  }

  const count = parseInt(document.getElementById('simulado-q-count').value, 10) || 10;
  const btn = document.getElementById('btn-generate-simulado');
  const btnText = document.getElementById('btn-simulado-text');
  const spinner = document.getElementById('btn-simulado-spinner');

  btn.disabled = true;
  btnText.textContent = 'Elaborando prova estilo PM...';
  spinner.classList.remove('hidden');

  document.getElementById('simulado-quiz-container').classList.add('hidden');
  document.getElementById('simulado-result-box').classList.add('hidden');

  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

  const prompt = `Você é a banca examinadora oficial de concursos da Polícia Militar (estilo VUNESP / PM).
Elabore um simulado inédito com exatamente ${count} questões de múltipla escolha (5 alternativas: A, B, C, D, E), distribuídas equilibradamente entre: Língua Portuguesa, Matemática/Raciocínio Lógico, Noções de Direito/Constitucional, Atualidades e Noções de Informática.
Nível: Ensino Médio (Concurso Soldado PM).`;

  const payload = {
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
                alternativas: {
                  type: 'ARRAY',
                  items: { type: 'STRING' }
                },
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
  };

  try {
    const response = await fetchWithBackoff(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const result = await response.json();
    const rawJson = result?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawJson) throw new Error('Falha ao gerar questões.');

    const parsed = JSON.parse(rawJson);
    currentSimuladoQuestions = parsed.questoes || [];
    renderSimuladoQuestions();
  } catch (e) {
    errBox.textContent = 'Erro ao gerar o simulado. Verifique sua chave de API ou conexão e tente novamente.';
    errBox.classList.remove('hidden');
  } finally {
    btn.disabled = false;
    btnText.textContent = '🎯 Gerar Novo Simulado PM';
    spinner.classList.add('hidden');
  }
}

function renderSimuladoQuestions() {
  const list = document.getElementById('simulado-questions-list');
  const letters = ['A', 'B', 'C', 'D', 'E'];

  list.innerHTML = currentSimuladoQuestions.map((q, qIdx) => `
    <div class="p-4 sm:p-5 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-3">
      <div class="flex items-center justify-between gap-2">
        <span class="text-xs font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-slate-900 text-white">
          Questão ${q.numero || qIdx + 1}
        </span>
        <span class="text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-md border border-indigo-100">
          ${q.materia}
        </span>
      </div>
      <p class="text-sm font-semibold text-slate-900 leading-relaxed whitespace-pre-line">${q.enunciado}</p>
      <div class="space-y-2 pt-1">
        ${q.alternativas.map((alt, aIdx) => `
          <label class="flex items-start gap-3 p-3 rounded-xl bg-white border border-slate-200 hover:border-slate-900 cursor-pointer transition-all">
            <input type="radio" name="sim-q-${qIdx}" value="${aIdx}" class="mt-0.5 text-slate-900 focus:ring-slate-900" />
            <span class="text-xs sm:text-sm text-slate-800">
              <strong class="font-extrabold text-slate-900">${letters[aIdx]})</strong> ${alt.replace(/^[A-E]\)\s*/i, '')}
            </span>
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

  const userAnswers = [];
  for (let i = 0; i < currentSimuladoQuestions.length; i++) {
    const selected = document.querySelector(`input[name="sim-q-${i}"]:checked`);
    if (!selected) {
      errBox.textContent = `Responda todas as questões antes de finalizar (falta a Questão ${i + 1}).`;
      errBox.classList.remove('hidden');
      return;
    }
    userAnswers.push(parseInt(selected.value, 10));
  }

  let correctCount = 0;
  const wrongBySubject = {};
  const letters = ['A', 'B', 'C', 'D', 'E'];

  const reviewHtml = currentSimuladoQuestions.map((q, idx) => {
    const userChoice = userAnswers[idx];
    const isRight = userChoice === q.corretaIndex;
    if (isRight) {
      correctCount++;
    } else {
      wrongBySubject[q.materia] = (wrongBySubject[q.materia] || 0) + 1;
    }

    return `
      <div class="p-4 rounded-xl border ${isRight ? 'bg-emerald-50/60 border-emerald-200' : 'bg-rose-50/60 border-rose-200'} space-y-1.5">
        <div class="flex items-center justify-between gap-2">
          <span class="text-xs font-extrabold uppercase ${isRight ? 'text-emerald-800' : 'text-rose-800'}">
            ${isRight ? '✓ Acertou' : '✕ Errou'} • Questão ${q.numero || idx + 1} (${q.materia})
          </span>
          <span class="text-xs font-bold text-slate-700">Gabarito: ${letters[q.corretaIndex]}</span>
        </div>
        <p class="text-xs sm:text-sm font-semibold text-slate-900">${q.enunciado}</p>
        <p class="text-xs text-slate-700 leading-relaxed"><strong>Explicação:</strong> ${q.explicacao}</p>
      </div>
    `;
  }).join('');

  const totalQ = currentSimuladoQuestions.length;
  const score = Math.round((correctCount / totalQ) * 100);

  document.getElementById('simulado-final-score').textContent = score;
  document.getElementById('simulado-verdict-title').textContent =
    `Você acertou ${correctCount} de ${totalQ} questões`;
  document.getElementById('simulado-instructor-feedback').textContent =
    score >= 70
      ? 'Bom desempenho! Mantenha o ritmo e revise os pontos que geraram dúvida.'
      : 'Atenção: revise os tópicos errados no caderno de erros e resolva mais questões.';

  const tipsList = document.getElementById('simulado-tips-list');
  const weakSubjects = Object.entries(wrongBySubject);
  if (weakSubjects.length === 0) {
    tipsList.innerHTML = '<li>Excelente domínio geral! Continue fazendo revisões periódicas.</li>';
  } else {
    tipsList.innerHTML = weakSubjects.map(([subj, qty]) =>
      `<li>Reforce <strong>${subj}</strong> (${qty} ${qty === 1 ? 'erro' : 'erros'} neste simulado) com teoria rápida e +15 questões.</li>`
    ).join('');
  }

  document.getElementById('simulado-review-list').innerHTML = reviewHtml;
  document.getElementById('simulado-result-box').classList.remove('hidden');

  appState.simuladoHistory.unshift({
    date: formatBR(getEffectiveTodayISO()),
    score,
    correct: correctCount,
    total: totalQ
  });
  saveState();
  renderSimuladoHistory();
}

function renderSimuladoHistory() {
  const box = document.getElementById('simulado-history-box');
  const list = document.getElementById('simulado-history-list');
  if (!box || !list) return;

  if (!appState.simuladoHistory.length) {
    box.classList.add('hidden');
    return;
  }

  box.classList.remove('hidden');
  list.innerHTML = appState.simuladoHistory.slice(0, 10).map(item => `
    <div class="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm">
      <span class="font-semibold text-slate-700">${item.date} • ${item.correct}/${item.total} acertos</span>
      <span class="font-extrabold text-slate-900">${item.score}/100</span>
    </div>
  `).join('');
}

function populateEssayTopics() {
  const select = document.getElementById('essay-topic-select');
  if (!select) return;
  PM_ESSAY_TOPICS.forEach((topic, idx) => {
    const opt = document.createElement('option');
    opt.value = topic;
    opt.textContent = `${idx + 1}. ${topic}`;
    select.appendChild(opt);
  });
}

function selectPresetTopic(val) {
  const input = document.getElementById('essay-topic');
  if (input && val) input.value = val;
}

function pickRandomTopic() {
  const idx = Math.floor(Math.random() * PM_ESSAY_TOPICS.length);
  const topic = PM_ESSAY_TOPICS[idx];
  const select = document.getElementById('essay-topic-select');
  const input = document.getElementById('essay-topic');
  if (select) select.value = topic;
  if (input) input.value = topic;
}

function updateWordCount() {
  const textarea = document.getElementById('essay-text');
  const counter = document.getElementById('word-count');
  if (!textarea || !counter) return;
  const words = textarea.value.trim() ? textarea.value.trim().split(/\s+/).length : 0;
  counter.textContent = `${words} ${words === 1 ? 'palavra' : 'palavras'}`;
}

function handleFileUpload(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    const textarea = document.getElementById('essay-text');
    if (textarea) {
      textarea.value = String(e.target?.result || '');
      updateWordCount();
    }
  };
  reader.readAsText(file);
}

function handleImageUpload(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    const dataUrl = String(e.target?.result || '');
    const base64 = dataUrl.split(',')[1] || '';
    uploadedEssayImage = {
      name: file.name,
      mimeType: file.type || 'image/jpeg',
      base64
    };
    const previewContainer = document.getElementById('photo-preview-container');
    const previewImg = document.getElementById('photo-preview-img');
    const fileNameEl = document.getElementById('photo-file-name');
    if (previewImg) previewImg.src = dataUrl;
    if (fileNameEl) fileNameEl.textContent = file.name;
    if (previewContainer) previewContainer.classList.remove('hidden');
  };
  reader.readAsDataURL(file);
}

function clearUploadedImage() {
  uploadedEssayImage = null;
  const previewContainer = document.getElementById('photo-preview-container');
  const previewImg = document.getElementById('photo-preview-img');
  if (previewImg) previewImg.src = '';
  if (previewContainer) previewContainer.classList.add('hidden');
  const camInput = document.getElementById('essay-camera-input');
  const galInput = document.getElementById('essay-gallery-input');
  if (camInput) camInput.value = '';
  if (galInput) galInput.value = '';
}

async function correctEssay() {
  const errBox = document.getElementById('essay-error');
  errBox.classList.add('hidden');

  const apiKey = getApiKey();
  if (!apiKey) {
    errBox.textContent = '⚠️ Configure sua Chave API Gemini no botão "📲 App / IA" no topo da tela para corrigir a redação.';
    errBox.classList.remove('hidden');
    return;
  }

  const topic = (document.getElementById('essay-topic')?.value || '').trim();
  const essayText = (document.getElementById('essay-text')?.value || '').trim();

  if (!uploadedEssayImage && !essayText) {
    errBox.textContent = 'Envie uma foto da redação ou digite/cole o texto antes de corrigir.';
    errBox.classList.remove('hidden');
    return;
  }

  const btn = document.getElementById('btn-correct-essay');
  const btnText = document.getElementById('btn-correct-text');
  const spinner = document.getElementById('btn-correct-spinner');
  btn.disabled = true;
  btnText.textContent = 'Corrigindo...';
  spinner.classList.remove('hidden');

  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;
  const parts = [];

  if (uploadedEssayImage) {
    parts.push({
      inlineData: {
        mimeType: uploadedEssayImage.mimeType,
        data: uploadedEssayImage.base64
      }
    });
  }

  parts.push({
    text: `Avalie esta redação dissertativa-argumentativa no padrão de concursos da Polícia Militar (0 a 100 pontos).
Tema: ${topic || 'Não especificado'}.
${essayText ? `Texto digitado:\n${essayText}` : 'Transcreva fielmente a redação manuscrita da imagem antes de avaliar.'}
Retorne um JSON com: notaTotal (0-100), resumo, transcricao, gramaticaNota (0-30), gramaticaComentario, estruturaNota (0-30), estruturaComentario, temaNota (0-40), temaComentario.`
  });

  try {
    const res = await fetchWithBackoff(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts }],
        generationConfig: { responseMimeType: 'application/json' }
      })
    });
    const data = await res.json();
    const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
    const parsed = JSON.parse(raw);

    document.getElementById('result-score').textContent = parsed.notaTotal ?? 0;
    document.getElementById('result-summary').textContent = parsed.resumo || '';
    document.getElementById('score-gramatica').textContent = `${parsed.gramaticaNota ?? 0}/30`;
    document.getElementById('comment-gramatica').textContent = parsed.gramaticaComentario || '';
    document.getElementById('score-estrutura').textContent = `${parsed.estruturaNota ?? 0}/30`;
    document.getElementById('comment-estrutura').textContent = parsed.estruturaComentario || '';

    const scoreTemaEl = document.getElementById('score-tema');
    const commentTemaEl = document.getElementById('comment-tema');
    if (scoreTemaEl) scoreTemaEl.textContent = `${parsed.temaNota ?? 0}/40`;
    if (commentTemaEl) commentTemaEl.textContent = parsed.temaComentario || '';

    const transBox = document.getElementById('transcription-box');
    const transText = document.getElementById('result-transcription');
    if (parsed.transcricao && transBox && transText) {
      transText.textContent = parsed.transcricao;
      transBox.classList.remove('hidden');
    }

    document.getElementById('essay-result').classList.remove('hidden');
    appState.essayHistory.unshift({
      date: formatBR(getEffectiveTodayISO()),
      topic: topic || 'Tema Livre',
      score: parsed.notaTotal ?? 0
    });
    saveState();
    renderEssayHistory();
  } catch (e) {
    errBox.textContent = 'Erro ao corrigir a redação. Verifique sua chave de API e tente novamente.';
    errBox.classList.remove('hidden');
  } finally {
    btn.disabled = false;
    btnText.textContent = 'Corrigir Redação';
    spinner.classList.add('hidden');
  }
}

function renderEssayHistory() {
  const box = document.getElementById('essay-history-box');
  const list = document.getElementById('essay-history-list');
  if (!box || !list) return;
  if (!appState.essayHistory.length) {
    box.classList.add('hidden');
    return;
  }
  box.classList.remove('hidden');
  list.innerHTML = appState.essayHistory.slice(0, 10).map(item => `
    <div class="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm">
      <span class="font-semibold text-slate-700 truncate pr-2">${item.date} • ${item.topic}</span>
      <span class="font-extrabold text-slate-900 shrink-0">${item.score}/100</span>
    </div>
  `).join('');
}

function switchTab(tabName) {
  ['cronograma', 'simulado', 'redacao'].forEach(t => {
    const sec = document.getElementById(`section-${t}`);
    const btn = document.getElementById(`tab-btn-${t}`);
    if (sec) sec.classList.toggle('hidden', t !== tabName);
    if (btn) {
      btn.className = btn.className
        .replace('tab-active', '')
        .replace('tab-inactive', '')
        .trim() + ' ' + (t === tabName ? 'tab-active' : 'tab-inactive');
    }
  });
}

function openAppModal() {
  const modal = document.getElementById('app-modal');
  const input = document.getElementById('api-key-input');
  if (input) input.value = appState.customApiKey || '';
  if (modal) modal.classList.remove('hidden');
}

function closeAppModal() {
  const modal = document.getElementById('app-modal');
  if (modal) modal.classList.add('hidden');
}

function showToast(title, message) {
  const toast = document.getElementById('toast-notification');
  const titleEl = document.getElementById('toast-title');
  const msgEl = document.getElementById('toast-message');
  if (!toast || !titleEl || !msgEl) return;
  titleEl.textContent = title;
  msgEl.textContent = message;
  toast.classList.remove('hidden');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.add('hidden'), 2600);
}

async function fetchWithBackoff(url, options, retries = 3, delay = 700) {
  for (let i = 0; i < retries; i++) {
    const response = await fetch(url, options);
    if (response.ok || i === retries - 1) return response;
    await new Promise(r => setTimeout(r, delay * Math.pow(2, i)));
  }
}

document.addEventListener('DOMContentLoaded', () => {
  viewingDayIndex = 0;
  populateEssayTopics();
  updateNotificationButton();
  renderApp();
});
