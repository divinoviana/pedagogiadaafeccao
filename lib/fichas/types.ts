/**
 * Tipos que descrevem a estrutura das fichas e etapas da demonstração
 * científica. Toda a interface de preenchimento é gerada a partir destes
 * dados — para adicionar/alterar uma ficha, edite `config.ts`.
 */

export type TipoCampo =
  | "texto"
  | "texto_longo"
  | "numero"
  | "data"
  | "escala" // 1..N (ex.: escala Likert)
  | "selecao" // uma opção
  | "multipla" // várias opções
  | "booleano";

export interface OpcaoCampo {
  valor: string;
  rotulo: string;
}

export interface Campo {
  /** Identificador único do campo dentro da ficha (usado como chave no banco). */
  id: string;
  rotulo: string;
  tipo: TipoCampo;
  obrigatorio?: boolean;
  ajuda?: string;
  placeholder?: string;
  /** Para tipo "escala": valor mínimo e máximo. */
  escalaMin?: number;
  escalaMax?: number;
  escalaRotuloMin?: string;
  escalaRotuloMax?: string;
  /** Para "selecao" e "multipla". */
  opcoes?: OpcaoCampo[];
}

export interface Ficha {
  /** Slug único, usado na URL e como identificador no banco. */
  slug: string;
  titulo: string;
  descricao?: string;
  campos: Campo[];
}

export interface Etapa {
  /** Ordem sequencial da etapa na demonstração. */
  ordem: number;
  slug: string;
  titulo: string;
  objetivo: string;
  /** Fichas a serem preenchidas nesta etapa. */
  fichas: Ficha[];
}
