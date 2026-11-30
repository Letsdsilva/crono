function buildLessonsList(subjectLabel, total) {
  return Array.from({ length: total }, (_, i) => {
    const num = String(i + 1).padStart(2, '0');
    const posInCycle = (i % 3) + 1;
    const role = posInCycle === 1 ? 'Teórica' : `Fixação (${posInCycle - 1}/2)`;
    return {
      code: `Aula ${num}`,
      subjectLabel,
      role,
      fullTitle: `${subjectLabel} • Aula ${num} (${role})`
    };
  });
}

const SUBJECTS_CONFIG = [
  { key: 'portugues', name: 'Língua Portuguesa', icon: '📘', color: 'bg-blue-600', lessons: buildLessonsList('Língua Portuguesa', 23) },
  { key: 'matematica', name: 'Matemática / RLM', icon: '📐', color: 'bg-indigo-600', lessons: buildLessonsList('Matemática / RLM', 30) },
  { key: 'direito', name: 'Noções de Direito', icon: '⚖️', color: 'bg-amber-500', lessons: buildLessonsList('Noções de Direito', 20) },
  { key: 'atualidades', name: 'História, Geo & Atualidades', icon: '🌍', color: 'bg-teal-600', lessons: buildLessonsList('História, Geo & Atualidades', 15) },
  { key: 'informatica', name: 'Noções de Informática', icon: '💻', color: 'bg-cyan-600', lessons: buildLessonsList('Noções de Informática', 12) },
  { key: 'redacao', name: 'Redação', icon: '✍️', color: 'bg-rose-600', lessons: buildLessonsList('Redação', 10) },
  { key: 'taf', name: 'Treino Físico (TAF)', icon: '🏃', color: 'bg-emerald-600', lessons: buildLessonsList('Treino Físico (TAF)', 10) }
];

function ensureMissionSteps(lessonId) {
  if (!appState.missionSteps) appState.missionSteps = {};
  const doneAll = !!appState.completedLessons[lessonId];
  if (!appState.missionSteps[lessonId]) {
    appState.missionSteps[lessonId] = {
      aula: doneAll,
      perguntas15: doneAll,
      taf: doneAll
    };
  }
  return appState.missionSteps[lessonId];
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
        class="lesson-done mission-card-clickable p-4 rounded-xl border transition-all ${
          isChecked
            ? 'bg-emerald-50/70 border-emerald-200'
            : 'bg-slate-50 border-slate-200'
        }"
      >
        <div class="flex items-start gap-3.5">
          <input
            type="checkbox"
            id="${lessonId}"
            ${isChecked ? 'checked' : ''}
            onclick="event.stopPropagation()"
            onchange="toggleLesson('${lessonId}', this.checked)"
            class="mt-1 w-5 h-5 rounded-md border-slate-300 text-slate-900 focus:ring-slate-900 cursor-pointer shrink-0"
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
              <span class="text-xs font-extrabold px-2.5 py-1 rounded-lg shrink-0 ${
                isChecked ? 'bg-emerald-100 text-emerald-800' : 'bg-white border border-slate-200 text-slate-600'
              }">
                ${isChecked ? '+10 XP ✓' : `${doneStepsCount}/3 • +10 XP`}
              </span>
            </div>

            <div class="flex flex-wrap gap-1.5" onclick="event.stopPropagation()">
              <button
                type="button"
                onclick="toggleMissionStep('${subj.key}', ${idx}, 'aula', false)"
                class="px-2.5 py-1 rounded-lg text-xs font-bold border transition-colors ${
                  steps.aula
                    ? 'bg-emerald-600 border-emerald-600 text-white'
                    : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
                }"
              >
                ${steps.aula ? '✓ Aula do curso' : '☐ Aula do curso'}
              </button>

              <button
                type="button"
                onclick="toggleMissionStep('${subj.key}', ${idx}, 'perguntas15', false)"
                class="px-2.5 py-1 rounded-lg text-xs font-bold border transition-colors ${
                  steps.perguntas15
                    ? 'bg-emerald-600 border-emerald-600 text-white'
                    : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
                }"
              >
                ${steps.perguntas15 ? '✓ 15 perguntas' : '☐ 15 perguntas'}
              </button>

              <button
                type="button"
                onclick="toggleMissionStep('${subj.key}', ${idx}, 'taf', false)"
                class="px-2.5 py-1 rounded-lg text-xs font-bold border transition-colors ${
                  steps.taf
                    ? 'bg-emerald-600 border-emerald-600 text-white'
                    : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
                }"
              >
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

  const modalContent = document.getElementById('mission-modal-content');
  modalContent.innerHTML = `
    <div class="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
      <div>
        <span class="text-xs font-extrabold uppercase tracking-wider text-indigo-700">${subj.icon} ${lessonObj.subjectLabel}</span>
        <h3 class="text-base sm:text-lg font-black text-slate-900 mt-0.5">${lessonObj.code} • ${lessonObj.role}</h3>
      </div>
      <button type="button" onclick="closeMissionModal()" class="text-xs font-bold text-slate-500 hover:text-slate-900 px-2.5 py-1 rounded-lg bg-slate-100">
        Fechar
      </button>
    </div>

    <div class="space-y-2.5">
      <p class="text-xs font-extrabold uppercase tracking-wider text-slate-500">3 Missões desta Aula (clique para ticar)</p>

      <button
        type="button"
        onclick="toggleMissionStep('${subjectKey}', ${index}, 'aula', true)"
        class="w-full p-3.5 rounded-xl border text-left flex items-center justify-between gap-3 transition-all ${
          steps.aula ? 'bg-emerald-50 border-emerald-300 text-emerald-950' : 'bg-slate-50 border-slate-200 text-slate-800'
        }"
      >
        <div>
          <span class="block text-xs sm:text-sm font-black">${lessonObj.subjectLabel} • Aula do curso</span>
          <span class="block text-xs text-slate-600">Etapa: ${lessonObj.role}</span>
        </div>
        <span class="text-xs font-extrabold px-2.5 py-1 rounded-lg shrink-0 ${
          steps.aula ? 'bg-emerald-600 text-white' : 'bg-white border border-slate-300 text-slate-700'
        }">${steps.aula ? 'Feito ✓' : 'Ticar'}</span>
      </button>

      <button
        type="button"
        onclick="toggleMissionStep('${subjectKey}', ${index}, 'perguntas15', true)"
        class="w-full p-3.5 rounded-xl border text-left flex items-center justify-between gap-3 transition-all ${
          steps.perguntas15 ? 'bg-emerald-50 border-emerald-300 text-emerald-950' : 'bg-slate-50 border-slate-200 text-slate-800'
        }"
      >
        <div>
          <span class="block text-xs sm:text-sm font-black">${lessonObj.subjectLabel} • 15 perguntas</span>
          <span class="block text-xs text-slate-600">Resolver 15 questões da aula</span>
        </div>
        <span class="text-xs font-extrabold px-2.5 py-1 rounded-lg shrink-0 ${
          steps.perguntas15 ? 'bg-emerald-600 text-white' : 'bg-white border border-slate-300 text-slate-700'
        }">${steps.perguntas15 ? 'Feito ✓' : 'Ticar'}</span>
      </button>

      <button
        type="button"
        onclick="toggleMissionStep('${subjectKey}', ${index}, 'taf', true)"
        class="w-full p-3.5 rounded-xl border text-left flex items-start justify-between gap-3 transition-all ${
          steps.taf ? 'bg-emerald-50 border-emerald-300 text-emerald-950' : 'bg-slate-50 border-slate-200 text-slate-800'
        }"
      >
        <div class="space-y-1">
          <span class="block text-xs sm:text-sm font-black">${lessonObj.subjectLabel} • ${taf.resumo}</span>
          <span class="block text-xs text-slate-600 leading-relaxed">🏃 ${taf.detalhes}</span>
        </div>
        <span class="text-xs font-extrabold px-2.5 py-1 rounded-lg shrink-0 ${
          steps.taf ? 'bg-emerald-600 text-white' : 'bg-white border border-slate-300 text-slate-700'
        }">${steps.taf ? 'Feito ✓' : 'Ticar'}</span>
      </button>
    </div>

    <div class="pt-2 border-t border-slate-100 flex flex-wrap gap-2">
      <button
        type="button"
        onclick="setWholeMissionCompleted('${lessonId}', ${!isCompleted}, '${subjectKey}', ${index})"
        class="flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-extrabold transition-colors ${
          isCompleted
            ? 'bg-slate-200 hover:bg-slate-300 text-slate-800'
            : 'bg-emerald-600 hover:bg-emerald-700 text-white'
        }"
      >
        ${isCompleted ? 'Desmarcar Aula (+10 XP)' : 'Concluir Aula Completa (+10 XP)'}
      </button>
      <button
        type="button"
        onclick="closeMissionModal(); switchTab('simulado');"
        class="py-2.5 px-4 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs sm:text-sm font-extrabold transition-colors"
      >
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
    showToast('+10 XP', '3 missões da aula concluídas!');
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
