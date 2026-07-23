"use client";

import { useFormState, useFormStatus } from "react-dom";
import type { Campo, Ficha } from "@/lib/fichas/types";
import { salvarFicha, type SalvarState } from "@/app/painel/actions";

const initial: SalvarState = {};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="btn-primary" disabled={pending}>
      {pending ? "Salvando..." : "Salvar ficha"}
    </button>
  );
}

function CampoInput({
  campo,
  valor,
}: {
  campo: Campo;
  valor: unknown;
}) {
  const req = campo.obrigatorio;

  switch (campo.tipo) {
    case "texto_longo":
      return (
        <textarea
          id={campo.id}
          name={campo.id}
          rows={4}
          className="input"
          placeholder={campo.placeholder}
          defaultValue={(valor as string) ?? ""}
          required={req}
        />
      );

    case "numero":
      return (
        <input
          id={campo.id}
          name={campo.id}
          type="number"
          className="input"
          placeholder={campo.placeholder}
          defaultValue={valor as number | undefined}
          required={req}
        />
      );

    case "data":
      return (
        <input
          id={campo.id}
          name={campo.id}
          type="date"
          className="input"
          defaultValue={(valor as string) ?? ""}
          required={req}
        />
      );

    case "escala": {
      const min = campo.escalaMin ?? 1;
      const max = campo.escalaMax ?? 5;
      const opcoes = Array.from({ length: max - min + 1 }, (_, i) => min + i);
      return (
        <div>
          <div className="flex flex-wrap gap-2">
            {opcoes.map((n) => (
              <label
                key={n}
                className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-gray-300 px-3 py-2 text-sm has-[:checked]:border-brand-600 has-[:checked]:bg-brand-50"
              >
                <input
                  type="radio"
                  name={campo.id}
                  value={n}
                  defaultChecked={valor === n}
                  required={req}
                  className="accent-brand-600"
                />
                {n}
              </label>
            ))}
          </div>
          {(campo.escalaRotuloMin || campo.escalaRotuloMax) && (
            <div className="mt-1 flex justify-between text-xs text-gray-500">
              <span>{campo.escalaRotuloMin}</span>
              <span>{campo.escalaRotuloMax}</span>
            </div>
          )}
        </div>
      );
    }

    case "selecao":
      return (
        <select
          id={campo.id}
          name={campo.id}
          className="input"
          defaultValue={(valor as string) ?? ""}
          required={req}
        >
          <option value="" disabled>
            Selecione...
          </option>
          {campo.opcoes?.map((o) => (
            <option key={o.valor} value={o.valor}>
              {o.rotulo}
            </option>
          ))}
        </select>
      );

    case "multipla": {
      const atuais = new Set((valor as string[]) ?? []);
      return (
        <div className="space-y-2">
          {campo.opcoes?.map((o) => (
            <label key={o.valor} className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                name={campo.id}
                value={o.valor}
                defaultChecked={atuais.has(o.valor)}
                className="accent-brand-600"
              />
              {o.rotulo}
            </label>
          ))}
        </div>
      );
    }

    case "booleano":
      return (
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            name={campo.id}
            defaultChecked={Boolean(valor)}
            className="accent-brand-600"
          />
          Sim
        </label>
      );

    case "texto":
    default:
      return (
        <input
          id={campo.id}
          name={campo.id}
          type="text"
          className="input"
          placeholder={campo.placeholder}
          defaultValue={(valor as string) ?? ""}
          required={req}
        />
      );
  }
}

export function FichaForm({
  etapaSlug,
  ficha,
  valoresIniciais,
}: {
  etapaSlug: string;
  ficha: Ficha;
  valoresIniciais: Record<string, unknown>;
}) {
  const [state, formAction] = useFormState(salvarFicha, initial);

  return (
    <form action={formAction} className="card space-y-6">
      <input type="hidden" name="__etapa" value={etapaSlug} />
      <input type="hidden" name="__ficha" value={ficha.slug} />

      {ficha.campos.map((campo) => (
        <div key={campo.id}>
          <label htmlFor={campo.id} className="label">
            {campo.rotulo}
            {campo.obrigatorio && <span className="text-red-500"> *</span>}
          </label>
          <CampoInput campo={campo} valor={valoresIniciais[campo.id]} />
          {campo.ajuda && (
            <p className="mt-1 text-xs text-gray-500">{campo.ajuda}</p>
          )}
        </div>
      ))}

      {state.error && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          {state.error}
        </p>
      )}
      {state.ok && (
        <p className="rounded-lg bg-green-50 px-3 py-2 text-sm text-green-700">
          Ficha salva com sucesso.
        </p>
      )}

      <div className="flex items-center gap-3">
        <SubmitButton />
      </div>
    </form>
  );
}
