import { Suspense } from "react";
import { requireOwner } from "@/lib/auth";
import { signOut } from "./login/actions";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-md p-6">
      <h1 className="text-xl font-semibold">Personal Hub</h1>
      <Suspense fallback={<p>Loading…</p>}>
        <Account />
      </Suspense>
    </main>
  );
}

async function Account() {
  const { user } = await requireOwner();

  return (
    <form action={signOut} className="mt-4 flex flex-col items-start gap-3">
      <p>Signed in as {user.email}</p>
      <button
        type="submit"
        className="rounded-md border border-neutral-400 px-3 py-2"
      >
        Sign out
      </button>
    </form>
  );
}
