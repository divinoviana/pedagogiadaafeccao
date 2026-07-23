import Link from "next/link";
import { notFound } from "next/navigation";
import { getInstrumento } from "@/lib/fichas/config";
import { createClient } from "@/lib/supabase/server";
import { InstrumentoForm } from "@/components/InstrumentoForm";

export default async function EditarColetaPage({
  params,
}: {
  params: Promise<{ instrumento: string; id: string }>;
}) {
  const { instrumento: slug, id } = await params;
  const instrumento = getInstrumento(slug);
  if (!instrumento) notFound();

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: coleta } = await supabase
    .from("coletas")
    .select("id, dados")
    .eq("id", id)
    .eq("user_id", user!.id)
    .maybeSingle();

  if (!coleta) notFound();

  return (
    <div className="mx-auto max-w-2xl">
      <Link
        href={`/painel/instrumentos/${slug}`}
        className="text-sm text-brand-600 hover:underline"
      >
        ← {instrumento.titulo}
      </Link>

      <h1 className="mt-4 text-2xl font-bold text-gray-900">Editar coleta</h1>
      <p className="mt-1 text-sm text-gray-500">{instrumento.titulo}</p>

      <div className="mt-8">
        <InstrumentoForm
          instrumento={instrumento}
          valoresIniciais={
            (coleta.dados as Record<string, unknown>) ?? {}
          }
          coletaId={coleta.id}
        />
      </div>
    </div>
  );
}
