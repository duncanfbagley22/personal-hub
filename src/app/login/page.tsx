"use client";

import { useActionState } from "react";
import { signIn, type LoginState } from "./actions";

const initialState: LoginState = {};
const field = "rounded-md border border-neutral-400 bg-transparent px-3 py-2";

export default function LoginPage() {
  const [state, formAction, pending] = useActionState(signIn, initialState);

  return (
    <main className="mx-auto flex w-full max-w-xs flex-col gap-4 p-6 pt-24">
      <h1 className="text-xl font-semibold">Sign in</h1>
      <form action={formAction} className="flex flex-col gap-3">
        <input
          className={field}
          name="email"
          type="email"
          placeholder="Email"
          autoComplete="username"
          required
        />
        <input
          className={field}
          name="password"
          type="password"
          placeholder="Password"
          autoComplete="current-password"
          required
        />
        <button className={field} type="submit" disabled={pending}>
          {pending ? "Signing in…" : "Sign in"}
        </button>
        {state.error && <p role="alert">{state.error}</p>}
      </form>
    </main>
  );
}
