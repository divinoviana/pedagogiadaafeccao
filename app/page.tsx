import Link from "next/link";
import { ETAPAS } from "@/lib/fichas/config";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <header className="text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">
          Demonstração Científica
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
          Pedagogia da Afeição
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-600">
          Plataforma para conduzir e documentar cada etapa da demonstração
          científica da tese — do registro inicial à análise dos resultados.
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
          As etapas do método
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
        Pedagogia da Afeição · {new Date().getFullYear()}
      </footer>
    </main>
  );
}
