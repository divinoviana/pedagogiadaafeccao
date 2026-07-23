import type { Etapa } from "./types";

/**
 * =====================================================================
 *  ESTRUTURA DA DEMONSTRAÇÃO CIENTÍFICA — "Pedagogia da Afeição"
 * =====================================================================
 *
 *  Este arquivo é a ÚNICA fonte da verdade sobre quais etapas e fichas
 *  existem no site. A interface de preenchimento, a navegação e o
 *  armazenamento no Supabase são todos gerados a partir daqui.
 *
 *  >> ESTE É UM ESQUELETO DE EXEMPLO. <<
 *  Quando o material da tese (PDF/Word/planilha) for fornecido, estas
 *  etapas e campos serão substituídos pelas fichas e etapas reais.
 *
 *  Cada etapa segue a lógica de uma demonstração científica:
 *  observação → hipótese → intervenção → coleta de dados → análise.
 * =====================================================================
 */
export const ETAPAS: Etapa[] = [
  {
    ordem: 1,
    slug: "identificacao",
    titulo: "Identificação e Contexto",
    objetivo:
      "Registrar os dados do participante/sujeito e o contexto pedagógico observado.",
    fichas: [
      {
        slug: "ficha-identificacao",
        titulo: "Ficha de Identificação",
        descricao:
          "Dados básicos do participante e do ambiente educacional observado.",
        campos: [
          {
            id: "nome_participante",
            rotulo: "Nome do participante",
            tipo: "texto",
            obrigatorio: true,
          },
          {
            id: "idade",
            rotulo: "Idade",
            tipo: "numero",
          },
          {
            id: "contexto",
            rotulo: "Contexto educacional",
            tipo: "texto_longo",
            ajuda: "Descreva o ambiente onde a observação ocorre.",
          },
          {
            id: "data_observacao",
            rotulo: "Data da observação",
            tipo: "data",
            obrigatorio: true,
          },
        ],
      },
    ],
  },
  {
    ordem: 2,
    slug: "observacao",
    titulo: "Observação Inicial (Linha de Base)",
    objetivo:
      "Documentar o comportamento e as manifestações afetivas antes de qualquer intervenção.",
    fichas: [
      {
        slug: "ficha-linha-base",
        titulo: "Ficha de Observação — Linha de Base",
        campos: [
          {
            id: "descricao_comportamento",
            rotulo: "Descrição do comportamento observado",
            tipo: "texto_longo",
            obrigatorio: true,
          },
          {
            id: "nivel_engajamento",
            rotulo: "Nível de engajamento afetivo",
            tipo: "escala",
            escalaMin: 1,
            escalaMax: 5,
            escalaRotuloMin: "Muito baixo",
            escalaRotuloMax: "Muito alto",
            obrigatorio: true,
          },
        ],
      },
    ],
  },
  {
    ordem: 3,
    slug: "intervencao",
    titulo: "Intervenção Pedagógica Afetiva",
    objetivo:
      "Aplicar a intervenção proposta pela tese e registrar como foi conduzida.",
    fichas: [
      {
        slug: "ficha-intervencao",
        titulo: "Ficha de Registro da Intervenção",
        campos: [
          {
            id: "estrategia",
            rotulo: "Estratégia afetiva aplicada",
            tipo: "texto_longo",
            obrigatorio: true,
          },
          {
            id: "duracao_minutos",
            rotulo: "Duração (minutos)",
            tipo: "numero",
          },
        ],
      },
    ],
  },
  {
    ordem: 4,
    slug: "coleta",
    titulo: "Coleta de Dados Pós-Intervenção",
    objetivo:
      "Mensurar as mudanças após a intervenção, permitindo comparação com a linha de base.",
    fichas: [
      {
        slug: "ficha-pos-intervencao",
        titulo: "Ficha de Observação — Pós-Intervenção",
        campos: [
          {
            id: "nivel_engajamento_pos",
            rotulo: "Nível de engajamento afetivo (pós)",
            tipo: "escala",
            escalaMin: 1,
            escalaMax: 5,
            escalaRotuloMin: "Muito baixo",
            escalaRotuloMax: "Muito alto",
            obrigatorio: true,
          },
          {
            id: "mudancas_observadas",
            rotulo: "Mudanças observadas",
            tipo: "texto_longo",
          },
        ],
      },
    ],
  },
  {
    ordem: 5,
    slug: "analise",
    titulo: "Análise e Conclusão",
    objetivo:
      "Sintetizar os resultados e avaliar se a hipótese da tese foi confirmada.",
    fichas: [
      {
        slug: "ficha-analise",
        titulo: "Ficha de Análise",
        campos: [
          {
            id: "hipotese_confirmada",
            rotulo: "A hipótese foi confirmada?",
            tipo: "selecao",
            obrigatorio: true,
            opcoes: [
              { valor: "sim", rotulo: "Sim" },
              { valor: "parcial", rotulo: "Parcialmente" },
              { valor: "nao", rotulo: "Não" },
            ],
          },
          {
            id: "conclusao",
            rotulo: "Conclusão",
            tipo: "texto_longo",
            obrigatorio: true,
          },
        ],
      },
    ],
  },
];

/** Utilitário: retorna uma etapa pelo slug. */
export function getEtapa(slug: string): Etapa | undefined {
  return ETAPAS.find((e) => e.slug === slug);
}

/** Utilitário: todas as fichas achatadas com referência à etapa. */
export function todasFichas() {
  return ETAPAS.flatMap((etapa) =>
    etapa.fichas.map((ficha) => ({ etapa, ficha }))
  );
}
