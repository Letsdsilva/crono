// ==================== CONFIGURAÇÃO POR MATÉRIA (COBRANÇAS 09H / 17H / LIMITE 21H) ====================
const START_DATE_ISO = '2026-11-28';
const CALC_BASE_DATE_ISO = '2026-11-30';
const TARGET_END_DATE_ISO = '2027-02-27';
const XP_PER_LESSON = 10;
const SIMULADO_EVERY_N_LESSONS = 7;
const STORAGE_KEY = 'pm_estudos_materias_v2';

const CHARGE_CONFIGS = {
  '09:00': {
    hour: 9,
    icon: '🚨',
    title: 'COBRANÇA DAS 09H • HORA DE ASSISTIR AULA!',
    badge: 'Chamada 09:00',
    message: 'As aulas começam às 09h00! Abra a matéria, assista sua aula e tique aqui sem enrolação.',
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
    message: 'Já são 17h! Como está o andamento das aulas hoje? Garanta sua aula antes do fim da tarde.',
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
    message: 'Hora limite das 21h00! Feche a aula de hoje e tique o progresso antes de encerrar o dia.',
    quotes: [
      '"HORA LIMITE 21H! ÚLTIMA CHANCE DO DIA PRA ASSISTIR AULA E NÃO ZERAR A DISCIPLINA!"',
      '"JÁ DEU 21H! BATE A META DE HOJE AGORA OU VAI ACUMULAR AMANHÃ."',
      '"21H • HORA LIMITE! FOCO TOTAL: ASSISTA, TIQUE A AULA E DURMA COM DEVER CUMPRIDO."'
    ]
  }
};

function buildCourseMissions(totalLessons) {
  return Array.from({ length: totalLessons }, (_, i) => {
    const num = String(i + 1).padStart(2, '0');
    return `Aula ${num} • Missão do Curso`;
  });
}

const SUBJECTS_CONFIG = [
  {
    key: 'portugues',
    name: 'Língua Portuguesa',
    icon: '📘',
    color: 'bg-blue-600',
    lessons: buildCourseMissions(23)
  },
  {
    key: 'matematica',
    name: 'Matemática / RLM',
    icon: '📐',
    color: 'bg-indigo-600',
    lessons: buildCourseMissions(30)
  },
  {
    key: 'direito',
    name: 'Noções de Direito',
    icon: '⚖️',
    color: 'bg-amber-500',
    lessons: buildCourseMissions(20)
  },
  {
    key: 'atualidades',
    name: 'História, Geo & Atualidades',
    icon: '🌍',
    color: 'bg-teal-600',
    lessons: buildCourseMissions(15)
  },
  {
    key: 'informatica',
    name: 'Noções de Informática',
    icon: '💻',
    color: 'bg-cyan-600',
    lessons: buildCourseMissions(12)
  },
  {
    key: 'redacao',
    name: 'Redação',
    icon: '✍️',
    color: 'bg-rose-600',
    lessons: buildCourseMissions(10)
  },
  {
    key: 'taf',
    name: 'Treino Físico (TAF)',
    icon: '🏃',
    color: 'bg-emerald-600',
    lessons: buildCourseMissions(10)
  }
];

const PM_ESSAY_TOPICS = [
  'O papel da Polícia Militar na prevenção da violência urbana e promoção
