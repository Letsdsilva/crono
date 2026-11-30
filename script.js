<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Rumo à Farda • Missões & TAF</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="style.css" />
</head>
<body class="bg-slate-50 text-slate-900 min-h-screen flex flex-col">

  <header class="bg-white border-b border-slate-200 sticky top-0 z-30">
    <div class="max-w-4xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-2">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-black">PM</div>
        <div>
          <h1 class="text-base sm:text-lg font-black text-slate-900 leading-tight">Rumo à Farda</h1>
          <p class="text-xs text-slate-500">Início: <strong id="header-start-date">28/11/2026</strong> • Tudo liberado</p>
        </div>
      </div>

      <div class="flex items-center gap-1.5 flex-wrap">
        <button type="button" id="tab-btn-cronograma" onclick="switchTab('cronograma')" class="px-3 py-2 rounded-xl text-xs sm:text-sm font-bold tab-active">
          Matérias & Missões
        </button>
        <button type="button" id="tab-btn-simulado" onclick="switchTab('simulado')" class="px-3 py-2 rounded-xl text-xs sm:text-sm font-bold tab-inactive">
          Simulado PM
        </button>
        <button type="button" id="tab-btn-redacao" onclick="switchTab('redacao')" class="px-3 py-2 rounded-xl text-xs sm:text-sm font-bold tab-inactive">
          Redação
        </button>
        <button type="button" onclick="openAppModal()" class="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs sm:text-sm font-bold">
          🔑 IA / Backup
        </button>
      </div>
    </div>
  </header>

  <main class="flex-1 max-w-4xl w-full mx-auto px-4 py-5 space-y-5">

    <section id="section-cronograma" class="space-y-5">
      <div class="bg-slate-900 text-white rounded-2xl p-5 space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span class="text-xs font-bold uppercase tracking-wider text-slate-400">Progresso Geral</span>
            <div class="flex items-baseline gap-2 mt-1 flex-wrap">
              <span id="total-lessons-done-big" class="text-3xl font-black text-emerald-400">0 / 0</span>
              <span id="lessons-window-summary" class="text-xs sm:text-sm text-slate-300"></span>
            </div>
          </div>

          <div class="flex items-center gap-3 bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5">
            <div>
              <span id="rank-name" class="block text-sm font-black text-white">Recruta</span>
              <span class="text-xs font-bold text-indigo-400"><span id="total-xp">0</span> XP</span>
            </div>
            <div class="pl-3 border-l border-slate-700 text-center">
              <span class="block text-[10px] uppercase text-slate-400 font-bold">Ciclo 7d</span>
              <span id="cycle-progress-label" class="text-sm font-black text-amber-400">Dia 1/7</span>
            </div>
            <div class="pl-3 border-l border-slate-700 text-center">
              <span class="block text-[10px] uppercase text-slate-400 font-bold">Simulados</span>
              <span id="simulados-completed-count" class="text-sm font-black text-purple-400">0</span>
            </div>
          </div>
        </div>

        <div class="pt-3 border-t border-slate-800 space-y-1.5">
          <p id="simulado-cycle-text" class="text-xs sm:text-sm font-bold text-amber-300"></p>
          <p id="weekly-essay-status-text" class="text-xs font-semibold text-rose-300"></p>
          <div class="w-full max-w-md h-2 bg-slate-800 rounded-full overflow-hidden">
            <div id="simulado-cycle-bar" class="h-full bg-amber-400 rounded-full transition-all" style="width: 14%"></div>
          </div>
        </div>
      </div>

      <div class="bg-white border border-slate-200 rounded-2xl p-5 space-y-5">
        <div class="space-y-3 border-b border-slate-100 pb-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 class="text-lg font-black text-slate-900">Matérias & Missões</h2>
              <p class="text-xs text-slate-500">Cada aula tem 3 missões: Aula do curso, 15 perguntas e TAF.</p>
            </div>
            <span id="active-subject-counter" class="text-xs font-extrabold text-indigo-700 bg-indigo-50 px-3 py-1 rounded-lg">0 / 0</span>
          </div>
          <div id="subject-tabs-bar" class="subjects-grid"></div>
        </div>

        <div class="space-y-1.5">
          <div class="flex justify-between text-xs font-bold text-slate-600">
            <span id="active-subject-title">Matéria</span>
            <span id="active-subject-percent">0%</span>
          </div>
          <div class="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
            <div id="active-subject-bar" class="h-full bg-blue-600 rounded-full transition-all" style="width: 0%"></div>
          </div>
        </div>

        <div id="subject-lessons-list" class="space-y-3"></div>

        <div class="pt-3 border-t border-slate-100 space-y-2">
          <div class="flex justify-between items-center">
            <label for="subject-notes-input" class="text-xs font-bold uppercase text-slate-500">📝 Anotações da matéria</label>
            <span id="notes-saved-badge" class="text-xs font-bold text-emerald-600 opacity-0 transition-opacity">✓ Salvo</span>
          </div>
          <textarea id="subject-notes-input" rows="2" oninput="saveSubjectNote()" placeholder="Escreva seus bizus aqui..." class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm"></textarea>
        </div>
      </div>

      <div class="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
        <div class="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 class="text-base font-extrabold text-slate-900">Resumo por Matéria</h3>
          <span id="overall-lessons-badge" class="text-xs font-extrabold text-slate-700 bg-slate-100 px-3 py-1 rounded-lg">0 / 0</span>
        </div>
        <div id="subjects-progress-grid" class="grid grid-cols-1 sm:grid-cols-2 gap-3"></div>
      </div>
    </section>

    <section id="section-simulado" class="hidden space-y-5">
      <div class="bg-white border border-slate-200 rounded-2xl p-5 space-y-5">
        <div class="border-b border-slate-100 pb-3">
          <h2 class="text-lg font-black text-slate-900">Simulado Oficial PM</h2>
          <p id="simulado-schedule-info" class="text-xs sm:text-sm text-slate-500 mt-1"></p>
        </div>

        <div class="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <select id="simulado-q-count" class="px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-semibold">
            <option value="10">Simulado Rápido (10 questões)</option>
            <option value="15">Simulado Padrão (15 questões)</option>
          </select>
          <button type="button" id="btn-generate-simulado" onclick="generateSimulado()" class="px-5 py-3 rounded-xl bg-slate-900 text-white text-sm font-bold">
            🎯 Gerar Simulado
          </button>
        </div>

        <div id="simulado-error" class="hidden p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-semibold"></div>
        <div id="simulado-quiz-container" class="hidden space-y-4">
          <div id="simulado-questions-list" class="space-y-4"></div>
          <button type="button" onclick="submitSimulado()" class="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-600 text-white text-sm font-extrabold">
            ✅ Finalizar Simulado
          </button>
        </div>

        <div id="simulado-result-box" class="hidden space-y-4 pt-4 border-t border-slate-200">
          <div class="bg-slate-900 text-white rounded-2xl p-5 flex items-center justify-between gap-4">
            <div>
              <h3 id="simulado-verdict-title" class="text-lg font-black"></h3>
              <p id="simulado-instructor-feedback" class="text-xs sm:text-sm text-amber-300 mt-1"></p>
            </div>
            <div class="text-3xl font-black text-emerald-400"><span id="simulado-final-score">0</span><span class="text-sm text-slate-300">/100</span></div>
          </div>
          <div id="simulado-review-list" class="space-y-2.5"></div>
        </div>
      </div>

      <div id="simulado-history-box" class="hidden bg-white border border-slate-200 rounded-2xl p-5 space-y-2.5">
        <h3 class="text-sm font-extrabold uppercase text-slate-700">🏆 Histórico de Simulados</h3>
        <div id="simulado-history-list" class="space-y-2"></div>
      </div>
    </section>

    <section id="section-redacao" class="hidden space-y-5">
      <div class="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
        <div class="border-b border-slate-100 pb-3">
          <h2 class="text-lg font-black text-slate-900">Corretor de Redação PM</h2>
          <p class="text-xs sm:text-sm text-slate-500">Envie uma foto do caderno ou digite seu texto.</p>
        </div>

        <div class="space-y-2">
          <div class="flex justify-between items-center">
            <label for="essay-topic-select" class="text-xs font-bold uppercase text-slate-600">Tema</label>
            <button type="button" onclick="pickRandomTopic()" class="text-xs font-bold text-indigo-700 bg-indigo-50 px-3 py-1 rounded-lg">🎲 Sortear</button>
          </div>
          <select id="essay-topic-select" onchange="selectPresetTopic(this.value)" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm">
            <option value="">-- Escolha um tema --</option>
          </select>
          <input type="text" id="essay-topic" placeholder="Ou escreva o tema aqui..." class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm" />
        </div>

        <div id="photo-upload-controls" class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label class="flex items-center justify-center gap-2 p-4 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 cursor-pointer text-sm font-bold">
            📸 Tirar Foto
            <input type="file" accept="image/*" capture="environment" class="hidden" onchange="handleImageUpload(event)" />
          </label>
          <label class="flex items-center justify-center gap-2 p-4 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 cursor-pointer text-sm font-bold">
            🖼️ Galeria
            <input type="file" accept="image/*" class="hidden" onchange="handleImageUpload(event)" />
          </label>
        </div>

        <div id="photo-preview-container" class="hidden rounded-xl border border-slate-200 bg-slate-900 overflow-hidden">
          <img id="photo-preview-img" src="" alt="Prévia" class="w-full max-h-72 object-contain mx-auto" />
          <div class="p-3 flex items-center justify-between text-white text-xs">
            <span id="photo-file-name" class="truncate"></span>
            <button type="button" onclick="clearUploadedImage()" class="px-3 py-1.5 rounded-lg bg-rose-600 font-bold">Remover</button>
          </div>
        </div>

        <textarea id="essay-text" rows="4" placeholder="Ou cole/digite sua redação aqui..." class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm"></textarea>
        <div id="essay-error" class="hidden p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-semibold"></div>

        <button type="button" id="btn-correct-essay" onclick="correctEssay()" class="px-6 py-3 rounded-xl bg-slate-900 text-white text-sm font-bold">
          Corrigir Redação
        </button>
      </div>

      <div id="essay-result" class="hidden bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
        <div class="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h3 class="text-lg font-black">Resultado</h3>
            <p id="result-summary" class="text-xs sm:text-sm text-slate-600 mt-1"></p>
          </div>
          <div class="text-3xl font-black text-slate-900"><span id="result-score">0</span><span class="text-sm text-slate-400">/100</span></div>
        </div>
        <div id="transcription-box" class="hidden p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs font-mono whitespace-pre-line"></div>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-slate-50 border"><strong>Gramática:</strong> <span id="score-gramatica">0/30</span><p id="comment-gramatica" class="mt-1 text-slate-600"></p></div>
          <div class="p-3 rounded-xl bg-slate-50 border"><strong>Estrutura:</strong> <span id="score-estrutura">0/30</span><p id="comment-estrutura" class="mt-1 text-slate-600"></p></div>
          <div class="p-3 rounded-xl bg-slate-50 border"><strong>Argumentação:</strong> <span id="score-argumentacao">0/40</span><p id="comment-argumentacao" class="mt-1 text-slate-600"></p></div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200"><strong>✅ Pontos Fortes</strong><ul id="result-strengths" class="list-disc list-inside mt-1 space-y-1"></ul></div>
          <div class="p-3 rounded-xl bg-rose-50 border border-rose-200"><strong>⚠️ Onde Melhorar</strong><ul id="result-improvements" class="list-disc list-inside mt-1 space-y-1"></ul></div>
        </div>
      </div>

      <div id="essay-history-box" class="hidden bg-white border border-slate-200 rounded-2xl p-5 space-y-2.5">
        <h3 class="text-sm font-extrabold uppercase text-slate-700">📚 Histórico de Redações</h3>
        <div id="essay-history-list" class="space-y-2"></div>
      </div>
    </section>

  </main>

  <div id="mission-modal" class="hidden fixed inset-0 z-50 bg-slate-900/70 flex items-center justify-center p-4" onclick="closeMissionModal(event)">
    <div id="mission-modal-content" onclick="event.stopPropagation()" class="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-5 space-y-4"></div>
  </div>

  <div id="app-modal" class="hidden fixed inset-0 z-50 bg-slate-900/70 flex items-center justify-center p-4">
    <div class="bg-white rounded-2xl max-w-md w-full p-5 space-y-4">
      <div class="flex justify-between items-center border-b pb-3">
        <h3 class="font-black text-base">Configurações</h3>
        <button type="button" onclick="closeAppModal()" class="text-xs font-bold text-slate-500">Fechar</button>
      </div>
      <div class="space-y-2">
        <label for="api-key-input" class="block text-xs font-extrabold uppercase text-slate-600">🔑 Chave API Gemini</label>
        <div class="flex gap-2">
          <input type="password" id="api-key-input" placeholder="AIzaSy..." class="flex-1 px-3 py-2 rounded-lg border text-xs font-mono" />
          <button type="button" onclick="saveApiKey()" class="px-3.5 py-2 rounded-lg bg-slate-900 text-white text-xs font-bold">Salvar</button>
        </div>
        <p id="api-key-status" class="text-xs font-bold text-emerald-600 hidden">✓ Salvo!</p>
      </div>
      <div class="flex gap-2 pt-2 border-t">
        <button type="button" onclick="exportBackupCode()" class="flex-1 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold">Copiar Backup</button>
        <button type="button" onclick="importBackupCode()" class="flex-1 py-2.5 rounded-xl bg-slate-100 text-slate-800 text-xs font-bold">Restaurar</button>
      </div>
      <button type="button" onclick="resetAllProgress()" class="w-full py-2 text-xs font-bold text-rose-600">Zerar progresso</button>
    </div>
  </div>

  <div id="xp-toast" class="fixed bottom-5 right-5 z-40 translate-y-20 opacity-0 transition-all bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-lg text-sm font-bold flex items-center gap-2 pointer-events-none">
    <span id="toast-badge" class="text-emerald-400">+10 XP</span> <span id="toast-msg">Concluído!</span>
  </div>

  <script src="script.js"></script>
</body>
</html>
