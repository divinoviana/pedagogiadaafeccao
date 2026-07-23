/**
 * Tipos que descrevem os INSTRUMENTOS de coleta (fichas) e as ETAPAS da
 * demonstração científica (Pesquisa Baseada em Design) da tese
 * "Pedagogia da Afecção".
 *
 * Toda a interface de preenchimento é gerada a partir destes dados — para
 * criar/alterar um instrumento, edite `config.ts`.
 */

export type TipoCampo =
  | "texto"
  | "texto_longo"
  | "numero"
  | "data"
  | "escala" // faixa numérica (ex.: Likert 1–5 ou rubrica 0–3)
  | "selecao" // uma opção
  | "multipla" // várias opções
  | "booleano";

export interface OpcaoCampo {
  valor: string;
  rotulo: string;
}

export interface Campo {
  /** Identificador único do campo dentro do instrumento (chave no banco). */
  id: string;
  rotulo: string;
  tipo: TipoCampo;
  obrigatorio?: boolean;
  ajuda?: string;
  placeholder?: string;
  /** Agrupa campos sob um subtítulo no formulário (ex.: "Contexto da coleta"). */
  secao?: string;
  /** Para "escala": limites e rótulos das pontas. */
  escalaMin?: number;
  escalaMax?: number;
  escalaRotuloMin?: string;
  escalaRotuloMax?: string;
  /** Para "selecao" e "multipla". */
  opcoes?: OpcaoCampo[];
}

export interface Instrumento {
  /** Slug único, usado na URL e como identificador no banco. */
  slug: string;
  /** Sigla curta usada na tese (ex.: RV-3, RP). */
  sigla?: string;
  titulo: string;
  descricao?: string;
  /** Origem na tese (ex.: "Apêndice A", "Cap. 5.3"). */
  fonte?: string;
  campos: Campo[];
}

export interface Etapa {
  /** Ordem sequencial na demonstração científica. */
  ordem: number;
  slug: string;
  titulo: string;
  objetivo: string;
  /** Parágrafos/pontos descrevendo o que fazer nesta etapa. */
  descricao: string[];
  /** Slugs dos instrumentos relevantes nesta etapa. */
  instrumentos: string[];
  /** Critérios de refutação ou verificação, quando houver. */
  criterios?: string[];
}
