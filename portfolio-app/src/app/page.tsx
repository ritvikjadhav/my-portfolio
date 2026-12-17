"use client";

import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
  type RefObject,
} from "react";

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
  eyebrow: "HELLO, I'M RITVIK",
  title: ["FULL STACK", "WEB", "DEVELOPER"],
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

/* Inner ring first. */
const orbits = [
  { radius: 1.5, speed: 0.22, tiles: ["HTML5", "CSS3", "JS", "TS", "Next.js"] },
  { radius: 2, speed: 0.15, tiles: ["Supabase", "Git", "GitHub"] },
  { radius: 2.5, speed: 0.1, tiles: ["</>", "API", "AI"] },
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

/** Reports mouse or gyroscope position as x / y in the range -1 → 1. */
function useTilt(onTilt: (x: number, y: number) => void) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const report = (x: number, y: number) =>
      onTilt(clamp(x, -1, 1), clamp(y, -1, 1));

    const onPointer = ({ clientX, clientY }: PointerEvent) =>
      report(
        (clientX / window.innerWidth) * 2 - 1,
        (clientY / window.innerHeight) * 2 - 1
      );

    const onOrientation = ({ beta, gamma }: DeviceOrientationEvent) => {
      if (beta !== null && gamma !== null) report(gamma / 25, (beta - 45) / 25);
    };

    window.addEventListener("pointermove", onPointer);
    window.addEventListener("deviceorientation", onOrientation);

    return () => {
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("deviceorientation", onOrientation);
    };
  }, [onTilt]);
}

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
   Planet scene (canvas 2D, no 3D library)
   ================================================================ */

type Point = { x: number; y: number; z: number };

type Frame = {
  width: number;
  height: number;
  time: number;
  progress: number;
  tilt: { x: number; y: number };
};

type Theme = { accent: string; soft: string; surface: string; font: string };

/** Evenly spreads points over a unit sphere (Fibonacci lattice). */
const createSphere = (count: number): Point[] =>
  Array.from({ length: count }, (_, i) => {
    const y = 1 - (2 * (i + 0.5)) / count;
    const ring = Math.sqrt(1 - y * y);
    const angle = i * Math.PI * (3 - Math.sqrt(5));

    return { x: Math.cos(angle) * ring, y, z: Math.sin(angle) * ring };
  });

function drawScene(
  ctx: CanvasRenderingContext2D,
  dots: Point[],
  theme: Theme,
  { width, height, time, progress, tilt }: Frame
) {
  const enter = ramp(progress, 0, 0.25);
  const zoom = ramp(progress, 0.55, 0.8);
  const landing = ramp(progress, 0.78, 1);

  const base = Math.min(width * 0.18, height * 0.2);
  const zoomed = base * lerp(0.6, 1, enter) * lerp(1, 1.8, zoom);
  const radius = lerp(zoomed, Math.max(width, height) * 1.1, landing);
  const cx = width / 2;
  const cy = lerp(height * 0.56, height * 0.38 + radius, landing);

  const roll = -0.3 + tilt.x * 0.08;
  const flat = 0.32 + tilt.y * 0.06;
  const orbitAlpha = enter * (1 - ramp(progress, 0.64, 0.8));
  const burst = lerp(1, 2.6, zoom);

  const color = (rgb: string, alpha: number) => `rgb(${rgb} / ${alpha})`;

  const drawRings = (front: boolean) => {
    const offset = front ? 0 : Math.PI;

    orbits.forEach(({ radius: size, speed }) => {
      const r = base * size * burst;

      const arc = (from: number, to: number, line: number, alpha: number) => {
        ctx.beginPath();
        ctx.ellipse(cx, cy, r, r * flat, roll, from, to);
        ctx.lineWidth = line;
        ctx.strokeStyle = color(theme.soft, alpha * orbitAlpha);
        ctx.stroke();
      };

      arc(offset, offset + Math.PI, 9, 0.05);
      arc(offset, offset + Math.PI, 3.5, 0.12);
      arc(offset, offset + Math.PI, 1, front ? 0.6 : 0.25);

      const comet = (time * speed * 2.4) % (Math.PI * 2);
      if (Math.sin(comet) > 0 === front) arc(comet - 0.45, comet, 2.5, 0.95);
    });
  };

  const drawTiles = (front: boolean) => {
    const size = clamp(base / 9, 10, 14);

    orbits.forEach(({ radius: orbit, speed, tiles }, ring) => {
      tiles.forEach((label, i) => {
        const angle = (i / tiles.length) * Math.PI * 2 + time * speed + ring;
        const depth = Math.sin(angle);
        if (depth > 0 !== front) return;

        const r = base * orbit * burst;
        const x = Math.cos(angle) * r;
        const y = depth * r * flat;
        const near = (depth + 1) / 2;

        ctx.save();
        ctx.translate(
          cx + x * Math.cos(roll) - y * Math.sin(roll),
          cy + x * Math.sin(roll) + y * Math.cos(roll)
        );
        ctx.scale(lerp(0.75, 1.15, near), lerp(0.75, 1.15, near));
        ctx.globalAlpha = lerp(0.4, 1, near) * orbitAlpha;

        ctx.font = `600 ${size}px ${theme.font}`;
        const w = ctx.measureText(label).width + size * 1.8;
        const h = size * 2.6;

        ctx.beginPath();
        ctx.roundRect(-w / 2, -h / 2, w, h, size * 0.8);
        ctx.fillStyle = color(theme.surface, 0.82);
        ctx.fill();
        ctx.fillStyle = color(theme.accent, 0.16);
        ctx.fill();
        ctx.lineWidth = 1;
        ctx.strokeStyle = color(theme.soft, 0.55);
        ctx.stroke();

        ctx.fillStyle = color(theme.soft, 1);
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(label, 0, 1);
        ctx.restore();
      });
    });
  };

  const drawPlanet = () => {
    const glow = ctx.createRadialGradient(cx, cy, radius * 0.9, cx, cy, radius * 1.5);
    glow.addColorStop(0, color(theme.accent, 0.3 * enter));
    glow.addColorStop(1, color(theme.accent, 0));
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, height);

    const body = ctx.createLinearGradient(0, cy - radius, 0, cy - radius + height * 0.4);
    body.addColorStop(0, color(theme.accent, 0.28));
    body.addColorStop(1, color(theme.surface, 1));

    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fillStyle = color(theme.surface, 1);
    ctx.fill();
    ctx.fillStyle = body;
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = color(theme.soft, 0.7 * enter);
    ctx.stroke();

    const spin = time * 0.12;
    const cos = Math.cos(spin);
    const sin = Math.sin(spin);
    const fade = enter * (1 - landing);

    ctx.fillStyle = color(theme.soft, 1);

    dots.forEach(({ x, y, z }) => {
      const rx = x * cos + z * sin;
      const rz = z * cos - x * sin;
      if (rz < 0) return;

      const light = clamp(rz * 0.55 - rx * 0.4 - y * 0.45);
      const land = Math.sin(x * 4 + y * 2) + Math.sin(y * 5 - z * 3) > 0.35;
      const size = (land ? 2.4 : 1.2) * (radius / base) ** 0.35;

      ctx.globalAlpha = (land ? 0.25 + light * 0.75 : light * 0.4) * fade;
      ctx.fillRect(cx + rx * radius, cy + y * radius, size, size);
    });

    ctx.globalAlpha = 1;
  };

  ctx.clearRect(0, 0, width, height);
  drawRings(false);
  drawTiles(false);
  drawPlanet();
  drawRings(true);
  drawTiles(true);
}

function usePlanetScene(
  sectionRef: RefObject<HTMLElement | null>,
  canvasRef: RefObject<HTMLCanvasElement | null>
) {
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
      surface: read("--base"),
      font: styles.fontFamily,
    };

    const dots = createSphere(window.innerWidth < 600 ? 900 : 2200);
    let frameId = 0;

    /* Mouse hover on desktop, finger drag on touch screens. No gyroscope. */
    const target = { x: 0, y: 0 };
    const tilt = { x: 0, y: 0 };

    const steer = ({ clientX, clientY }: PointerEvent) => {
      target.x = clamp((clientX / window.innerWidth) * 2 - 1, -1, 1);
      target.y = clamp((clientY / window.innerHeight) * 2 - 1, -1, 1);
    };

    const release = () => {
      target.x = 0;
      target.y = 0;
    };

    const releaseEvents = ["pointerleave", "pointerup", "pointercancel"];

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      section.addEventListener("pointermove", steer);
      releaseEvents.forEach((name) => section.addEventListener(name, release));
    }

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio, 2);
      canvas.width = canvas.clientWidth * ratio;
      canvas.height = canvas.clientHeight * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const render = (now: number) => {
      const { top, height } = section.getBoundingClientRect();
      const progress = clamp(-top / (height - canvas.clientHeight));

      section.style.setProperty(
        "--title",
        String(ramp(progress, 0.2, 0.35) * (1 - ramp(progress, 0.6, 0.75)))
      );

      tilt.x = lerp(tilt.x, target.x, 0.08);
      tilt.y = lerp(tilt.y, target.y, 0.08);

      drawScene(ctx, dots, theme, {
        width: canvas.clientWidth,
        height: canvas.clientHeight,
        time: now / 1000,
        progress,
        tilt,
      });

      frameId = requestAnimationFrame(render);
    };

    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frameId);
      if (entry.isIntersecting) frameId = requestAnimationFrame(render);
    });

    const sizing = new ResizeObserver(resize);

    visibility.observe(section);
    sizing.observe(canvas);

    return () => {
      cancelAnimationFrame(frameId);
      visibility.disconnect();
      sizing.disconnect();
      section.removeEventListener("pointermove", steer);
      releaseEvents.forEach((name) => section.removeEventListener(name, release));
    };
  }, [sectionRef, canvasRef]);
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

const decorations = [
  "portrait-orbit",
  "portrait-sphere sphere-left",
  "portrait-sphere sphere-right",
  "portrait-star star-one",
  "portrait-star star-two",
  "portrait-star star-three",
];

function Portrait() {
  const ref = useRef<HTMLDivElement>(null);
  const [onTilt] = useState(() => (x: number, y: number) => {
    ref.current?.style.setProperty("--x", x.toFixed(3));
    ref.current?.style.setProperty("--y", y.toFixed(3));
  });

  useTilt(onTilt);

  return (
    <div ref={ref} className="portrait">
      <div className="portrait-decoration" aria-hidden="true">
        {decorations.map((name) => (
          <span key={name} className={name} />
        ))}
      </div>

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
    </div>
  );
}

function SocialLinks() {
  return socials.map(({ label, href }) => (
    <a key={label} href={href} target="_blank" rel="noreferrer">
      {label} ↗
    </a>
  ));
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
    <section className="hero container" id="home">
      <div>
        <p className="eyebrow">{hero.eyebrow}</p>

        <h1 className="hero-title">
          {hero.title.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </h1>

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
      </div>

      <Portrait />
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
      <About />
      <Experience />
      <Work />
      <Education />
      <PlanetTransition />
      <Skills />
      <Contact />
      <Footer />
    </main>
  );
}