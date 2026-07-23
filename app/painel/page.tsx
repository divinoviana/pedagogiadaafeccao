import Link from "next/link";
import { ETAPAS } from "@/lib/fichas/config";
import { createClient } from "@/lib/supabase/server";

export default async function PainelPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Slugs de fichas já respondidas por este usuário.
  const { data: respostas } = await supabase
    .from("respostas_fichas")
    .select("ficha_slug")
    .eq("user_id", user!.id);

  const respondidas = new Set((respostas ?? []).map((r) => r.ficha_slug));

  const totalFichas = ETAPAS.flatMap((e) => e.fichas).length;
  const preenchidas = ETAPAS.flatMap((e) => e.fichas).filter((f) =>
    respondidas.has(f.slug)
  ).length;

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900">Etapas da demonstração</h1>
      <p className="mt-2 text-gray-600">
        Siga as etapas em ordem para documentar cada fase da demonstração
        científica.
      </p>

      <div className="mt-4 flex items-center gap-3">
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-gray-200">
          <div
            className="h-full rounded-full bg-brand-600 transition-all"
            style={{
              width: `${totalFichas ? (preenchidas / totalFichas) * 100 : 0}%`,
            }}
          />
        </div>
        <span className="text-sm font-medium text-gray-600">
          {preenchidas}/{totalFichas} fichas
        </span>
      </div>

      <ol className="mt-8 space-y-4">
        {ETAPAS.map((etapa) => {
          const fichasEtapa = etapa.fichas.length;
          const feitas = etapa.fichas.filter((f) =>
            respondidas.has(f.slug)
          ).length;
          const completa = fichasEtapa > 0 && feitas === fichasEtapa;

          return (
            <li key={etapa.slug}>
              <Link
                href={`/painel/${etapa.slug}`}
                className="card flex items-center gap-4 transition hover:border-brand-300 hover:shadow-md"
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-lg font-bold ${
                    completa
                      ? "bg-green-100 text-green-700"
                      : "bg-brand-100 text-brand-700"
                  }`}
                >
                  {completa ? "✓" : etapa.ordem}
                </span>
                <div className="flex-1">
                  <h2 className="font-semibold text-gray-900">{etapa.titulo}</h2>
                  <p className="mt-0.5 text-sm text-gray-600">{etapa.objetivo}</p>
                </div>
                <span className="text-sm text-gray-500">
                  {feitas}/{fichasEtapa}
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
