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
                <span className="flex-1">{division.name}</span>
                <span className="text-sm text-muted">{open ? "Close" : "Open"}</span>
              </button>
            </h3>
            {open ? (
              <div id={panelId} role="region" aria-labelledby={buttonId} className="division-panel">
                <p>{division.body}</p>
              </div>
            ) : null}
          </article>
        );
      })}
    </div>
  );
}
