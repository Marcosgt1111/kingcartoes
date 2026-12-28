"use client";

import { useEffect, useRef } from "react";

const cities = [
  { name: "Jacareí", lon: -45.966, lat: -23.305 },
  { name: "São José dos Campos", lon: -45.887, lat: -23.179 },
  { name: "Taubaté", lon: -45.555, lat: -23.026 },
  { name: "Pindamonhangaba", lon: -45.461, lat: -22.924 },
  { name: "Guaratinguetá", lon: -45.193, lat: -22.816 },
  { name: "Lorena", lon: -45.125, lat: -22.731 },
  { name: "Cruzeiro", lon: -44.963, lat: -22.577 },
];

const GRID = 44;
const PITCH = 0.72;
const DISTANCE = 3.4;

/** Longitude/latitude para o plano do relevo, com o vale atravessando o centro. */
const place = (lon: number, lat: number) => ({
  x: (lon + 45.46) * 1.42,
  z: -(lat + 22.94) * 1.54,
});

/** Relevo ilustrativo: vale baixo, Mantiqueira ao norte e Serra do Mar ao sul. */
const height = (x: number, z: number) => {
  const across = (x * 0.62 + z * 0.785) / 1;
  const along = x * 0.785 - z * 0.62;
  const side = across < 0 ? 0.62 : 0.4;
  const rise = Math.max(0, Math.abs(across) - 0.13);
  const noise =
    0.62 + 0.28 * Math.sin(along * 9 + across * 5) + 0.22 * Math.sin(along * 17 - across * 11);
  const edge = Math.max(0, 1 - Math.pow(Math.hypot(x, z), 6));
  return side * (1 - Math.exp(-rise * 4)) * noise * edge;
};

/** Relevo 3D em canvas: gira sozinho, com arraste e inércia. */
const ValleyMap = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const font = getComputedStyle(document.body).fontFamily;
    const drag = { down: false, x: 0, speed: 0 };
    let angle = -0.25;
    let width = 0;
    let size = 0;
    let frame = 0;
    let last = 0;
    let visible = false;

    const vertices = Array.from({ length: (GRID + 1) ** 2 }, (_, i) => {
      const x = ((i % (GRID + 1)) / GRID) * 2 - 1;
      const z = (Math.floor(i / (GRID + 1)) / GRID) * 2 - 1;
      return { x, y: height(x, z), z, inside: Math.hypot(x, z) <= 1 };
    });
    const cells: number[][] = [];
    for (let row = 0; row < GRID; row++) {
      for (let col = 0; col < GRID; col++) {
        const a = row * (GRID + 1) + col;
        const quad = [a, a + 1, a + GRID + 2, a + GRID + 1];
        if (quad.every((v) => vertices[v].inside)) cells.push(quad);
      }
    }
    const pins = cities.map((city) => {
      const p = place(city.lon, city.lat);
      return { ...city, ...p, y: height(p.x, p.z) + 0.02, alpha: 0 };
    });

    const project = (x: number, y: number, z: number) => {
      const rx = x * Math.cos(angle) - z * Math.sin(angle);
      const rz = x * Math.sin(angle) + z * Math.cos(angle);
      const sy = y * Math.cos(PITCH) - rz * Math.sin(PITCH);
      const depth = DISTANCE - (rz * Math.cos(PITCH) + y * Math.sin(PITCH));
      const scale = (Math.min(size * 1.18, width) * 1.62) / depth;
      return { x: width / 2 + rx * scale, y: size * 0.54 - sy * scale, depth };
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, size);
      const points = vertices.map((v) => project(v.x, v.y, v.z));

      cells
        .map((quad) => ({
          quad,
          depth: quad.reduce((sum, v) => sum + points[v].depth, 0) / 4,
          top: quad.reduce((sum, v) => sum + vertices[v].y, 0) / 4,
        }))
        .sort((a, b) => b.depth - a.depth)
        .forEach(({ quad, depth, top }) => {
          const near = Math.min(1, Math.max(0, (DISTANCE + 1 - depth) / 2));
          ctx.beginPath();
          quad.forEach((v, i) => (i ? ctx.lineTo(points[v].x, points[v].y) : ctx.moveTo(points[v].x, points[v].y)));
          ctx.closePath();
          ctx.fillStyle = `rgb(${15 + top * 62},${14 + top * 44},${12 + top * 18})`;
          ctx.fill();
          ctx.strokeStyle = `rgba(201,168,76,${(0.1 + top * 0.95) * (0.35 + near * 0.65)})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        });

      const spots = pins.map((pin) => ({ pin, ...project(pin.x, pin.y, pin.z) }));
      ctx.beginPath();
      spots.forEach((s, i) => (i ? ctx.lineTo(s.x, s.y) : ctx.moveTo(s.x, s.y)));
      ctx.strokeStyle = "#ecd792";
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 7]);
      ctx.lineDashOffset = still ? 0 : -last / 60;
      ctx.stroke();
      ctx.setLineDash([]);

      const text = width < 480 ? 12 : 14;
      ctx.font = `600 ${text}px ${font}`;
      ctx.textBaseline = "middle";
      const taken: { l: number; r: number; t: number; b: number }[] = [];
      const pills = [...spots]
        .sort((a, b) => a.depth - b.depth)
        .map((spot) => {
          const w = ctx.measureText(spot.pin.name).width + 24;
          const h = text + 16;
          const l = Math.min(width - w - 2, Math.max(2, spot.x - w / 2));
          const t = spot.y - h - 14;
          const free = taken.every((b) => l > b.r + 4 || l + w < b.l - 4 || t > b.b + 4 || t + h < b.t - 4);
          if (free) taken.push({ l, r: l + w, t, b: t + h });
          spot.pin.alpha = still ? Number(free) : spot.pin.alpha + (Number(free) - spot.pin.alpha) * 0.14;
          return { ...spot, w, h, l, t };
        })
        .reverse();

      spots.forEach((s) => {
        ctx.beginPath();
        ctx.arc(s.x, s.y, 5, 0, Math.PI * 2);
        ctx.fillStyle = "#ecd792";
        ctx.fill();
        ctx.strokeStyle = "#0f0e0c";
        ctx.lineWidth = 2;
        ctx.stroke();
      });
      pills.forEach(({ pin, w, h, l, t, x, y }) => {
        ctx.globalAlpha = pin.alpha;
        ctx.beginPath();
        ctx.moveTo(x, t + h);
        ctx.lineTo(x, y - 6);
        ctx.strokeStyle = "rgba(236,215,146,0.7)";
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.beginPath();
        ctx.roundRect(l, t, w, h, h / 2);
        ctx.fillStyle = "rgba(38,35,28,0.94)";
        ctx.fill();
        ctx.fillStyle = "#fff";
        ctx.fillText(pin.name, l + 12, t + h / 2 + 1);
        ctx.globalAlpha = 1;
      });
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0);
      last = now;
      drag.speed *= 0.95;
      if (!drag.down && !still) angle += 0.16 * dt;
      angle += drag.speed;
      draw();
      frame = visible ? requestAnimationFrame(tick) : 0;
    };
    const start = () => {
      if (!frame && visible) frame = requestAnimationFrame(tick);
    };

    const resize = new ResizeObserver(() => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      width = canvas.clientWidth;
      size = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = size * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    });
    resize.observe(canvas);
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    seen.observe(canvas);

    const down = (e: PointerEvent) => {
      drag.down = true;
      drag.x = e.clientX;
      drag.speed = 0;
      canvas.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!drag.down) return;
      drag.speed = (e.clientX - drag.x) * 0.0025;
      drag.x = e.clientX;
    };
    const up = () => {
      drag.down = false;
    };
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      seen.disconnect();
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      role="img"
      aria-label={`Relevo do Vale do Paraíba com ${cities.map((c) => c.name).join(", ")}`}
      className="block h-[92vw] max-h-[640px] w-full cursor-grab touch-pan-y active:cursor-grabbing lg:h-[600px]"
    />
  );
};

export default ValleyMap;
