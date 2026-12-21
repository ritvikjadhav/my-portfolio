"use client";

import { useEffect, useRef, type ReactNode } from "react";

type Dot = { x: number; y: number; hx: number; hy: number; vx: number; vy: number; phase: number };
type Meteor = { x: number; y: number; vx: number; vy: number };

/* timeline in seconds: warp, solid name (CSS), then the name turns into stars */
const WARP = 1.8;
const BURST = 3.2;

export default function GalaxyHero({ name, children }: { name: string; children: ReactNode }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const title = titleRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !title || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let dots: Dot[] = [];
    let meteors: Meteor[] = [];
    let width = 0;
    let height = 0;
    let nameY = 0;
    let frame = 0;
    let start = 0;
    let next = BURST + 1;

    const streaks = Array.from({ length: 220 }, () => ({
      angle: Math.random() * Math.PI * 2,
      offset: Math.random(),
    }));

    /* draws the name off screen and keeps a star for every few filled pixels */
    const build = () => {
      const ratio = Math.min(window.devicePixelRatio, 2);
      const box = canvas.getBoundingClientRect();
      const text = title.getBoundingClientRect();
      width = box.width;
      height = box.height;
      nameY = text.top - box.top + text.height / 2;
      canvas.width = width * ratio;
      canvas.height = height * ratio;

      const mask = document.createElement("canvas");
      mask.width = width;
      mask.height = height;
      const pen = mask.getContext("2d", { willReadFrequently: true })!;
      const style = getComputedStyle(title);
      pen.font = `${style.fontSize} ${style.fontFamily}`;
      pen.textAlign = "center";
      pen.textBaseline = "middle";
      pen.fillText(name, width / 2, nameY);

      const { data } = pen.getImageData(0, 0, mask.width, mask.height);
      const gap = width < 600 ? 3 : 4;
      dots = [];
      for (let y = 0; y < mask.height; y += gap) {
        for (let x = 0; x < mask.width; x += gap) {
          if (data[(y * mask.width + x) * 4 + 3] < 128) continue;
          const angle = Math.random() * Math.PI * 2;
          const far = Math.random() * width * 0.4;
          dots.push({
            x: width / 2 + Math.cos(angle) * far,
            y: nameY + Math.sin(angle) * far,
            hx: x,
            hy: y,
            vx: 0,
            vy: 0,
            phase: Math.random() * 7,
          });
        }
      }
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const line = (x1: number, y1: number, x2: number, y2: number, size: number) => {
      ctx.lineWidth = size;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    };

    const render = (now: number) => {
      start ||= now;
      const t = (now - start) / 1000;
      ctx.clearRect(0, 0, width, height);

      if (t < WARP) {
        const far = Math.hypot(width, height) / 2;
        ctx.strokeStyle = "#e9ddff";
        ctx.globalAlpha = Math.min(1, (WARP - t) * 2);
        for (const { angle, offset } of streaks) {
          const d = ((offset + t * 0.7) % 1) ** 2;
          const cos = Math.cos(angle);
          const sin = Math.sin(angle);
          const tail = d * far * 0.8;
          const head = d * far * (1 + d * 0.25);
          line(width / 2 + cos * tail, height / 2 + sin * tail, width / 2 + cos * head, height / 2 + sin * head, d * 2);
        }
      }

      if (t > BURST) {
        if (t > next) {
          const speed = Math.max(width * 0.014, 9);
          const dir = Math.random() < 0.5 ? 1 : -1;
          const x = width / 2 - dir * width * 0.6;
          meteors.push({ x, y: nameY - width * 0.6 * 0.25 + (Math.random() - 0.5) * 50, vx: dir * speed, vy: speed * 0.25 });
          next = t + 1.4 + Math.random() * 1.6;
        }

        ctx.fillStyle = "#e9ddff";
        for (const dot of dots) {
          for (const m of meteors) {
            const dx = dot.x - m.x;
            const dy = dot.y - m.y;
            if (dx * dx + dy * dy < 900) {
              dot.vx += dx * 0.12 + m.vx * 0.08;
              dot.vy += dy * 0.12;
            }
          }
          dot.vx = (dot.vx + (dot.hx - dot.x) * 0.02) * 0.86;
          dot.vy = (dot.vy + (dot.hy - dot.y) * 0.02) * 0.86;
          dot.x += dot.vx;
          dot.y += dot.vy;
          ctx.globalAlpha = 0.65 + 0.35 * Math.sin(t * 3 + dot.phase);
          ctx.fillRect(dot.x, dot.y, 2, 2);
        }

        ctx.globalAlpha = 1;
        for (const m of meteors) {
          m.x += m.vx;
          m.y += m.vy;
          const tail = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * 14, m.y - m.vy * 14);
          tail.addColorStop(0, "#fff");
          tail.addColorStop(1, "rgb(164 119 255 / 0)");
          ctx.strokeStyle = tail;
          line(m.x, m.y, m.x - m.vx * 14, m.y - m.vy * 14, 2.5);
        }
        meteors = meteors.filter((m) => m.x > -width * 0.3 && m.x < width * 1.3);
      }

      ctx.globalAlpha = 1;
      frame = requestAnimationFrame(render);
    };

    /* rebuild only on width changes, so the mobile URL bar cannot restart it */
    const sizing = new ResizeObserver(() => {
      if (canvas.clientWidth !== width) build();
    });
    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(render);
    });

    document.fonts.ready.then(() => {
      sizing.observe(canvas);
      visibility.observe(canvas);
    });

    return () => {
      cancelAnimationFrame(frame);
      sizing.disconnect();
      visibility.disconnect();
    };
  }, [name]);

  return (
    <section className="hero" id="home">
      <canvas ref={canvasRef} aria-hidden="true" />
      <span className="hero-moon" aria-hidden="true">☾</span>
      <h1 ref={titleRef} className="hero-name">{name}</h1>
      <div className="hero-body container">{children}</div>
    </section>
  );
}
