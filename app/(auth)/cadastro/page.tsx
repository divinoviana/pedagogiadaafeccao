"use client";

import Link from "next/link";
import { useFormState, useFormStatus } from "react-dom";
import { cadastrar, type AuthState } from "../actions";

const initial: AuthState = {};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="btn-primary w-full" disabled={pending}>
      {pending ? "Criando..." : "Criar conta"}
    </button>
  );
}

export default function CadastroPage() {
  const [state, formAction] = useFormState(cadastrar, initial);

  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link href="/" className="text-sm text-brand-600 hover:underline">
            ← Pedagogia da Afeição
          </Link>
          <h1 className="mt-4 text-2xl font-bold text-gray-900">Criar conta</h1>
        </div>

        <form action={formAction} className="card space-y-4">
          <div>
            <label htmlFor="nome" className="label">
              Nome
            </label>
            <input id="nome" name="nome" type="text" className="input" />
          </div>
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
              minLength={6}
              required
            />
            <p className="mt-1 text-xs text-gray-500">Mínimo de 6 caracteres.</p>
          </div>

          {state.error && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
              {state.error}
            </p>
          )}
          {state.message && (
            <p className="rounded-lg bg-green-50 px-3 py-2 text-sm text-green-700">
              {state.message}
            </p>
          )}

          <SubmitButton />
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          Já tem conta?{" "}
          <Link href="/entrar" className="font-semibold text-brand-600 hover:underline">
            Entrar
          </Link>
        </p>
      </div>
    </main>
  );
}
