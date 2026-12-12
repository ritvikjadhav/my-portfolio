"use client";

import Image from "next/image";
import {
  createElement,
  useEffect,
  useRef,
  useState,
  type ReactNode,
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

const nav = [
  { label: "ABOUT", href: "#about" },
  { label: "EXPERIENCE", href: "#experience" },
  { label: "WORK", href: "#work" },
  { label: "SKILLS", href: "#skills" },
];

const hero = {
  eyebrow: "HELLO, I'M RITVIK",
  titleLines: ["FULL STACK", "WEB", "DEVELOPER"],
  description:
    "I build modern, responsive and user-friendly web experiences with a focus on thoughtful design, clean code and functionality.",
  caption: "Focused on building for the web",
};

const about = {
  lead: "I'm a web developer interested in building modern websites that are useful, intuitive and enjoyable to use.",
  text: "I enjoy exploring new technologies, improving my development skills and turning ideas into working projects. My focus is on learning through practical development and continuously improving the way I build for the web.",
};

const experience = {
  company: "Rainbow Media Tech",
  type: "INTERNSHIP",
  role: "SEO · Frontend Development · Backend System Design",
  description:
    "Gained practical exposure to website optimisation, frontend development and backend system design while working with digital tools and real-world development practices.",
  tags: ["SEO", "Frontend", "System Design"],
};

const education = {
  level: "UNDERGRADUATE",
  graduationYear: 2027,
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

const technologies = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "TypeScript",
  "Next.js",
  "Supabase",
  "Git & GitHub",
];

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

/* Derived so the numbers never drift from the lists above */
const stats = [
  { number: pad(projects.length), label: "Live projects" },
  { number: pad(1), label: "Internship" },
  { number: pad(technologies.length), label: "Technologies" },
  { number: String(education.graduationYear), label: "Expected graduation" },
];

/* =====================================================
   SHARED HELPERS
   ===================================================== */

const clamp = (v: number, min = -1, max = 1) => Math.min(max, Math.max(min, v));

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Fades an element in once it enters the viewport. */
function Reveal({
  children,
  className = "",
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "span";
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
      className: `reveal${shown ? " revealed" : ""}${className ? ` ${className}` : ""}`,
    },
    children
  );
}

function SectionHeading({
  number,
  label,
  side,
}: {
  number: string;
  label: string;
  side: string;
}) {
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
        <span>.</span>
      </a>

      <nav id="primary-nav" className={`nav-links${open ? " nav-open" : ""}`}>
        {nav.map((item) => (
          <a key={item.href} href={item.href} onClick={close}>
            {item.label}
          </a>
        ))}

        <a href="#contact" className="nav-contact" onClick={close}>
          LET&apos;S TALK <span>↗</span>
        </a>
      </nav>

      <button
        type="button"
        className={`menu-toggle${open ? " menu-active" : ""}`}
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
   PORTAL TRANSITION (scroll-driven)
   ===================================================== */

function ZoomTransition() {
  const ref = useRef<HTMLDivElement>(null);
  const year = String(education.graduationYear);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) return;

    let raf = 0;

    const update = () => {
      raf = 0;
      const range = el.offsetHeight - window.innerHeight;
      if (range <= 0) return;

      const p = clamp(-el.getBoundingClientRect().top / range, 0, 1);
      const t = clamp(p / 0.8, 0, 1);
      const set = (k: string, v: number) => el.style.setProperty(k, v.toFixed(3));

      set("--scale", 70 ** t);
      set("--maskop", 1 - clamp((p - 0.8) / 0.2, 0, 1));
      set("--rscale", 1.25 - 0.25 * t);
      set("--title", clamp((p - 0.5) / 0.3, 0, 1));
      set("--hint", 1 - clamp(p / 0.1, 0, 1));
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="zoom-section" ref={ref} aria-hidden="true">
      <div className="zoom-stage">
        <div className="zoom-reveal">
          <div className="zoom-reveal-inner">
            <span className="zoom-reveal-label">05 / CAPABILITIES</span>
            <h2>
              What I&apos;m <span>building with.</span>
            </h2>
            <p>{technologies.join("  ·  ")}</p>
          </div>
        </div>

        <div className="zoom-mask">
          <span className="zoom-text">
            <span className="zoom-dim">{year.slice(0, 2)}</span>
            <span className="zoom-main">{year.slice(2)}</span>
          </span>
        </div>

        <span className="zoom-hint">GRADUATING · B.SC.IT · SCROLL ↓</span>
      </div>
    </div>
  );
}

/* =====================================================
   INTERACTIVE 3D PORTRAIT
   Mouse parallax on desktop, calibrated gyroscope on mobile
   ===================================================== */

const MAX_TILT_X = 13; // deg, left / right
const MAX_TILT_Y = 11; // deg, up / down
const MAX_SHIFT_X = 15; // px, parallax depth
const MAX_SHIFT_Y = 13;
const EASE = 0.14; // 0 – 1, higher = snappier
const GYRO_RANGE = 24; // deg of phone tilt = full portrait tilt
const GYRO_RECENTER = 0.002; // slow drift back to neutral

type OrientationCtor = typeof DeviceOrientationEvent & {
  requestPermission?: () => Promise<"granted" | "denied">;
};

/** Maps device beta / gamma to screen-relative axes, so landscape works too. */
function toScreenAxes(beta: number, gamma: number) {
  const angle = window.screen.orientation?.angle ?? 0;
  switch (angle) {
    case 90:
      return { x: beta, y: -gamma };
    case 180:
      return { x: -gamma, y: -beta };
    case 270:
      return { x: -beta, y: gamma };
    default:
      return { x: gamma, y: beta };
  }
}

function Portrait() {
  const shellRef = useRef<HTMLDivElement>(null);
  const aimRef = useRef<(x: number, y: number) => void>(() => {});
  const visibleRef = useRef(true);

  const [hasImage, setHasImage] = useState(true);
  const [gyro, setGyro] = useState(false);
  const [message, setMessage] = useState("");

  /* Smoothing engine: one rAF loop that only writes CSS variables */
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

      shell.style.setProperty("--rx", (cx * MAX_TILT_X).toFixed(2));
      shell.style.setProperty("--ry", (cy * -MAX_TILT_Y).toFixed(2));
      shell.style.setProperty("--dx", (cx * MAX_SHIFT_X).toFixed(2));
      shell.style.setProperty("--dy", (cy * MAX_SHIFT_Y).toFixed(2));

      if (Math.abs(tx - cx) + Math.abs(ty - cy) > 0.001) {
        raf = requestAnimationFrame(render);
      }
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
  }, []);

  /* Pause while off screen */
  useEffect(() => {
    const shell = shellRef.current;
    if (!shell || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(([entry]) => {
      visibleRef.current = !!entry?.isIntersecting;
      if (!visibleRef.current) aimRef.current(0, 0);
    });

    observer.observe(shell);
    return () => observer.disconnect();
  }, []);

  /* Desktop: cursor parallax across the whole viewport */
  useEffect(() => {
    if (gyro) return;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !visibleRef.current) return;
      if (prefersReducedMotion()) return;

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
  }, [gyro]);

  /* Mobile: gyroscope, calibrated to however the phone is held */
  useEffect(() => {
    if (!gyro) return;

    let baseX: number | null = null;
    let baseY = 0;
    let receivedEvent = false;

    const onOrientation = (e: DeviceOrientationEvent) => {
      if (e.beta === null || e.gamma === null) return;
      receivedEvent = true;
      if (!visibleRef.current) return;

      const { x, y } = toScreenAxes(e.beta, e.gamma);

      if (baseX === null) {
        baseX = x;
        baseY = y;
      }

      baseX += (x - baseX) * GYRO_RECENTER;
      baseY += (y - baseY) * GYRO_RECENTER;

      aimRef.current((x - baseX) / GYRO_RANGE, (y - baseY) / GYRO_RANGE);
    };

    const recalibrate = () => {
      baseX = null;
    };

    window.addEventListener("deviceorientation", onOrientation);
    window.screen.orientation?.addEventListener("change", recalibrate);
    document.addEventListener("visibilitychange", recalibrate);

    const watchdog = window.setTimeout(() => {
      if (!receivedEvent) {
        setGyro(false);
        setMessage("Motion sensor not available on this device");
      }
    }, 2000);

    return () => {
      window.clearTimeout(watchdog);
      window.removeEventListener("deviceorientation", onOrientation);
      window.screen.orientation?.removeEventListener("change", recalibrate);
      document.removeEventListener("visibilitychange", recalibrate);
      aimRef.current(0, 0);
    };
  }, [gyro]);

  /* Android and other no-permission devices start automatically */
  useEffect(() => {
    if (prefersReducedMotion()) return;
    if (!window.matchMedia("(hover: none) and (pointer: coarse)").matches) return;

    const Ctor = window.DeviceOrientationEvent as OrientationCtor | undefined;
    if (Ctor && typeof Ctor.requestPermission !== "function") setGyro(true);
  }, []);

  /* Status message fades after a moment */
  useEffect(() => {
    if (!message) return;
    const id = window.setTimeout(() => setMessage(""), 3000);
    return () => window.clearTimeout(id);
  }, [message]);

  /* iOS needs the permission request inside the tap handler */
  const toggleGyro = async () => {
    if (gyro) {
      setGyro(false);
      setMessage("Motion off");
      return;
    }

    if (prefersReducedMotion()) {
      setMessage("Reduced motion is on for this device");
      return;
    }

    const Ctor = window.DeviceOrientationEvent as OrientationCtor | undefined;
    if (!Ctor) {
      setMessage("Motion sensor not supported");
      return;
    }

    try {
      if (typeof Ctor.requestPermission === "function") {
        const result = await Ctor.requestPermission();
        if (result !== "granted") {
          setMessage("Motion access denied. Allow it in browser settings.");
          return;
        }
      }
      setGyro(true);
      setMessage("Tilt your phone");
    } catch {
      setMessage("Unable to access motion sensor");
    }
  };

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
              <span>{site.initials}.</span>
              <small>YOUR PORTRAIT</small>
            </div>
          )}
        </div>
      </div>

      <div className="portrait-caption">
        <span className="status-dot" />
        <span>{hero.caption}</span>
      </div>

      <div className="portrait-motion-control">
        <span className="portrait-desktop-hint">MOVE YOUR CURSOR TO EXPLORE</span>

        <button
          type="button"
          className={`portrait-motion-button${gyro ? " is-active" : ""}`}
          onClick={toggleGyro}
          aria-pressed={gyro}
        >
          <span className="motion-indicator" />
          {gyro ? "DISABLE MOTION" : "ENABLE MOTION"}
        </button>

        <span className="portrait-motion-message" aria-live="polite">
          {message}
        </span>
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
                <Reveal as="span" className="title-line" key={line}>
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
          <span>01 / 06</span>
        </div>
      </section>

      {/* STATS */}
      <section className="stats-section">
        <div className="stats-grid">
          {stats.map((stat, i) => (
            <Reveal className="stat" key={stat.label}>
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
          <span className="section-number">01 / ABOUT</span>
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
        <SectionHeading number="02" label="EXPERIENCE" side="LEARNING THROUGH PRACTICE" />

        <Reveal className="experience-card">
          <div className="experience-meta">
            <span className="experience-tag">{experience.type}</span>
            <span className="experience-number">{pad(1)}</span>
          </div>

          <div className="experience-main">
            <h3>{experience.company}</h3>
            <p className="experience-role">{experience.role}</p>
            <p className="experience-description">{experience.description}</p>

            <div className="experience-tags">
              {experience.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* PROJECTS */}
      <section className="section" id="work">
        <SectionHeading number="03" label="SELECTED WORK" side="PROJECTS BUILT WITH PURPOSE" />

        <div className="projects-grid">
          {projects.map((project, i) => (
            <Reveal className="project-card" key={project.name}>
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className={`project-visual ${project.theme}`}
                aria-label={`Open ${project.name} live demo`}
              >
                <ProjectShot src={project.image} alt={`${project.name} screenshot`} />

                <div className="project-visual-top">
                  <span>{project.name}</span>
                  <span>↗</span>
                </div>

                <div className="project-visual-content">
                  <span className="project-visual-kicker">DIGITAL EXPERIENCE</span>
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
        <SectionHeading number="04" label="EDUCATION" side="ACADEMIC BACKGROUND" />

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

      <ZoomTransition />

      {/* SKILLS */}
      <section className="section" id="skills">
        <SectionHeading number="05" label="CAPABILITIES" side="WHAT I'M DEVELOPING" />

        <div className="skills-layout">
          <div className="capability-grid">
            {capabilities.map((item, i) => (
              <Reveal className="capability" key={item.title}>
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
      <section className="section">
        <SectionHeading number="06" label="MY PROCESS" side="FROM IDEA TO DEPLOYMENT" />

        <div className="process-grid">
          {processSteps.map((step, i) => (
            <Reveal className="process-step" key={step.title}>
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
          <span>.</span>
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
