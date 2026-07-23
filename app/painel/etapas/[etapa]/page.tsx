import Link from "next/link";
import { notFound } from "next/navigation";
import { getEtapa, getInstrumento } from "@/lib/fichas/config";

export default async function EtapaPage({
  params,
}: {
  params: Promise<{ etapa: string }>;
}) {
  const { etapa: etapaSlug } = await params;
  const etapa = getEtapa(etapaSlug);
  if (!etapa) notFound();

  return (
    <div className="mx-auto max-w-3xl">
      <Link href="/painel" className="text-sm text-brand-600 hover:underline">
        ← Painel
      </Link>

      <div className="mt-4">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">
          Etapa {etapa.ordem}
        </p>
        <h1 className="mt-1 text-2xl font-bold text-gray-900">{etapa.titulo}</h1>
        <p className="mt-2 text-gray-600">{etapa.objetivo}</p>
      </div>

      <div className="card mt-6 space-y-3">
        {etapa.descricao.map((p, i) => (
          <p key={i} className="text-sm leading-relaxed text-gray-700">
            {p}
          </p>
        ))}
      </div>

      {etapa.criterios && etapa.criterios.length > 0 && (
        <div className="mt-6">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-600">
            Critérios de refutação
          </h2>
          <ul className="card mt-3 space-y-2">
            {etapa.criterios.map((c, i) => (
              <li key={i} className="text-sm leading-relaxed text-gray-700">
                {c}
              </li>
            ))}
          </ul>
        </div>
      )}

      {etapa.instrumentos.length > 0 && (
        <div className="mt-8">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500">
            Instrumentos desta etapa
          </h2>
          <div className="mt-3 space-y-3">
            {etapa.instrumentos.map((slug) => {
              const inst = getInstrumento(slug);
              if (!inst) return null;
              return (
                <Link
                  key={slug}
                  href={`/painel/instrumentos/${slug}`}
                  className="card flex items-center gap-3 transition hover:border-brand-300 hover:shadow-md"
                >
                  {inst.sigla && (
                    <span className="shrink-0 rounded-full bg-brand-100 px-2.5 py-0.5 text-xs font-semibold text-brand-700">
                      {inst.sigla}
                    </span>
                  )}
                  <span className="flex-1 text-sm font-medium text-gray-900">
                    {inst.titulo}
                  </span>
                  <span className="text-gray-300">→</span>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
