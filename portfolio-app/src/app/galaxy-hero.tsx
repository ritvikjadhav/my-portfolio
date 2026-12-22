"use client";

import { useEffect, useRef, type ReactNode } from "react";

type Star = { x: number; y: number; z: number; c: string };
type Dot = { x: number; y: number; hx: number; hy: number; vx: number; vy: number; s: number; c: number };
type Comet = { x: number; y: number; vx: number; vy: number; w: number };

/* seconds: one clock drives both the canvas and the CSS (via data-phase) */
const T = { flash: 1.5, logo: 1.9, gather: 3.3, live: 3.9 };
const INK = ["#fff6e6", "#ecd5ae", "#f2cbd8", "#c4a8ff"];
const rand = (a: number, b: number) => a + Math.random() * (b - a);
const pick = () => INK[Math.floor(Math.random() * INK.length)];

export default function GalaxyHero({ name, children }: { name: string; children: ReactNode }) {
  const rootRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const title = titleRef.current;
    const ctx = canvas?.getContext("2d");
    if (!root || !canvas || !title || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.dataset.phase = "static";
      return;
    }

    /* always open on the landing screen, even after a reload on #work */
    history.scrollRestoration = "manual";
    if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);
    window.scrollTo({ top: 0, behavior: "instant" });
    const fit = () => root.style.setProperty("--screen", `${window.innerHeight}px`);
    fit();

    let width = 0, height = 0, nameY = 0, frame = 0, start = 0, last = 0, nextComet = T.live + 1;
    let dots: Dot[] = [];
    let comets: Comet[] = [];
    const aim = { x: 0, y: 0 }, cam = { x: 0, y: 0 }, mouse = { x: -999, y: -999 };
    const stars: Star[] = Array.from({ length: window.innerWidth < 600 ? 320 : 700 }, () => ({
      x: rand(-1, 1), y: rand(-1, 1), z: rand(0.05, 1), c: pick(),
    }));

    const build = () => {
      const ratio = Math.min(window.devicePixelRatio, 2);
      const box = canvas.getBoundingClientRect();
      const text = title.getBoundingClientRect();
      width = Math.round(box.width);
      height = Math.round(box.height);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

      const mask = document.createElement("canvas");
      mask.width = width;
      mask.height = height;
      const pen = mask.getContext("2d", { willReadFrequently: true })!;
      const style = getComputedStyle(title);
      pen.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      pen.fontKerning = "none";
      pen.textAlign = "center";
      pen.textBaseline = "middle";
      nameY = text.top - box.top + text.height / 2;
      pen.fillText(name, width / 2, nameY);

      const { data } = pen.getImageData(0, 0, width, height);
      const gap = width < 600 ? 2 : 3;
      const settled = start > 0 && (performance.now() - start) / 1000 > T.live;
      dots = [];
      for (let y = 0; y < height; y += gap)
        for (let x = 0; x < width; x += gap) {
          if (data[(y * width + x) * 4 + 3] < 128) continue;
          dots.push({
            x: settled ? x : rand(0, width), y: settled ? y : rand(0, height),
            hx: x + rand(-0.6, 0.6), hy: y + rand(-0.6, 0.6),
            vx: 0, vy: 0, s: rand(0.8, 1.9), c: Math.floor(Math.random() * INK.length),
          });
        }
    };

    const stroke = (x1: number, y1: number, x2: number, y2: number, w: number) => {
      ctx.lineWidth = w;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    };

    /* shooting stars aimed straight through the name */
    const spawn = (): Comet => {
      const dir = Math.random() < 0.5 ? 1 : -1;
      const speed = rand(0.6, 0.9) * Math.max(width, 700); /* px per second */
      const slope = rand(-0.18, 0.18);
      return {
        x: width / 2 - dir * width * 0.6,
        y: nameY + rand(-40, 40) - slope * width * 0.6,
        vx: dir * speed, vy: speed * slope, w: rand(1.6, 2.8),
      };
    };

    const render = (now: number) => {
      start ||= now;
      const t = (now - start) / 1000;
      const dt = Math.min((now - (last || now)) / 1000, 1 / 30);
      last = now;

      const phase = t < T.flash ? "warp" : t < T.logo ? "flash" : t < T.gather ? "logo" : t < T.live ? "gather" : "live";
      if (root.dataset.phase !== phase) root.dataset.phase = phase;

      cam.x += (aim.x - cam.x) * Math.min(1, dt * 4);
      cam.y += (aim.y - cam.y) * Math.min(1, dt * 4);
      root.style.setProperty("--mx", cam.x.toFixed(3));
      root.style.setProperty("--my", cam.y.toFixed(3));
      ctx.clearRect(0, 0, width, height);
      ctx.lineCap = "round";

      /* 3D starfield: fast warp that eases into a slow outward drift */
      /* full warp until the name is revealed, then ease into a drift */
      const ease = Math.min(1, Math.max(0, (t - 3) / 1.2));
      const speed = 0.03 + 1.5 * (1 - ease * ease * (3 - 2 * ease));
      const focal = Math.max(width, height) * 0.28;
      for (const s of stars) {
        s.z -= speed * dt;
        const depth = 1 - s.z;
        const cx = width / 2 - cam.x * depth * 60;
        const cy = height / 2 - cam.y * depth * 60;
        const x = cx + (s.x / s.z) * focal;
        const y = cy + (s.y / s.z) * focal;
        if (s.z < 0.05 || x < 0 || x > width || y < 0 || y > height) {
          s.x = rand(-1, 1); s.y = rand(-1, 1); s.z = 1;
          continue;
        }
        const tail = s.z + speed * 0.09;
        ctx.globalAlpha = Math.min(1, depth * 1.4);
        ctx.strokeStyle = s.c;
        stroke(cx + (s.x / tail) * focal, cy + (s.y / tail) * focal, x + 0.1, y, 0.4 + depth * 1.6);
      }

      if (t > T.gather) {
        const step = dt * 60; /* same motion at 60Hz and 120Hz */
        const damp = 0.85 ** step;
        for (const d of dots) {
          const mx = d.x - mouse.x, my = d.y - mouse.y, m2 = mx * mx + my * my;
          /* cursor / finger: scatter the particles */
          if (m2 < 4900) {
            const force = (1 - Math.sqrt(m2) / 70) * 0.14 * step;
            d.vx += mx * force;
            d.vy += my * force;
          }
          /* shooting star: break the letters apart, the spring rebuilds them */
          for (const c of comets) {
            const dx = d.x - c.x, dy = d.y - c.y;
            if (dx * dx + dy * dy < 900) {
              d.vx += (dx * 0.12 + (c.vx / 60) * 0.08) * step;
              d.vy += dy * 0.12 * step;
            }
          }
          d.vx = (d.vx + (d.hx - d.x) * 0.018 * step) * damp;
          d.vy = (d.vy + (d.hy - d.y) * 0.018 * step) * damp;
          d.x += d.vx * step;
          d.y += d.vy * step;
        }
        ctx.globalAlpha = Math.min(1, (t - T.gather) * 2);
        INK.forEach((ink, i) => {
          ctx.fillStyle = ink;
          for (const d of dots) if (d.c === i) ctx.fillRect(d.x, d.y, d.s, d.s);
        });
      }

      if (t > nextComet) {
        comets.push(spawn());
        nextComet = t + rand(4.5, 7);
      }
      ctx.globalAlpha = 1;
      for (const c of comets) {
        c.x += c.vx * dt;
        c.y += c.vy * dt;
        const tx = c.x - c.vx * 0.22, ty = c.y - c.vy * 0.22;
        const glow = ctx.createLinearGradient(c.x, c.y, tx, ty);
        glow.addColorStop(0, "#fff6e6");
        glow.addColorStop(1, "rgb(196 168 255 / 0)");
        ctx.strokeStyle = glow;
        stroke(c.x, c.y, tx, ty, c.w);
      }
      comets = comets.filter((c) => c.x > -200 && c.x < width + 200);

      if (mouse.x > 0 && phase === "live") {
        ctx.strokeStyle = "rgb(236 213 174 / 0.7)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 14, 0, Math.PI * 2);
        ctx.stroke();
      }
      frame = requestAnimationFrame(render);
    };

    const onMove = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      mouse.x = e.clientX - box.left;
      mouse.y = e.clientY - box.top;
      aim.x = (e.clientX / window.innerWidth) * 2 - 1;
      aim.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const onLeave = () => { mouse.x = mouse.y = -999; aim.x = aim.y = 0; };
    const onTouchEnd = (e: PointerEvent) => { if (e.pointerType !== "mouse") onLeave(); };
    /* phone tilt, where the browser allows it without a prompt */
    const onTilt = (e: DeviceOrientationEvent) => {
      if (e.gamma === null || e.beta === null) return;
      aim.x = Math.max(-1, Math.min(1, e.gamma / 25));
      aim.y = Math.max(-1, Math.min(1, (e.beta - 45) / 25));
    };

    const sizing = new ResizeObserver(() => {
      if (canvas.clientWidth !== width || Math.abs(canvas.clientHeight - height) > 120) build();
    });
    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(render);
    });
    let alive = true;
    document.fonts.ready.then(() => {
      if (!alive) return;
      build();
      sizing.observe(canvas);
      visibility.observe(canvas);
    });

    window.addEventListener("resize", fit);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerdown", onMove);
    window.addEventListener("pointerup", onTouchEnd);
    window.addEventListener("pointercancel", onTouchEnd);
    window.addEventListener("deviceorientation", onTilt);
    document.documentElement.addEventListener("mouseleave", onLeave);

    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      sizing.disconnect();
      visibility.disconnect();
      window.removeEventListener("resize", fit);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onMove);
      window.removeEventListener("pointerup", onTouchEnd);
      window.removeEventListener("pointercancel", onTouchEnd);
      window.removeEventListener("deviceorientation", onTilt);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, [name]);

  return (
    <section ref={rootRef} className="hero" id="home" data-phase="warp">
      <div className="nebula" aria-hidden="true" />
      <div className="flash" aria-hidden="true" />
      <canvas ref={canvasRef} aria-hidden="true" />
      <p className="hero-tagline">{"<UIDeveloper />"}</p>
      <p className="build" aria-hidden="true" />
      <span className="hero-moon" aria-hidden="true">☾</span>
      <h1 ref={titleRef} className="hero-name" aria-label={name}>
        {[...name].map((letter, i) => (
          <span key={i} aria-hidden="true" style={{ transitionDelay: `${i * 90}ms` }}>{letter}</span>
        ))}
      </h1>
      <div className="hero-body container">{children}</div>
    </section>
  );
}
