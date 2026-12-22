"use client";

import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from "react";
import GalaxyHero from "./galaxy-hero";

/* ================================================================
   Content
   ================================================================ */

const profile = {
  initials: "RS",
  firstName: "Ritvik",
  email: "webriitviik@gmail.com",
  resume: "/resume.pdf",
  portrait: "/profile.png",
};

const socials = [
  { label: "GITHUB", href: "https://github.com/ritvikjadhav" },
  { label: "LINKEDIN", href: "https://www.linkedin.com/in/ritvikjadhav" },
  { label: "EMAIL", href: `mailto:${profile.email}` },
];

const nav = ["about", "experience", "work", "skills"];

const hero = {
  name: "RITVIK",
  description:
    "I build modern, responsive web experiences with a focus on thoughtful design, clean code and functionality.",
};

const about = {
  title: "Turning ideas into",
  accent: "digital experiences.",
  facts: [
    { label: "Looking for", value: "Internships and junior developer roles" },
    { label: "Live work", value: "VelType and Bizvero" },
    { label: "Focus", value: "Frontend, with Supabase on the backend" },
  ],
};

const experience = [
  {
    company: "Rainbow Media Tech",
    type: "INTERNSHIP",
    role: "SEO · Frontend Development · Backend System Design",
    description:
      "Worked on website optimisation, frontend development and backend system design.",
  },
];

const projects = [
  {
    name: "VelType",
    category: "Typing Platform",
    description:
      "An interactive typing platform with structured lessons and WPM tests to improve speed and accuracy.",
    stack: ["HTML", "CSS", "JavaScript"],
    image: "/veltype.png",
    live: "https://veltype.vercel.app",
    repo: "",
  },
  {
    name: "Bizvero",
    category: "Digital Business Platform",
    description:
      "Helps small businesses build digital catalogues and storefronts to sell online.",
    stack: ["HTML", "CSS", "JavaScript", "Supabase"],
    image: "/bizvero.png",
    live: "https://bizvero.vercel.app",
    repo: "",
  },
];

const education = {
  year: 2027,
  degree: "Bachelor of Science",
  field: "Information Technology (B.Sc.IT)",
  institution: "Abhinav College of Arts, Commerce & Science",
  university: "Mumbai University",
};

const capabilities = [
  {
    title: "Frontend",
    text: "Responsive, interactive interfaces built from design ideas.",
    proof: "Used in VelType and Bizvero",
  },
  {
    title: "Backend Integration",
    text: "Connecting applications with databases and backend services.",
    proof: "Supabase in Bizvero",
  },
  {
    title: "Deployment",
    text: "Testing, shipping and maintaining projects online.",
    proof: "Both projects live on Vercel",
  },
];

const technologies = ["HTML5", "CSS3", "JavaScript", "Supabase", "Git & GitHub", "Next.js"];

const steps = [
  { title: "IDEA", text: "Understand the purpose and define what needs to be built." },
  { title: "PLAN", text: "Structure the layout, features and user experience." },
  { title: "DEVELOP", text: "Build with clean, organised and maintainable code." },
  { title: "TEST", text: "Check functionality, responsiveness and performance." },
  { title: "DEPLOY", text: "Launch the project and make it available online." },
];

const contact = {
  eyebrow: "HAVE AN IDEA?",
  title: "Let's build",
  accent: "something meaningful.",
  text: "I'm open to internships, junior roles and collaborations.",
};

/* ================================================================
   Utilities
   ================================================================ */

const pad = (value: number) => String(value).padStart(2, "0");

const clamp = (value: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, value));

const lerp = (from: number, to: number, t: number) => from + (to - from) * t;

/** Smooth 0 → 1 progress of `value` between `start` and `end`. */
const ramp = (value: number, start: number, end: number) => {
  const t = clamp((value - start) / (end - start));
  return t * t * (3 - 2 * t);
};

const subscribeNever = () => () => {};

/** Current year, read in the browser only so prerendering stays static. */
function useCurrentYear() {
  return useSyncExternalStore(
    subscribeNever,
    () => new Date().getFullYear(),
    () => null
  );
}

/* ================================================================
   Tilt: pointer, touch or gyroscope → spring-smoothed --x / --y (-1 → 1)
   ================================================================ */

type Tilt = { x: number; y: number };

type IOSOrientation = typeof DeviceOrientationEvent & {
  requestPermission?: () => Promise<"granted" | "denied">;
};

const OMEGA = 14; /* spring stiffness: higher = snappier, always critically damped */
const GYRO_RANGE = 12; /* degrees of phone tilt that reach ~76% deflection */
const GYRO_DEADZONE = 0.25; /* degrees of sensor noise to ignore */

/** Shortest signed difference of an angle, in degrees. */
const wrap = (deg: number) => ((deg + 540) % 360) - 180;

/** Maps device beta / gamma onto screen x / y, however the phone is held. */
const toScreen = (beta: number, gamma: number): [number, number] => {
  switch (screen.orientation?.angle ?? 0) {
    case 90:
      return [beta, -gamma];
    case 180:
      return [-gamma, -beta];
    case 270:
      return [-beta, gamma];
    default:
      return [gamma, beta];
  }
};

/**
 * Writes a smoothed tilt to `--x` / `--y` on the element and returns the
 * live values for canvas code. A critically damped spring keeps velocity
 * continuous, so pointer, touch and gyro all glide with no jitter.
 */
function useTilt(ref: RefObject<HTMLElement | null>) {
  const state = useRef<Tilt>({ x: 0, y: 0 });

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const now = state.current;
    const aim: Tilt = { x: 0, y: 0 };
    const velocity: Tilt = { x: 0, y: 0 };
    let frame = 0;
    let last = 0;

    let visible = true;

    const tick = (time: number) => {
      if (!visible) {
        frame = 0;
        return;
      }

      const dt = Math.min((time - last) / 1000, 1 / 30);
      last = time;

      for (const axis of ["x", "y"] as const) {
        velocity[axis] += ((aim[axis] - now[axis]) * OMEGA ** 2 - velocity[axis] * 2 * OMEGA) * dt;
        now[axis] += velocity[axis] * dt;
        element.style.setProperty(`--${axis}`, now[axis].toFixed(3));
      }

      const moving =
        Math.abs(aim.x - now.x) + Math.abs(aim.y - now.y) + Math.abs(velocity.x) + Math.abs(velocity.y);
      frame = moving < 0.002 ? 0 : requestAnimationFrame(tick);
    };

    /* the loop sleeps once settled or off-screen, and wakes on input */
    const wake = () => {
      if (frame || !visible) return;

      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const aimAt = (x: number, y: number) => {
      aim.x = clamp(x, -1, 1);
      aim.y = clamp(y, -1, 1);
      wake();
    };

    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      wake();
    });
    watcher.observe(element);

    /* --- gyroscope ---------------------------------------------------- */
    /* The centre follows the phone slowly, so any resting posture becomes
       neutral. Input is dead-zoned, soft-limited with tanh and low-passed. */
    const center: Tilt = { x: 0, y: 0 };
    const input: Tilt = { x: 0, y: 0 };
    let primed = false;
    let gyro = false;

    const onOrientation = ({ beta, gamma }: DeviceOrientationEvent) => {
      if (beta === null || gamma === null) return;

      const [x, y] = toScreen(beta, gamma);
      if (!primed) {
        center.x = x;
        center.y = y;
        primed = true;
      }
      gyro = true;

      for (const [axis, value] of [["x", x], ["y", y]] as const) {
        center[axis] += wrap(value - center[axis]) * 0.003;
        const delta = wrap(value - center[axis]);
        const live = Math.sign(delta) * Math.max(Math.abs(delta) - GYRO_DEADZONE, 0);
        input[axis] = lerp(input[axis], Math.tanh(live / GYRO_RANGE), 0.55);
      }

      aimAt(input.x, input.y);
    };

    const recenter = () => {
      primed = false;
    };

    const motion = window.DeviceOrientationEvent as IOSOrientation | undefined;
    const listen = () => window.addEventListener("deviceorientation", onOrientation);

    /* iOS only delivers gyroscope data after a permission tap. */
    const unlock = () =>
      motion
        ?.requestPermission?.()
        .then((state) => state === "granted" && listen())
        .catch(() => {});

    if (motion?.requestPermission) window.addEventListener("click", unlock, { once: true });
    else if (motion) listen();

    screen.orientation?.addEventListener("change", recenter);

    /* --- pointer and touch ---------------------------------------------- */
    const onPointer = (event: PointerEvent) => {
      if (gyro && event.pointerType !== "mouse") return;
      aimAt(
        (event.clientX / window.innerWidth) * 2 - 1,
        (event.clientY / window.innerHeight) * 2 - 1
      );
    };

    const onRelease = (event: PointerEvent) => {
      if (!gyro && event.pointerType !== "mouse") aimAt(0, 0);
    };

    window.addEventListener("pointermove", onPointer);
    window.addEventListener("pointerup", onRelease);
    window.addEventListener("pointercancel", onRelease);

    return () => {
      cancelAnimationFrame(frame);
      watcher.disconnect();
      window.removeEventListener("click", unlock);
      window.removeEventListener("deviceorientation", onOrientation);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerup", onRelease);
      window.removeEventListener("pointercancel", onRelease);
      screen.orientation?.removeEventListener("change", recenter);
    };
  }, [ref]);

  return state;
}

/* ================================================================
   Planet scene: real 3D maths on a 2D canvas, no 3D library.
   A lit dot-globe with a graticule, three gimbal rings carrying tech
   chips, and a Kepler debris belt (inner specks orbit faster). The whole
   rig turns with the tilt and is depth-sorted, so rings, chips and
   debris pass in front of and behind the planet. Scrolling flies the
   camera in until the planet's horizon becomes the page.
   ================================================================ */

type Vec = { x: number; y: number; z: number };
type Mat = number[]; /* 3×3, row-major */
type Dot = Vec & { land: boolean };
type Star = Vec & { phase: number };
type Speck = { angle: number; radius: number; lift: number; size: number };
type Scene = { dots: Dot[]; stars: Star[]; belt: Speck[] };
type Theme = { accent: string; soft: string; base: string; warm: string; font: string };

type Frame = {
  width: number;
  height: number;
  time: number;
  progress: number;
  tilt: Tilt;
};

const rotX = (a: number): Mat => [1, 0, 0, 0, Math.cos(a), -Math.sin(a), 0, Math.sin(a), Math.cos(a)];
const rotY = (a: number): Mat => [Math.cos(a), 0, Math.sin(a), 0, 1, 0, -Math.sin(a), 0, Math.cos(a)];
const rotZ = (a: number): Mat => [Math.cos(a), -Math.sin(a), 0, Math.sin(a), Math.cos(a), 0, 0, 0, 1];

/** a × b: applies `b` first, then `a`. */
const mul = (a: Mat, b: Mat): Mat =>
  a.map((_, i) => {
    const row = i - (i % 3);
    const col = i % 3;
    return a[row] * b[col] + a[row + 1] * b[col + 3] + a[row + 2] * b[col + 6];
  });

const apply = (m: Mat, x: number, y: number, z: number): Vec => ({
  x: m[0] * x + m[1] * y + m[2] * z,
  y: m[3] * x + m[4] * y + m[5] * z,
  z: m[6] * x + m[7] * y + m[8] * z,
});

const TAU = Math.PI * 2;
const CAMERA = 7; /* distance in planet radii, higher = flatter perspective */
const LIGHT: Vec = { x: -0.5, y: -0.55, z: 0.67 };
const AXIAL_TILT = -0.3;
const SEGMENTS = 96;
const BELT_TILT = mul(rotZ(-0.35), rotX(0.5));

/* tilt = [around x, around z]; a negative speed turns the other way */
const orbits = [
  { radius: 1.55, tilt: [0.28, 0.18], speed: 0.22, tiles: ["HTML5", "CSS3", "JS", "TS", "Next.js"] },
  { radius: 1.95, tilt: [1.0, -0.55], speed: -0.15, tiles: ["Supabase", "Git", "GitHub"] },
  { radius: 2.4, tilt: [0.62, 0.95], speed: 0.1, tiles: ["</>", "API", "AI"] },
];

/** Evenly spreads points over a unit sphere (Fibonacci lattice). */
const createDots = (count: number): Dot[] =>
  Array.from({ length: count }, (_, i) => {
    const y = 1 - (2 * (i + 0.5)) / count;
    const ring = Math.sqrt(1 - y * y);
    const angle = i * Math.PI * (3 - Math.sqrt(5));
    const x = Math.cos(angle) * ring;
    const z = Math.sin(angle) * ring;

    return { x, y, z, land: Math.sin(x * 4 + y * 2) + Math.sin(y * 5 - z * 3) > 0.35 };
  });

const createStars = (count: number): Star[] =>
  Array.from({ length: count }, () => {
    const y = Math.random() * 2 - 1;
    const ring = Math.sqrt(1 - y * y);
    const angle = Math.random() * TAU;

    return { x: Math.cos(angle) * ring, y, z: Math.sin(angle) * ring, phase: Math.random() * TAU };
  });

const createBelt = (count: number): Speck[] =>
  Array.from({ length: count }, () => ({
    angle: Math.random() * TAU,
    radius: 2.75 + Math.random() * 0.65,
    lift: (Math.random() - 0.5) * 0.14,
    size: 0.6 + Math.random() * 1.1,
  }));

const paint = (rgb: string, alpha: number) => `rgb(${rgb} / ${alpha})`;

function drawScene(
  ctx: CanvasRenderingContext2D,
  { dots, stars, belt }: Scene,
  theme: Theme,
  { width, height, time, progress, tilt }: Frame
) {
  const enter = ramp(progress, 0, 0.25);
  const zoom = ramp(progress, 0.55, 0.8);
  const landing = ramp(progress, 0.78, 1);
  const orbitAlpha = enter * (1 - ramp(progress, 0.64, 0.8));
  const burst = lerp(1, 2.2, zoom);

  const base = Math.min(width * 0.17, height * 0.19) * lerp(0.6, 1, enter) * lerp(1, 1.8, zoom);
  const radius = lerp(base, Math.max(width, height) * 1.1, landing);
  const cx = width / 2;
  const cy = lerp(height * 0.56, height * 0.38 + radius, landing);
  const edge = (radius * CAMERA) / Math.sqrt(CAMERA * CAMERA - 1); /* silhouette under perspective */

  /* Camera rig: tilt turns the whole system, a slow sway keeps it alive,
     and the (1 - enter) term spins it into place on arrival. */
  const yaw = -0.35 + tilt.x * 0.55 + Math.sin(time * 0.25) * 0.05 + (1 - enter) * 1.4;
  const rig = mul(rotX(-0.3 - tilt.y * 0.35), rotY(yaw));

  const project = ({ x, y, z }: Vec) => {
    const scale = CAMERA / (CAMERA - z);
    return { x: cx + x * scale * radius, y: cy + y * scale * radius, scale };
  };

  const disc = () => {
    ctx.beginPath();
    ctx.arc(cx, cy, edge, 0, TAU);
  };

  /* --- orbit rings, comets and chips ------------------------------- */

  const rings = orbits.map((orbit, index) => {
    const matrix = mul(rig, mul(rotZ(orbit.tilt[1]), rotX(orbit.tilt[0])));
    const size = orbit.radius * burst;
    const point = (angle: number) => apply(matrix, Math.cos(angle) * size, 0, Math.sin(angle) * size);

    /* One polyline split into the half in front of the planet and the half behind. */
    const trace = (from: number, to: number, steps: number) => {
      const path = { front: new Path2D(), back: new Path2D() };
      let a = point(from);
      let pa = project(a);

      for (let i = 1; i <= steps; i++) {
        const b = point(lerp(from, to, i / steps));
        const pb = project(b);
        const side = a.z + b.z >= 0 ? path.front : path.back;

        side.moveTo(pa.x, pa.y);
        side.lineTo(pb.x, pb.y);
        a = b;
        pa = pb;
      }

      return path;
    };

    const head = time * orbit.speed * 2.4;

    return {
      orbit,
      index,
      point,
      ring: trace(0, TAU, SEGMENTS),
      comet: trace(head - Math.sign(orbit.speed) * 0.5, head, 10),
    };
  });

  const chips = rings.flatMap(({ orbit, index, point }) =>
    orbit.tiles.map((label, i) => {
      const v = point((i / orbit.tiles.length) * TAU + time * orbit.speed + index);
      return { label, z: v.z, ...project(v) };
    })
  );

  const drawRings = (front: boolean) => {
    const side = front ? "front" : "back";
    const dim = front ? 1 : 0.4;

    const line = (path: Path2D, lineWidth: number, alpha: number, rgb: string) => {
      ctx.lineWidth = lineWidth;
      ctx.strokeStyle = paint(rgb, alpha * orbitAlpha);
      ctx.stroke(path);
    };

    rings.forEach(({ ring, comet, index }) => {
      const rgb = index % 2 ? theme.soft : theme.warm;
      line(ring[side], 9, 0.05 * dim, rgb);
      line(ring[side], 3.5, 0.12 * dim, rgb);
      line(ring[side], 1, 0.6 * dim, rgb);
      line(comet[side], 8, 0.2 * dim, theme.warm);
      line(comet[side], 2.5, 0.95 * dim, theme.warm);
    });
  };

  const beltMatrix = mul(rig, BELT_TILT);
  const grain = clamp(base / 100, 0.6, 1.5);

  const drawBelt = (front: boolean) => {
    ctx.fillStyle = paint(theme.soft, 1);

    belt.forEach(({ angle, radius: r, lift, size }, i) => {
      ctx.fillStyle = paint(i % 3 ? theme.soft : theme.warm, 1);
      const a = angle + (time * 0.3) / r ** 1.5;
      const p = apply(beltMatrix, Math.cos(a) * r * burst, lift * burst, Math.sin(a) * r * burst);
      if (p.z >= 0 !== front) return;

      const { x, y, scale } = project(p);
      const s = size * scale * grain;

      ctx.globalAlpha = lerp(0.12, 0.8, clamp(p.z / 4 + 0.5)) * orbitAlpha;
      ctx.fillRect(x - s / 2, y - s / 2, s, s);
    });

    ctx.globalAlpha = 1;
  };

  const drawChips = (front: boolean) => {
    const font = clamp(base / 9, 10, 14);

    chips
      .filter(({ z }) => z >= 0 === front)
      .sort((a, b) => a.z - b.z)
      .forEach(({ label, z, x, y, scale }) => {
        const order = chips.findIndex((chip) => chip.label === label);
        const pop = ramp(progress, 0.08 + order * 0.015, 0.2 + order * 0.015);
        if (pop === 0) return;
        const size = font * scale * lerp(0.4, 1, pop);
        ctx.font = `600 ${size}px ${theme.font}`;
        const w = ctx.measureText(label).width + size * 1.8;
        const h = size * 2.6;

        ctx.globalAlpha = lerp(0.3, 1, clamp(z / 5 + 0.5)) * orbitAlpha;
        ctx.beginPath();
        ctx.roundRect(x - w / 2, y - h / 2, w, h, size * 0.8);
        ctx.fillStyle = paint(theme.base, 0.82);
        ctx.fill();
        const glass = ctx.createLinearGradient(x - w / 2, y - h / 2, x + w / 2, y + h / 2);
        glass.addColorStop(0, paint(theme.warm, 0.3));
        glass.addColorStop(1, paint(theme.accent, 0.3));
        ctx.fillStyle = glass;
        ctx.shadowColor = paint(theme.accent, 0.8);
        ctx.shadowBlur = front ? 18 : 0;
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.lineWidth = 1;
        ctx.strokeStyle = paint(theme.warm, 0.7);
        ctx.stroke();

        ctx.fillStyle = "#fff6e6";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(label, x, y + 1);
      });

    ctx.globalAlpha = 1;
  };

  const drawMoon = (front: boolean) => {
    const a = time * 0.35;
    const v = apply(rig, Math.cos(a) * 2.1 * burst, Math.sin(a) * 0.7, Math.sin(a) * 2.1 * burst);
    if (v.z >= 0 !== front) return;

    const { x, y, scale } = project(v);
    const r = base * 0.11 * scale;
    const shade = ctx.createRadialGradient(x - r * 0.4, y - r * 0.4, 0, x, y, r);
    shade.addColorStop(0, "#fff6e6");
    shade.addColorStop(0.6, paint(theme.warm, 1));
    shade.addColorStop(1, "#4a3670");

    ctx.globalAlpha = orbitAlpha;
    ctx.fillStyle = shade;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.fill();
    ctx.globalAlpha = 1;
  };

  /* everything that orbits, drawn for one side of the planet */
  const drawOrbitals = (front: boolean) => {
    if (orbitAlpha < 0.01) return;

    drawRings(front);
    drawBelt(front);
    drawMoon(front);
    drawChips(front);
  };

  /* --- background stars -------------------------------------------- */

  const drawStars = () => {
    const drift = mul(rotX(-tilt.y * 0.1), rotY(tilt.x * 0.1 + time * 0.01));
    const span = Math.max(width, height) * 0.6;

    ctx.fillStyle = paint(theme.soft, 1);

    stars.forEach(({ x, y, z, phase }) => {
      const p = apply(drift, x, y, z);
      const size = 0.8 + (p.z + 1) * 0.6;

      ctx.globalAlpha = (0.15 + 0.5 * Math.abs(Math.sin(time * 0.8 + phase))) * enter * (1 - landing);
      ctx.fillRect(width / 2 + p.x * span, height / 2 + p.y * span, size, size);
    });

    ctx.globalAlpha = 1;
  };

  /* --- the planet: glow, lit body, graticule, dots, atmosphere ------- */

  const drawPlanet = () => {
    const glow = ctx.createRadialGradient(cx, cy, edge * 0.9, cx, cy, edge * 1.6);
    glow.addColorStop(0, paint(theme.accent, 0.32 * enter));
    glow.addColorStop(1, paint(theme.accent, 0));
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, height);

    disc();
    ctx.fillStyle = paint(theme.base, 1);
    ctx.fill();

    const lit = ctx.createRadialGradient(
      cx + LIGHT.x * edge * 0.55,
      cy + LIGHT.y * edge * 0.55,
      edge * 0.05,
      cx,
      cy,
      edge
    );
    lit.addColorStop(0, paint(theme.warm, 0.65 * enter));
    lit.addColorStop(0.5, paint(theme.accent, 0.3 * enter));
    lit.addColorStop(1, paint(theme.accent, 0));
    ctx.fillStyle = lit;
    ctx.fill();

    /* spin first, then axial tilt, then the camera rig */
    const m = mul(rig, mul(rotZ(AXIAL_TILT), rotY(time * 0.12)));
    const unit = Math.sqrt(radius) * 0.15;
    const fade = enter * (1 - landing);

    /* graticule: latitude and longitude lines that turn with the surface */
    const grid = new Path2D();
    const line = (at: (t: number) => Vec) => {
      let pen = false;

      for (let i = 0; i <= 64; i++) {
        const { x, y, z } = at((i / 64) * TAU);
        const p = apply(m, x, y, z);

        if (p.z < 1 / CAMERA) {
          pen = false;
          continue;
        }

        const q = project(p);
        if (pen) grid.lineTo(q.x, q.y);
        else grid.moveTo(q.x, q.y);
        pen = true;
      }
    };

    for (let i = -2; i <= 2; i++) {
      const lat = (i * Math.PI) / 6;
      line((t) => ({ x: Math.cos(t) * Math.cos(lat), y: Math.sin(lat), z: Math.sin(t) * Math.cos(lat) }));
    }

    for (let i = 0; i < 6; i++) {
      const lon = (i * Math.PI) / 6;
      line((t) => ({ x: Math.cos(t) * Math.cos(lon), y: Math.sin(t), z: Math.cos(t) * Math.sin(lon) }));
    }

    ctx.lineWidth = 1;
    ctx.strokeStyle = paint(theme.soft, 0.14 * fade);
    ctx.stroke(grid);

    ctx.fillStyle = paint(theme.soft, 1);

    dots.forEach(({ x, y, z, land }) => {
      const pz = m[6] * x + m[7] * y + m[8] * z;
      if (pz < 1 / CAMERA) return; /* hidden behind the limb */

      const px = m[0] * x + m[1] * y + m[2] * z;
      const py = m[3] * x + m[4] * y + m[5] * z;
      const light = clamp(px * LIGHT.x + py * LIGHT.y + pz * LIGHT.z);
      const scale = CAMERA / (CAMERA - pz);
      const size = (land ? 2 : 1) * unit * scale;

      ctx.fillStyle = paint(land ? theme.warm : theme.soft, 1);
      ctx.globalAlpha = (land ? 0.22 + light * 0.78 : 0.06 + light * 0.36) * fade;
      ctx.fillRect(cx + px * scale * radius - size / 2, cy + py * scale * radius - size / 2, size, size);
    });

    ctx.globalAlpha = 1;

    const rim = ctx.createRadialGradient(cx, cy, edge * 0.8, cx, cy, edge);
    rim.addColorStop(0, paint(theme.accent, 0));
    rim.addColorStop(1, paint(theme.warm, 0.45 * enter));

    disc();
    ctx.fillStyle = rim;
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = paint(theme.warm, 0.8 * enter);
    ctx.stroke();
  };

  ctx.clearRect(0, 0, width, height);
  ctx.lineCap = "round";

  drawStars();
  drawOrbitals(false);
  drawPlanet();
  drawOrbitals(true);
}

function usePlanetScene(
  sectionRef: RefObject<HTMLElement | null>,
  canvasRef: RefObject<HTMLCanvasElement | null>
) {
  const tilt = useTilt(sectionRef);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!section || !canvas || !ctx) return;

    const styles = getComputedStyle(document.body);
    const read = (name: string) => styles.getPropertyValue(name).trim();
    const theme: Theme = {
      accent: read("--accent"),
      soft: read("--accent-soft"),
      base: read("--base"),
      warm: "236 213 174", /* beige */
      font: read("--font-display"),
    };

    const compact = window.innerWidth < 600;
    const scene: Scene = {
      dots: createDots(compact ? 1100 : 2400),
      stars: createStars(compact ? 80 : 160),
      belt: createBelt(compact ? 450 : 1000),
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio, 2);
      canvas.width = canvas.clientWidth * ratio;
      canvas.height = canvas.clientHeight * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    let frameId = 0;

    const render = (now: number) => {
      const { top, height } = section.getBoundingClientRect();
      /* starts while the section rises into view, so no empty scroll comes first */
      const lead = canvas.clientHeight * 0.6;
      const progress = clamp((lead - top) / (lead + height - canvas.clientHeight));

      section.style.setProperty(
        "--title",
        String(ramp(progress, 0.2, 0.35) * (1 - ramp(progress, 0.6, 0.75)))
      );

      drawScene(ctx, scene, theme, {
        width: canvas.clientWidth,
        height: canvas.clientHeight,
        time: now / 1000,
        progress,
        tilt: tilt.current,
      });

      frameId = requestAnimationFrame(render);
    };

    /* only animate while the section is on screen */
    const visibility = new IntersectionObserver((entries) => {
      cancelAnimationFrame(frameId);
      if (entries.at(-1)?.isIntersecting) frameId = requestAnimationFrame(render);
    });
    const sizing = new ResizeObserver(resize);

    resize();
    visibility.observe(section);
    sizing.observe(canvas);

    return () => {
      cancelAnimationFrame(frameId);
      visibility.disconnect();
      sizing.disconnect();
    };
  }, [sectionRef, canvasRef, tilt]);
}

/* ================================================================
   Components
   ================================================================ */

function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        element.dataset.visible = "true";
        observer.disconnect();
      },
      { threshold: 0.12 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  return (
    <header className="navbar">
      <a href="#home" className="logo" onClick={close}>
        {profile.initials}
      </a>

      <nav id="menu" className="nav-links" data-open={isOpen}>
        {nav.map((id) => (
          <a key={id} href={`#${id}`} className="nav-link" onClick={close}>
            {id}
          </a>
        ))}

        <a href="#contact" className="button button-primary" onClick={close}>
          LET&apos;S TALK ↗
        </a>
      </nav>

      <button
        type="button"
        className="menu-toggle"
        onClick={() => setIsOpen((open) => !open)}
        aria-label="Toggle navigation"
        aria-expanded={isOpen}
        aria-controls="menu"
      >
        <span />
        <span />
      </button>
    </header>
  );
}

/* Black hole lens: photo in the middle, accretion disk around it. */
function Portrait() {
  const ref = useRef<HTMLDivElement>(null);
  useTilt(ref);

  return (
    <div ref={ref} className="portrait">
      <span className="disk disk-back" aria-hidden="true" />

      <div className="portrait-frame">
        <Image
          src={profile.portrait}
          alt={`Portrait of ${profile.firstName}`}
          fill
          priority
          sizes="(max-width: 900px) 62vw, 370px"
          className="cover"
        />
      </div>

      <span className="disk disk-front" aria-hidden="true" />
    </div>
  );
}

function SocialLinks() {
  return (
    <>
      {socials.map(({ label, href }) => (
        <a key={label} href={href} target="_blank" rel="noreferrer">
          {label} ↗
        </a>
      ))}
    </>
  );
}

function ExternalButton({
  href,
  className,
  children,
}: {
  href: string;
  className: string;
  children: ReactNode;
}) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={`button ${className}`}>
      {children}
    </a>
  );
}

function SectionLabel({ index, name }: { index: number; name: string }) {
  return (
    <Reveal className="section-label">
      {pad(index)} / {name}
    </Reveal>
  );
}

/* ================================================================
   Sections
   ================================================================ */

function Hero() {
  return (
    <GalaxyHero name={hero.name}>
      <p className="hero-text">{hero.description}</p>

      <div className="actions">
        <a href="#work" className="button button-primary">
          VIEW MY PROJECTS ↗
        </a>
        <a href="#contact" className="button button-ghost">
          LET&apos;S CONNECT
        </a>
      </div>

      <div className="links">
        <a href={profile.resume} download>
          RESUME ↓
        </a>
        <SocialLinks />
      </div>
    </GalaxyHero>
  );
}

/** Counts 00 → value when scrolled into view; `end` replaces the final number (e.g. ∞). */
function Count({ to, end }: { to: number; end?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const duration = reduced ? 1 : 1400;
        const start = performance.now();

        const step = (now: number) => {
          const t = Math.min((now - start) / duration, 1);
          setValue(Math.round(to * (1 - (1 - t) ** 3))); /* ease-out */
          if (t < 1) frame = requestAnimationFrame(step);
        };

        frame = requestAnimationFrame(step);
      },
      { threshold: 0.6 }
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [to]);

  const done = value === to;

  return (
    <span ref={ref} className="count" data-done={done || undefined}>
      {done && end ? end : pad(value)}
    </span>
  );
}

function Stats() {
  const items = [
    { label: "Personal projects", to: projects.length },
    { label: "Internship", to: experience.length },
    { label: "Technologies", to: technologies.length },
    { label: "Always learning", to: 99, end: "∞" },
  ];

  return (
    <section className="container" aria-label="At a glance">
      <Reveal className="card">
        <dl className="stats">
          {items.map(({ label, to, end }, index) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>
                <Count to={to} end={end} />
              </dd>
              <span className="stat-index" aria-hidden="true">
                {pad(index + 1)}
              </span>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}

function About() {
  return (
    <section className="section container split" id="about">
      <Reveal>
        <span className="section-label">01 / ABOUT</span>
        <h2 className="title">
          {about.title} <span className="gradient-text">{about.accent}</span>
        </h2>
        <Portrait />
      </Reveal>

      <Reveal>
        <dl className="facts">
          {about.facts.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}

function Experience() {
  return (
    <section className="section container" id="experience">
      <SectionLabel index={2} name="EXPERIENCE" />

      {experience.map((job) => (
        <Reveal key={job.company} className="card panel">
          <span className="tag">{job.type}</span>
          <h3 className="card-title">{job.company}</h3>
          <p className="highlight">{job.role}</p>
          <p className="muted">{job.description}</p>
        </Reveal>
      ))}
    </section>
  );
}

function Work() {
  return (
    <section className="section container" id="work">
      <SectionLabel index={3} name="SELECTED WORK" />

      <div className="projects">
        {projects.map((project) => (
          <Reveal key={project.name} className="card project">
            <div className="project-shot">
              <Image
                src={project.image}
                alt={`${project.name} screenshot`}
                fill
                sizes="(max-width: 760px) 100vw, 620px"
                className="cover"
              />
            </div>

            <div className="project-body">
              <p className="highlight">{project.category}</p>
              <h3 className="card-title">{project.name}</h3>
              <p className="muted">{project.description}</p>

              <ul className="chips">
                {project.stack.map((item) => (
                  <li key={item} className="tag">
                    {item}
                  </li>
                ))}
              </ul>

              <div className="actions">
                <ExternalButton href={project.live} className="button-primary">
                  LIVE DEMO ↗
                </ExternalButton>

                {project.repo && (
                  <ExternalButton href={project.repo} className="button-ghost">
                    CODE ↗
                  </ExternalButton>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="section container" id="education">
      <SectionLabel index={4} name="EDUCATION" />

      <Reveal className="card panel">
        <span className="tag">CLASS OF {education.year}</span>
        <h3 className="card-title">{education.degree}</h3>
        <p className="highlight">{education.field}</p>
        <p className="muted">
          {education.institution}, {education.university}
        </p>
      </Reveal>
    </section>
  );
}

function PlanetTransition() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  usePlanetScene(sectionRef, canvasRef);

  return (
    <section ref={sectionRef} className="planet" aria-label="Technology orbit">
      <div className="planet-stage">
        <canvas ref={canvasRef} aria-hidden="true" />
        <h2 className="title planet-title">
          What I&apos;m <span className="gradient-text">building with.</span>
        </h2>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section container" id="skills">
      <SectionLabel index={5} name="CAPABILITIES" />

      <div className="capabilities">
        {capabilities.map((item, index) => (
          <Reveal key={item.title} className="card panel">
            <span className="highlight">{pad(index + 1)}</span>
            <h3>{item.title}</h3>
            <p className="muted">{item.text}</p>
            <p className="tag">{item.proof}</p>
          </Reveal>
        ))}
      </div>

      <Reveal className="card tech">
        <div className="tech-intro">
          <h3 className="card-title">Technologies</h3>
          <p className="muted">
            Continuously learning, experimenting and improving through practical projects.
          </p>
        </div>

        <ol className="tech-list">
          {technologies.map((name, index) => (
            <li key={name}>
              <span className="highlight">{pad(index + 1)}</span>
              {name}
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}

function Process() {
  return (
    <section className="section container" id="process">
      <div className="section-head">
        <SectionLabel index={6} name="MY PROCESS" />
        <Reveal className="section-label">FROM IDEA TO DEPLOYMENT</Reveal>
      </div>

      <Reveal className="card">
        <ol className="process">
          {steps.map(({ title, text }, index) => (
            <li key={title} className="step" style={{ "--i": index } as CSSProperties}>
              <span className="step-index">{pad(index + 1)}</span>
              <h3>{title}</h3>
              <p className="muted">{text}</p>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}

function Contact() {
  return (
    <section className="section container contact" id="contact">
      <Reveal>
        <span className="section-label">{contact.eyebrow}</span>
        <h2 className="title title-large">
          {contact.title} <span className="gradient-text">{contact.accent}</span>
        </h2>
        <p className="muted">{contact.text}</p>
        <a href={`mailto:${profile.email}`} className="button button-primary">
          GET IN TOUCH ↗
        </a>
      </Reveal>
    </section>
  );
}

function Footer() {
  const year = useCurrentYear();

  return (
    <footer className="footer container">
      <span>
        © {year} {profile.initials}
      </span>
      <div className="links">
        <SocialLinks />
        <a href="#home">BACK TO TOP ↑</a>
      </div>
    </footer>
  );
}

export default function HomePage() {
  return (
    <main className="portfolio">
      <Navbar />
      <Hero />
      <Stats />
      <About />
      <Experience />
      <Work />
      <Education />
      <PlanetTransition />
      <Skills />
      <Process />
      <Contact />
      <Footer />
    </main>
  );
}