// ==================== CONFIGURAÇÃO POR MATÉRIA (MISSÕES LIBERADAS + 15 PERGUNTAS + TAF DETALHADO + ALERTAS 09H/17H/21H) ====================
const START_DATE_ISO = '2026-11-28';
const CALC_BASE_DATE_ISO = '2026-11-30';
const TARGET_END_DATE_ISO = '2027-02-27';
const XP_PER_LESSON = 10;
const SIMULADO_EVERY_N_DAYS = 7;
const STORAGE_KEY = 'pm_estudos_missoes_livres_v7';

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
