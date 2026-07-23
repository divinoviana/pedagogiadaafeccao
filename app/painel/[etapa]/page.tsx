import Link from "next/link";
import { notFound } from "next/navigation";
import { getEtapa } from "@/lib/fichas/config";
import { createClient } from "@/lib/supabase/server";

export default async function EtapaPage({
  params,
}: {
  params: Promise<{ etapa: string }>;
}) {
  const { etapa: etapaSlug } = await params;
  const etapa = getEtapa(etapaSlug);
  if (!etapa) notFound();

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: respostas } = await supabase
    .from("respostas_fichas")
    .select("ficha_slug")
    .eq("user_id", user!.id)
    .eq("etapa_slug", etapa.slug);

  const respondidas = new Set((respostas ?? []).map((r) => r.ficha_slug));

  return (
    <div>
      <Link href="/painel" className="text-sm text-brand-600 hover:underline">
        ← Todas as etapas
      </Link>

      <div className="mt-4">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">
          Etapa {etapa.ordem}
        </p>
        <h1 className="mt-1 text-2xl font-bold text-gray-900">{etapa.titulo}</h1>
        <p className="mt-2 text-gray-600">{etapa.objetivo}</p>
      </div>

      <div className="mt-8 space-y-4">
        {etapa.fichas.map((ficha) => {
          const feita = respondidas.has(ficha.slug);
          return (
            <Link
              key={ficha.slug}
              href={`/painel/${etapa.slug}/${ficha.slug}`}
              className="card flex items-center gap-4 transition hover:border-brand-300 hover:shadow-md"
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                  feita
                    ? "bg-green-100 text-green-700"
                    : "bg-gray-100 text-gray-500"
                }`}
              >
                {feita ? "✓" : "•"}
              </span>
              <div className="flex-1">
                <h2 className="font-semibold text-gray-900">{ficha.titulo}</h2>
                {ficha.descricao && (
                  <p className="mt-0.5 text-sm text-gray-600">{ficha.descricao}</p>
                )}
              </div>
              <span className="text-sm text-gray-500">
                {feita ? "Editar" : "Preencher"}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
