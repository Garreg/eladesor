import { isLiveVenture, ventures } from "@/lib/site";

export function Ventures() {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {ventures.map((venture) => {
        const body = (
          <>
            <span className="text-sm text-accent">{venture.status}</span>
            <span className="text-lg font-medium tracking-[-0.02em] text-ink">{venture.name}</span>
            <span className="text-sm leading-6 text-muted">{venture.description}</span>
            {isLiveVenture(venture) ? (
              <span className="mt-auto pt-2 text-sm text-ink">
                Visit site
                <span className="sr-only"> (opens in a new tab)</span>
              </span>
            ) : null}
          </>
        );
        return (
          <li key={venture.name} className="min-w-0">
            {isLiveVenture(venture) ? (
              <a
                href={venture.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-full flex-col gap-2 rounded-2xl border border-line bg-elev p-4 hover:border-accent"
              >
                {body}
              </a>
            ) : (
              <article className="flex h-full flex-col gap-2 rounded-2xl border border-line bg-elev p-4">
                {body}
              </article>
            )}
          </li>
        );
      })}
    </ul>
  );
}
