import Link from "next/link";
import { ETAPAS } from "@/lib/fichas/config";

const MOMENTOS = [
  { n: "M1", nome: "Encontro", desc: "A experiência que abala uma certeza." },
  { n: "M2", nome: "Vacilação", desc: "A certeza entra em crise — e não se resolve." },
  { n: "M3", nome: "Pergunta", desc: "Os estudantes formulam a pergunta-guia." },
  { n: "M4", nome: "Investigação", desc: "O conteúdo entra como resposta à pergunta." },
  { n: "M5", nome: "Sistematização", desc: "Nomeia-se o conceito e registra-se a vacilação." },
];

export default function HomePage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <header className="text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">
          Validação empírica · Pesquisa Baseada em Design
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
          Pedagogia da Afecção
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-600">
          Plataforma para conduzir e documentar a demonstração científica da
          tese — dos consentimentos éticos à análise dos ciclos, preenchendo os
          instrumentos de coleta em cada etapa.
        </p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <Link href="/entrar" className="btn-primary">
            Entrar
          </Link>
          <Link href="/cadastro" className="btn-secondary">
            Criar conta
          </Link>
        </div>
      </header>

      <section className="mt-16">
        <h2 className="text-center text-xl font-semibold text-gray-900">
          Os cinco momentos de cada sequência
        </h2>
        <div className="mt-8 grid gap-3 sm:grid-cols-5">
          {MOMENTOS.map((m) => (
            <div key={m.n} className="card text-center">
              <span className="text-sm font-bold text-brand-600">{m.n}</span>
              <h3 className="mt-1 text-sm font-semibold text-gray-900">
                {m.nome}
              </h3>
              <p className="mt-1 text-xs text-gray-500">{m.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-center text-xl font-semibold text-gray-900">
          As etapas da demonstração (DBR)
        </h2>
        <ol className="mt-8 space-y-4">
          {ETAPAS.map((etapa) => (
            <li key={etapa.slug} className="card flex gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-100 text-lg font-bold text-brand-700">
                {etapa.ordem}
              </span>
              <div>
                <h3 className="font-semibold text-gray-900">{etapa.titulo}</h3>
                <p className="mt-1 text-sm text-gray-600">{etapa.objetivo}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <footer className="mt-16 text-center text-sm text-gray-400">
        Pedagogia da Afecção · Divino Ribeiro Viana · {new Date().getFullYear()}
      </footer>
    </main>
  );
}
