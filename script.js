<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content="PM Estudos: matérias e missões liberadas, aula do curso + 15 perguntas + TAF detalhado, alertas 09h/17h/21h, simulado a cada 7 dias e redação semanal." />
  <meta name="theme-color" content="#0f172a" />
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 100 100%27%3E%3Ctext y=%27.9em%27 font-size=%2790%27%3E📚%3C/text%3E%3C/svg%3E" />
  <title>PM Estudos • Missões Liberadas & TAF</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="style.css" />
</head>
<body class="bg-slate-50 text-slate-900 min-h-screen flex flex-col">

  <!-- Cabeçalho Principal -->
  <header class="bg-white border-b border-slate-200 sticky top-0 z-30">
    <div class="max-w-4xl mx-auto px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-extrabold text-base shadow-sm">
            PM
          </div>
          <div>
            <h1 class="text-base sm:text-lg font-extrabold text-slate-900 leading-tight">Rumo à Farda</h1>
            <p class="text-xs text-slate-500">Início: <strong id="header-start-date">28/11/2026</strong> • Alertas 09h / 17h / Limite 21h • Simulado a cada 7 dias</p>
          </div>
        </div>
        <button
          type="button"
          onclick="openAppModal()"
          class="sm:hidden px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1.5"
        >
          📲 App / Chave IA
        </button>
      </div>

      <!-- Navegação por Abas -->
      <div class="flex items-center gap-2">
        <nav class="flex bg-slate-100 p-1 rounded-xl flex-1 sm:flex-none" aria-label="Navegação principal">
          <button
            type="button"
            id="tab-btn-cronograma"
            onclick="switchTab('cronograma')"
            class="flex-1 sm:flex-none px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all tab-active"
          >
            Matérias & Missões
          </button>
          <button
            type="button"
            id="tab-btn-simulado"
            onclick="switchTab('simulado')"
            class="flex-1 sm:flex-none px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all tab-inactive"
          >
            Simulado PM
          </button>
          <button
            type="button"
            id="tab-btn-redacao"
            onclick="switchTab('redacao')"
            class="flex-1 sm:flex-none px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all tab-inactive"
          >
            Redação (Foto)
          </button>
        </nav>
        <button
          type="button"
          onclick="openAppModal()"
          class="hidden sm:inline-flex px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold items-center gap-1.5 transition-colors"
          title="Instalar no celular, configurar Chave IA ou Backup"
        >
          📲 App / IA
        </button>
      </div>
    </div>
  </header>

  <!-- Conteúdo Principal -->
  <main class="flex-1 max-w-4xl w-full mx-auto px-4 py-6">

    <!-- ==================== SEÇÃO 1: TODAS AS MATÉRIAS E MISSÕES LIBERADAS ==================== -->
    <section id="section-cronograma" class="space-y-5">

      <!-- Banner de Cobrança (09h00 / 17h00 / Limite 21h00) -->
      <div id="schedule-charge-alert" class="hidden bg-rose-950 text-white border-2 border-rose-600 rounded-2xl p-4 sm:p-5 shadow-lg space-y-2.5">
        <div class="flex items-start gap-3.5">
          <div id="charge-alert-icon" class="w-11 h-11 rounded-xl bg-rose-700 flex items-center justify-center text-2xl shrink-0">
            🚨
          </div>
          <div class="flex-1">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <h3 id="charge-alert-title" class="text-sm sm:text-base font-black uppercase tracking-wide text-rose-200">
                COBRANÇA DAS 09H • HORA DE ASSISTIR AULA!
              </h3>
              <span id="charge-alert-badge" class="text-xs font-extrabold uppercase bg-rose-700 text-white px-2.5 py-0.5 rounded-md">
                Chamada 09:00
              </span>
            </div>
            <p id="charge-alert-message" class="text-sm text-rose-100 mt-1.5 leading-relaxed font-medium">
              As aulas começam às 09h! Abra a matéria, assista sua aula, faça 15 perguntas + TAF e tique aqui.
            </p>
            <div class="mt-2.5 p-2.5 rounded-xl bg-rose-900/90 border border-rose-700/80">
              <p id="charge-alert-quote" class="text-xs sm:text-sm font-black uppercase tracking-wide text-amber-300">
                "JÁ DEU 09H! PARA DE ENROLAR E VAI ASSISTIR AULA AGORA!"
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Painel Geral de XP, Aulas, Simulado 7 Dias e Alertas 09h/17h/21h -->
      <div class="bg-slate-900 text-white rounded-2xl p-5 shadow-sm space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span class="text-xs font-semibold uppercase tracking-wider text-slate-400">Todas as Matérias & Missões Liberadas</span>
            <div class="flex items-baseline gap-2 mt-1 flex-wrap">
              <span id="total-lessons-done-big" class="text-3xl font-black text-emerald-400">0 / 120</span>
              <span id="lessons-window-summary" class="text-sm font-medium text-slate-300">
                missões concluídas • 90 dias (30/11 a 27/02) • ~1.3/dia
              </span>
            </div>
          </div>

          <!-- Patente, XP, Ciclo de 7 Dias e Simulados -->
          <div class="flex items-center gap-3 bg-slate-800/90 border border-slate-700 rounded-xl px-4 py-3 shrink-0">
            <div class="flex items-center gap-2.5 pr-3 border-r border-slate-700">
              <span id="rank-badge" class="text-2xl">🎖️</span>
              <div>
                <span id="rank-name" class="block text-sm font-extrabold text-white leading-tight">Recruta</span>
                <span class="text-xs font-bold text-indigo-400"><span id="total-xp">0</span> XP</span>
              </div>
            </div>
            <div class="text-center pr-3 border-r border-slate-700">
              <span class="block text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Ciclo 7 Dias</span>
              <span id="cycle-progress-label" class="text-base font-extrabold text-amber-400">Dia 1/7</span>
            </div>
            <div class="text-center">
              <span class="block text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Simulados</span>
              <span class="text-base font-extrabold text-purple-400">🎯 <span id="simulados-completed-count">0</span></span>
            </div>
          </div>
        </div>

        <!-- Status de Simulado (a cada 7 dias), Redação (1x por semana) e Alertas 09h/17h/21h -->
        <div class="pt-3 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="space-y-1.5 flex-1">
            <p id="simulado-cycle-text" class="text-xs sm:text-sm font-bold text-amber-300">
              Próximo Simulado PM em 5 dias (ciclo de 7 dias).
            </p>
            <p id="weekly-essay-status-text" class="text-xs font-semibold text-rose-300">
              ✍️ Redação semanal: 1x na semana • Escreva à mão e envie a foto na aba Redação.
            </p>
            <div class="w-full max-w-md h-2 bg-slate-800 rounded-full overflow-hidden">
              <div id="simulado-cycle-bar" class="h-full bg-amber-400 rounded-full transition-all duration-300" style="width: 14%"></div>
            </div>
          </div>
          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              id="btn-enable-alerts"
              onclick="enableAlertsAndSound()"
              class="px-3 py-2.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 text-xs font-extrabold transition-colors"
            >
              🔔 Ativar Alertas 09h/17h/21h
            </button>
            <button
              type="button"
              onclick="triggerScheduleCharge('09:00', true)"
              class="px-2.5 py-2.5 rounded-xl bg-rose-700 hover:bg-rose-600 text-white text-xs font-extrabold transition-colors"
              title="Emitir alerta das 09h"
            >
              09h
            </button>
            <button
              type="button"
              onclick="triggerScheduleCharge('17:00', true)"
              class="px-2.5 py-2.5 rounded-xl bg-amber-700 hover:bg-amber-600 text-white text-xs font-extrabold transition-colors"
              title="Emitir alerta das 17h"
            >
              17h
            </button>
            <button
              type="button"
              onclick="triggerScheduleCharge('21:00', true)"
              class="px-2.5 py-2.5 rounded-xl bg-red-800 hover:bg-red-700 text-white text-xs font-extrabold transition-colors"
              title="Emitir alerta limite das 21h"
            >
              21h Limite
            </button>
            <button
              type="button"
              id="btn-go-simulado-cycle"
              onclick="switchTab('simulado')"
              class="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs sm:text-sm font-extrabold transition-colors"
            >
              Simulado PM →
            </button>
          </div>
        </div>
      </div>

      <!-- ==================== MATÉRIAS & MISSÕES (AULA DO CURSO + 15 PERGUNTAS + TAF) ==================== -->
      <div class="bg-white border-2 border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-5">
        <div class="space-y-3 border-b border-slate-100 pb-4">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <div>
              <h2 class="text-lg font-black text-slate-900">Escolha a Matéria • Cada Aula = Curso + 15 Perguntas + TAF</h2>
              <p class="text-xs text-slate-500">Todas as matérias e missões estão livres. Clique em qualquer aula para ver o que fazer no TAF.</p>
            </div>
            <span id="active-subject-counter" class="text-xs font-extrabold text-indigo-700 bg-indigo-50 px-3 py-1 rounded-lg self-start sm:self-center">
              0 / 23 missões
            </span>
          </div>

          <!-- Abas das Matérias -->
          <div id="subject-tabs-bar" class="subjects-grid pt-1">
            <!-- Renderizado via JS -->
          </div>
        </div>

        <!-- Barra de Progresso da Matéria Ativa -->
        <div class="space-y-1.5">
          <div class="flex items-center justify-between text-xs font-bold text-slate-600">
            <span id="active-subject-title">📘 Língua Portuguesa</span>
            <span id="active-subject-percent">0%</span>
          </div>
          <div class="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
            <div id="active-subject-bar" class="h-full bg-blue-600 rounded-full transition-all duration-300" style="width: 0%"></div>
          </div>
        </div>

        <!-- Lista de Aulas/Missões (cada uma com: Aula do curso + 15 perguntas + TAF explicado) -->
        <div id="subject-lessons-list" class="space-y-3">
          <!-- Renderizado via JS -->
        </div>

        <!-- Caderno de Anotações da Matéria -->
        <div class="pt-3 border-t border-slate-100 space-y-2">
          <div class="flex items-center justify-between">
            <label for="subject-notes-input" class="text-xs font-bold uppercase tracking-wider text-slate-500">
              📝 Anotações & Bizus desta matéria
            </label>
            <span id="notes-saved-badge" class="text-[11px] font-semibold text-emerald-600 opacity-0 transition-opacity">✓ Salvo</span>
          </div>
          <textarea
            id="subject-notes-input"
            rows="2"
            oninput="saveSubjectNote()"
            placeholder="Anote regras, fórmulas, artigos ou dúvidas desta matéria..."
            class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900 text-xs sm:text-sm transition-all resize-y"
          ></textarea>
        </div>
      </div>

      <!-- ==================== RESUMO GERAL POR MATÉRIA ==================== -->
      <div class="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-slate-100 pb-3">
          <div>
            <h3 class="text-base sm:text-lg font-extrabold text-slate-900">Progresso Geral por Matéria</h3>
            <p class="text-xs text-slate-500">Toque em qualquer matéria para abrir suas aulas e missões.</p>
          </div>
          <span id="overall-lessons-badge" class="text-xs font-extrabold text-slate-700 bg-slate-100 px-3 py-1 rounded-lg self-start sm:self-center">
            0 / 120 missões totais
          </span>
        </div>

        <div id="subjects-progress-grid" class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <!-- Renderizado via JS -->
        </div>
      </div>

    </section>

    <!-- ==================== SEÇÃO 2: SIMULADO OFICIAL PM (A CADA 7 DIAS) ==================== -->
    <section id="section-simulado" class="hidden space-y-6">
      <div class="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-5">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <div class="flex flex-wrap items-center gap-2">
              <h2 class="text-lg font-extrabold text-slate-900">Simulado Oficial PM (A cada 7 dias)</h2>
              <span class="text-[11px] font-bold uppercase px-2 py-0.5 rounded-md bg-purple-100 text-purple-800">Banca PM / VUNESP</span>
              <span id="simulado-day-badge" class="text-[11px] font-bold uppercase px-2 py-0.5 rounded-md bg-amber-100 text-amber-900">
                Ciclo de 7 dias
              </span>
            </div>
            <p id="simulado-schedule-info" class="text-xs sm:text-sm text-slate-500 mt-1">
              O Simulado PM dispara a cada 7 dias a partir de 28/11/2026. Você também pode gerar quando quiser para treinar.
            </p>
          </div>
        </div>

        <div id="simulado-setup-box" class="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="space-y-1">
            <label for="simulado-q-count" class="block text-xs font-bold uppercase tracking-wider text-slate-600">Quantidade de Questões</label>
            <select id="simulado-q-count" class="px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-800">
              <option value="10">Simulado Rápido (10 questões • 2 por matéria)</option>
              <option value="15">Simulado Padrão (15 questões • 3 por matéria)</option>
            </select>
          </div>

          <button
            type="button"
            id="btn-generate-simulado"
            onclick="generateSimulado()"
            class="px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white text-sm font-bold shadow-sm transition-all flex items-center justify-center gap-2"
          >
            <span id="btn-simulado-text">🎯 Gerar Novo Simulado PM</span>
            <svg id="btn-simulado-spinner" class="hidden animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          </button>
        </div>

        <div id="simulado-error" class="hidden p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-medium"></div>

        <div id="simulado-quiz-container" class="hidden space-y-6">
          <div id="simulado-questions-list" class="space-y-5"></div>

          <div class="pt-4 border-t border-slate-200 flex justify-end">
            <button
              type="button"
              id="btn-submit-simulado"
              onclick="submitSimulado()"
              class="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-extrabold shadow-sm transition-all"
            >
              ✅ Finalizar Simulado e Receber Nota
            </button>
          </div>
        </div>

        <div id="simulado-result-box" class="hidden space-y-5 pt-4 border-t border-slate-200">
          <div class="bg-slate-900 text-white rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span class="text-xs font-bold uppercase tracking-wider text-slate-400">Resultado Oficial do Simulado</span>
              <h3 id="simulado-verdict-title" class="text-xl font-black text-white mt-0.5">Desempenho Avaliado</h3>
              <p id="simulado-instructor-feedback" class="text-xs sm:text-sm text-amber-300 mt-1.5 font-medium leading-relaxed"></p>
            </div>
            <div class="flex items-center gap-2 bg-slate-800 border border-slate-700 px-5 py-3 rounded-2xl shrink-0 self-start sm:self-center">
              <span id="simulado-final-score" class="text-3xl font-black text-emerald-400">0</span>
              <span class="text-sm text-slate-300 font-semibold">/ 100</span>
            </div>
          </div>

          <div class="p-4 rounded-xl bg-amber-50 border border-amber-200 space-y-2">
            <h4 class="text-xs font-extrabold uppercase tracking-wider text-amber-900">💡 Dicas de Correção e Plano de Ataque</h4>
            <ul id="simulado-tips-list" class="list-disc list-inside text-xs sm:text-sm text-slate-800 space-y-1.5"></ul>
          </div>

          <div class="space-y-3">
            <h4 class="text-sm font-extrabold text-slate-900">📋 Gabarito Comentado Questão por Questão</h4>
            <div id="simulado-review-list" class="space-y-3"></div>
          </div>
        </div>
      </div>

      <div id="simulado-history-box" class="hidden bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3">
        <h3 class="text-sm font-extrabold uppercase tracking-wider text-slate-700">🏆 Histórico de Simulados Realizados</h3>
        <div id="simulado-history-list" class="space-y-2"></div>
      </div>
    </section>

    <!-- ==================== SEÇÃO 3: CORRETOR DE REDAÇÃO COM IA (1X NA SEMANA) ==================== -->
    <section id="section-redacao" class="hidden space-y-6">
      <div class="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-5">
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-slate-100 pb-4">
          <div>
            <div class="flex flex-wrap items-center gap-2">
              <h2 class="text-lg font-extrabold text-slate-900">Corretor de Redação (Padrão PM)</h2>
              <span class="text-[11px] font-bold uppercase px-2 py-0.5 rounded-md bg-rose-100 text-rose-800">1x na Semana</span>
            </div>
            <p class="text-sm text-slate-500">Meta semanal: 1 redação por semana. Escolha o tema, escreva à mão no caderno e envie a foto.</p>
          </div>
          <label class="inline-flex items-center justify-center gap-2 px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl cursor-pointer transition-colors shrink-0">
            Arquivo .txt
            <input type="file" id="essay-file-input" accept=".txt" class="hidden" onchange="handleFileUpload(event)" />
          </label>
        </div>

        <div class="space-y-2">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <label for="essay-topic-select" class="block text-sm font-bold text-slate-700">Escolher Tema Estilo PM</label>
            <button
              type="button"
              onclick="pickRandomTopic()"
              class="text-xs font-bold text-indigo-600 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 px-3 py-1 rounded-lg transition-colors"
            >
              🎲 Sortear Tema PM
            </button>
          </div>

          <select
            id="essay-topic-select"
            onchange="selectPresetTopic(this.value)"
            class="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900 text-sm font-medium text-slate-800 transition-all"
          >
            <option value="">-- Selecione um tema pronto da banca ou digite o seu abaixo --</option>
          </select>

          <input
            type="text"
            id="essay-topic"
            placeholder="Ou digite/edite o tema da redação aqui..."
            class="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-slate-900 text-sm transition-all"
          />
        </div>

        <div class="space-y-2">
          <div class="flex items-center justify-between">
            <label class="block text-sm font-bold text-slate-700">Foto da Redação no Caderno</label>
            <span class="text-[11px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">Sem corretor automático</span>
          </div>

          <div id="photo-upload-controls" class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label class="flex items-center justify-center gap-2.5 p-4 rounded-xl border-2 border-dashed border-slate-300 hover:border-slate-900 bg-slate-50 hover:bg-slate-100 cursor-pointer transition-all">
              <span class="text-xl">📸</span>
              <div class="text-left">
                <span class="block text-sm font-bold text-slate-900">Tirar Foto Agora</span>
                <span class="block text-xs text-slate-500">Abrir câmera do celular</span>
              </div>
              <input
                type="file"
                id="essay-camera-input"
                accept="image/*"
                capture="environment"
                class="hidden"
                onchange="handleImageUpload(event)"
              />
            </label>

            <label class="flex items-center justify-center gap-2.5 p-4 rounded-xl border-2 border-dashed border-slate-300 hover:border-slate-900 bg-slate-50 hover:bg-slate-100 cursor-pointer transition-all">
              <span class="text-xl">🖼️</span>
              <div class="text-left">
                <span class="block text-sm font-bold text-slate-900">Escolher da Galeria</span>
                <span class="block text-xs text-slate-500">JPG, PNG ou WEBP</span>
              </div>
              <input
                type="file"
                id="essay-gallery-input"
                accept="image/*"
                class="hidden"
                onchange="handleImageUpload(event)"
              />
            </label>
          </div>

          <div id="photo-preview-container" class="hidden relative rounded-2xl border border-slate-200 bg-slate-900 overflow-hidden">
            <img id="photo-preview-img" src="" alt="Prévia da redação no caderno" class="w-full max-h-80 object-contain mx-auto" />
            <div class="p-3 bg-slate-900/95 text-white flex items-center justify-between gap-2">
              <div class="truncate">
                <p id="photo-file-name" class="text-xs font-semibold truncate">redacao.jpg</p>
                <p class="text-[11px] text-emerald-400">Pronta para leitura manuscrita</p>
              </div>
              <button
                type="button"
                onclick="clearUploadedImage()"
                class="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shrink-0 transition-colors"
              >
                Remover Foto
              </button>
            </div>
          </div>
        </div>

        <div class="space-y-1.5 pt-2 border-t border-slate-100">
          <div class="flex items-center justify-between">
            <label for="essay-text" class="block text-xs font-bold uppercase tracking-wider text-slate-500">Ou cole/digite o texto (opcional)</label>
            <span id="word-count" class="text-xs text-slate-400 font-medium">0 palavras</span>
          </div>
          <textarea
            id="essay-text"
            rows="4"
            oninput="updateWordCount()"
            placeholder="Caso não envie foto, cole seu texto aqui..."
            class="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900 text-sm leading-relaxed transition-all resize-y"
          ></textarea>
        </div>

        <div id="essay-error" class="hidden p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-medium"></div>

        <div class="flex justify-end">
          <button
            type="button"
            id="btn-correct-essay"
            onclick="correctEssay()"
            class="w-full sm:w-auto px-6 py-3 bg-slate-900 hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold text-sm rounded-xl shadow-sm transition-all flex items-center justify-center gap-2"
          >
            <span id="btn-correct-text">Corrigir Redação</span>
            <svg id="btn-correct-spinner" class="hidden animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          </button>
        </div>
      </div>

      <div id="essay-result" class="hidden bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
          <div>
            <span class="text-xs font-semibold uppercase tracking-wider text-slate-400">Resultado da Avaliação</span>
            <h3 class="text-xl font-bold text-slate-900 mt-0.5">Desempenho Geral</h3>
            <p id="result-summary" class="text-sm text-slate-600 mt-1"></p>
          </div>
          <div class="flex items-center gap-2 bg-slate-900 text-white px-5 py-3 rounded-2xl shrink-0 self-start sm:self-center">
            <span id="result-score" class="text-3xl font-extrabold">0</span>
            <span class="text-sm text-slate-300 font-medium">/ 100</span>
          </div>
        </div>

        <div id="transcription-box" class="hidden p-4 rounded-xl bg-amber-50/70 border border-amber-200 space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-extrabold uppercase tracking-wider text-amber-900">📝 Transcrição fiel lida da foto</span>
            <span class="text-[11px] text-amber-700 font-medium">Mantendo grafia original</span>
          </div>
          <p id="result-transcription" class="text-xs sm:text-sm text-slate-800 whitespace-pre-line leading-relaxed font-mono bg-white/80 p-3 rounded-lg border border-amber-100"></p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
            <div class="flex items-center justify-between">
              <span class="text-xs font-bold uppercase text-slate-500">Gramática / Ortografia</span>
              <span id="score-gramatica" class="text-sm font-extrabold text-slate-900">0/30</span>
            </div>
            <p id="comment-gramatica" class="text-xs text-slate-600 leading-relaxed"></p>
          </div>
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
            <div class="flex items-center justify-between">
              <span class="text-xs font-bold uppercase text-slate-500">Estrutura / Coesão</span>
              <span id="score-estrutura" class="text-sm font-extrabold text-slate-900">0/30</span>
            </div>
            <p id="comment-estrutura" class="text-xs text-slate-600 leading-relaxed"></p>
          </div>
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
            <div class="flex items-center justify-between">
              <span class="text-xs font-bold uppercase text-slate-500">Argumentação / Tema</span>
              <span id="score-argumentacao" class="text-sm font-extrabold text-slate-900">0/40</span>
            </div>
            <p id="comment-argumentacao" class="text-xs text-slate-600 leading-relaxed"></p>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div class="p-4 rounded-xl bg-emerald-50/60 border border-emerald-100 space-y-2">
            <h4 class="text-xs font-extrabold uppercase tracking-wider text-emerald-800">✅ Pontos Fortes</h4>
            <ul id="result-strengths" class="list-disc list-inside text-xs sm:text-sm text-slate-700 space-y-1.5"></ul>
          </div>
          <div class="p-4 rounded-xl bg-rose-50/60 border border-rose-100 space-y-2">
            <h4 class="text-xs font-extrabold uppercase tracking-wider text-rose-800">⚠️ Onde Melhorar (Erros & Ajustes)</h4>
            <ul id="result-improvements" class="list-disc list-inside text-xs sm:text-sm text-slate-700 space-y-1.5"></ul>
          </div>
        </div>
      </div>

      <div id="essay-history-box" class="hidden bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3">
        <h3 class="text-sm font-extrabold uppercase tracking-wider text-slate-700">📚 Histórico de Redações Avaliadas</h3>
        <div id="essay-history-list" class="space-y-2"></div>
      </div>
    </section>
  </main>

  <!-- ==================== MODAL: INSTALAR NO CELULAR, CHAVE IA E BACKUP ==================== -->
  <div id="app-modal" class="hidden fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4">
    <div class="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto p-6 shadow-xl space-y-5">
      <div class="flex items-center justify-between border-b border-slate-100 pb-3">
        <h3 class="text-lg font-extrabold text-slate-900">Configurações & App no Celular</h3>
        <button type="button" onclick="closeAppModal()" class="text-xs font-bold text-slate-500 hover:text-slate-900">Fechar</button>
      </div>

      <div class="p-3.5 rounded-xl bg-indigo-50 border border-indigo-200 space-y-2">
        <label for="api-key-input" class="block text-xs font-extrabold uppercase tracking-wider text-indigo-900">
          🔑 Chave API Gemini (Para IA funcionar no GitHub)
        </label>
        <p class="text-xs text-indigo-800 leading-relaxed">
          Cole sua chave gratuita do Google AI Studio para ativar o Corretor por Foto e o Simulado PM:
        </p>
        <div class="flex gap-2">
          <input
            type="password"
            id="api-key-input"
            placeholder="AIzaSy..."
            class="flex-1 px-3 py-2 rounded-lg border border-indigo-300 bg-white text-xs font-mono"
          />
          <button
            type="button"
            onclick="saveApiKey()"
            class="px-3.5 py-2 rounded-lg bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-bold shrink-0"
          >
            Salvar
          </button>
        </div>
        <p id="api-key-status" class="text-[11px] font-bold text-emerald-700 hidden">✓ Chave salva neste celular!</p>
      </div>

      <div class="space-y-3 text-xs sm:text-sm text-slate-700">
        <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
          <p class="font-extrabold text-slate-900">📱 Como fixar na tela inicial (Android / iPhone):</p>
          <p class="text-xs"><strong>Android (Chrome):</strong> Toque nos <strong>3 pontinhos (⋮)</strong> → <strong>Adicionar à tela inicial</strong>.</p>
          <p class="text-xs"><strong>iPhone (Safari):</strong> Toque em <strong>Compartilhar (⬆️)</strong> → <strong>Adicionar à Tela de Início</strong>.</p>
        </div>
      </div>

      <div class="pt-2 border-t border-slate-100 space-y-2.5">
        <p class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Backup do Progresso</p>
        <div class="flex gap-2">
          <button type="button" onclick="exportBackupCode()" class="flex-1 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800">
            Copiar Código Backup
          </button>
          <button type="button" onclick="importBackupCode()" class="flex-1
