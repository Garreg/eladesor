"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { divisions } from "@/lib/site";

const LAT = 12;
const LON = 20;
const COUNT = LAT * LON;

type Vec = [number, number, number];

function point(kind: number, i: number, j: number): Vec {
  const u = i / (LAT - 1);
  const v = j / LON;
  const theta = u * Math.PI;
  const phi = v * Math.PI * 2;
  const st = Math.sin(theta);
  const sphere: Vec = [st * Math.cos(phi), Math.cos(theta), st * Math.sin(phi)];
  if (kind === 0) return [sphere[0] * 1.05, sphere[1] * 1.05, sphere[2] * 1.05];
  if (kind === 1) {
    const m = Math.max(Math.abs(sphere[0]), Math.abs(sphere[1]), Math.abs(sphere[2]), 0.0001);
    return [(sphere[0] / m) * 0.82, (sphere[1] / m) * 1.12, (sphere[2] / m) * 0.82];
  }
  if (kind === 2) {
    const a = phi;
    const b = u * Math.PI * 2;
    const ring = 0.74;
    const tube = 0.32;
    return [
      (ring + tube * Math.cos(b)) * Math.cos(a),
      tube * Math.sin(b),
      (ring + tube * Math.cos(b)) * Math.sin(a),
    ];
  }
  const sum = Math.abs(sphere[0]) + Math.abs(sphere[1]) + Math.abs(sphere[2]) || 1;
  return [(sphere[0] / sum) * 1.55, (sphere[1] / sum) * 1.55, (sphere[2] / sum) * 1.55];
}

function build(kind: number): Float32Array {
  const data = new Float32Array(COUNT * 3);
  let offset = 0;
  for (let i = 0; i < LAT; i += 1) {
    for (let j = 0; j < LON; j += 1) {
      const [x, y, z] = point(kind, i, j);
      data[offset] = x;
      data[offset + 1] = y;
      data[offset + 2] = z;
      offset += 3;
    }
  }
  return data;
}

function edges(kind: number): Array<[number, number]> {
  const list: Array<[number, number]> = [];
  const index = (i: number, j: number) => i * LON + (j % LON);
  for (let i = 0; i < LAT; i += 1) {
    for (let j = 0; j < LON; j += 1) {
      list.push([index(i, j), index(i, j + 1)]);
      if (i + 1 < LAT) list.push([index(i, j), index(i + 1, j)]);
    }
  }
  if (kind === 2) {
    for (let j = 0; j < LON; j += 1) list.push([index(LAT - 1, j), index(0, j)]);
  }
  return list;
}

const EDGE_SETS = [0, 1, 2, 3].map((kind) => edges(kind));

function readColors() {
  const style = getComputedStyle(document.documentElement);
  return {
    elev: style.getPropertyValue("--elev").trim() || "#12171c",
    wire: style.getPropertyValue("--wire").trim() || "#7ee0d6",
    particle: style.getPropertyValue("--particle").trim() || "rgba(244,242,236,0.55)",
  };
}

function withAlpha(hex: string, alpha: number): string {
  const value = hex.replace("#", "");
  if (value.length !== 6) return hex;
  const r = Number.parseInt(value.slice(0, 2), 16);
  const g = Number.parseInt(value.slice(2, 4), 16);
  const b = Number.parseInt(value.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function rotate(x: number, y: number, z: number, ax: number, ay: number): Vec {
  const cy = Math.cos(ay);
  const sy = Math.sin(ay);
  const x1 = x * cy + z * sy;
  const z1 = -x * sy + z * cy;
  const cx = Math.cos(ax);
  const sx = Math.sin(ax);
  return [x1, y * cx - z1 * sx, y * sx + z1 * cx];
}

type Particle = { x: number; y: number; z: number; vx: number; vy: number; vz: number };

function seedParticles(count: number): Particle[] {
  let seed = 20261217;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  return Array.from({ length: count }, () => ({
    x: rand() * 3.4 - 1.7,
    y: rand() * 3.4 - 1.7,
    z: rand() * 3.4 - 1.7,
    vx: (rand() - 0.5) * 0.08,
    vy: (rand() - 0.5) * 0.08,
    vz: (rand() - 0.5) * 0.05,
  }));
}

export function Wireframe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shapeRef = useRef(0);
  const playingRef = useRef(true);
  const reducedRef = useRef(false);
  const wakeRef = useRef<() => void>(() => {});
  const [shape, setShape] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [reduced, setReduced] = useState(false);
  const panelId = useId();
  const tabsRef = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    shapeRef.current = shape;
    playingRef.current = playing && !reducedRef.current;
  }, [shape, playing, reduced]);

  useLayoutEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      reducedRef.current = query.matches;
      if (query.matches) playingRef.current = false;
      setReduced(query.matches);
      if (query.matches) setPlaying(false);
    };
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    let raf = 0;
    let looping = false;
    let stopped = false;
    let angle = 0.62;
    const tilt = 0.38;
    const displayed = build(shapeRef.current);
    let last = performance.now();
    let cycle = 0;
    let colors = readColors();
    const particles = seedParticles(42);
    const stage = canvas.parentElement;
    if (!stage) return;

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.round(rect.width));
      const height = Math.max(1, Math.round(rect.height));
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      const width = stage.clientWidth;
      const height = stage.clientHeight;
      if (width < 2 || height < 2) return;
      context.clearRect(0, 0, width, height);
      context.fillStyle = colors.elev;
      context.fillRect(0, 0, width, height);
      const scale = Math.min(width, height) * 0.34;
      const project = (x: number, y: number, z: number) => {
        const rotated = rotate(x, y, z, tilt, angle);
        const depth = 3.15 / (3.15 + rotated[2]);
        return {
          x: width / 2 + rotated[0] * depth * scale,
          y: height / 2 + rotated[1] * depth * scale,
          z: rotated[2],
        };
      };

      for (const particle of particles) {
        const projected = project(particle.x, particle.y, particle.z);
        const alpha = 0.15 + ((projected.z + 1.8) / 3.6) * 0.45;
        context.fillStyle = colors.particle.startsWith("rgba")
          ? colors.particle
          : withAlpha(colors.particle, Math.max(0.12, Math.min(alpha, 0.7)));
        context.fillRect(projected.x, projected.y, 1.6, 1.6);
      }

      const projected = new Array<{ x: number; y: number; z: number }>(COUNT);
      for (let index = 0; index < COUNT; index += 1) {
        projected[index] = project(
          displayed[index * 3],
          displayed[index * 3 + 1],
          displayed[index * 3 + 2],
        );
      }
      const lines = EDGE_SETS[shapeRef.current] ?? EDGE_SETS[0];
      context.lineWidth = 1.15;
      for (const [start, end] of lines) {
        const a = projected[start];
        const b = projected[end];
        if (!a || !b) continue;
        const depth = (a.z + b.z) / 2;
        const alpha = 0.28 + ((depth + 1.4) / 2.8) * 0.72;
        context.strokeStyle = withAlpha(colors.wire, Math.max(0.18, Math.min(alpha, 1)));
        context.beginPath();
        context.moveTo(a.x, a.y);
        context.lineTo(b.x, b.y);
        context.stroke();
      }
    };

    const frame = (now: number) => {
      looping = false;
      if (stopped) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const goal = build(shapeRef.current);
      const reducedMotion = reducedRef.current;
      const easing = reducedMotion ? 1 : 1 - Math.exp(-dt * 5);
      let moving = false;
      for (let index = 0; index < displayed.length; index += 1) {
        const delta = goal[index] - displayed[index];
        if (Math.abs(delta) > 0.001) moving = true;
        displayed[index] += delta * easing;
      }
      const playingNow = playingRef.current && !reducedMotion && !document.hidden;
      if (playingNow) {
        angle += dt * 0.32;
        cycle += dt;
        for (const particle of particles) {
          particle.x += particle.vx * dt;
          particle.y += particle.vy * dt;
          particle.z += particle.vz * dt;
          if (particle.x > 1.7 || particle.x < -1.7) particle.vx *= -1;
          if (particle.y > 1.7 || particle.y < -1.7) particle.vy *= -1;
          if (particle.z > 1.7 || particle.z < -1.7) particle.vz *= -1;
        }
        if (cycle > 7) {
          cycle = 0;
          const next = (shapeRef.current + 1) % divisions.length;
          shapeRef.current = next;
          setShape(next);
        }
      }
      draw();
      if (!reducedMotion && !document.hidden && (playingRef.current || moving)) {
        looping = true;
        raf = requestAnimationFrame(frame);
      }
    };

    const wake = () => {
      if (stopped || looping) return;
      last = performance.now();
      looping = true;
      raf = requestAnimationFrame(frame);
    };
    wakeRef.current = wake;

    const observer = new ResizeObserver(() => {
      resize();
      wake();
    });
    observer.observe(stage);
    const themeObserver = new MutationObserver(() => {
      colors = readColors();
      wake();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    const onVisibility = () => wake();
    document.addEventListener("visibilitychange", onVisibility);
    resize();
    colors = readColors();
    wake();

    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
      observer.disconnect();
      themeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  useEffect(() => {
    wakeRef.current();
  }, [shape, playing, reduced]);

  function onTabKey(event: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const next = (index + direction + divisions.length) % divisions.length;
    shapeRef.current = next;
    setShape(next);
    tabsRef.current[next]?.focus();
  }

  const current = divisions[shape] ?? divisions[0];

  return (
    <div className="min-w-0">
      <div className="stage">
        <canvas ref={canvasRef} aria-hidden="true" />
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <div role="tablist" aria-label="Division forms" className="shape-tabs">
          {divisions.map((division, index) => (
            <button
              key={division.id}
              ref={(node) => {
                tabsRef.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`${panelId}-tab-${division.number}`}
              className="shape-tab"
              aria-selected={index === shape}
              aria-controls={panelId}
              tabIndex={index === shape ? 0 : -1}
              onClick={() => {
                shapeRef.current = index;
                setShape(index);
              }}
              onKeyDown={(event) => onTabKey(event, index)}
            >
              {division.number}
              <span className="sr-only"> {division.name}</span>
            </button>
          ))}
        </div>
        <p className="counter text-sm text-ink" aria-hidden="true">
          {current.number} / {divisions[divisions.length - 1]?.number}
        </p>
        <button
          type="button"
          className="pill ml-auto"
          aria-pressed={playing && !reduced}
          disabled={reduced}
          onClick={() =>
          setPlaying((value) => {
            const next = !value;
            playingRef.current = next && !reducedRef.current;
            return next;
          })
        }
        >
          {reduced ? "Paused" : playing ? "Pause" : "Play"}
          <span className="sr-only">
            {reduced ? " because reduced motion is on" : " animation"}
          </span>
        </button>
      </div>
      <p id={panelId} role="tabpanel" aria-labelledby={`${panelId}-tab-${current.number}`} className="mt-2 text-sm text-muted">
        {current.number} {current.name}
      </p>
    </div>
  );
}
