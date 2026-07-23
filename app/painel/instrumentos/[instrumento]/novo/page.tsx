import Link from "next/link";
import { notFound } from "next/navigation";
import { getInstrumento } from "@/lib/fichas/config";
import { InstrumentoForm } from "@/components/InstrumentoForm";

export default async function NovaColetaPage({
  params,
}: {
  params: Promise<{ instrumento: string }>;
}) {
  const { instrumento: slug } = await params;
  const instrumento = getInstrumento(slug);
  if (!instrumento) notFound();

  return (
    <div className="mx-auto max-w-2xl">
      <Link
        href={`/painel/instrumentos/${slug}`}
        className="text-sm text-brand-600 hover:underline"
      >
        ← {instrumento.titulo}
      </Link>

      <h1 className="mt-4 text-2xl font-bold text-gray-900">Nova coleta</h1>
      <p className="mt-1 text-sm text-gray-500">{instrumento.titulo}</p>

      <div className="mt-8">
        <InstrumentoForm instrumento={instrumento} valoresIniciais={{}} />
      </div>
    </div>
  );
}
