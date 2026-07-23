"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getInstrumento } from "@/lib/fichas/config";
import type { Campo } from "@/lib/fichas/types";
import { createClient } from "@/lib/supabase/server";

export type ColetaState = { error?: string; ok?: boolean };

/** Extrai o valor de um campo do FormData conforme seu tipo. */
function lerCampo(campo: Campo, formData: FormData): unknown {
  switch (campo.tipo) {
    case "multipla":
      return formData.getAll(campo.id).map(String);
    case "booleano":
      return formData.get(campo.id) === "on";
    case "numero":
    case "escala": {
      const raw = String(formData.get(campo.id) ?? "").trim();
      return raw === "" ? null : Number(raw);
    }
    default:
      return String(formData.get(campo.id) ?? "");
  }
}

function estaVazio(v: unknown): boolean {
  return (
    v === null ||
    v === "" ||
    v === undefined ||
    (Array.isArray(v) && v.length === 0)
  );
}

/**
 * Cria uma nova coleta ou atualiza uma existente (quando __id é enviado).
 */
export async function salvarColeta(
  _prev: ColetaState,
  formData: FormData
): Promise<ColetaState> {
  const instrumentoSlug = String(formData.get("__instrumento") ?? "");
  const id = String(formData.get("__id") ?? "").trim();

  const instrumento = getInstrumento(instrumentoSlug);
  if (!instrumento) {
    return { error: "Instrumento não encontrado." };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return { error: "Sessão expirada. Faça login novamente." };
  }

  const dados: Record<string, unknown> = {};
  for (const campo of instrumento.campos) {
    const valor = lerCampo(campo, formData);
    dados[campo.id] = valor;
    if (campo.obrigatorio && estaVazio(valor)) {
      return { error: `Preencha o campo obrigatório: ${campo.rotulo}.` };
    }
  }

  if (id) {
    // Atualização — RLS garante que só o dono altera.
    const { error } = await supabase
      .from("coletas")
      .update({ dados, updated_at: new Date().toISOString() })
      .eq("id", id)
      .eq("user_id", user.id);
    if (error) return { error: "Erro ao salvar: " + error.message };
  } else {
    const { error } = await supabase.from("coletas").insert({
      user_id: user.id,
      instrumento_slug: instrumentoSlug,
      dados,
    });
    if (error) return { error: "Erro ao salvar: " + error.message };
  }

  revalidatePath(`/painel/instrumentos/${instrumentoSlug}`);
  revalidatePath("/painel");
  redirect(`/painel/instrumentos/${instrumentoSlug}?salvo=1`);
}

/** Exclui uma coleta. */
export async function excluirColeta(formData: FormData): Promise<void> {
  const id = String(formData.get("id") ?? "");
  const instrumentoSlug = String(formData.get("instrumento") ?? "");

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/entrar");

  await supabase
    .from("coletas")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id);

  revalidatePath(`/painel/instrumentos/${instrumentoSlug}`);
  revalidatePath("/painel");
  redirect(`/painel/instrumentos/${instrumentoSlug}`);
}
