import type { LoadedModule } from "@/lib/modules/load";

export default function ModuleCard({ module }: { module: LoadedModule }) {
  const { manifest } = module;

  return (
    <li
      className="rounded-lg border border-l-4 border-neutral-300 p-4"
      style={{ borderLeftColor: manifest?.color }}
    >
      <h2 className="font-semibold">
        {manifest ? `${manifest.icon} ${manifest.name}` : module.id}
      </h2>
      {!module.online ? (
        <p>Offline</p>
      ) : (
        module.summary && (
          <>
            <p>{module.summary.headline}</p>
            <ul className="mt-1 list-disc pl-5 text-sm">
              {module.summary.items.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </>
        )
      )}
      {manifest && (
        <a className="mt-2 inline-block text-sm underline" href={manifest.url}>
          Open
        </a>
      )}
    </li>
  );
}
