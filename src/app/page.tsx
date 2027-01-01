import { Suspense } from "react";
import ModuleCard from "@/components/module-card";
import { requireOwner } from "@/lib/auth";
import { loadHomeModules } from "@/lib/modules/load";
import { signOut } from "./login/actions";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-md p-6">
      <h1 className="text-xl font-semibold">Personal Hub</h1>
      <Suspense fallback={<p>Loading…</p>}>
        <Dashboard />
      </Suspense>
    </main>
  );
}

async function Dashboard() {
  const { supabase, user } = await requireOwner();
  const modules = await loadHomeModules(supabase);

  return (
    <>
      <ul className="mt-4 flex flex-col gap-3">
        {modules.map((module) => (
          <ModuleCard key={module.id} module={module} />
        ))}
      </ul>
      <form action={signOut} className="mt-6 flex flex-col items-start gap-2">
        <p className="text-sm">Signed in as {user.email}</p>
        <button
          type="submit"
          className="rounded-md border border-neutral-400 px-3 py-2"
        >
          Sign out
        </button>
      </form>
    </>
  );
}
