"use client";

import Image from "next/image";
import {
  createElement,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from "react";

/* =====================================================
   SITE CONTENT — edit text, links and lists here
   ===================================================== */

const pad = (n: number) => String(n).padStart(2, "0");

const site = {
  initials: "RS",
  firstName: "Ritvik",
  email: "webriitviik@gmail.com",
  github: "https://github.com/ritvikjadhav",
  linkedin: "https://linkedin.com/ritvikjadhav",
  resume: "/resume.pdf",
  portrait: "/profile.png",
  year: new Date().getFullYear(),
};

/** One source of truth: section order drives numbering, nav links and the scroll string. */
type Section = { id: string; label: string; side?: string; nav?: string };

const sections: Section[] = [
  { id: "about", label: "ABOUT", nav: "ABOUT" },
  { id: "experience", label: "EXPERIENCE", side: "LEARNING THROUGH PRACTICE", nav: "EXPERIENCE" },
  { id: "work", label: "SELECTED WORK", side: "PROJECTS BUILT WITH PURPOSE", nav: "WORK" },
  { id: "education", label: "EDUCATION", side: "ACADEMIC BACKGROUND" },
  { id: "skills", label: "CAPABILITIES", side: "WHAT I'M DEVELOPING", nav: "SKILLS" },
  { id: "process", label: "MY PROCESS", side: "FROM IDEA TO DEPLOYMENT" },
];

const sectionInfo = (id: string) => {
  const index = sections.findIndex((s) => s.id === id);
  return { ...sections[index], number: pad(index + 1) };
};

const hero = {
  eyebrow: "HELLO, I'M RITVIK",
  titleLines: ["FULL STACK", "WEB", "DEVELOPER"],
  description:
    "I build modern, responsive and user-friendly web experiences with a focus on thoughtful design, clean code and functionality.",
};

const about = {
  lead: "I'm a web developer interested in building modern websites that are useful, intuitive and enjoyable to use.",
  text: "I enjoy exploring new technologies, improving my development skills and turning ideas into working projects. My focus is on learning through practical development and continuously improving the way I build for the web.",
};

const experiences = [
  {
    company: "Rainbow Media Tech",
    type: "INTERNSHIP",
    role: "SEO · Frontend Development · Backend System Design",
    description:
      "Gained practical exposure to website optimisation, frontend development and backend system design while working with digital tools and real-world development practices.",
    tags: ["SEO", "Frontend", "System Design"],
  },
];

const education = {
  level: "UNDERGRADUATE",
  graduationYear: 2027,
  short: "B.SC.IT",
  degree: "Bachelor of Science",
  field: "Information Technology (B.Sc.IT)",
  institution: "Abhinav College of Arts, Commerce & Science",
  university: "Mumbai University",
  footer: ["Learning today.", "Building for tomorrow."],
};

const projects = [
  {
    name: "VelType",
    category: "Typing Platform",
    description:
      "An interactive typing platform with structured lessons and WPM tests to improve typing speed and accuracy.",
    stack: ["HTML", "CSS", "JavaScript"],
    link: "https://veltype.vercel.app",
    repo: "",
    image: "/veltype.png",
    theme: "veltype",
    previewText: "TYPE BETTER.",
    previewSub: "Practice · Improve · Repeat",
  },
  {
    name: "Bizvero",
    category: "Digital Business Platform",
    description:
      "Helping small businesses build digital catalogues, storefronts and explore online selling.",
    stack: ["HTML", "CSS", "JavaScript", "Supabase"],
    link: "https://bizvero.vercel.app",
    repo: "",
    image: "/bizvero.png",
    theme: "bizvero",
    previewText: "YOUR BUSINESS.",
    previewSub: "One digital storefront.",
  },
];

const capabilities = [
  { title: "Frontend Development", text: "Building responsive, interactive interfaces with modern web technologies." },
  { title: "Web Development", text: "Creating clean, functional and user-friendly websites." },
  { title: "UI Implementation", text: "Turning design ideas into consistent and engaging web experiences." },
  { title: "Backend Integration", text: "Connecting applications with databases and backend services." },
  { title: "Responsive Design", text: "Building experiences that work smoothly across different screen sizes." },
  { title: "Problem Solving", text: "Learning by solving practical development challenges." },
];

const technologies = ["HTML5", "CSS3", "JavaScript", "TypeScript", "Next.js", "Supabase", "Git & GitHub"];

const processSteps = [
  { title: "IDEA", text: "Understand the purpose and define what needs to be built." },
  { title: "PLAN", text: "Structure the layout, features and user experience." },
  { title: "DEVELOP", text: "Build with clean, organised and maintainable code." },
  { title: "TEST", text: "Check functionality, responsiveness and performance." },
  { title: "DEPLOY", text: "Launch the project and make it available online." },
];

const contact = {
  eyebrow: "HAVE AN IDEA?",
  text: "I'm open to opportunities, collaborations and projects that help me learn, grow and create.",
};

const projectKicker = "DIGITAL EXPERIENCE";

/* Derived so the numbers never drift from the lists above */
const stats = [
  { number: pad(projects.length), label: "Live projects" },
  { number: pad(experiences.length), label: "Internship" },
  { number: pad(technologies.length), label: "Technologies" },
  { number: String(education.graduationYear), label: "Expected graduation" },
];

/* =====================================================
   SHARED HELPERS
   ===================================================== */

const cx = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(" ");
const clamp = (v: number, min = -1, max = 1) => Math.min(max, Math.max(min, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Calls `fn` on the next frame at most once, however often it is requested. */
function rafThrottle(fn: () => void) {
  let id = 0;
  const run = () => {
    id = 0;
    fn();
  };
  const call = () => {
    if (!id) id = requestAnimationFrame(run);
  };
  call.cancel = () => id && cancelAnimationFrame(id);
  return call;
}

/** Fades an element in once it enters the viewport. `i` staggers siblings via --i. */
function Reveal({
  children,
  className,
  as = "div",
  i,
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "span";
  i?: number;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (!("IntersectionObserver" in window)) {
      setShown(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -35px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return createElement(
    as,
    {
      ref,
      className: cx("reveal", shown && "revealed", className),
      style: i === undefined ? undefined : ({ "--i": i } as CSSProperties),
    },
    children
  );
}

function SectionHeading({ id }: { id: string }) {
  const { number, label, side } = sectionInfo(id);

  return (
    <Reveal className="section-heading section-heading-row">
      <span className="section-number">
        {number} / {label}
      </span>
      <span className="section-side-label">{side}</span>
    </Reveal>
  );
}

/** Project screenshot that quietly disappears if the file is missing. */
function ProjectShot({ src, alt }: { src: string; alt: string }) {
  const [ok, setOk] = useState(true);
  if (!ok) return null;

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes="(max-width: 760px) 100vw, 620px"
      className="project-shot"
      onError={() => setOk(false)}
    />
  );
}

/* =====================================================
   NAVBAR
   ===================================================== */

function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="navbar">
      <a href="#home" className="logo" onClick={close}>
        {site.initials}
      </a>

      <nav id="primary-nav" className={cx("nav-links", open && "nav-open")}>
        {sections
          .filter((s) => s.nav)
          .map((s) => (
            <a key={s.id} href={`#${s.id}`} onClick={close}>
              {s.nav}
            </a>
          ))}

        <a href="#contact" className="nav-contact" onClick={close}>
          LET&apos;S TALK <span>↗</span>
        </a>
      </nav>

      <button
        type="button"
        className={cx("menu-toggle", open && "menu-active")}
        onClick={() => setOpen((v) => !v)}
        aria-label="Toggle navigation"
        aria-expanded={open}
        aria-controls="primary-nav"
      >
        <span />
        <span />
      </button>
    </header>
  );
}

/* =====================================================
   SCROLL STRING (hero -> contact)
   One smooth curve is built from the real section positions and
   redrawn on resize. A glowing dot rides it as you scroll.
   ===================================================== */

type StringShape = { w: number; h: number; d: string };

function ScrollString() {
  const svgRef = useRef<SVGSVGElement>(null);
  const lineRef = useRef<SVGPathElement>(null);
  const glowRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<SVGCircleElement>(null);
  const [shape, setShape] = useState<StringShape | null>(null);

  /* 1. Build the path from the layout */
  useEffect(() => {
    const host = svgRef.current?.parentElement;
    if (!host) return;

    const rect = (el: Element) => {
      const r = el.getBoundingClientRect();
      const h = host.getBoundingClientRect();
      return { left: r.left - h.left, right: r.right - h.left, top: r.top - h.top, height: r.height };
    };

    const build = () => {
      const heroEl = host.querySelector("#home");
      const button = host.querySelector(".contact-inner .button");
      if (!heroEl || !button) return;

      const w = host.clientWidth;
      const edge = Math.min(48, w * 0.04);
      const heroBox = rect(heroEl);

      // starts where the hero curve ends, then weaves left / right through every section
      const points: [number, number][] = [[w + 20, heroBox.top + heroBox.height * 0.58]];

      sections.forEach(({ id }, i) => {
        const el = host.querySelector(`#${id}`);
        if (!el) return;
        const box = rect(el);
        points.push([i % 2 ? w - edge : edge, box.top + box.height / 2]);
      });

      // ends at the star next to the contact button (mirrors the CSS geometry)
      const b = rect(button);
      points.push(w <= 600 ? [b.left + 40, b.top - 16] : [b.right + 44, b.top + b.height / 2]);

      const d = points
        .map(([x, y], i) => {
          if (!i) return `M${x} ${y}`;
          const [px, py] = points[i - 1];
          const mid = (py + y) / 2;
          return `C${px} ${mid} ${x} ${mid} ${x} ${y}`;
        })
        .join(" ");

      setShape({ w, h: host.offsetHeight, d });
    };

    build();
    const observer = new ResizeObserver(build);
    observer.observe(host);
    document.fonts?.ready.then(build);

    return () => observer.disconnect();
  }, []);

  /* 2. Draw it up to the scroll position */
  useEffect(() => {
    const host = svgRef.current?.parentElement;
    const line = lineRef.current;
    const glow = glowRef.current;
    const dot = dotRef.current;
    if (!shape || !host || !line || !glow || !dot) return;

    const total = line.getTotalLength();
    const reduced = prefersReducedMotion();

    const paint = rafThrottle(() => {
      // the path only ever moves downward, so a binary search on y finds the point
      const targetY = window.innerHeight * 0.6 - host.getBoundingClientRect().top;
      let lo = 0;
      let hi = total;

      if (!reduced) {
        for (let n = 0; n < 18; n++) {
          const mid = (lo + hi) / 2;
          if (line.getPointAtLength(mid).y < targetY) lo = mid;
          else hi = mid;
        }
      } else {
        lo = total;
      }

      const dash = `${lo} ${total}`;
      line.style.strokeDasharray = dash;
      glow.style.strokeDasharray = dash;

      const { x, y } = line.getPointAtLength(lo);
      dot.setAttribute("cx", x.toFixed(1));
      dot.setAttribute("cy", y.toFixed(1));
    });

    paint();
    window.addEventListener("scroll", paint, { passive: true });
    window.addEventListener("resize", paint);

    return () => {
      paint.cancel();
      window.removeEventListener("scroll", paint);
      window.removeEventListener("resize", paint);
    };
  }, [shape]);

  return (
    <svg
      ref={svgRef}
      className="string-svg"
      width={shape?.w ?? 0}
      height={shape?.h ?? 0}
      viewBox={shape ? `0 0 ${shape.w} ${shape.h}` : undefined}
      aria-hidden="true"
    >
      {shape && (
        <>
          <path ref={glowRef} className="string-glow" d={shape.d} />
          <path ref={lineRef} className="string-line" d={shape.d} />
          <circle ref={dotRef} className="string-dot" r="4" />
        </>
      )}
    </svg>
  );
}

/* =====================================================
   ECLIPSE TRANSITION (scroll-driven)
   A purple sun grows, a dark moon slides across it, a glowing
   corona appears at totality, light bursts out and the sun returns.
   ===================================================== */

const eclipseStars = [
  { top: "9%", left: "12%", size: 16, delay: 0, glyph: "✦" },
  { top: "18%", left: "78%", size: 22, delay: -1.2, glyph: "✦" },
  { top: "34%", left: "6%", size: 12, delay: -2.1, glyph: "✧" },
  { top: "28%", left: "90%", size: 12, delay: -0.6, glyph: "✧" },
  { top: "70%", left: "10%", size: 20, delay: -1.8, glyph: "✦" },
  { top: "76%", left: "86%", size: 15, delay: -2.6, glyph: "✦" },
  { top: "88%", left: "46%", size: 11, delay: -0.9, glyph: "✧" },
  { top: "6%", left: "52%", size: 11, delay: -1.5, glyph: "✧" },
];

/** Where the moon starts / ends, in % of its own width. */
const MOON_TRAVEL = 110;

function EclipseTransition() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const update = rafThrottle(() => {
      const range = el.offsetHeight - window.innerHeight;
      if (range <= 0) return;

      const p = clamp(-el.getBoundingClientRect().top / range, 0, 1);

      // moon slides in (18%–60%), holds, slides out (74%–96%)
      const enter = smooth(clamp((p - 0.18) / 0.42, 0, 1));
      const exit = smooth(clamp((p - 0.74) / 0.22, 0, 1));
      const moon = (enter - 1) * MOON_TRAVEL + exit * MOON_TRAVEL;

      const cover = 1 - Math.min(1, Math.abs(moon) / MOON_TRAVEL); // 0 = clear, 1 = total
      const glow = smooth(clamp(p / 0.25, 0, 1));

      const vars = {
        glow,
        halo: glow * (1 - 0.8 * cover),
        moon,
        corona: smooth(clamp((cover - 0.8) / 0.2, 0, 1)),
        flash: smooth(clamp(1 - Math.abs(p - 0.76) / 0.07, 0, 1)),
        title: smooth(clamp((p - 0.5) / 0.12, 0, 1)),
        tech: smooth(clamp((p - 0.8) / 0.17, 0, 1)),
        hint: 1 - clamp(p / 0.08, 0, 1),
      };

      for (const [key, value] of Object.entries(vars)) {
        el.style.setProperty(`--${key}`, value.toFixed(3));
      }
    });

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      update.cancel();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className="eclipse-section" ref={ref} aria-hidden="true">
      <div className="eclipse-stage">
        <div className="eclipse-stars">
          {eclipseStars.map((s, i) => (
            <span
              key={i}
              className="eclipse-star"
              style={{ top: s.top, left: s.left, fontSize: s.size, animationDelay: `${s.delay}s` }}
            >
              {s.glyph}
            </span>
          ))}
        </div>

        <div className="eclipse-disc">
          <span className="eclipse-halo" />
          <span className="eclipse-sun" />
          <span className="eclipse-corona" />
          <span className="eclipse-moon">
            <span className="eclipse-initials">{site.initials}</span>
          </span>
          <span className="eclipse-flash" />
        </div>

        <div className="eclipse-copy">
          <span className="eclipse-label">TECH STACK</span>
          <h2>
            What I&apos;m <span>building with.</span>
          </h2>
        </div>

        <div className="eclipse-tech">
          {technologies.map((tech, i) => (
            <span key={tech} style={{ "--i": i } as CSSProperties}>
              {tech}
            </span>
          ))}
        </div>

        <span className="eclipse-hint">
          {education.short} · CLASS OF {education.graduationYear} · SCROLL ↓
        </span>
      </div>
    </div>
  );
}

/* =====================================================
   INTERACTIVE 3D PORTRAIT
   Desktop: follows the mouse
   Android: gyroscope, automatic
   iPhone: gyroscope, after one tap (iOS permission prompt)
   ===================================================== */

const TILT = { x: 13, y: 11 }; // deg, left-right / up-down
const SHIFT = { x: 15, y: 13 }; // px, parallax depth
const EASE = 0.14; // 0 – 1, higher = snappier

const GYRO_RANGE = 22; // deg of phone tilt = full portrait tilt
const GYRO_DEADZONE = 0.8; // deg ignored, kills hand tremor
const GYRO_RECENTER_S = 10; // seconds for neutral to follow your posture (0 = never)

type OrientationCtor = typeof DeviceOrientationEvent & {
  requestPermission?: () => Promise<"granted" | "denied">;
};

/** iPhone / iPad Safari only: the sensor needs a permission prompt. */
const needsOrientationPermission = () =>
  typeof DeviceOrientationEvent !== "undefined" &&
  typeof (DeviceOrientationEvent as OrientationCtor).requestPermission === "function";

/** Wraps any angle difference into -180..180 */
const wrap180 = (d: number) => ((((d + 180) % 360) + 360) % 360) - 180;

const getScreenAngle = () => {
  const angle =
    window.screen.orientation?.angle ?? (window as unknown as { orientation?: number }).orientation ?? 0;
  return ((angle % 360) + 360) % 360;
};

/**
 * Converts beta / gamma into screen-relative tilt using the gravity vector.
 * Stable when the phone is upright and works in landscape.
 *   x > 0: right edge of the screen tilts down
 *   y > 0: top edge of the screen tilts toward you
 */
function screenTilt(beta: number, gamma: number) {
  const rad = Math.PI / 180;
  const b = beta * rad;
  const g = gamma * rad;

  // "up" direction in the device's own axes
  const ux = -Math.cos(b) * Math.sin(g);
  const uy = Math.sin(b);
  const uz = Math.cos(b) * Math.cos(g);

  // rotate into screen axes
  const [sx, sy] = (
    {
      90: [-uy, ux],
      180: [-ux, -uy],
      270: [uy, -ux],
    } as Record<number, [number, number]>
  )[getScreenAngle()] ?? [ux, uy];

  return {
    x: Math.atan2(-sx, Math.hypot(sy, uz)) / rad,
    y: Math.atan2(-uz, sy) / rad,
  };
}

/** degrees from neutral -> -1..1, with a small deadzone */
const shape = (d: number) => {
  const a = Math.abs(d);
  if (a <= GYRO_DEADZONE) return 0;
  return Math.sign(d) * Math.min(1, (a - GYRO_DEADZONE) / (GYRO_RANGE - GYRO_DEADZONE));
};

function usePortraitTilt(shellRef: RefObject<HTMLDivElement | null>) {
  const aimRef = useRef<(x: number, y: number) => void>(() => {});
  const visibleRef = useRef(true);
  const [gyro, setGyro] = useState(false);

  /* 1. Smoothing engine: one rAF loop that only writes CSS variables */
  useEffect(() => {
    const shell = shellRef.current;
    if (!shell) return;

    let raf = 0;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;

    const render = () => {
      raf = 0;
      cx += (tx - cx) * EASE;
      cy += (ty - cy) * EASE;

      shell.style.setProperty("--rx", (cx * TILT.x).toFixed(2));
      shell.style.setProperty("--ry", (cy * -TILT.y).toFixed(2));
      shell.style.setProperty("--dx", (cx * SHIFT.x).toFixed(2));
      shell.style.setProperty("--dy", (cy * SHIFT.y).toFixed(2));

      if (Math.abs(tx - cx) + Math.abs(ty - cy) > 0.001) raf = requestAnimationFrame(render);
    };

    aimRef.current = (x, y) => {
      tx = clamp(x);
      ty = clamp(y);
      if (!raf) raf = requestAnimationFrame(render);
    };

    return () => {
      if (raf) cancelAnimationFrame(raf);
      aimRef.current = () => {};
    };
  }, [shellRef]);

  /* 2. Pause while off screen */
  useEffect(() => {
    const shell = shellRef.current;
    if (!shell || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(([entry]) => {
      visibleRef.current = !!entry?.isIntersecting;
      if (!visibleRef.current) aimRef.current(0, 0);
    });

    observer.observe(shell);
    return () => observer.disconnect();
  }, [shellRef]);

  /* 3. Desktop / laptop: the portrait follows the mouse pointer */
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !visibleRef.current || prefersReducedMotion()) return;

      const rect = shellRef.current?.getBoundingClientRect();
      if (!rect) return;

      aimRef.current(
        (e.clientX - (rect.left + rect.width / 2)) / (window.innerWidth / 2),
        (e.clientY - (rect.top + rect.height / 2)) / (window.innerHeight / 2)
      );
    };

    const reset = () => aimRef.current(0, 0);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", reset);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", reset);
    };
  }, [shellRef]);

  /* 4. Phones: turn the gyroscope on
        Android -> starts automatically, no button, no prompt
        iPhone  -> iOS shows its permission prompt on the first tap anywhere */
  useEffect(() => {
    if (prefersReducedMotion()) return;
    if (!window.matchMedia("(pointer: coarse)").matches) return; // desktop uses the mouse
    if (typeof DeviceOrientationEvent === "undefined") return;

    if (!needsOrientationPermission()) {
      setGyro(true); // Android
      return;
    }

    // iPhone: permission can only be requested from a user gesture
    let asking = false;

    const stop = () => {
      document.removeEventListener("click", ask);
      document.removeEventListener("touchend", ask);
    };

    async function ask() {
      if (asking) return;
      asking = true;
      try {
        const result = await (DeviceOrientationEvent as OrientationCtor).requestPermission!();
        if (result === "granted") setGyro(true);
        stop(); // granted or denied: iOS will not ask again this session
      } catch {
        // not counted as a gesture, wait for the next tap
      } finally {
        asking = false;
      }
    }

    document.addEventListener("click", ask);
    document.addEventListener("touchend", ask);
    return stop;
  }, []);

  /* 5. Gyroscope: calibrated to however you are holding the phone */
  useEffect(() => {
    if (!gyro) return;

    let calibrated = false;
    let baseX = 0;
    let baseY = 0;
    let lastT = 0;
    let gotEvent = false;

    const onOrientation = (e: DeviceOrientationEvent) => {
      if (e.beta === null || e.gamma === null) return;
      gotEvent = true;

      const { x, y } = screenTilt(e.beta, e.gamma);
      const t = e.timeStamp || performance.now();

      // first reading = neutral position
      if (!calibrated) {
        baseX = x;
        baseY = y;
        lastT = t;
        calibrated = true;
        return;
      }

      const dt = Math.min(0.2, Math.max(0, (t - lastT) / 1000));
      lastT = t;

      const dx = wrap180(x - baseX);
      const dy = wrap180(y - baseY);

      // neutral slowly follows your posture, so it never stays stuck tilted
      if (GYRO_RECENTER_S > 0) {
        const k = 1 - Math.exp(-dt / GYRO_RECENTER_S);
        baseX = wrap180(baseX + dx * k);
        baseY = wrap180(baseY + dy * k);
      }

      if (visibleRef.current) aimRef.current(shape(dx), shape(dy));
    };

    const recalibrate = () => {
      calibrated = false;
    };

    window.addEventListener("deviceorientation", onOrientation);
    window.screen.orientation?.addEventListener("change", recalibrate);
    document.addEventListener("visibilitychange", recalibrate);

    // no sensor data after 2s: give up quietly
    const watchdog = window.setTimeout(() => {
      if (!gotEvent) setGyro(false);
    }, 2000);

    return () => {
      window.clearTimeout(watchdog);
      window.removeEventListener("deviceorientation", onOrientation);
      window.screen.orientation?.removeEventListener("change", recalibrate);
      document.removeEventListener("visibilitychange", recalibrate);
      aimRef.current(0, 0);
    };
  }, [gyro]);
}

function Portrait() {
  const shellRef = useRef<HTMLDivElement>(null);
  const [hasImage, setHasImage] = useState(true);

  usePortraitTilt(shellRef);

  return (
    <div className="portrait-shell" ref={shellRef}>
      <div className="portrait-decoration" aria-hidden="true">
        <span className="portrait-orbit" />

        <span className="portrait-sphere portrait-sphere-left" />
        <span className="portrait-sphere portrait-sphere-right" />

        <span className="portrait-star portrait-star-one">✦</span>
        <span className="portrait-star portrait-star-two">✧</span>
        <span className="portrait-star portrait-star-three">✦</span>

        <span className="portrait-label portrait-label-left">
          DESIGN <b>×</b> CODE
        </span>

        <span className="portrait-label portrait-label-right">
          <span className="portrait-label-dot" />
          <span>
            AVAILABLE
            <br />
            FOR PROJECTS
          </span>
        </span>
      </div>

      {/* float animation lives on its own wrapper so it never fights the tilt */}
      <div className="portrait-float">
        <div className="portrait-frame">
          {hasImage ? (
            <Image
              src={site.portrait}
              alt={`Portrait of ${site.firstName}`}
              fill
              priority
              sizes="(max-width: 900px) 62vw, 370px"
              className="portrait-image"
              draggable={false}
              onError={() => setHasImage(false)}
            />
          ) : (
            <div className="portrait-placeholder">
              <span>{site.initials}</span>
              <small>YOUR PORTRAIT</small>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* =====================================================
   MAIN PAGE
   ===================================================== */

export default function Home() {
  const lastLine = hero.titleLines.length - 1;

  return (
    <main className="portfolio">
      <ScrollString />

      <Navbar />

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-orb" />

        <div className="hero-inner">
          <div className="hero-copy">
            <Reveal>
              <p className="eyebrow">
                {hero.eyebrow} <span>—</span>
              </p>
            </Reveal>

            <h1 className="hero-title">
              {hero.titleLines.map((line, i) => (
                <Reveal as="span" className="title-line" key={line} i={i}>
                  {line}
                  {i === lastLine && <span className="title-dot">.</span>}
                </Reveal>
              ))}
            </h1>

            <Reveal>
              <p className="hero-description">{hero.description}</p>
            </Reveal>

            <Reveal className="hero-actions">
              <a href="#work" className="button button-primary">
                VIEW MY PROJECTS <span>↗</span>
              </a>
              <a href="#contact" className="button button-ghost">
                LET&apos;S CONNECT
              </a>
            </Reveal>

            <Reveal className="hero-socials">
              <a href={site.resume} download className="resume-link">
                RESUME ↓
              </a>
              <a href={site.github} target="_blank" rel="noreferrer">
                GITHUB ↗
              </a>
              <a href={site.linkedin} target="_blank" rel="noreferrer">
                LINKEDIN ↗
              </a>
              <a href={`mailto:${site.email}`}>EMAIL ↗</a>
            </Reveal>
          </div>

          <Reveal className="hero-portrait">
            <Portrait />
          </Reveal>
        </div>

        <div className="hero-bottom">
          <span>SCROLL TO EXPLORE</span>
          <span className="scroll-line" />
          <span>
            {pad(1)} / {pad(sections.length)}
          </span>
        </div>
      </section>

      {/* STATS */}
      <section className="stats-section">
        <div className="stats-grid">
          {stats.map((stat, i) => (
            <Reveal className="stat" key={stat.label} i={i}>
              <span className="stat-label">{stat.label}</span>
              <span className="stat-number">{stat.number}</span>
              <span className="stat-index">{pad(i + 1)}</span>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section className="section about-section" id="about">
        <Reveal className="section-heading">
          <span className="section-number">
            {sectionInfo("about").number} / {sectionInfo("about").label}
          </span>
          <h2>
            Turning ideas into
            <br />
            <span className="accent-text">digital experiences.</span>
          </h2>
        </Reveal>

        <Reveal className="about-content">
          <p className="about-lead">{about.lead}</p>
          <p className="about-text">{about.text}</p>
          <a href="#skills" className="text-link">
            EXPLORE MY SKILLS <span>↗</span>
          </a>
        </Reveal>
      </section>

      {/* EXPERIENCE */}
      <section className="section" id="experience">
        <SectionHeading id="experience" />

        {experiences.map((item, i) => (
          <Reveal className="experience-card" key={item.company}>
            <div className="experience-meta">
              <span className="experience-tag">{item.type}</span>
              <span className="experience-number">{pad(i + 1)}</span>
            </div>

            <div className="experience-main">
              <h3>{item.company}</h3>
              <p className="experience-role">{item.role}</p>
              <p className="experience-description">{item.description}</p>

              <div className="experience-tags">
                {item.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </section>
 {/* PROJECTS */}
      <section className="section" id="work">
        <SectionHeading id="work" />

        <div className="projects-grid">
          {projects.map((project, i) => (
            <Reveal className="project-card" key={project.name}>
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className={cx("project-visual", project.theme)}
                aria-label={`Open ${project.name} live demo`}
              >
                <ProjectShot src={project.image} alt={`${project.name} screenshot`} />

                <div className="project-visual-top">
                  <span>{project.name}</span>
                  <span>↗</span>
                </div>

                <div className="project-visual-content">
                  <span className="project-visual-kicker">{projectKicker}</span>
                  <h3>{project.previewText}</h3>
                  <p>{project.previewSub}</p>
                  <span className="project-visual-index">PROJECT {pad(i + 1)}</span>
                </div>
              </a>

              <div className="project-details">
                <div className="project-info">
                  <span className="project-number">{pad(i + 1)}</span>
                  <h3>{project.name}</h3>
                  <p className="project-category">{project.category}</p>
                </div>

                <div className="project-description">
                  <p>{project.description}</p>
                  <div className="project-stack">
                    {project.stack.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </div>

                <div className="project-actions">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="project-action project-action-live"
                  >
                    LIVE DEMO <span>↗</span>
                  </a>

                  {project.repo && (
                    <a href={project.repo} target="_blank" rel="noreferrer" className="project-action">
                      CODE <span>↗</span>
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* EDUCATION */}
      <section className="section" id="education">
        <SectionHeading id="education" />

        <Reveal className="education-card">
          <div className="education-top">
            <span>{education.level}</span>
            <span>{education.graduationYear}</span>
          </div>

          <h3>{education.degree}</h3>
          <h4>{education.field}</h4>

          <p className="education-institution">
            {education.institution}
            <br />
            {education.university}
          </p>

          <div className="education-bottom">
            {education.footer.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </div>
        </Reveal>
      </section>

      <EclipseTransition />

      {/* SKILLS */}
      <section className="section" id="skills">
        <SectionHeading id="skills" />

        <div className="skills-layout">
          <div className="capability-grid">
            {capabilities.map((item, i) => (
              <Reveal className="capability" key={item.title} i={i}>
                <span className="capability-number">{pad(i + 1)}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="technology-panel">
            <span className="panel-label">TECHNOLOGIES</span>

            <div className="technology-list">
              {technologies.map((tech, i) => (
                <div className="technology" key={tech}>
                  <span>{pad(i + 1)}</span>
                  <strong>{tech}</strong>
                </div>
              ))}
            </div>

            <p className="technology-note">
              Continuously learning, experimenting and improving through practical projects.
            </p>
          </Reveal>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section" id="process">
        <SectionHeading id="process" />

        <div className="process-grid">
          {processSteps.map((step, i) => (
            <Reveal className="process-step" key={step.title} i={i}>
              <span className="process-number">{pad(i + 1)}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact-section" id="contact">
        <Reveal className="contact-inner">
          <span className="section-number">{contact.eyebrow}</span>

          <h2>
            Let&apos;s build
            <br />
            <span>something meaningful.</span>
          </h2>

          <p>{contact.text}</p>

          <a href={`mailto:${site.email}`} className="button button-primary">
            GET IN TOUCH <span>↗</span>
          </a>
        </Reveal>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="footer-logo">
          {site.initials}
        </a>

        <div className="footer-links">
          <a href={`mailto:${site.email}`}>EMAIL ↗</a>
          <a href={site.github} target="_blank" rel="noreferrer">
            GITHUB ↗
          </a>
          <a href={site.linkedin} target="_blank" rel="noreferrer">
            LINKEDIN ↗
          </a>
        </div>

        <div className="footer-bottom">
          <span>
            © {site.year} {site.initials}. ALL RIGHTS RESERVED.
          </span>
          <a href="#home">BACK TO TOP ↑</a>
        </div>
      </footer>
    </main>
  );
}