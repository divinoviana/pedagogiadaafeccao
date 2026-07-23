import Link from "next/link";
import { notFound } from "next/navigation";
import { getInstrumento } from "@/lib/fichas/config";
import { createClient } from "@/lib/supabase/server";
import { excluirColeta } from "@/app/painel/actions";

type Coleta = {
  id: string;
  dados: Record<string, unknown>;
  created_at: string;
};

/** Monta um rótulo curto para identificar a coleta na lista. */
function resumoColeta(dados: Record<string, unknown>): string {
  const partes: string[] = [];
  if (dados.pseudonimo) partes.push(String(dados.pseudonimo));
  if (dados.sequencia) partes.push(`seq. ${dados.sequencia}`);
  if (dados.momento)
    partes.push(dados.momento === "pre" ? "pré" : "pós");
  if (dados.turma) partes.push(`turma ${dados.turma}`);
  if (dados.data) partes.push(String(dados.data));
  return partes.join(" · ") || "Coleta";
}

export default async function InstrumentoPage({
  params,
  searchParams,
}: {
  params: Promise<{ instrumento: string }>;
  searchParams: Promise<{ salvo?: string }>;
}) {
  const { instrumento: slug } = await params;
  const { salvo } = await searchParams;
  const instrumento = getInstrumento(slug);
  if (!instrumento) notFound();

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data } = await supabase
    .from("coletas")
    .select("id, dados, created_at")
    .eq("user_id", user!.id)
    .eq("instrumento_slug", slug)
    .order("created_at", { ascending: false });

  const coletas = (data ?? []) as Coleta[];

  return (
    <div className="mx-auto max-w-3xl">
      <Link href="/painel" className="text-sm text-brand-600 hover:underline">
        ← Painel
      </Link>

      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-gray-900">
              {instrumento.titulo}
            </h1>
            {instrumento.sigla && (
              <span className="rounded-full bg-brand-100 px-2.5 py-0.5 text-xs font-semibold text-brand-700">
                {instrumento.sigla}
              </span>
            )}
          </div>
          {instrumento.fonte && (
            <p className="mt-1 text-xs text-gray-400">{instrumento.fonte}</p>
          )}
          {instrumento.descricao && (
            <p className="mt-2 max-w-2xl text-sm text-gray-600">
              {instrumento.descricao}
            </p>
          )}
        </div>
        <Link
          href={`/painel/instrumentos/${slug}/novo`}
          className="btn-primary shrink-0"
        >
          Nova coleta
        </Link>
      </div>

      {salvo && (
        <p className="mt-6 rounded-lg bg-green-50 px-3 py-2 text-sm text-green-700">
          Coleta salva com sucesso.
        </p>
      )}

      <div className="mt-6 space-y-3">
        {coletas.length === 0 && (
          <div className="card text-center text-sm text-gray-500">
            Nenhuma coleta ainda. Clique em “Nova coleta” para começar.
          </div>
        )}

        {coletas.map((c) => (
          <div key={c.id} className="card flex items-center gap-4">
            <div className="flex-1">
              <p className="font-medium text-gray-900">
                {resumoColeta(c.dados)}
              </p>
              <p className="mt-0.5 text-xs text-gray-400">
                Registrada em{" "}
                {new Date(c.created_at).toLocaleString("pt-BR")}
              </p>
            </div>
            <Link
              href={`/painel/instrumentos/${slug}/${c.id}`}
              className="text-sm font-medium text-brand-600 hover:underline"
            >
              Editar
            </Link>
            <form action={excluirColeta}>
              <input type="hidden" name="id" value={c.id} />
              <input type="hidden" name="instrumento" value={slug} />
              <button
                type="submit"
                className="text-sm text-gray-400 hover:text-red-600"
              >
                Excluir
              </button>
            </form>
          </div>
        ))}
      </div>
    </div>
  );
}
