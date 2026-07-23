"use server";

import { revalidatePath } from "next/cache";
import { getEtapa } from "@/lib/fichas/config";
import { createClient } from "@/lib/supabase/server";

export type SalvarState = { error?: string; ok?: boolean };

export async function salvarFicha(
  _prev: SalvarState,
  formData: FormData
): Promise<SalvarState> {
  const etapaSlug = String(formData.get("__etapa") ?? "");
  const fichaSlug = String(formData.get("__ficha") ?? "");

  const etapa = getEtapa(etapaSlug);
  const ficha = etapa?.fichas.find((f) => f.slug === fichaSlug);
  if (!etapa || !ficha) {
    return { error: "Ficha não encontrada." };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return { error: "Sessão expirada. Faça login novamente." };
  }

  // Monta o objeto de dados apenas com os campos definidos na ficha.
  const dados: Record<string, unknown> = {};
  for (const campo of ficha.campos) {
    if (campo.tipo === "multipla") {
      dados[campo.id] = formData.getAll(campo.id).map(String);
    } else if (campo.tipo === "booleano") {
      dados[campo.id] = formData.get(campo.id) === "on";
    } else if (campo.tipo === "numero" || campo.tipo === "escala") {
      const raw = String(formData.get(campo.id) ?? "").trim();
      dados[campo.id] = raw === "" ? null : Number(raw);
    } else {
      dados[campo.id] = String(formData.get(campo.id) ?? "");
    }

    if (campo.obrigatorio) {
      const v = dados[campo.id];
      const vazio =
        v === null ||
        v === "" ||
        (Array.isArray(v) && v.length === 0);
      if (vazio) {
        return { error: `Preencha o campo obrigatório: ${campo.rotulo}.` };
      }
    }
  }

  // Upsert: uma resposta por (usuário, ficha).
  const { error } = await supabase.from("respostas_fichas").upsert(
    {
      user_id: user.id,
      etapa_slug: etapaSlug,
      ficha_slug: fichaSlug,
      dados,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_id,ficha_slug" }
  );

  if (error) {
    return { error: "Erro ao salvar: " + error.message };
  }

  revalidatePath(`/painel/${etapaSlug}`);
  revalidatePath("/painel");
  return { ok: true };
}
