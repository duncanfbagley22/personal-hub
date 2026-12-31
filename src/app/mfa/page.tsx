import { Suspense } from "react";
import { requirePasswordStep } from "@/lib/auth";
import { signOut } from "../login/actions";
import MfaForm from "./mfa-form";

export default function MfaPage() {
  return (
    <main className="mx-auto flex w-full max-w-xs flex-col gap-4 p-6 pt-24">
      <h1 className="text-xl font-semibold">Authenticator code</h1>
      <Suspense fallback={<p>Loading…</p>}>
        <Factor />
      </Suspense>
      <form action={signOut}>
        <button type="submit" className="text-sm underline">
          Cancel and sign out
        </button>
      </form>
    </main>
  );
}

async function Factor() {
  const { supabase } = await requirePasswordStep();
  const { data, error } = await supabase.auth.mfa.listFactors();
  if (error) return <p role="alert">{error.message}</p>;

  return <MfaForm factorId={data.totp[0]?.id} />;
}
