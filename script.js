// ==================== CONFIGURAÇÃO POR MATÉRIA (SEM TRAVA DE DIAS) ====================
const START_DATE_ISO = '2026-11-28';
const XP_PER_LESSON = 10;
const SIMULADO_EVERY_N_LESSONS = 7;
const STORAGE_KEY = 'pm_estudos_materias_v1';

const SUBJECTS_CONFIG = [
  {
    key: 'portugues',
    name: 'Língua Portuguesa',
    icon: '📘',
    color: 'bg-blue-600',
    lessons: [
      'Aula 01 — Interpretação de Texto: ideia central e inferência',
      'Aula 02 — Tipologia e Gêneros Textuais (estilo VUNESP)',
      'Aula 03 — Ortografia Oficial e Emprego das Letras',
      'Aula 04 — Acentuação Gráfica',
      'Aula 05 — Crase: regras obrigatórias e casos proibidos',
      'Aula 06 — Pontuação: vírgula, ponto e vírgula e travessão',
      'Aula 07 — Classes de Palavras: substantivo e adjetivo',
      'Aula 08 — Pronomes: colocação pronominal e emprego',
      'Aula 09 — Verbos: tempos, modos e vozes verbais',
      'Aula 10 — Concordância Verbal',
      'Aula 11 — Concordância Nominal',
      'Aula 12 — Regência Verbal e Nominal',
      'Aula 13 — Crase aplicada à Regência',
      'Aula 14 — Análise Sintática: termos essenciais e integrantes',
      'Aula 15 — Termos Acessórios e Vocativo',
      'Aula 16 — Período Composto por Coordenação',
      'Aula 17 — Período Composto por Subordinação',
      'Aula 18 — Funções do "QUE" e do "SE"',
      'Aula 19 — Semântica: sinonímia, antonímia e polissemia',
      'Aula 20 — Figuras de Linguagem',
      'Aula 21 — Reescrita de Frases e Equivalência',
      'Aula 22 — Coesão e Coerência Textual',
      'Aula 23 — Revisão Geral & Bateria de Questões PM'
    ]
  },
  {
    key: 'matematica',
    name: 'Matemática / RLM',
    icon: '📐',
    color: 'bg-indigo-600',
    lessons: [
      'Aula 01 — Operações Básicas, Frações e Decimais',
      'Aula 02 — Razão, Proporção e Regra de Três',
      'Aula 03 — Porcentagem e Juros Simples',
      'Aula 04 — Equações e Sistemas do 1º Grau',
      'Aula 05 — Geometria Plana: áreas e perímetros',
      'Aula 06 — Raciocínio Lógico: proposições e negação',
      'Aula 07 — Tabelas-Verdade e Equivalências Lógicas',
      'Aula 08 — Análise Combinatória e Probabilidade Básica'
    ]
  },
  {
    key: 'direito',
    name: 'Noções de Direito',
    icon: '⚖️',
    color: 'bg-amber-500',
    lessons: [
      'Aula 01 — Constituição Federal: Art. 5º (Direitos e Garantias)',
      'Aula 02 — Segurança Pública (Art. 144 da CF)',
      'Aula 03 — Direito Administrativo: princípios (LIMPE)',
      'Aula 04 — Atos Administrativos e Poder de Polícia',
      'Aula 05 — Crimes contra a Administração Pública'
    ]
  },
  {
    key: 'atualidades',
    name: 'História, Geo & Atualidades',
    icon: '🌍',
    color: 'bg-teal-600',
    lessons: [
      'Aula 01 — História do Brasil República e Cidadania',
      'Aula 02 — Geografia Urbana, Demografia e Meio Ambiente',
      'Aula 03 — Atualidades e Segurança Pública no Brasil'
    ]
  },
  {
    key: 'informatica',
    name: 'Noções de Informática',
    icon: '💻',
    color: 'bg-cyan-600',
    lessons: [
      'Aula 01 — Sistemas Operacionais (Windows e Linux)',
      'Aula 02 — Editor de Texto e Planilhas (Word / Excel)',
      'Aula 03 — Navegadores, E-mail e Segurança da Informação'
    ]
  },
  {
    key: 'redacao',
    name: 'Redação Dissertativa',
    icon: '✍️',
    color: 'bg-rose-600',
    lessons: [
      'Aula 01 — Estrutura do Texto Dissertativo-Argumentativo',
      'Aula 02 — Como Montar Tese e Argumentos sem Fugir do Tema',
      'Aula 03 — Conectivos, Coesão e Prática no Caderno'
    ]
  },
  {
    key: 'taf',
    name: 'Treino Físico (TAF)',
    icon: '🏃',
    color: 'bg-emerald-600',
    lessons: [
      'Aula 01 — Corrida de 12 Minutos (Ritmo e Respiração)',
      'Aula 02 — Flexão / Barra e Abdominal Remador'
    ]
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
        customApiKey: parsed.customApiKey || ''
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
  const val = document.getElementById('api-key-input').value.trim();
  appState.customApiKey = val;
  saveState();
  const status = document.getElementById('api-key-status');
  status.classList.remove('hidden');
  setTimeout(() => status.classList.add('hidden'), 3000);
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

  const xp = totalDone * XP_PER_LESSON;
  const cycleRemainder = totalDone % SIMULADO_EVERY_N_LESSONS;
  const simuladoUnlocked = totalDone > 0 && cycleRemainder === 0;
  const lessonsUntilSimulado = simuladoUnlocked
    ? 0
    : SIMULADO_EVERY_N_LESSONS - cycleRemainder;

  return {
    totalDone,
    totalAvailable,
    perSubject,
    xp,
    cycleRemainder,
    simuladoUnlocked,
    lessonsUntilSimulado
  };
}

function renderApp() {
  const stats = evaluateProgress();
  document.getElementById('header-start-date').textContent = formatBR(appState.startedAt);
  document.getElementById('total-lessons-done-big').textContent = stats.totalDone;
  document.getElementById('total-xp').textContent = stats.xp;
  document.getElementById('simulados-completed-count').textContent = appState.simuladoHistory.length;

  let rank = 'Recruta', badge = '🎖️';
  if (stats.xp >= 500) { rank = 'Tenente'; badge = '🌟'; }
  else if (stats.xp >= 300) { rank = 'Sargento'; badge = '⭐'; }
  else if (stats.xp >= 150) { rank = 'Cabo'; badge = '🛡️'; }
  else if (stats.xp >= 50) { rank = 'Soldado'; badge = '⚔️'; }
  document.getElementById('rank-name').textContent = rank;
  document.getElementById('rank-badge').textContent = badge;

  // Ciclo de Simulado a cada 7 aulas
  const cycleDisplayCount = stats.simuladoUnlocked ? SIMULADO_EVERY_N_LESSONS : stats.cycleRemainder;
  const cyclePct = Math.round((cycleDisplayCount / SIMULADO_EVERY_N_LESSONS) * 100);
  document.getElementById('cycle-progress-label').textContent = `${cycleDisplayCount} / ${SIMULADO_EVERY_N_LESSONS}`;
  document.getElementById('simulado-cycle-bar').style.width = `${cyclePct}%`;

  const cycleText = document.getElementById('simulado-cycle-text');
  const cycleBtn = document.getElementById('btn-go-simulado-cycle');

  if (stats.simuladoUnlocked) {
    cycleText.textContent = `🎯 META BATIDA! Você completou ${stats.totalDone} aulas (múltiplo de 7). Hora de fazer o Simulado PM!`;
    cycleText.className = 'text-xs sm:text-sm font-black text-emerald-300';
    cycleBtn.className = 'px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs sm:text-sm font-black shrink-0 transition-colors animate-pulse';
  } else {
    cycleText.textContent = `Faltam ${stats.lessonsUntilSimulado} ${stats.lessonsUntilSimulado === 1 ? 'aula concluída' : 'aulas concluídas'} para o ciclo de 7 aulas do Simulado PM.`;
    cycleText.className = 'text-xs sm:text-sm font-bold text-amber-300';
    cycleBtn.className = 'px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs sm:text-sm font-extrabold shrink-0 transition-colors';
  }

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
      <button
        onclick="selectSubject('${subj.key}')"
        class="px-3 py-2 rounded-xl text-xs font-extrabold transition-all flex items-center gap-1.5 border ${
          isActive
            ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
            : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
        }"
      >
        <span>${subj.icon}</span>
        <span>${subj.name}</span>
        <span class="px-1.5 py-0.5 rounded-md text-[10px] ${
          isActive ? 'bg-slate-700 text-emerald-300' : 'bg-white text-slate-600 border border-slate-200'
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
      <label class="flex items-center gap-3.5 p-3.5 rounded-xl border transition-all cursor-pointer select-none ${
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
    const stats = evaluateProgress();
    if (stats.simuladoUnlocked) {
      showToast('🎯 7 Aulas!', 'Ciclo completo! Simulado PM liberado.');
    } else {
      showToast('+10 XP', 'Aula concluída!');
    }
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
  let feedback = 'Nota abaixo de 50 pontos. Reforce os conteúdos das aulas anteriores e refaça questões.';
  if (score >= 80) {
    verdict = 'EXCELENTE • PADRÃO APROVAÇÃO!';
    feedback = 'Ótimo desempenho! Continue seguindo o ciclo de 7 aulas com firmeza.';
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
      `<li><strong>${subj} (${errs} ${errs === 1 ? 'erro' : 'erros'}):</strong> Revise as aulas dessa matéria e anote os pontos de atenção no caderno.</li>`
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
      subjectNotes: parsed.subjectNotes || {},
      essayHistory: parsed.essayHistory || [],
      simuladoHistory: parsed.simuladoHistory || [],
      customApiKey: parsed.customApiKey || appState.customApiKey || ''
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
    subjectNotes: {},
    essayHistory: [],
    simuladoHistory: [],
    customApiKey: keepKey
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
  renderApp();
};
