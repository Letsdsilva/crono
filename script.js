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
      'Tabela-
