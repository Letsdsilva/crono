// ==================== CONFIGURAÇÃO POR MATÉRIA (MISSÃO + ALERTAS 09H/17H/21H + SIMULADO 7 DIAS + REDAÇÃO 1X/SEMANA) ====================
const START_DATE_ISO = '2026-11-28';
const CALC_BASE_DATE_ISO = '2026-11-30';
const TARGET_END_DATE_ISO = '2027-02-27';
const XP_PER_LESSON = 10;
const XP_DAILY_MISSION = 25;
const SIMULADO_EVERY_N_DAYS = 7;
const STORAGE_KEY = 'pm_estudos_materias_v5';

const CHARGE_CONFIGS = {
  '09:00': {
    hour: 9,
    icon: '🚨',
    title: 'COBRANÇA DAS 09H • HORA DE ASSISTIR AULA!',
    badge: 'Chamada 09:00',
    message: 'As aulas começam às 09h00! Abra a matéria, assista sua aula, faça as 15 perguntas do tema de hoje e tique aqui.',
    quotes: [
      '"JÁ DEU 09H! A AULA COMEÇOU, PARA DE ENROLAR E VAI ASSISTIR AGORA!"',
      '"09H NA CONTA! QUEM QUER FARDA NÃO ESPERA VONTADE, ASSISTA A AULA E TIQUE AQUI."',
      '"CHAMADA DAS 09H! ABRA O CURSO E COMECE A ASSISTIR SUA AULA."'
    ]
  },
  '17:00': {
    hour: 17,
    icon: '⏰',
    title: 'COBRANÇA DAS 17H • NÃO DEIXE ACUMULAR!',
    badge: 'Chamada 17:00',
    message: 'Já são 17h! Garanta a aula de hoje, responda as 15 perguntas do tema estudado e não deixe o TAF passar.',
    quotes: [
      '"17H NA TELA! SE AINDA NÃO ASSISTIU AULA HOJE, VAI FICAR CORRENDO ATRÁS DEPOIS!"',
      '"JÁ SÃO 17H! NÃO EMPURRA COM A BARRIGA, ASSISTA SUA AULA E MARQUE O XP."',
      '"COBRANÇA DAS 17H: QUEM ESTUDA TODO DIA CHEGA NA FRENTE NA PROVA."'
    ]
  },
  '21:00': {
    hour: 21,
    icon: '🛑',
    title: 'HORA LIMITE 21H • ÚLTIMA CHAMADA DO DIA!',
    badge: 'Limite 21:00',
    message: 'Hora limite das 21h00! Feche a aula de hoje, marque as 15 perguntas e o TAF antes de encerrar o dia.',
    quotes: [
      '"HORA LIMITE 21H! ÚLTIMA CHANCE DO DIA PRA ASSISTIR AULA E NÃO ZERAR A DISCIPLINA!"',
      '"JÁ DEU 21H! BATE A META DE HOJE AGORA OU VAI ACUMULAR AMANHÃ."',
      '"21H • HORA LIMITE! FOCO TOTAL: ASSISTA, TIQUE A AULA E DURMA COM DEVER CUMPRIDO."'
    ]
  }
};

const DAILY_ROUTINE_TASKS = [
  {
    id: 'questions-15-today',
    title: 'Responder 15 perguntas do tema estudado hoje',
    subtitle: 'Fixação imediata do conteúdo visto na aula do dia.',
    xp: 15
  },
  {
    id: 'taf-daily',
    title: 'Treino Físico (TAF) do dia',
    subtitle: 'Corrida, abdominal, flexão ou barra/agilidade conforme o plano.',
    xp: 15
  },
  {
    id: 'weekly-essay',
    title: 'Redação da semana (1x na semana • foto no caderno)',
    subtitle: 'Escreva à mão no caderno e envie a foto na aba Redação (Foto).',
    xp: 20
  }
];

function buildLessonsList(prefix, total, topics = []) {
  return Array.from({ length: total }, (_, i) => {
    const num = String(i + 1).padStart(2, '0');
    const topic = topics[i] || 'Conteúdo da Grade & Questões da Banca';
    return `${prefix} ${num} • ${topic}`;
  });
}

const SUBJECTS_CONFIG = [
  {
    key: 'portugues',
    name: 'Língua Portuguesa',
    icon: '📘',
    color: 'bg-blue-600',
    lessons: buildLessonsList('Português', 23, [
      'Interpretação de Textos: ideia central e inferência',
      'Tipologia e Gêneros Textuais',
      'Coesão e Coerência Textual',
      'Ortografia Oficial e Emprego das Letras',
      'Acentuação Gráfica e Regras Atuais',
      'Crase: casos obrigatórios, proibidos e facultativos',
      'Classes de Palavras: Substantivo e Adjetivo',
      'Classes de Palavras: Pronomes (pessoais, relativos e demonstrativos)',
      'Verbos: tempos, modos e vozes verbais',
      'Concordância Verbal: regras gerais e casos especiais',
      'Concordância Nominal',
      'Regência Verbal e Nominal',
      'Colocação Pronominal (próclise, ênclise e mesóclise)',
      'Pontuação: uso da vírgula, ponto e vírgula e travessão',
      'Sintaxe da Oração: termos essenciais e integrantes',
      'Período Composto por Coordenação',
      'Período Composto por Subordinação: substantivas',
      'Período Composto por Subordinação: adjetivas e adverbiais',
      'Semântica: sinonímia, antonímia, denotação e conotação',
      'Figuras de Linguagem mais cobradas',
      'Reescrita de Frases e Equivalência',
      'Revisão Geral de Questões VUNESP / PM (Parte 1)',
      'Revisão Geral de Questões VUNESP / PM (Parte 2)'
    ])
  },
  {
    key: 'matematica',
    name: 'Matemática / RLM',
    icon: '📐',
    color: 'bg-indigo-600',
    lessons: buildLessonsList('Matemática', 30, [
      'Operações Básicas com Números Inteiros',
      'Frações, Números Decimais e Dízimas Periódicas',
      'Potenciação, Radiciação e Notação Científica',
      'MMC e MDC em Problemas Práticos',
      'Razão e Proporção',
      'Divisão Proporcional',
      'Regra de Três Simples',
      'Regra de Três Composta',
      'Porcentagem: cálculos diretos, aumentos e descontos',
      'Juros Simples e Aplicações',
      'Equações do 1º Grau e Problemas',
      'Sistemas de Equações do 1º Grau',
      'Equações do 2º Grau e Análise de Raízes',
      'Unidades de Medida: comprimento, massa, capacidade e tempo',
      'Geometria Plana: ângulos e triângulos',
      'Geometria Plana: quadriláteros e polígonos',
      'Perímetro e Área de Figuras Planas',
      'Circunferência e Círculo',
      'Geometria Espacial: prismas, cubos e paralelepípedos',
      'Geometria Espacial: cilindros, cones e esfera',
      'Estatística Básica: média, moda, mediana e gráficos',
      'Princípio Fundamental da Contagem (PFC)',
      'Noções de Probabilidade',
      'Raciocínio Lógico: proposições e conectivos',
      'Tabela-Verdade e Equivalências Lógicas',
      'Negação de Proposições e Quantificadores',
      'Sequências Lógicas e Padrões Numéricos',
      'Problemas de Verdades e Mentiras',
      'Bateria de Questões de Matemática PM (Parte 1)',
      'Bateria de Questões de Matemática PM (Parte 2)'
    ])
  },
  {
    key: 'direito',
    name: 'Noções de Direito',
    icon: '⚖️',
    color: 'bg-amber-500',
    lessons: buildLessonsList('Direito', 20, [
      'CF/88: Princípios Fundamentais (Arts. 1º a 4º)',
      'Direitos e Garantias Fundamentais: vida, liberdade e igualdade',
      'Direitos Individuais e Coletivos: casa, sigilo e prisão',
      'Remédios Constitucionais: habeas corpus, mandado de segurança e afins',
      'Nacionalidade e Direitos Políticos',
      'Organização do Estado e Competências',
      'Administração Pública: princípios (LIMPE)',
      'Servidores Públicos e Regime Disciplinar',
      'Segurança Pública na Constituição (Art. 144)',
      'Direitos Humanos: fundamentos e tratados internacionais',
      'Direitos Humanos e Atuação Policial',
      'Noções de Direito Penal: aplicação da lei penal',
      'Crime: fato típico, ilicitude e culpabilidade',
      'Crimes contra a Pessoa e contra o Patrimônio',
      'Crimes contra a Administração Pública',
      'Abuso de Autoridade (Lei 13.869/2019) – pontos essenciais',
      'Noções de Processo Penal: inquérito policial e prisão em flagrante',
      'Estatuto da Criança e do Adolescente (ECA) – pontos de prova',
      'Revisão de Artigos Mais Cobrados (Parte 1)',
      'Revisão de Artigos Mais Cobrados (Parte 2)'
    ])
  },
  {
    key: 'atualidades',
    name: 'História, Geo & Atualidades',
    icon: '🌍',
    color: 'bg-teal-600',
    lessons: buildLessonsList('Atualidades', 15, [
      'História do Brasil: Período Colonial e Estrutura Social',
      'Brasil Império e Transição para a República',
      'República Velha e Era Vargas',
      'Período Democrático (1946–1964) e Regime Militar',
      'Redemocratização e Constituição de 1988',
      'História Geral: Revoluções, Guerras Mundiais e Guerra Fria',
      'Geografia do Brasil: relevo, hidrografia, clima e biomas',
      'Urbanização, População e Dinâmica Demográfica',
      'Geografia Econômica, Energia e Infraestrutura',
      'Geopolítica Mundial e Relações Internacionais',
      'Segurança Pública, Cidadania e Meio Ambiente na Atualidade',
      'Tecnologia, Economia Digital e Sociedade Contemporânea',
      'Atualidades Brasileiras: políticas públicas e cenários recentes',
      'Questões de História e Geografia PM',
      'Revisão Final de Atualidades e Temas Quentes'
    ])
  },
  {
    key: 'informatica',
    name: 'Noções de Informática',
    icon: '💻',
    color: 'bg-cyan-600',
    lessons: buildLessonsList('Informática', 12, [
      'Hardware: CPU, memória RAM, SSD/HD e periféricos',
      'Sistemas Operacionais: Windows (atalhos, explorador e configurações)',
      'Sistemas Operacionais: Linux e conceitos básicos',
      'Editor de Texto (Word / LibreOffice Writer): formatação e recursos',
      'Planilhas Eletrônicas (Excel / LibreOffice Calc): fórmulas e funções',
      'Apresentações (PowerPoint / LibreOffice Impress)',
      'Redes de Computadores, Internet e Intranet',
      'Navegadores, URL, Cookies, Histórico e Download',
      'Correio Eletrônico e Ferramentas de Nuvem (Drive)',
      'Segurança da Informação: malwares, phishing, antivírus e backup',
      'Assinatura Digital, Criptografia e LGPD',
      'Simulado Direcionado de Informática PM'
    ])
  },
  {
    key: 'redacao',
    name: 'Redação',
    icon: '✍️',
    color: 'bg-rose-600',
    lessons: buildLessonsList('Redação', 10, [
      'Estrutura Dissertativo-Argumentativa: introdução, desenvolvimento e conclusão',
      'Como interpretar o recorte temático e não fugir ao tema',
      'Construção de Tese Clara e Projeto de Texto',
      'Desenvolvimento de Parágrafos: argumento, repertório e fechamento',
      'Coesão Referencial e Sequencial (conectivos sem repetição)',
      'Conclusão Eficaz e Proposta/Fechamento Coerente',
      'Erros Gramaticais que Mais Derrubam Nota na Redação',
      'Treino Cronometrado 01: Escrita no Caderno + Foto',
      'Treino Cronometrado 02: Escrita no Caderno + Foto',
      'Revisão Final e Ajuste de Pontos Fracos na Redação'
    ])
  },
  {
    key: 'taf',
    name: 'Treino Físico (TAF)',
    icon: '🏃',
    color: 'bg-emerald-600',
    lessons: buildLessonsList('TAF', 10, [
      'Avaliação Inicial, Aquecimento e Mobilidade Articular',
      'Corrida Contínua: base aeróbica e controle de respiração',
      'Corrida de 12 Minutos: estratégia de ritmo e passada',
      'Flexão Abdominal: execução correta e resistência',
      'Flexão de Braços no Solo: técnica, postura e progressão',
      'Barra Fixa / Isometria: fortalecimento e adaptação',
      'Corrida de 50m / Agilidade: explosão e saída',
      'Circuito Combinado Estilo TAF (Parte 1)',
      'Circuito Combinado Estilo TAF (Parte 2)',
      'Simulado Completo de TAF e Recuperação Ativa'
    ])
  }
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
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${d}/${m}/${y}`;
}

function getRealTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getDaysUntilTarget(fromISO = CALC_BASE_DATE_ISO, toISO = TARGET_END_DATE_ISO) {
  const d1 = parseISO(fromISO);
  const d2 = parseISO(toISO);
  return Math.max(0, Math.round((d2 - d1) / (1000 * 60 * 60 * 24)) + 1);
}

function getElapsedDaysFromStart(startISO = START_DATE_ISO, currentISO = getRealTodayISO()) {
  const d1 = parseISO(startISO);
  const d2 = parseISO(currentISO);
  return Math.max(0, Math.round((d2 - d1) / (1000 * 60 * 60 * 24)));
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
        routineTasks: parsed.routineTasks || {},
        completedMissions: parsed.completedMissions || {},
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
    routineTasks: {},
    completedMissions: {},
    subjectNotes: {},
    essayHistory: [],
    simuladoHistory: [],
    customApiKey: '',
    notifiedSlots: {}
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
  const val = document.getElementById('api-key-input').value.trim();
  appState.customApiKey = val;
  saveState();
  const status = document.getElementById('api-key-status');
  status.classList.remove('hidden');
  setTimeout(() => status.classList.add('hidden'), 3000);
}

function emitAlertSoundAndVibrate(slotKey) {
  try {
    if (navigator.vibrate) {
      navigator.vibrate(slotKey === '21:00' ? [300, 120, 300, 120, 400] : [250, 120, 250]);
    }
  } catch (e) {}

  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const beeps = slotKey === '21:00' ? 3 : 2;
    const freq = slotKey === '21:00' ? 880 : slotKey === '17:00' ? 740 : 660;

    for (let i = 0; i < beeps; i++) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, now + i * 0.25);
      gain.gain.setValueAtTime(0.12, now + i * 0.25);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.25 + 0.18);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.25);
      osc.stop(now + i * 0.25 + 0.2);
    }
  } catch (e) {}
}

function enableAlertsAndSound() {
  emitAlertSoundAndVibrate('09:00');
  if (!('Notification' in window)) {
    alert('Som/vibração testados! Deixe a página aberta ou fixada na tela inicial para os alertas das 09h, 17h e 21h.');
    return;
  }
  Notification.requestPermission().then(permission => {
    updateAlertsButton();
    if (permission === 'granted') {
      new Notification('🔔 ALERTAS ATIVADOS (09H / 17H / LIMITE 21H)!', {
        body: 'Vou emitir alerta às 09h00, 17h00 e 21h00 (hora limite) para você cumprir a missão do dia!'
      });
    }
  });
}

function updateAlertsButton() {
  const btn = document.getElementById('btn-enable-alerts');
  if (!btn) return;
  if ('Notification' in window && Notification.permission === 'granted') {
    btn.textContent = '🔔 09h/17h/21h Ativos';
    btn.className = 'px-3 py-2.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-extrabold transition-colors';
  }
}

function getExactAlertSlot(hour, minute) {
  if (minute !== 0) return null;
  if (hour === 9) return '09:00';
  if (hour === 17) return '17:00';
  if (hour === 21) return '21:00';
  return null;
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
    document.getElementById('charge-alert-message').textContent =
      `${cfg.message} (${stats.totalDone}/${stats.totalAvailable} aulas marcadas)`;
    document.getElementById('charge-alert-quote').textContent = quote;
    banner.classList.remove('hidden');
    if (forceBanner) {
      banner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  emitAlertSoundAndVibrate(slotKey);

  if ('Notification' in window && Notification.permission === 'granted') {
    new Notification(`${cfg.icon} ${cfg.title}`, {
      body: quote.replace(/"/g, '')
    });
  }

  showToast(`${cfg.icon} ${cfg.badge}`, 'Alerta emitido!');
}

function checkScheduleAlerts() {
  const now = new Date();
  const hour = now.getHours();
  const minute = now.getMinutes();

  const bannerSlot = getBannerSlotForCurrentHour(hour);
  const banner = document.getElementById('schedule-charge-alert');
  const stats = evaluateProgress();

  if (!bannerSlot) {
    if (banner) banner.classList.add('hidden');
  } else {
    const cfg = CHARGE_CONFIGS[bannerSlot];
    const quote = cfg.quotes[stats.totalDone % cfg.quotes.length];
    if (banner) {
      document.getElementById('charge-alert-icon').textContent = cfg.icon;
      document.getElementById('charge-alert-title').textContent = cfg.title;
      document.getElementById('charge-alert-badge').textContent = cfg.badge;
      document.getElementById('charge-alert-message').textContent =
        `${cfg.message} (${stats.totalDone}/${stats.totalAvailable} aulas marcadas)`;
      document.getElementById('charge-alert-quote').textContent = quote;
      banner.classList.remove('hidden');
    }
  }

  const exactSlot = getExactAlertSlot(hour, minute);
  if (exactSlot) {
    const todayISO = getRealTodayISO();
    const slotMarkKey = `${todayISO}_${exactSlot}`;
    if (!appState.notifiedSlots[slotMarkKey]) {
      appState.notifiedSlots[slotMarkKey] = true;
      saveState();
      const cfg = CHARGE_CONFIGS[exactSlot];
      const quote = cfg.quotes[stats.totalDone % cfg.quotes.length];
      emitAlertSoundAndVibrate(exactSlot);
      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification(`${cfg.icon} ${cfg.title}`, {
          body: quote.replace(/"/g, '')
        });
      }
      showToast(`${cfg.icon} ${cfg.badge}`, 'Hora da missão!');
    }
  }
}

function getNextUncompletedLesson() {
  for (const subj of SUBJECTS_CONFIG) {
    for (let i = 0; i < subj.lessons.length; i++) {
      const id = `${subj.key}-aula-${i + 1}`;
      if (!appState.completedLessons[id]) {
        return { subject: subj, title: subj.lessons[i], index: i + 1 };
      }
    }
  }
  return null;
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

  const todayISO = getRealTodayISO();
  const missionDone = !!appState.completedMissions[todayISO];
  const routineDoneCount = DAILY_ROUTINE_TASKS.filter(t => !!appState.routineTasks[`${todayISO}_${t.id}`]).length;
  const routineXp = DAILY_ROUTINE_TASKS.reduce((acc, t) =>
    acc + (appState.routineTasks[`${todayISO}_${t.id}`] ? t.xp : 0), 0
  );

  const xp = totalDone * XP_PER_LESSON + routineXp + (missionDone ? XP_DAILY_MISSION : 0);
  const daysWindow = getDaysUntilTarget(CALC_BASE_DATE_ISO, TARGET_END_DATE_ISO);
  const remainingLessons = Math.max(0, totalAvailable - totalDone);
  const recommendedPerDay = daysWindow > 0 ? (remainingLessons / daysWindow).toFixed(1) : remainingLessons;

  return {
    totalDone,
    totalAvailable,
    perSubject,
    xp,
    elapsedDays,
    dayInCycle,
    simuladoDueToday,
    daysUntilNextSimulado,
    missionDone,
    routineDoneCount,
    daysWindow,
    recommendedPerDay
  };
}

function renderDailyMissionCard(stats) {
  const nextLesson = getNextUncompletedLesson();
  const dayLabel = document.getElementById('mission-day-label');
  const statusBadge = document.getElementById('mission-status-badge');
  const headline = document.getElementById('daily-mission-headline');
  const subtext = document.getElementById('daily-mission-subtext');
  const checkbox = document.getElementById('daily-mission-checkbox');
  const cbLabel = document.getElementById('daily-mission-checkbox-label');

  if (dayLabel) {
    dayLabel.textContent = `Dia ${stats.dayInCycle}/7 do ciclo • ${stats.daysWindow} dias restantes`;
  }

  if (nextLesson) {
    headline.textContent = `Assistir "${nextLesson.title}" + responder 15 perguntas do tema de hoje + fazer o TAF`;
  } else {
    headline.textContent = 'Revisão geral + responder 15 perguntas do tema de hoje + fazer o TAF';
  }

  const simNote = stats.simuladoDueToday
    ? '🎯 HOJE TEM SIMULADO PM (ciclo de 7 dias)!'
    : `Próximo Simulado PM em ${stats.daysUntilNextSimulado} ${stats.daysUntilNextSimulado === 1 ? 'dia' : 'dias'}.`;

  subtext.innerHTML = `${simNote} • <strong>Redação 1x na semana</strong> (foto no caderno). Alertas automáticos às <strong>09h00</strong>, <strong>17h00</strong> e <strong>21h00</strong> (limite).`;

  if (checkbox) checkbox.checked = stats.missionDone;
  if (cbLabel) {
    cbLabel.textContent = stats.missionDone
      ? 'Missão do Dia Cumprida Hoje (+25 XP ✓)'
      : 'Marcar Missão do Dia como Cumprida (+25 XP)';
  }

  if (statusBadge) {
    if (stats.missionDone) {
      statusBadge.textContent = 'Cumprida Hoje ✓';
      statusBadge.className = 'text-xs font-extrabold px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 self-start sm:self-center';
    } else {
      statusBadge.textContent = 'Pendente Hoje';
      statusBadge.className = 'text-xs font-extrabold px-3 py-1 rounded-lg bg-rose-500/20 text-rose-200 border border-rose-500/40 self-start sm:self-center';
    }
  }
}

function toggleDailyMission(isChecked) {
  const todayISO = getRealTodayISO();
  if (isChecked) {
    appState.completedMissions[todayISO] = true;
    showToast('+25 XP', 'Missão do dia concluída!');
  } else {
    delete appState.completedMissions[todayISO];
  }
  saveState();
  renderApp();
}

function renderApp() {
  const stats = evaluateProgress();
  document.getElementById('header-start-date').textContent = formatBR(appState.startedAt);
  document.getElementById('total-lessons-done-big').textContent = `${stats.totalDone} / ${stats.totalAvailable}`;

  const summaryEl = document.getElementById('lessons-window-summary');
  if (summaryEl) {
    summaryEl.textContent = `aulas feitas • ${stats.daysWindow} dias (30/11 a 27/02) • ~${stats.recommendedPerDay} aulas/dia`;
  }

  document.getElementById('total-xp').textContent = stats.xp;
  document.getElementById('simulados-completed-count').textContent = appState.simuladoHistory.length;

  let rank = 'Recruta', badge = '🎖️';
  if (stats.xp >= 800) { rank = 'Tenente'; badge = '🌟'; }
  else if (stats.xp >= 500) { rank = 'Sargento'; badge = '⭐'; }
  else if (stats.xp >= 250) { rank = 'Cabo'; badge = '🛡️'; }
  else if (stats.xp >= 100) { rank = 'Soldado'; badge = '⚔️'; }
  document.getElementById('rank-name').textContent = rank;
  document.getElementById('rank-badge').textContent = badge;

  const cyclePct = Math.round((stats.dayInCycle / SIMULADO_EVERY_N_DAYS) * 100);
  document.getElementById('cycle-progress-label').textContent = `Dia ${stats.dayInCycle}/7`;
  document.getElementById('simulado-cycle-bar').style.width = `${cyclePct}%`;

  const cycleText = document.getElementById('simulado-cycle-text');
  const cycleBtn = document.getElementById('btn-go-simulado-cycle');
  const dayBadge = document.getElementById('simulado-day-badge');
  const simInfo = document.getElementById('simulado-schedule-info');

  if (stats.simuladoDueToday) {
    cycleText.textContent = `🎯 HOJE É DIA DE SIMULADO PM! Ciclo de 7 dias completo (${stats.elapsedDays} dias de jornada).`;
    cycleText.className = 'text-xs sm:text-sm font-black text-emerald-300';
    cycleBtn.className = 'px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs sm:text-sm font-black shrink-0 transition-colors simulado-ready';
    if (dayBadge) dayBadge.textContent = 'Dia do Simulado (7 dias)';
    if (simInfo) simInfo.textContent = 'Hoje completou o ciclo de 7 dias! Faça seu Simulado PM e confira as dicas do Instrutor.';
  } else {
    const plural = stats.daysUntilNextSimulado === 1 ? 'dia' : 'dias';
    cycleText.textContent = `Próximo Simulado PM em ${stats.daysUntilNextSimulado} ${plural} (ciclo a cada 7 dias • Dia ${stats.dayInCycle} de 7).`;
    cycleText.className = 'text-xs sm:text-sm font-bold text-amber-300';
    cycleBtn.className = 'px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs sm:text-sm font-extrabold shrink-0 transition-colors';
    if (dayBadge) dayBadge.textContent = `Faltam ${stats.daysUntilNextSimulado} ${plural}`;
    if (simInfo) simInfo.textContent = `O Simulado PM dispara a cada 7 dias (próximo em ${stats.daysUntilNextSimulado} ${plural}). Você também pode gerar quando quiser.`;
  }

  const weeklyEssayStatus = document.getElementById('weekly-essay-status-text');
  if (weeklyEssayStatus) {
    const essaysCount = appState.essayHistory.length;
    weeklyEssayStatus.textContent = `✍️ Redação semanal: 1x na semana • ${essaysCount} ${essaysCount === 1 ? 'redação avaliada' : 'redações avaliadas'}.`;
  }

  renderDailyMissionCard(stats);
  renderDailyRoutineTasks(stats.routineDoneCount);
  renderSubjectTabs(stats.perSubject);
  renderActiveSubjectLessons(stats.perSubject);
  renderSubjectsProgressGrid(stats.perSubject, stats.totalDone, stats.totalAvailable);
  renderEssayHistory();
  renderSimuladoHistory();
  checkScheduleAlerts();
}

function renderDailyRoutineTasks(doneCount) {
  const todayISO = getRealTodayISO();
  const list = document.getElementById('daily-routine-tasks-list');
  const counter = document.getElementById('daily-tasks-counter');

  if (counter) {
    counter.textContent = `${doneCount} / ${DAILY_ROUTINE_TASKS.length} tarefas marcadas hoje`;
  }

  list.innerHTML = DAILY_ROUTINE_TASKS.map(task => {
    const key = `${todayISO}_${task.id}`;
    const isChecked = !!appState.routineTasks[key];

    return `
      <label class="lesson-done flex items-center gap-3.5 p-3.5 rounded-xl border transition-all cursor-pointer select-none ${
        isChecked
          ? 'bg-emerald-50/70 border-emerald-200'
          : 'bg-slate-50 hover:bg-slate-100 border-slate-200'
      }">
        <input
          type="checkbox"
          ${isChecked ? 'checked' : ''}
          onchange="toggleRoutineTask('${task.id}', this.checked)"
          class="w-5 h-5 rounded-md border-slate-300 text-slate-900 focus:ring-slate-900 cursor-pointer shrink-0"
        />
        <div class="flex-1 min-w-0">
          <p class="text-sm font-extrabold leading-snug ${isChecked ? 'line-through text-slate-400' : 'text-slate-900'}">
            ${task.title}
          </p>
          <p class="text-xs text-slate-500 mt-0.5">${task.subtitle}</p>
        </div>
        <span class="text-xs font-extrabold px-2.5 py-1 rounded-lg shrink-0 ${
          isChecked ? 'bg-emerald-100 text-emerald-800' : 'bg-white border border-slate-200 text-slate-600'
        }">
          ${isChecked ? `+${task.xp} XP ✓` : `+${task.xp} XP`}
        </span>
      </label>
    `;
  }).join('');
}

function toggleRoutineTask(taskId, isChecked) {
  const todayISO = getRealTodayISO();
  const key = `${todayISO}_${taskId}`;
  if (isChecked) {
    appState.routineTasks[key] = true;
    showToast('✅ Tarefa Feita', 'Bom ritmo na rotina!');
  } else {
    delete appState.routineTasks[key];
  }
  saveState();
  renderApp();
}

function renderSubjectTabs(perSubject) {
  const bar = document.getElementById('subject-tabs-bar');
  if (!bar) return;
  bar.innerHTML = SUBJECTS_CONFIG.map(subj => {
    const isActive = subj.key === appState.activeSubjectKey;
    const { done, total } = perSubject[subj.key];
    return `
      <button
        type="button"
        onclick="selectSubject('${subj.key}')"
        class="subject-pill-btn ${isActive ? 'is-active' : ''}"
      >
        <span class="truncate">${subj.icon} ${subj.name}</span>
        <span class="px-1.5 py-0.5 rounded-md text-[10px] shrink-0 ${
          isActive ? 'bg-slate-700 text-emerald-300' : 'bg-white text-slate-700 border border-slate-200'
        }">${done}/${total}</span>
      </button>
    `;
  }).join('');
}

function renderActiveSubjectLessons(perSubject) {
  const subj = SUBJECTS_CONFIG.find(s => s.key === appState.activeSubjectKey) || SUBJECTS_CONFIG[0];
  const { done, total } = perSubject[subj.key];
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  document.getElementById('active-subject-title').textContent = `${subj.icon} ${subj.name}`;
  document.getElementById('active-subject-counter').textContent = `${done} / ${total} aulas`;
  document.getElementById('active-subject-percent').textContent = `${pct}%`;

  const bar = document.getElementById('active-subject-bar');
  bar.className = `h-full ${subj.color} rounded-full transition-all duration-300`;
  bar.style.width = `${pct}%`;

  const list = document.getElementById('subject-lessons-list');
  list.innerHTML = subj.lessons.map((title, idx) => {
    const lessonId = `${subj.key}-aula-${idx + 1}`;
    const isChecked = !!appState.completedLessons[lessonId];

    return `
      <label class="lesson-done flex items-center gap-3.5 p-3.5 rounded-xl border transition-all cursor-pointer select-none ${
        isChecked
          ? 'bg-emerald-50/60 border-emerald-200'
          : 'bg-slate-50 hover:bg-slate-100 border-slate-200'
      }">
        <input
          type="checkbox"
          ${isChecked ? 'checked' : ''}
          onchange="toggleLesson('${lessonId}', this.checked)"
          class="w-5 h-5 rounded-md border-slate-300 text-slate-900 focus:ring-slate-900 cursor-pointer shrink-0"
        />
        <div class="flex-1 min-w-0">
          <p class="text-sm font-bold leading-snug ${isChecked ? 'line-through text-slate-400' : 'text-slate-900'}">
            ${title}
          </p>
        </div>
        <span class="text-xs font-extrabold px-2.5 py-1 rounded-lg shrink-0 ${
          isChecked ? 'bg-emerald-100 text-emerald-800' : 'bg-white border border-slate-200 text-slate-600'
        }">
          ${isChecked ? '+10 XP ✓' : '+10 XP'}
        </span>
      </label>
    `;
  }).join('');

  document.getElementById('subject-notes-input').value = appState.subjectNotes[subj.key] || '';
}

function renderSubjectsProgressGrid(perSubject, totalDoneAll, totalAvailableAll) {
  const grid = document.getElementById('subjects-progress-grid');
  grid.innerHTML = SUBJECTS_CONFIG.map(subj => {
    const { done, total } = perSubject[subj.key];
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    return `
      <button
        type="button"
        onclick="selectSubject('${subj.key}')"
        class="p-3.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200/90 space-y-2 text-left transition-all"
      >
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

  document.getElementById('overall-lessons-badge').textContent = `${totalDoneAll} / ${totalAvailableAll} aulas totais`;
}

function selectSubject(key) {
  appState.activeSubjectKey = key;
  saveState();
  renderApp();
}

function toggleLesson(lessonId, isChecked) {
  if (isChecked) {
    appState.completedLessons[lessonId] = true;
    showToast('+10 XP', 'Aula concluída!');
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
        <div class="flex items-center justify-between">
          <span class="text-xs font-extrabold ${isRight ? 'text-emerald-800' : 'text-rose-800'}">
            ${isRight ? '✅ Acertou' : '❌ Errou'} • Questão ${idx + 1} (${q.materia})
          </span>
          <span class="text-xs font-bold text-slate-700">
            Sua: ${letters[userChoice]} | Gabarito: ${letters[q.corretaIndex]}
          </span>
        </div>
        <p class="text-xs text-slate-700 leading-relaxed">${q.explicacao}</p>
      </div>
    `;
  }).join('');

  const score = Math.round((correctCount / currentSimuladoQuestions.length) * 100);
  document.getElementById('simulado-final-score').textContent = score;
  document.getElementById('simulado-review-list').innerHTML = reviewHtml;

  let verdict = 'REPROVADO NO SIMULADO • REVISE!';
  let feedback = 'Nota abaixo de 50 pontos. Reforce os conteúdos das aulas anteriores e refaça 15 perguntas por tema.';
  if (score >= 80) {
    verdict = 'EXCELENTE • PADRÃO APROVAÇÃO!';
    feedback = 'Ótimo desempenho! Continue seguindo o ciclo de 7 dias com firmeza.';
  } else if (score >= 60) {
    verdict = 'BOM DESEMPENHO • DÁ PARA SUBIR';
    feedback = 'Você está na disputa. Corrija os erros abaixo para ganhar ainda mais pontos.';
  }

  document.getElementById('simulado-verdict-title').textContent = verdict;
  document.getElementById('simulado-instructor-feedback').textContent = feedback;

  const tipsList = document.getElementById('simulado-tips-list');
  const weakSubjects = Object.entries(wrongBySubject).sort((a, b) => b[1] - a[1]);
  if (weakSubjects.length === 0) {
    tipsList.innerHTML = '<li>Você gabaritou o simulado! Continue avançando nas aulas e mantenha o ritmo.</li>';
  } else {
    tipsList.innerHTML = weakSubjects.map(([subj, errs]) =>
      `<li><strong>${subj} (${errs} ${errs === 1 ? 'erro' : 'erros'}):</strong> Revise as aulas dessa matéria e responda 15 questões do tema antes do próximo ciclo de 7 dias.</li>`
    ).join('');
  }

  appState.simuladoHistory.unshift({
    date: getTodayBR(),
    score,
    correctCount,
    total: currentSimuladoQuestions.length
  });
  saveState();
  renderSimuladoHistory();
  document.getElementById('simulados-completed-count').textContent = appState.simuladoHistory.length;

  document.getElementById('simulado-quiz-container').classList.add('hidden');
  const resultBox = document.getElementById('simulado-result-box');
  resultBox.classList.remove('hidden');
  resultBox.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function renderSimuladoHistory() {
  const box = document.getElementById('simulado-history-box');
  const list = document.getElementById('simulado-history-list');
  if (!appState.simuladoHistory || appState.simuladoHistory.length === 0) {
    box.classList.add('hidden');
    return;
  }
  box.classList.remove('hidden');
  list.innerHTML = appState.simuladoHistory.slice(0, 8).map(item => `
    <div class="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
      <div>
        <p class="text-xs sm:text-sm font-bold text-slate-900">Simulado PM • ${item.correctCount}/${item.total} acertos</p>
        <span class="text-[11px] text-slate-500">Realizado em ${item.date}</span>
      </div>
      <span class="px-3 py-1 rounded-lg text-xs font-extrabold shrink-0 ${
        item.score >= 60 ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
      }">
        ${item.score}/100
      </span>
    </div>
  `).join('');
}

function populateEssayTopics() {
  const select = document.getElementById('essay-topic-select');
  PM_ESSAY_TOPICS.forEach(topic => {
    const opt = document.createElement('option');
    opt.value = topic;
    opt.textContent = topic;
    select.appendChild(opt);
  });
}

function selectPresetTopic(value) {
  if (value) document.getElementById('essay-topic').value = value;
}

function pickRandomTopic() {
  const randomIndex = Math.floor(Math.random() * PM_ESSAY_TOPICS.length);
  const chosen = PM_ESSAY_TOPICS[randomIndex];
  document.getElementById('essay-topic-select').value = chosen;
  document.getElementById('essay-topic').value = chosen;
  showToast('🎲 Tema Sorteado', 'Prepare a folha do caderno!');
}

function updateWordCount() {
  const text = document.getElementById('essay-text').value.trim();
  const words = text ? text.split(/\s+/).length : 0;
  document.getElementById('word-count').textContent = `${words} ${words === 1 ? 'palavra' : 'palavras'}`;
}

function handleFileUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function (e) {
    document.getElementById('essay-text').value = e.target.result;
    updateWordCount();
  };
  reader.readAsText(file, 'UTF-8');
}

function handleImageUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  document.getElementById('essay-error').classList.add('hidden');

  const reader = new FileReader();
  reader.onload = function (e) {
    const img = new Image();
    img.onload = function () {
      const canvas = document.createElement('canvas');
      const MAX_DIMENSION = 1600;
      let width = img.width;
      let height = img.height;

      if (width > height && width > MAX_DIMENSION) {
        height = Math.round((height * MAX_DIMENSION) / width);
        width = MAX_DIMENSION;
      } else if (height > MAX_DIMENSION) {
        width = Math.round((width * MAX_DIMENSION) / height);
        height = MAX_DIMENSION;
      }

      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, width, height);

      const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.85);
      uploadedEssayImage = {
        base64: compressedDataUrl.split(',')[1],
        mimeType: 'image/jpeg',
        fileName: file.name
      };

      document.getElementById('photo-preview-img').src = compressedDataUrl;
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
  document.getElementById('essay-camera-input').value = '';
  document.getElementById('essay-gallery-input').value = '';
  document.getElementById('photo-preview-img').src = '';
  document.getElementById('photo-preview-container').classList.add('hidden');
  document.getElementById('photo-upload-controls').classList.remove('hidden');
}

async function fetchWithBackoff(url, options, maxRetries = 3) {
  let delay = 1000;
  for (let i = 0; i < maxRetries; i++) {
    try {
      const response = await fetch(url, options);
      if (response.ok) return response;
      if (response.status === 429 || response.status >= 500) {
        await new Promise(res => setTimeout(res, delay));
        delay *= 2;
        continue;
      }
      throw new Error(`Erro na API: ${response.status}`);
    } catch (err) {
      if (i === maxRetries - 1) throw err;
      await new Promise(res => setTimeout(res, delay));
      delay *= 2;
    }
  }
}

async function correctEssay() {
  const errEl = document.getElementById('essay-error');
  errEl.classList.add('hidden');

  const apiKey = getApiKey();
  if (!apiKey) {
    errEl.textContent = '⚠️ Configure sua Chave API Gemini no botão "📲 App / IA" no topo da tela para corrigir a redação.';
    errEl.classList.remove('hidden');
    return;
  }

  const topic = document.getElementById('essay-topic').value.trim();
  const text = document.getElementById('essay-text').value.trim();

  if (!uploadedEssayImage && (!text || text.length < 50)) {
    errEl.textContent = 'Envie uma foto da sua redação no caderno ou digite/cole um texto com pelo menos 50 caracteres.';
    errEl.classList.remove('hidden');
    return;
  }

  const btn = document.getElementById('btn-correct-essay');
  const btnText = document.getElementById('btn-correct-text');
  const spinner = document.getElementById('btn-correct-spinner');

  btn.disabled = true;
  btnText.textContent = uploadedEssayImage ? 'Lendo manuscrito e corrigindo...' : 'Corrigindo...';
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
    parts.push({
      text: `Você é um corretor oficial de redações para concursos da Polícia Militar (PM) no Brasil.
O candidato enviou uma FOTO de sua redação escrita à mão no caderno (para treinar sem corretor automático do celular).

1. Transcreva fielmente todo o texto manuscrito da imagem no campo "transcricao", MANTENDO exatamente os erros de ortografia, acentuação, pontuação e rasuras visíveis.
2. Avalie a redação rigorosamente de 0 a 100 no padrão dissertativo-argumentativo da PM.

Tema: ${topic || 'Não informado (avalie o tema implícito)'}
${text ? 'Texto complementar digitado:\n"""\n' + text + '\n"""' : ''}`
    });
  } else {
    parts.push({
      text: `Você é um corretor oficial de redações para concursos da Polícia Militar (PM) no Brasil.
Avalie rigorosamente de 0 a 100 no padrão dissertativo-argumentativo da PM.

Tema: ${topic || 'Não informado'}
Texto:
"""
${text}
"""`
    });
  }

  const payload = {
    contents: [{ parts }],
    generationConfig: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: 'OBJECT',
        properties: {
          transcricao: { type: 'STRING' },
          notaFinal: { type: 'INTEGER' },
          resumoGeral: { type: 'STRING' },
          gramatica: {
            type: 'OBJECT',
            properties: { nota: { type: 'INTEGER' }, comentario: { type: 'STRING' } },
            required: ['nota', 'comentario']
          },
          estrutura: {
            type: 'OBJECT',
            properties: { nota: { type: 'INTEGER' }, comentario: { type: 'STRING' } },
            required: ['nota', 'comentario']
          },
          argumentacao: {
            type: 'OBJECT',
            properties: { nota: { type: 'INTEGER' }, comentario: { type: 'STRING' } },
            required: ['nota', 'comentario']
          },
          pontosFortes: { type: 'ARRAY', items: { type: 'STRING' } },
          ondeMelhorar: { type: 'ARRAY', items: { type: 'STRING' } }
        },
        required: ['notaFinal', 'resumoGeral', 'gramatica', 'estrutura', 'argumentacao', 'pontosFortes', 'ondeMelhorar']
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
    if (!rawJson) throw new Error('Falha na resposta.');

    const data = JSON.parse(rawJson);
    renderEssayResult(data, !!uploadedEssayImage, topic || 'Tema livre');
  } catch (error) {
    errEl.textContent = 'Erro ao conectar com o corretor de IA. Verifique sua chave de API ou tente novamente.';
    errEl.classList.remove('hidden');
  } finally {
    btn.disabled = false;
    btnText.textContent = 'Corrigir Redação';
    spinner.classList.add('hidden');
  }
}

function renderEssayResult(data, hasImage, topicUsed) {
  document.getElementById('result-score').textContent = data.notaFinal;
  document.getElementById('result-summary').textContent = data.resumoGeral;

  const transcriptionBox = document.getElementById('transcription-box');
  if (hasImage && data.transcricao && data.transcricao.trim().length > 0) {
    document.getElementById('result-transcription').textContent = data.transcricao;
    transcriptionBox.classList.remove('hidden');
  } else {
    transcriptionBox.classList.add('hidden');
  }

  document.getElementById('score-gramatica').textContent = `${data.gramatica.nota}/30`;
  document.getElementById('comment-gramatica').textContent = data.gramatica.comentario;

  document.getElementById('score-estrutura').textContent = `${data.estrutura.nota}/30`;
  document.getElementById('comment-estrutura').textContent = data.estrutura.comentario;

  document.getElementById('score-argumentacao').textContent = `${data.argumentacao.nota}/40`;
  document.getElementById('comment-argumentacao').textContent = data.argumentacao.comentario;

  document.getElementById('result-strengths').innerHTML = data.pontosFortes.map(i => `<li>${i}</li>`).join('');
  document.getElementById('result-improvements').innerHTML = data.ondeMelhorar.map(i => `<li>${i}</li>`).join('');

  appState.essayHistory.unshift({
    date: getTodayBR(),
    topic: topicUsed,
    score: data.notaFinal
  });
  saveState();
  renderEssayHistory();

  const resultBox = document.getElementById('essay-result');
  resultBox.classList.remove('hidden');
  resultBox.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function renderEssayHistory() {
  const box = document.getElementById('essay-history-box');
  const list = document.getElementById('essay-history-list');
  if (!appState.essayHistory || appState.essayHistory.length === 0) {
    box.classList.add('hidden');
    return;
  }
  box.classList.remove('hidden');
  list.innerHTML = appState.essayHistory.slice(0, 8).map(item => `
    <div class="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
      <div class="min-w-0">
        <p class="text-xs sm:text-sm font-bold text-slate-900 truncate">${item.topic}</p>
        <span class="text-[11px] text-slate-500">Avaliada em ${item.date}</span>
      </div>
      <span class="px-3 py-1 rounded-lg bg-slate-900 text-white text-xs font-extrabold shrink-0">
        ${item.score}/100
      </span>
    </div>
  `).join('');
}

function switchTab(tab) {
  const secCronograma = document.getElementById('section-cronograma');
  const secSimulado = document.getElementById('section-simulado');
  const secRedacao = document.getElementById('section-redacao');

  const btnCronograma = document.getElementById('tab-btn-cronograma');
  const btnSimulado = document.getElementById('tab-btn-simulado');
  const btnRedacao = document.getElementById('tab-btn-redacao');

  secCronograma.classList.add('hidden');
  secSimulado.classList.add('hidden');
  secRedacao.classList.add('hidden');

  const inactiveClass = 'flex-1 sm:flex-none px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all tab-inactive';
  const activeClass = 'flex-1 sm:flex-none px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all tab-active';

  btnCronograma.className = inactiveClass;
  btnSimulado.className = inactiveClass;
  btnRedacao.className = inactiveClass;

  if (tab === 'cronograma') {
    secCronograma.classList.remove('hidden');
    btnCronograma.className = activeClass;
  } else if (tab === 'simulado') {
    secSimulado.classList.remove('hidden');
    btnSimulado.className = activeClass;
  } else {
    secRedacao.classList.remove('hidden');
    btnRedacao.className = activeClass;
  }
}

function openAppModal() {
  document.getElementById('api-key-input').value = appState.customApiKey || '';
  document.getElementById('app-modal').classList.remove('hidden');
}

function closeAppModal() {
  document.getElementById('app-modal').classList.add('hidden');
}

function exportBackupCode() {
  const code = btoa(unescape(encodeURIComponent(JSON.stringify(appState))));
  if (navigator.clipboard) {
    navigator.clipboard.writeText(code).then(() => {
      alert('Código de backup copiado! Cole no seu WhatsApp para guardar.');
    });
  } else {
    prompt('Copie o código abaixo:', code);
  }
}

function importBackupCode() {
  const code = prompt('Cole aqui o seu código de backup:');
  if (!code) return;
  try {
    const parsed = JSON.parse(decodeURIComponent(escape(atob(code.trim()))));
    appState = {
      startedAt: parsed.startedAt || START_DATE_ISO,
      activeSubjectKey: parsed.activeSubjectKey || 'portugues',
      completedLessons: parsed.completedLessons || {},
      routineTasks: parsed.routineTasks || {},
      completedMissions: parsed.completedMissions || {},
      subjectNotes: parsed.subjectNotes || {},
      essayHistory: parsed.essayHistory || [],
      simuladoHistory: parsed.simuladoHistory || [],
      customApiKey: parsed.customApiKey || appState.customApiKey || '',
      notifiedSlots: parsed.notifiedSlots || {}
    };
    saveState();
    closeAppModal();
    renderApp();
    showToast('✅ Restaurado', 'Progresso recuperado!');
  } catch (e) {
    alert('Código de backup inválido.');
  }
}

function resetAllProgress() {
  if (!confirm('Tem certeza? Isso apagará as aulas marcadas e voltará para o início em 28/11/2026.')) return;
  const keepKey = appState.customApiKey || '';
  appState = {
    startedAt: START_DATE_ISO,
    activeSubjectKey: 'portugues',
    completedLessons: {},
    routineTasks: {},
    completedMissions: {},
    subjectNotes: {},
    essayHistory: [],
    simuladoHistory: [],
    customApiKey: keepKey,
    notifiedSlots: {}
  };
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
  toastTimeout = setTimeout(() => {
    toast.classList.add('translate-y-20', 'opacity-0');
  }, 2400);
}

window.onload = function () {
  populateEssayTopics();
  updateAlertsButton();
  renderApp();
  setInterval(checkScheduleAlerts, 30000);
};
