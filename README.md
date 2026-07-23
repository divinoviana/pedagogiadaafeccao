# Pedagogia da Afecção

Plataforma web para conduzir e documentar a **demonstração científica** da tese
_Pedagogia da Afecção: fundamentos spinozanos e validação empírica de uma
didática da afecção para o Ensino Médio_ (Divino Ribeiro Viana — Doutorado
PROFFILO/UFT).

O pesquisador cria uma conta, percorre as **etapas** da Pesquisa Baseada em
Design (DBR) e registra as **coletas** com os instrumentos de cada etapa, com os
dados armazenados no Supabase.

## Tecnologias

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS**
- **Supabase** (Postgres + Auth + RLS)

## Estrutura da demonstração

**Etapas (DBR):** Ética e Consentimento → Ciclo 0 (piloto) → Ciclo 1 (1ª série)
→ Ciclo 2 (2ª/3ª série + professor externo) → Análise e Critérios de Refutação.

**Instrumentos de coleta (as fichas):**

| Sigla | Instrumento | Fonte |
|-------|-------------|-------|
| RV-3 | Registro de Vacilação | Apêndice A |
| Rubrica | Rubrica argumentativa toulminiana (0–12) | Apêndice B |
| Curiosidade | Escala de curiosidade epistêmica (1–5, pré/pós) | Cap. 5.3 |
| Engajamento | Escala de Fredricks (comportamental/emocional/cognitiva) | Cap. 5.3 |
| RP | Razão de Perguntas (indicador-síntese) | Cap. 5.3 |
| Grupo Focal | Roteiro semestral (4 blocos) | Apêndice C |
| Diário | Diário de bordo estruturado | Cap. 5.3 |

Cada instrumento pode ser preenchido **muitas vezes** (por aluno, por sequência,
pré/pós). Cada preenchimento é uma **coleta**, com contexto (ciclo, série, turma,
sequência, pseudônimo, momento) registrado junto.

## Como funciona (para quem vai manter)

Toda a estrutura de etapas e instrumentos está em um único arquivo:
[`lib/fichas/config.ts`](lib/fichas/config.ts). Navegação, formulários e
armazenamento são gerados a partir dele. Para criar/alterar um instrumento,
basta editar esse arquivo.

> As escalas de curiosidade e engajamento trazem **itens de referência**,
> claramente adaptáveis à escala validada em português que for adotada na tese.

## Configuração

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Copie o arquivo de ambiente e preencha com os dados do projeto Supabase
   (_Project Settings → API_):

   ```bash
   cp .env.example .env.local
   ```

   ```
   NEXT_PUBLIC_SUPABASE_URL=https://SEU-PROJETO.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-anon-key
   ```

3. Aplique o esquema do banco (SQL Editor do Supabase ou CLI):
   [`supabase/migrations/0001_coletas.sql`](supabase/migrations/0001_coletas.sql)

4. Rode o servidor:

   ```bash
   npm run dev
   ```

   Acesse http://localhost:3000

## Estrutura de pastas

```
app/
  (auth)/                     Login e cadastro
  painel/                     Área autenticada
    etapas/[etapa]/           Detalhe de cada etapa DBR
    instrumentos/[slug]/      Lista de coletas de um instrumento
      novo/                   Nova coleta
      [id]/                   Editar coleta
lib/
  fichas/                     config.ts (etapas + instrumentos) e tipos
  supabase/                   Clientes Supabase (browser, server, middleware)
components/
  InstrumentoForm.tsx         Renderiza qualquer instrumento a partir da config
supabase/
  migrations/                 Esquema SQL (tabela coletas + RLS)
```

## Ética

A plataforma pressupõe anonimização integral: registre sempre **pseudônimos**,
nunca nomes reais de estudantes. Ver etapa "Ética e Consentimento" no painel.

## Deploy

Pronto para deploy na **Vercel**. Configure `NEXT_PUBLIC_SUPABASE_URL` e
`NEXT_PUBLIC_SUPABASE_ANON_KEY` no painel do projeto.
