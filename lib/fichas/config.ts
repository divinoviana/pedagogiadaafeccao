import type { Campo, Etapa, Instrumento } from "./types";

/**
 * =====================================================================
 *  DEMONSTRAÇÃO CIENTÍFICA — "Pedagogia da Afecção"
 *  (Divino Ribeiro Viana — Doutorado PROFFILO/UFT)
 * =====================================================================
 *
 *  Fonte única da verdade sobre os INSTRUMENTOS de coleta e as ETAPAS
 *  da Pesquisa Baseada em Design (DBR). A navegação, os formulários e o
 *  armazenamento no Supabase são gerados a partir daqui.
 *
 *  Os instrumentos são preenchidos MUITAS vezes (por aluno, por
 *  sequência, pré/pós), cada preenchimento é uma "coleta".
 * =====================================================================
 */

const SECAO_CONTEXTO = "Contexto da coleta";

/** Campos de contexto comuns à maioria dos instrumentos. */
const ciclo: Campo = {
  id: "ciclo",
  rotulo: "Ciclo DBR",
  tipo: "selecao",
  secao: SECAO_CONTEXTO,
  obrigatorio: true,
  opcoes: [
    { valor: "ciclo_0", rotulo: "Ciclo 0 — Piloto" },
    { valor: "ciclo_1", rotulo: "Ciclo 1 — 1ª série" },
    { valor: "ciclo_2", rotulo: "Ciclo 2 — 2ª/3ª série" },
  ],
};

const serie: Campo = {
  id: "serie",
  rotulo: "Série",
  tipo: "selecao",
  secao: SECAO_CONTEXTO,
  obrigatorio: true,
  opcoes: [
    { valor: "1", rotulo: "1ª série" },
    { valor: "2", rotulo: "2ª série" },
    { valor: "3", rotulo: "3ª série" },
  ],
};

const grupo: Campo = {
  id: "grupo",
  rotulo: "Grupo",
  tipo: "selecao",
  secao: SECAO_CONTEXTO,
  obrigatorio: true,
  opcoes: [
    { valor: "intervencao", rotulo: "Intervenção" },
    { valor: "comparacao", rotulo: "Comparação" },
  ],
};

const turma: Campo = {
  id: "turma",
  rotulo: "Turma",
  tipo: "texto",
  secao: SECAO_CONTEXTO,
  placeholder: "Ex.: 1º A",
};

const sequencia: Campo = {
  id: "sequencia",
  rotulo: "Sequência (série–bimestre–aula)",
  tipo: "texto",
  secao: SECAO_CONTEXTO,
  placeholder: "Ex.: 1.1.1",
  ajuda: "Numeração da ficha do caderno pedagógico (série–bimestre–aula).",
};

const pseudonimo: Campo = {
  id: "pseudonimo",
  rotulo: "Pseudônimo do estudante",
  tipo: "texto",
  secao: SECAO_CONTEXTO,
  obrigatorio: true,
  ajuda: "Código anonimizado. Nunca use o nome real do estudante.",
};

const data: Campo = {
  id: "data",
  rotulo: "Data",
  tipo: "data",
  secao: SECAO_CONTEXTO,
  obrigatorio: true,
};

// =====================================================================
//  INSTRUMENTOS DE COLETA (as fichas preenchíveis)
// =====================================================================
export const INSTRUMENTOS: Instrumento[] = [
  // ---------------------------------------------------------------
  {
    slug: "registro-vacilacao",
    sigla: "RV-3",
    titulo: "Registro de Vacilação",
    fonte: "Apêndice A",
    descricao:
      "Ficha individual de três linhas, aplicada nos minutos finais de cada sequência. É simultaneamente o 5º momento da aula (Sistematização) e o dado central da pesquisa.",
    campos: [
      ciclo,
      serie,
      turma,
      sequencia,
      pseudonimo,
      data,
      {
        id: "pensava_antes",
        rotulo: "O que eu pensava antes desta aula",
        tipo: "texto_longo",
        secao: "Registro do estudante",
        obrigatorio: true,
      },
      {
        id: "me_abalou",
        rotulo: "O que me abalou",
        tipo: "texto_longo",
        secao: "Registro do estudante",
        obrigatorio: true,
      },
      {
        id: "penso_agora",
        rotulo: "O que eu penso agora",
        tipo: "texto_longo",
        secao: "Registro do estudante",
        obrigatorio: true,
      },
      {
        id: "codificacao",
        rotulo: "Codificação para pesquisa (análise de conteúdo)",
        tipo: "multipla",
        secao: "Análise (preenchida pelo pesquisador)",
        ajuda:
          "Marque os indicadores presentes no registro. A ausência de reorganização é a categoria de caso negativo.",
        opcoes: [
          { valor: "distincao_nova", rotulo: "Presença de distinção nova" },
          { valor: "autocorrecao", rotulo: "Autocorreção explícita" },
          { valor: "pergunta_derivada", rotulo: "Pergunta derivada" },
          {
            valor: "sem_reorganizacao",
            rotulo: "Ausência de reorganização (caso negativo)",
          },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------
  {
    slug: "rubrica-argumentativa",
    sigla: "Rubrica",
    titulo: "Rubrica Argumentativa (base toulminiana, 0–12)",
    fonte: "Apêndice B",
    descricao:
      "Quatro dimensões, 0–3 pontos cada, aplicada a produções escritas. Dupla avaliação cega; divergências superiores a 2 pontos resolvidas por terceiro avaliador.",
    campos: [
      ciclo,
      serie,
      turma,
      sequencia,
      pseudonimo,
      data,
      {
        id: "avaliador",
        rotulo: "Identificação do avaliador (cego)",
        tipo: "texto",
        secao: SECAO_CONTEXTO,
        obrigatorio: true,
        placeholder: "Ex.: Avaliador 1",
      },
      {
        id: "alegacao",
        rotulo: "Alegação — clareza e pertinência da tese defendida",
        tipo: "escala",
        secao: "Pontuação (0–3 por dimensão)",
        escalaMin: 0,
        escalaMax: 3,
        obrigatorio: true,
      },
      {
        id: "dados",
        rotulo: "Dados — uso de razões e exemplos",
        tipo: "escala",
        secao: "Pontuação (0–3 por dimensão)",
        escalaMin: 0,
        escalaMax: 3,
        obrigatorio: true,
      },
      {
        id: "garantia",
        rotulo: "Garantia — explicitação do vínculo entre dados e alegação",
        tipo: "escala",
        secao: "Pontuação (0–3 por dimensão)",
        escalaMin: 0,
        escalaMax: 3,
        obrigatorio: true,
      },
      {
        id: "refutacao",
        rotulo: "Refutação — antecipação e tratamento de objeções",
        tipo: "escala",
        secao: "Pontuação (0–3 por dimensão)",
        escalaMin: 0,
        escalaMax: 3,
        obrigatorio: true,
      },
    ],
  },

  // ---------------------------------------------------------------
  {
    slug: "escala-curiosidade",
    sigla: "Curiosidade",
    titulo: "Escala de Curiosidade Epistêmica (1–5)",
    fonte: "Cap. 5.3 — vertente quantitativa (pré/pós)",
    descricao:
      "Aplicada antes e depois da intervenção. Itens de referência (adaptáveis à escala validada em português a ser adotada na tese). 1 = discordo totalmente, 5 = concordo totalmente.",
    campos: [
      ciclo,
      serie,
      grupo,
      turma,
      pseudonimo,
      data,
      {
        id: "momento",
        rotulo: "Momento",
        tipo: "selecao",
        secao: SECAO_CONTEXTO,
        obrigatorio: true,
        opcoes: [
          { valor: "pre", rotulo: "Pré-intervenção" },
          { valor: "pos", rotulo: "Pós-intervenção" },
        ],
      },
      ...likert5(
        "Itens (adaptáveis)",
        [
          {
            id: "c1",
            rotulo: "Gosto de descobrir como as coisas funcionam por dentro.",
          },
          {
            id: "c2",
            rotulo:
              "Quando algo me confunde, sinto vontade de entender até o fim.",
          },
          {
            id: "c3",
            rotulo: "Uma pergunta sem resposta me deixa curioso, não incomodado.",
          },
          {
            id: "c4",
            rotulo: "Gosto de ideias que desafiam o que eu já pensava.",
          },
          {
            id: "c5",
            rotulo: "Procuro saber mais sobre um assunto mesmo sem ser cobrado.",
          },
        ]
      ),
    ],
  },

  // ---------------------------------------------------------------
  {
    slug: "escala-engajamento",
    sigla: "Engajamento",
    titulo: "Escala de Engajamento (Fredricks, Blumenfeld & Paris)",
    fonte: "Cap. 5.3 — vertente quantitativa (pré/pós)",
    descricao:
      "Três dimensões — comportamental, emocional e cognitiva. A dimensão cognitiva é a alvo da hipótese; as demais funcionam como controle. Itens de referência, adaptáveis. Escala 1–5.",
    campos: [
      ciclo,
      serie,
      grupo,
      turma,
      pseudonimo,
      data,
      {
        id: "momento",
        rotulo: "Momento",
        tipo: "selecao",
        secao: SECAO_CONTEXTO,
        obrigatorio: true,
        opcoes: [
          { valor: "pre", rotulo: "Pré-intervenção" },
          { valor: "pos", rotulo: "Pós-intervenção" },
        ],
      },
      ...likert5("Dimensão comportamental", [
        { id: "comp1", rotulo: "Presto atenção durante as aulas de Filosofia." },
        { id: "comp2", rotulo: "Participo das atividades propostas." },
      ]),
      ...likert5("Dimensão emocional", [
        { id: "emo1", rotulo: "Gosto de estar nas aulas de Filosofia." },
        { id: "emo2", rotulo: "As aulas despertam meu interesse." },
      ]),
      ...likert5("Dimensão cognitiva (alvo da hipótese)", [
        {
          id: "cog1",
          rotulo: "Procuro relacionar o que aprendo com o que já sei.",
        },
        {
          id: "cog2",
          rotulo: "Vou além do pedido quando um tema me interessa.",
        },
        {
          id: "cog3",
          rotulo: "Reformulo minhas ideias quando encontro um bom argumento.",
        },
      ]),
    ],
  },

  // ---------------------------------------------------------------
  {
    slug: "razao-perguntas",
    sigla: "RP",
    titulo: "Razão de Perguntas",
    fonte: "Cap. 5.3 — indicador-síntese",
    descricao:
      "Registro do professor: nº de perguntas formuladas por estudantes ÷ nº de perguntas formuladas pelo professor, por aula/bimestre. É o termômetro da metodologia — se ela funciona, a razão cresce.",
    campos: [
      ciclo,
      serie,
      turma,
      sequencia,
      data,
      {
        id: "bimestre",
        rotulo: "Bimestre",
        tipo: "selecao",
        secao: SECAO_CONTEXTO,
        opcoes: [
          { valor: "1", rotulo: "1º bimestre" },
          { valor: "2", rotulo: "2º bimestre" },
          { valor: "3", rotulo: "3º bimestre" },
          { valor: "4", rotulo: "4º bimestre" },
        ],
      },
      {
        id: "perguntas_estudantes",
        rotulo: "Perguntas formuladas pelos estudantes",
        tipo: "numero",
        secao: "Contagem",
        obrigatorio: true,
      },
      {
        id: "perguntas_professor",
        rotulo: "Perguntas formuladas pelo professor",
        tipo: "numero",
        secao: "Contagem",
        obrigatorio: true,
        ajuda: "A razão (estudantes ÷ professor) é calculada automaticamente.",
      },
    ],
  },

  // ---------------------------------------------------------------
  {
    slug: "grupo-focal",
    sigla: "Grupo Focal",
    titulo: "Roteiro de Grupo Focal (semestral, por série)",
    fonte: "Apêndice C",
    descricao:
      "Conduzido por pesquisador auxiliar, sem a presença do professor. Registre as sínteses de cada bloco.",
    campos: [
      ciclo,
      serie,
      data,
      {
        id: "semestre",
        rotulo: "Semestre",
        tipo: "selecao",
        secao: SECAO_CONTEXTO,
        opcoes: [
          { valor: "1", rotulo: "1º semestre" },
          { valor: "2", rotulo: "2º semestre" },
        ],
      },
      {
        id: "n_participantes",
        rotulo: "Nº de participantes",
        tipo: "numero",
        secao: SECAO_CONTEXTO,
      },
      {
        id: "bloco1",
        rotulo:
          "Bloco 1 — Lembrança espontânea das aulas marcantes e por quê",
        tipo: "texto_longo",
        secao: "Blocos do roteiro",
        obrigatorio: true,
      },
      {
        id: "bloco2",
        rotulo:
          "Bloco 2 — Percepção do momento de vacilação (“teve alguma aula em que você saiu pensando diferente do que entrou?”)",
        tipo: "texto_longo",
        secao: "Blocos do roteiro",
        obrigatorio: true,
      },
      {
        id: "bloco3",
        rotulo: "Bloco 3 — Comparação com outras disciplinas",
        tipo: "texto_longo",
        secao: "Blocos do roteiro",
      },
      {
        id: "bloco4",
        rotulo:
          "Bloco 4 — Desconfortos e limites (verificação ética da regra do alvo)",
        tipo: "texto_longo",
        secao: "Blocos do roteiro",
      },
    ],
  },

  // ---------------------------------------------------------------
  {
    slug: "diario-bordo",
    sigla: "Diário",
    titulo: "Diário de Bordo Estruturado",
    fonte: "Cap. 5.3 — vertente qualitativa",
    descricao:
      "Registro contínuo do professor-pesquisador. Registre também os casos negativos (encontros que não geraram vacilação) — são dado, não vexame.",
    campos: [
      ciclo,
      serie,
      turma,
      sequencia,
      data,
      {
        id: "relato",
        rotulo: "Relato da aula",
        tipo: "texto_longo",
        secao: "Registro",
        obrigatorio: true,
      },
      {
        id: "houve_vacilacao",
        rotulo: "O encontro produziu vacilação?",
        tipo: "selecao",
        secao: "Registro",
        opcoes: [
          { valor: "sim", rotulo: "Sim" },
          { valor: "parcial", rotulo: "Parcialmente" },
          { valor: "nao", rotulo: "Não (caso negativo)" },
        ],
      },
      {
        id: "ajustes",
        rotulo: "Ajustes necessários na ficha / sequência",
        tipo: "texto_longo",
        secao: "Registro",
        ajuda:
          "Ficha que fracassa duas vezes com turmas diferentes deve ser trocada ou reescrita.",
      },
    ],
  },
];

// =====================================================================
//  ETAPAS DA DEMONSTRAÇÃO CIENTÍFICA (Pesquisa Baseada em Design)
// =====================================================================
export const ETAPAS: Etapa[] = [
  {
    ordem: 1,
    slug: "etica",
    titulo: "Ética e Consentimento",
    objetivo:
      "Garantir a aprovação ética e os consentimentos antes de qualquer coleta de dados.",
    descricao: [
      "Pesquisa com menores em escola pública exige aprovação em Comitê de Ética, TCLE dos responsáveis, TALE dos adolescentes, anuência da SEDUC-TO e da direção escolar, e anonimização integral.",
      "A dupla posição do pesquisador (professor e avaliador das mesmas turmas) é declarada e mitigada: a participação não interfere em notas, as rubricas são pontuadas por avaliadores externos e os grupos focais são conduzidos por pesquisador auxiliar.",
      "Submissão via Plataforma Brasil antes de qualquer coleta. A regra de ouro (a provocação mira a certeza, nunca a pessoa) é compromisso ético formal do protocolo.",
    ],
    instrumentos: [],
  },
  {
    ordem: 2,
    slug: "ciclo-0",
    titulo: "Ciclo 0 — Piloto",
    objetivo: "Testar os instrumentos (não as hipóteses).",
    descricao: [
      "Um bimestre, uma turma. Serve para calibrar os instrumentos de coleta antes da implementação integral.",
      "Aplique cada instrumento e verifique clareza, tempo de preenchimento e concordância entre avaliadores na rubrica.",
    ],
    instrumentos: [
      "registro-vacilacao",
      "rubrica-argumentativa",
      "escala-curiosidade",
      "escala-engajamento",
      "razao-perguntas",
      "diario-bordo",
    ],
  },
  {
    ordem: 3,
    slug: "ciclo-1",
    titulo: "Ciclo 1 — Implementação Integral (1ª série)",
    objetivo:
      "Implementar a metodologia por um ano letivo na 1ª série, com turma de comparação.",
    descricao: [
      "Turma de intervenção recebe a Pedagogia da Afecção; turma de comparação cursa o mesmo conteúdo pela metodologia habitual.",
      "Aplique as escalas em pré e pós; colete o RV-3 ao fim de cada sequência; registre a Razão de Perguntas por aula; pontue as produções com a rubrica (dupla avaliação cega); realize os grupos focais semestrais.",
    ],
    instrumentos: [
      "registro-vacilacao",
      "rubrica-argumentativa",
      "escala-curiosidade",
      "escala-engajamento",
      "razao-perguntas",
      "grupo-focal",
      "diario-bordo",
    ],
  },
  {
    ordem: 4,
    slug: "ciclo-2",
    titulo: "Ciclo 2 — Replicação e Professor Externo (2ª/3ª série)",
    objetivo:
      "Replicar de forma refinada, incluindo aplicação por um professor externo ao projeto.",
    descricao: [
      "Teste crítico de que os efeitos pertencem à metodologia, não ao carisma do autor.",
      "Repita o conjunto de instrumentos com as 2ª e 3ª séries, agora com um professor externo aplicando a metodologia.",
    ],
    instrumentos: [
      "registro-vacilacao",
      "rubrica-argumentativa",
      "escala-curiosidade",
      "escala-engajamento",
      "razao-perguntas",
      "grupo-focal",
      "diario-bordo",
    ],
  },
  {
    ordem: 5,
    slug: "analise",
    titulo: "Análise e Critérios de Refutação",
    objetivo:
      "Integrar os métodos mistos e confrontar os achados com os critérios de refutação declarados.",
    descricao: [
      "Vertente quantitativa: comparar ganhos pré/pós entre intervenção e comparação, com tamanho de efeito e intervalo de confiança; reportar concordância interavaliadores na rubrica; acompanhar o crescimento da razão de perguntas.",
      "Vertente qualitativa: análise de conteúdo (Bardin) do corpus de perguntas e dos registros de vacilação; triangulação com a evolução da rubrica; reportar casos negativos com o mesmo destaque dos positivos.",
    ],
    criterios: [
      "(a) Se, após dois ciclos, engajamento cognitivo e qualidade argumentativa não diferirem das turmas de comparação, a afecção inicial não é o fator decisivo alegado.",
      "(b) Se os efeitos não se transferirem ao professor externo no Ciclo 2, trata-se de efeito de docente, não de metodologia.",
      "(c) Se os registros indicarem vacilação recorrente que não se converte em pergunta, o desenho da passagem do momento 2 ao 3 está errado e deve ser reformulado.",
    ],
    instrumentos: [],
  },
];

// ---------------------------------------------------------------------
//  Utilitários
// ---------------------------------------------------------------------

/** Gera um conjunto de itens Likert 1–5 numa mesma seção. */
function likert5(
  secao: string,
  itens: { id: string; rotulo: string }[]
): Campo[] {
  return itens.map((it) => ({
    id: it.id,
    rotulo: it.rotulo,
    tipo: "escala" as const,
    secao,
    escalaMin: 1,
    escalaMax: 5,
    escalaRotuloMin: "Discordo totalmente",
    escalaRotuloMax: "Concordo totalmente",
  }));
}

export function getInstrumento(slug: string): Instrumento | undefined {
  return INSTRUMENTOS.find((i) => i.slug === slug);
}

export function getEtapa(slug: string): Etapa | undefined {
  return ETAPAS.find((e) => e.slug === slug);
}
