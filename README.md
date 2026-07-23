# Pedagogia da Afeição

Plataforma web para conduzir e documentar a **demonstração científica** da tese
_Pedagogia da Afeição_: o pesquisador cria uma conta, percorre as **etapas** do
método e preenche as **fichas** de cada etapa, com os dados armazenados no
Supabase.

## Tecnologias

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** para a interface
- **Supabase** para autenticação e banco de dados (Postgres + RLS)

## Como funciona

Toda a estrutura de etapas e fichas é definida em um único arquivo:
[`lib/fichas/config.ts`](lib/fichas/config.ts). A navegação, os formulários e o
armazenamento são gerados automaticamente a partir dele. Para adicionar ou
alterar uma ficha, basta editar esse arquivo — não é preciso mexer na interface.

> O `config.ts` atual contém um **esqueleto de exemplo**. Ele será substituído
> pelas etapas e fichas reais da tese assim que o material for fornecido.

## Configuração local

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Copie o arquivo de ambiente e preencha com os dados do seu projeto Supabase
   (em _Project Settings → API_):

   ```bash
   cp .env.example .env.local
   ```

   ```
   NEXT_PUBLIC_SUPABASE_URL=https://SEU-PROJETO.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-anon-key
   ```

3. Aplique o esquema do banco no Supabase (SQL Editor ou CLI) usando o arquivo:
   [`supabase/migrations/0001_respostas_fichas.sql`](supabase/migrations/0001_respostas_fichas.sql)

4. Rode o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

   Acesse http://localhost:3000

## Estrutura

```
app/
  (auth)/            Login e cadastro
  painel/            Área autenticada: etapas → fichas → formulário
lib/
  fichas/            Definição das etapas/fichas (config.ts) e tipos
  supabase/          Clientes Supabase (browser, server, middleware)
components/
  FichaForm.tsx      Renderiza qualquer ficha a partir da configuração
supabase/
  migrations/        Esquema SQL do banco
```

## Deploy

Pronto para deploy na **Vercel**. Configure as variáveis
`NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY` no painel do
projeto.
