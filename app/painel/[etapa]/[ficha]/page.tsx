import Link from "next/link";
import { notFound } from "next/navigation";
import { getEtapa } from "@/lib/fichas/config";
import { createClient } from "@/lib/supabase/server";
import { FichaForm } from "@/components/FichaForm";

export default async function FichaPage({
  params,
}: {
  params: Promise<{ etapa: string; ficha: string }>;
}) {
  const { etapa: etapaSlug, ficha: fichaSlug } = await params;
  const etapa = getEtapa(etapaSlug);
  if (!etapa) notFound();
  const ficha = etapa.fichas.find((f) => f.slug === fichaSlug);
  if (!ficha) notFound();

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: existente } = await supabase
    .from("respostas_fichas")
    .select("dados")
    .eq("user_id", user!.id)
    .eq("ficha_slug", ficha.slug)
    .maybeSingle();

  return (
    <div className="mx-auto max-w-2xl">
      <Link
        href={`/painel/${etapa.slug}`}
        className="text-sm text-brand-600 hover:underline"
      >
        ← {etapa.titulo}
      </Link>

      <div className="mt-4">
        <h1 className="text-2xl font-bold text-gray-900">{ficha.titulo}</h1>
        {ficha.descricao && (
          <p className="mt-2 text-gray-600">{ficha.descricao}</p>
        )}
      </div>

      <div className="mt-8">
        <FichaForm
          etapaSlug={etapa.slug}
          ficha={ficha}
          valoresIniciais={(existente?.dados as Record<string, unknown>) ?? {}}
        />
      </div>
    </div>
  );
}
