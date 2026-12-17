"use client";

import { useEffect, useId, useState } from "react";
import { divisions } from "@/lib/site";

export function Divisions() {
  const baseId = useId();
  const [openId, setOpenId] = useState<string>(divisions[0].id);

  useEffect(() => {
    function syncHash() {
      const id = window.location.hash.replace("#", "");
      if (divisions.some((division) => division.id === id)) setOpenId(id);
    }
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  return (
    <div>
      {divisions.map((division) => {
        const open = openId === division.id;
        const panelId = `${baseId}-${division.id}`;
        const buttonId = `${panelId}-button`;
        return (
          <article key={division.id} id={division.id} className="division">
            <h3>
              <button
                id={buttonId}
                type="button"
                className="division-button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenId(open ? "" : division.id)}
              >
                <span className="w-8 shrink-0 text-accent tabular-nums">{division.number}</span>
                <span className="min-w-0 flex-1">
                  <span className="block">{division.name}</span>
                  <span className="mt-0.5 block text-sm font-normal text-muted">{division.summary}</span>
                </span>
                <span className="shrink-0 text-sm text-accent">{division.status}</span>
                <span className="shrink-0 text-sm text-meta">{open ? "Close" : "Open"}</span>
              </button>
            </h3>
            {open ? (
              <div id={panelId} role="region" aria-labelledby={buttonId} className="division-panel">
                <p className="text-sm text-meta">What it does</p>
                <p className="mt-1 text-ink">{division.does}</p>
                <p className="mt-3 text-sm text-meta">How it sustains itself</p>
                <p className="mt-1 text-ink">{division.model}</p>
              </div>
            ) : null}
          </article>
        );
      })}
    </div>
  );
}
