"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { divisions } from "@/lib/site";

const PATHS = Array.from({ length: 321 }, (_, j) => {
  const a = (j * Math.PI) / 160;
  return [Math.cos(a), Math.sin(a), Math.cos(3 * a), Math.sin(3 * a), Math.cos(2 * a), Math.sin(2 * a)] as const;
});

function drawMurmur(
  ctx: CanvasRenderingContext2D,
  w: number,
  shape: number,
  tilt: number,
  time: number,
  isDark: boolean,
) {
  const s = w * 0.202;
  const t = time * 0.35;
  ctx.clearRect(0, 0, w, w);
  ctx.globalCompositeOperation = isDark ? "lighter" : "source-over";
  const rot = -0.7 + shape * 0.8 + tilt + 0.16 * Math.sin(t);
  const c = Math.cos(rot);
  const d = Math.sin(rot);
  for (let k = 0; k < 205; k += 1) {
    const f = k / 205;
    const b = f * Math.PI * 2 + t;
    const cb = Math.cos(b);
    const sb = Math.sin(b);
    const q = Math.sin(t + f * 9);
    const r = 0.34 + 0.1 * q;
    ctx.beginPath();
    for (let j = 0; j <= 320; j += 1) {
      const path = PATHS[j];
      if (!path) continue;
      const [u, v, m, n, h] = path;
      const a = m * cb - n * sb;
      const z = n * cb + m * sb;
      const radius = 1 + 0.24 * m + r * a + 0.11 * Math.sin(shape * 1.6) * h;
      const x = radius * u;
      const y = radius * v * (0.65 + 0.22 * Math.sin(shape * 2)) + 0.43 * n + r * z * 0.72 + 0.15 * h * Math.sin(t);
      const X = w * 0.5 + s * (x * c - y * d);
      const Y = w * 0.5 + s * (y * c + x * d);
      ctx.lineTo(X, Y);
      if ((j * 37 + k * 17) % 41 === 0) {
        ctx.fillStyle = isDark ? "rgba(133,255,242,.68)" : "rgba(11,115,104,.48)";
        ctx.fillRect(X, Y, w * 0.0014, w * 0.0014);
      }
    }
    ctx.strokeStyle = isDark
      ? k % 7 === 0
        ? "rgba(120,255,233,.65)"
        : k < 102
          ? "rgba(28,236,194,.30)"
          : "rgba(40,136,255,.31)"
      : k % 7 === 0
        ? "rgba(10,124,112,.45)"
        : k < 102
          ? "rgba(14,148,132,.24)"
          : "rgba(29,94,180,.24)";
    ctx.lineWidth = w * (k % 7 === 0 ? 0.00085 : 0.00053);
    ctx.stroke();
  }
  ctx.fillStyle = isDark ? "#80fdea88" : "rgba(13,128,116,.38)";
  for (let j = 0; j < 720; j += 1) {
    const a = j * 43.91 + t * 0.1;
    const r = s * (0.72 + 0.95 * (((j * 137) % 719) / 719));
    const size = w * 0.001 * (1 + Math.sin(j * 17));
    ctx.fillRect(w / 2 + Math.cos(a) * r, w / 2 + Math.sin(a) * r, size, size);
  }
}

export function Wireframe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const targetRef = useRef(0);
  const shapeRef = useRef(0);
  const tiltRef = useRef(0);
  const tiltTargetRef = useRef(0);
  const timeRef = useRef(0);
  const playingRef = useRef(true);
  const onScreenRef = useRef(true);
  const overrideRef = useRef(false);
  const wakeRef = useRef<() => void>(() => {});
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);

  useLayoutEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      if (query.matches && !overrideRef.current) {
        playingRef.current = false;
        setPlaying(false);
      }
    };
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = canvas?.parentElement;
    if (!canvas || !stage) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    let raf = 0;
    let stopped = false;
    let last = 0;
    let bitmap = 0;

    const paint = () => {
      const css = Math.max(1, Math.round(stage.clientWidth));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const next = Math.round(css * dpr);
      if (next !== bitmap) {
        bitmap = next;
        canvas.width = next;
        canvas.height = next;
      }
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      const isDark = document.documentElement.getAttribute("data-theme") !== "light";
      drawMurmur(context, css, shapeRef.current, tiltRef.current, timeRef.current, isDark);
    };

    const frame = (now: number) => {
      raf = 0;
      if (stopped) return;
      if (document.hidden || !onScreenRef.current) return;
      const dt = last === 0 ? 1 / 60 : Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      const shapeDelta = targetRef.current - shapeRef.current;
      const tiltDelta = tiltTargetRef.current - tiltRef.current;
      shapeRef.current += shapeDelta * Math.min(1, dt * 5);
      tiltRef.current += tiltDelta * Math.min(1, dt * 4);
      if (playingRef.current) timeRef.current += dt;
      paint();
      const settling =
        Math.abs(targetRef.current - shapeRef.current) > 0.001 ||
        Math.abs(tiltTargetRef.current - tiltRef.current) > 0.001;
      if (!stopped && onScreenRef.current && !document.hidden && (playingRef.current || settling)) {
        raf = requestAnimationFrame(frame);
      }
    };

    const wake = () => {
      if (stopped || raf || document.hidden || !onScreenRef.current) return;
      last = 0;
      raf = requestAnimationFrame(frame);
    };
    wakeRef.current = wake;

    const resize = new ResizeObserver(() => {
      bitmap = 0;
      paint();
      wake();
    });
    resize.observe(stage);

    const seen = new IntersectionObserver(
      ([entry]) => {
        onScreenRef.current = Boolean(entry?.isIntersecting);
        if (onScreenRef.current) wake();
        else if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { threshold: 0 },
    );
    seen.observe(stage);

    const onPointer = (event: PointerEvent) => {
      tiltTargetRef.current = (event.clientX / window.innerWidth - 0.5) * 0.65;
      wake();
    };
    const onHidden = () => {
      if (document.hidden) {
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
        return;
      }
      last = 0;
      wake();
    };
    const onTheme = () => paint();

    window.addEventListener("pointermove", onPointer);
    document.addEventListener("visibilitychange", onHidden);
    const theme = new MutationObserver(onTheme);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    paint();
    wake();

    return () => {
      stopped = true;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      resize.disconnect();
      seen.disconnect();
      theme.disconnect();
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", onHidden);
    };
  }, []);

  function choose(next: number) {
    const wrapped = (next + divisions.length) % divisions.length;
    targetRef.current = wrapped;
    setIndex(wrapped);
    wakeRef.current();
  }

  function togglePlay() {
    setPlaying((value) => {
      const next = !value;
      playingRef.current = next;
      if (next) overrideRef.current = true;
      return next;
    });
    wakeRef.current();
  }

  function openDivision(event: React.MouseEvent<HTMLAnchorElement>, id: string) {
    if (window.location.pathname !== "/") return;
    event.preventDefault();
    window.history.pushState(null, "", `/#${id}`);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(id)?.scrollIntoView({ behavior: calm ? "auto" : "smooth" });
  }

  const current = divisions[index] ?? divisions[0];

  return (
    <>
      <div className="stage">
        <canvas ref={canvasRef} aria-hidden="true" />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-line py-3 lg:col-span-2">
        <a href="#group" className="text-sm text-meta">
          ↓ Scroll to discover
        </a>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <p className="counter text-sm text-ink">
            <span aria-hidden="true">{current.number} / 04</span>
            <span className="sr-only">
              Form {current.number} of 04, {current.name}
            </span>
            <span aria-hidden="true"> · </span>
          </p>
          <Link href={`/#${current.id}`} className="text-sm text-ink" onClick={(event) => openDivision(event, current.id)}>
            {current.name} →
          </Link>
          <button type="button" className="icon-button" aria-label="Previous form" onClick={() => choose(index - 1)}>
            ←
          </button>
          <button type="button" className="icon-button" aria-label="Next form" onClick={() => choose(index + 1)}>
            →
          </button>
          <button
            type="button"
            className="icon-button"
            aria-pressed={playing}
            aria-label={playing ? "Pause animation" : "Play animation"}
            onClick={togglePlay}
          >
            {playing ? "II" : "▷"}
          </button>
        </div>
      </div>
    </>
  );
}
