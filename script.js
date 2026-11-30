// ==================== CONFIGURAÇÃO POR MATÉRIA (MISSÕES LIBERADAS + 15 PERGUNTAS + TAF DETALHADO + ALERTAS 09H/17H/21H) ====================
const START_DATE_ISO = '2026-11-28';
const CALC_BASE_DATE_ISO = '2026-11-30';
const TARGET_END_DATE_ISO = '2027-02-27';
const XP_PER_LESSON = 10;
const SIMULADO_EVERY_N_DAYS = 7;
const STORAGE_KEY = 'pm_estudos_missoes_livres_v6';

const CHARGE_CONFIGS = {
  '09:00': {
    hour: 9,
    icon: '🚨',
    title: 'COBRANÇA DAS 09H • HORA DE ASSISTIR AULA!',
    badge: 'Chamada 09:00',
    message: 'As aulas começam às 09h00! Abra a matéria, assista a aula do curso, faça 15 perguntas + o TAF e marque aqui.',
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
    message: 'Já são 17h! Garanta a aula do curso, responda as 15 perguntas do tema e cumpra o TAF de hoje.',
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
    message: 'Hora limite das 21h00! Feche a aula do curso, as 15 perguntas e o TAF antes de encerrar o dia.',
    quotes: [
      '"HORA LIMITE 21H! ÚLTIMA CHANCE DO DIA PRA ASSISTIR AULA E NÃO ZERAR A DISCIPLINA!"',
      '"JÁ DEU 21H! BATE A META DE HOJE AGORA OU VAI ACUMULAR AMANHÃ."',
      '"21H • HORA LIMITE! FOCO TOTAL: ASSISTA, TIQUE A MISSÃO E DURMA COM DEVER CUMPRIDO."'
    ]
  }
};

const TAF_PLANS = [
  {
    resumo: 'TAF: 20 min de corrida leve/moderada + 3x20 abdominais remador + 3x10 flexões de braço.',
    detalhes: 'Aqueça 5 min caminhando, faça 20 min de trote constante (sem parar), depois 3 séries de 20 abdominais e 3 séries de 10 flexões (apoio no solo ou joelhos se precisar).'
  },
  {
    resumo: 'TAF: Tiros de velocidade (6x50m) + 3x25 abdominais supra + 30s isometria de prancha.',
    detalhes: 'Faça 6 tiros curtos de 50 metros com 1 min de descanso entre eles, seguidos de 3 séries de 25 abdominais supra e 30 segundos de prancha abdominal.'
  },
  {
    resumo: 'TAF: Corrida contínua 25 min + 4x15 abdominais infra + 3x8 flexões de braço.',
    detalhes: 'Mantenha ritmo estável por 25 minutos na corrida, depois faça 4 séries de 15 abdominais infra (elevação de pernas) e 3 séries de 8 flexões.'
  },
  {
    resumo: 'TAF: Treino de barra/remada (3x até a falha) + 3x20 agachamentos + 15 min corrida.',
    detalhes: 'Faça 3 séries de barra fixa ou remada na mesa/fita/elástico, 3 séries de 20 agachamentos com postura reta e feche com 15 minutos de corrida.'
  },
  {
    resumo: 'TAF: Simulado de corrida de 12 minutos + alongamento geral de 8 min.',
    detalhes: 'Aqueça 5 min, corra o máximo que conseguir em 12 minutos marcando a distância ou o ritmo, caminhe 3 min para soltar e alongue pernas, costas e ombros.'
  }
];

function getTafPlanForLesson(subjectKey, index) {
  const baseIdx = (subjectKey.charCodeAt(0) + index) % TAF_PLANS.length;
  return TAF_PLANS[baseIdx];
}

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
      `${cfg.message} (${stats.totalDone}/${stats.totalAvailable} missões marcadas)`;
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
        `${cfg.message} (${stats.totalDone}/${stats.totalAvailable} missões marcadas)`;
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

  return {
    totalDone,
    totalAvailable,
    perSubject,
    xp,
    elapsedDays,
    dayInCycle,
    simuladoDueToday,
    daysUntilNextSimulado,
    daysWindow,
    recommendedPerDay
  };
}

function renderApp() {
  const stats = evaluateProgress();
  document.getElementById('header-start-date').textContent = formatBR(appState.startedAt);
  document.getElementById('total-lessons-done-big').textContent = `${stats.totalDone} / ${stats.totalAvailable}`;

  const summaryEl = document.getElementById('lessons-window-summary');
  if (summaryEl) {
    summaryEl.textContent = `missões feitas • ${stats.daysWindow} dias (30/11 a 27/02) • ~${stats.recommendedPerDay}/dia`;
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

  renderSubjectTabs(stats.perSubject);
  renderActiveSubjectLessons(stats.perSubject);
  renderSubjectsProgressGrid(stats.perSubject, stats.totalDone, stats.totalAvailable);
  renderEssayHistory();
  renderSimuladoHistory();
  checkScheduleAlerts();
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
  document.getElementById('active-subject-counter').textContent = `${done} / ${total} missões`;
  document.getElementById('active-subject-percent').textContent = `${pct}%`;

  const bar = document.getElementById('active-subject-bar');
  bar.className = `h-full ${subj.color} rounded-full transition-all duration-300`;
  bar.style.width = `${pct}%`;

  const list = document.getElementById('subject-lessons-list');
  list.innerHTML = subj.lessons.map((title, idx) => {
    const lessonId = `${subj.key}-aula-${idx + 1}`;
    const isChecked = !!appState.completedLessons[lessonId];
    const taf = getTafPlanForLesson(subj.key, idx);

    return `
      <div class="lesson-done p-4 rounded-xl border transition-all ${
        isChecked
          ? 'bg-emerald-50/70 border-emerald-200'
          : 'bg-slate-50 border-slate-200'
      }">
        <div class="flex items-start gap-3.5">
          <input
            type="checkbox"
            id="${lessonId}"
            ${isChecked ? 'checked' : ''}
            onchange="toggleLesson('${lessonId}', this.checked)"
            class="mt-1 w-5 h-5 rounded-md border-slate-300 text-slate-900 focus:ring-slate-900 cursor-pointer shrink-0"
          />
          <div class="flex-1 min-w-0 space-y-1.5">
            <div class="flex items-start justify-between gap-2">
              <label for="${lessonId}" class="text-sm font-black leading-snug cursor-pointer select-none ${
                isChecked ? 'line-through text-slate-400' : 'text-slate-900'
              }">
                ${title}
              </label>
              <span class="text-xs font-extrabold px-2.5 py-1 rounded-lg shrink-0 ${
                isChecked ? 'bg-emerald-100 text-emerald-800' : 'bg-white border border-slate-200 text-slate-600'
              }">
                ${isChecked ? '+10 XP ✓' : '+10 XP'}
              </span>
            </div>

            <p class="text-xs font-semibold text-slate-700">
              Missão: <strong>1)</strong> Assistir aula do curso • <strong>2)</strong> Responder <strong>15 perguntas</strong> do tema • <strong>3)</strong> ${taf.resumo}
            </p>
            <p class="text-xs text-slate-600 bg-white/90 border border-slate-200/80 rounded-lg p-2.5 leading-relaxed">
              🏃 <strong>O que fazer no TAF:</strong> ${taf.detalhes}
            </p>
          </div>
        </div>
      </div>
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

  document.getElementById('overall-lessons-badge').textContent = `${totalDoneAll} / ${totalAvailableAll} missões totais`;
}

function selectSubject(key) {
  appState.activeSubjectKey = key;
  saveState();
  renderApp();
}

function toggleLesson(lessonId, isChecked) {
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
  } catch
