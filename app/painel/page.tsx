import Link from "next/link";
import { ETAPAS, INSTRUMENTOS } from "@/lib/fichas/config";
import { createClient } from "@/lib/supabase/server";

export default async function PainelPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Conta coletas por instrumento para este usuário.
  const { data: coletas } = await supabase
    .from("coletas")
    .select("instrumento_slug")
    .eq("user_id", user!.id);

  const contagem = new Map<string, number>();
  for (const c of coletas ?? []) {
    contagem.set(
      c.instrumento_slug,
      (contagem.get(c.instrumento_slug) ?? 0) + 1
    );
  }
  const totalColetas = coletas?.length ?? 0;

  return (
    <div className="space-y-12">
      <section>
        <h1 className="text-2xl font-bold text-gray-900">
          Demonstração científica
        </h1>
        <p className="mt-2 max-w-2xl text-gray-600">
          Pesquisa Baseada em Design (DBR) em ciclos iterativos. Siga as etapas
          e registre as coletas com os instrumentos abaixo. Total de coletas
          registradas: <strong>{totalColetas}</strong>.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-gray-900">
          Etapas do método (DBR)
        </h2>
        <ol className="mt-4 space-y-3">
          {ETAPAS.map((etapa) => (
            <li key={etapa.slug}>
              <Link
                href={`/painel/etapas/${etapa.slug}`}
                className="card flex items-center gap-4 transition hover:border-brand-300 hover:shadow-md"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-brand-700">
                  {etapa.ordem}
                </span>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{etapa.titulo}</h3>
                  <p className="mt-0.5 text-sm text-gray-600">
                    {etapa.objetivo}
                  </p>
                </div>
                <span className="text-gray-300">→</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-gray-900">
          Instrumentos de coleta
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {INSTRUMENTOS.map((inst) => {
            const n = contagem.get(inst.slug) ?? 0;
            return (
              <Link
                key={inst.slug}
                href={`/painel/instrumentos/${inst.slug}`}
                className="card flex flex-col transition hover:border-brand-300 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-gray-900">{inst.titulo}</h3>
                  {inst.sigla && (
                    <span className="shrink-0 rounded-full bg-brand-100 px-2.5 py-0.5 text-xs font-semibold text-brand-700">
                      {inst.sigla}
                    </span>
                  )}
                </div>
                {inst.fonte && (
                  <p className="mt-1 text-xs text-gray-400">{inst.fonte}</p>
                )}
                <p className="mt-2 flex-1 text-sm text-gray-600 line-clamp-3">
                  {inst.descricao}
                </p>
                <p className="mt-3 text-sm font-medium text-brand-600">
                  {n} {n === 1 ? "coleta" : "coletas"}
                </p>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
