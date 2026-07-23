"use client";

import Link from "next/link";
import { useFormState, useFormStatus } from "react-dom";
import { entrar, type AuthState } from "../actions";

const initial: AuthState = {};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="btn-primary w-full" disabled={pending}>
      {pending ? "Entrando..." : "Entrar"}
    </button>
  );
}

export default function EntrarPage() {
  const [state, formAction] = useFormState(entrar, initial);

  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link href="/" className="text-sm text-brand-600 hover:underline">
            ← Pedagogia da Afecção
          </Link>
          <h1 className="mt-4 text-2xl font-bold text-gray-900">
            Entrar na plataforma
          </h1>
        </div>

        <form action={formAction} className="card space-y-4">
          <div>
            <label htmlFor="email" className="label">
              E-mail
            </label>
            <input id="email" name="email" type="email" className="input" required />
          </div>
          <div>
            <label htmlFor="password" className="label">
              Senha
            </label>
            <input
              id="password"
              name="password"
              type="password"
              className="input"
              required
            />
          </div>

          {state.error && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
              {state.error}
            </p>
          )}

          <SubmitButton />
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          Não tem conta?{" "}
          <Link href="/cadastro" className="font-semibold text-brand-600 hover:underline">
            Criar conta
          </Link>
        </p>
      </div>
    </main>
  );
}
