"use client";

import { useEffect, useRef, useState } from "react";

const EMAIL = "webriitviik@gmail.com";
const GITHUB_URL = "https://github.com/ritvikjadhav";
// NOTE: LinkedIn profile URLs look like https://www.linkedin.com/in/your-handle
const LINKEDIN_URL = "https://linkedin.com/ritvikjadhav";
const RESUME_URL = "/resume.pdf"; // put your resume in /public/resume.pdf

const projects = [
  {
    number: "01",
    name: "VelType",
    category: "Typing Platform",
    description:
      "An interactive typing platform with structured lessons and WPM tests to improve typing speed and accuracy.",
    stack: ["HTML", "CSS", "JavaScript"],
    link: "https://veltype.vercel.app",
    repo: "", // e.g. "https://github.com/ritvikjadhav/veltype"
    image: "/veltype.png", // screenshot in /public/projects/
    style: "veltype",
    previewText: "TYPE BETTER.",
    previewSub: "Practice · Improve · Repeat",
  },
  {
    number: "02",
    name: "Bizvero",
    category: "Digital Business Platform",
    description:
      "Helping small businesses build digital catalogues, storefronts and explore online selling.",
    stack: ["HTML", "CSS", "JavaScript", "Supabase"],
    link: "https://bizvero.vercel.app",
    repo: "",
    image: "/bizvero.png",
    style: "bizvero",
    previewText: "YOUR BUSINESS.",
    previewSub: "One digital storefront.",
  },
];

const capabilities = [
  {
    number: "01",
    title: "Frontend Development",
    text: "Building responsive, interactive interfaces with modern web technologies.",
  },
  {
    number: "02",
    title: "Web Development",
    text: "Creating clean, functional and user-friendly websites.",
  },
  {
    number: "03",
    title: "UI Implementation",
    text: "Turning design ideas into consistent and engaging web experiences.",
  },
  {
    number: "04",
    title: "Backend Integration",
    text: "Connecting applications with databases and backend services.",
  },
  {
    number: "05",
    title: "Responsive Design",
    text: "Building experiences that work smoothly across different screen sizes.",
  },
  {
    number: "06",
    title: "Problem Solving",
    text: "Learning by solving practical development challenges.",
  },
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

const stats = [
  { number: "02", label: "Live projects" },
  { number: "01", label: "Internship" },
  { number: String(technologies.length).padStart(2, "0"), label: "Technologies" },
  { number: "2027", label: "B.Sc.IT graduate" },
];

const process = [
  {
    number: "01",
    title: "IDEA",
    text: "Understand the purpose and define what needs to be built.",
  },
  {
    number: "02",
    title: "PLAN",
    text: "Structure the layout, features and user experience.",
  },
  {
    number: "03",
    title: "DEVELOP",
    text: "Build with clean, organised and maintainable code.",
  },
  {
    number: "04",
    title: "TEST",
    text: "Check functionality, responsiveness and performance.",
  },
  {
    number: "05",
    title: "DEPLOY",
    text: "Launch the project and make it available online.",
  },
];

function Reveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`reveal ${className}`}>{children}</div>;
}

function ScrollString() {
  const svgRef = useRef<SVGSVGElement>(null);
  const lineRef = useRef<SVGPathElement>(null);
  const glowRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    const line = lineRef.current;
    const glow = glowRef.current;
    const dot = dotRef.current;
    const root = svg?.parentElement;
    if (!svg || !line || !glow || !dot || !root) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const step = 8;
    let total = 0;
    let ys: number[] = [];
    let rootTop = 0;
    let raf = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const smooth = (p: [number, number][]) => {
      let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
      for (let i = 0; i < p.length - 1; i++) {
        const p0 = p[i - 1] || p[i];
        const p1 = p[i];
        const p2 = p[i + 1];
        const p3 = p[i + 2] || p2;
        const c1x = p1[0] + (p2[0] - p0[0]) / 6;
        const c1y = p1[1] + (p2[1] - p0[1]) / 6;
        const c2x = p2[0] - (p3[0] - p1[0]) / 6;
        const c2y = p2[1] - (p3[1] - p1[1]) / 6;
        d += ` C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
      }
      return d;
    };

    const update = () => {
      raf = 0;
      if (!total) return;
      let drawn = total;

      if (!reduce) {
        // the draw point eases from 72% down the screen to the very bottom,
        // so the line always finishes exactly when you reach the footer
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const frac = Math.min(1, Math.max(0, window.scrollY / maxScroll));
        const target = window.scrollY + window.innerHeight * (0.72 + 0.28 * frac) - rootTop;
        let lo = 0;
        let hi = ys.length - 1;
        while (lo < hi) {
          const mid = (lo + hi) >> 1;
          if (ys[mid] >= target) hi = mid;
          else lo = mid + 1;
        }
        drawn = Math.min(total, lo * step);
      }

      const offset = String(total - drawn);
      line.style.strokeDashoffset = offset;
      glow.style.strokeDashoffset = offset;

      const pt = line.getPointAtLength(drawn);
      dot.setAttribute("cx", String(pt.x));
      dot.setAttribute("cy", String(pt.y));
      dot.style.opacity = reduce ? "0" : "1";
    };

    const build = () => {
      const rr = root.getBoundingClientRect();
      const W = root.clientWidth;
      const H = rr.height;
      rootTop = rr.top + window.scrollY;

      const rel = (el: Element) => {
        const r = el.getBoundingClientRect();
        return { t: r.top - rr.top, h: r.height };
      };
      const padTop = (el: Element) => parseFloat(getComputedStyle(el).paddingTop) || 0;
      const padBottom = (el: Element) => parseFloat(getComputedStyle(el).paddingBottom) || 0;

      const pad = Math.min(72, Math.max(20, W * 0.05));
      const container = Math.min(1240, W - 2 * pad);
      const margin = (W - container) / 2;
      const xL = Math.max(10, margin * 0.5);
      const xR = W - xL;

      const pts: [number, number][] = [];

      // 1. HERO: your original CSS curve stays. The string leaves the hero
      //    from its right edge, exactly where that curve fades out.
      const hero = root.querySelector(".hero");
      if (hero) {
        const { t, h } = rel(hero);
        pts.push(
          [W + 12, t + h * 0.51],
          [xR + 18, t + h * 0.78],
          [xR - 8, t + h * 0.98]
        );
      }

      // quiet glide down the right edge past About + Experience
      const about = root.querySelector("#about");
      if (about) {
        const { t, h } = rel(about);
        pts.push([xR + 12, t + h * 0.55]);
      }
      const exp = root.querySelector("#experience");
      if (exp) {
        const { t, h } = rel(exp);
        pts.push([xR - 8, t + h * 0.5]);
      }

      // 2. WORK: big swoop across the empty gap above the heading,
      //    then a deeper wave down the left edge
      const work = root.querySelector("#work");
      if (work) {
        const { t, h } = rel(work);
        const g = padTop(work);
        const body = h - g;
        pts.push(
          [W * 0.78, t + g * 0.2],
          [W * 0.45, t + g * 0.52],
          [W * 0.16, t + g * 0.82],
          [xL - 6, t + g + body * 0.12],
          [xL + 20, t + g + body * 0.34],
          [xL - 8, t + g + body * 0.58],
          [xL + 16, t + g + body * 0.8],
          [xL, t + h - 10]
        );
      }

      // quiet glide down the left edge past Education
      const edu = root.querySelector("#education");
      if (edu) {
        const { t, h } = rel(edu);
        pts.push([xL + 10, t + h * 0.6]);
      }

      // 3. SKILLS: a different arc, dipping then rising, then a calm right edge
      const skills = root.querySelector("#skills");
      if (skills) {
        const { t, h } = rel(skills);
        const g = padTop(skills);
        const body = h - g;
        pts.push(
          [xL + 14, t + g * 0.12],
          [W * 0.3, t + g * 0.78],
          [W * 0.6, t + g * 0.3],
          [xR + 4, t + g * 0.7],
          [xR - 10, t + g + body * 0.4],
          [xR + 6, t + g + body * 0.85]
        );
      }

      // quiet glide down the right edge past Process
      const proc = root.querySelector(".process-section");
      if (proc) {
        const { t, h } = rel(proc);
        pts.push([xR - 4, t + h * 0.6]);
      }

      // 4. CONTACT -> FOOTER: wide flowing finish that lands in the footer
      const contact = root.querySelector("#contact");
      const footer = root.querySelector(".footer");
      if (contact && footer) {
        const c = rel(contact);
        const f = rel(footer);
        const pb = padBottom(contact);
        pts.push(
          [xR, c.t + c.h * 0.16],
          [W * 0.9, c.t + c.h * 0.46],
          [W * 0.7, c.t + c.h - pb * 0.85],
          [W * 0.5, c.t + c.h - pb * 0.3],
          [W * 0.34, f.t + 8],
          [W * 0.2, f.t + 24]
        );
      }

      if (pts.length < 2) return;

      svg.setAttribute("width", String(W));
      svg.setAttribute("height", String(H));
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);

      const d = smooth(pts);
      line.setAttribute("d", d);
      glow.setAttribute("d", d);

      total = line.getTotalLength();
      const n = Math.ceil(total / step);
      ys = [];
      let max = -Infinity;
      for (let i = 0; i <= n; i++) {
        const p = line.getPointAtLength(Math.min(i * step, total));
        max = Math.max(max, p.y);
        ys.push(max);
      }

      line.style.strokeDasharray = String(total);
      glow.style.strokeDasharray = String(total);
      update();
    };

    const queueBuild = () => {
      clearTimeout(timer);
      timer = setTimeout(build, 120);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    build();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", queueBuild);
    window.addEventListener("load", queueBuild);
    const ro = new ResizeObserver(queueBuild);
    ro.observe(root);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", queueBuild);
      window.removeEventListener("load", queueBuild);
      ro.disconnect();
      clearTimeout(timer);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <svg ref={svgRef} className="string-svg" aria-hidden="true">
      <path ref={glowRef} className="string-glow" />
      <path ref={lineRef} className="string-line" />
      <circle ref={dotRef} className="string-dot" r="5" />
    </svg>
  );
}


function ZoomTransition() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const clamp = (v: number) => Math.min(1, Math.max(0, v));
    let raf = 0;

    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const p = clamp(-rect.top / (rect.height - window.innerHeight));
      const t = clamp(p / 0.8);

      el.style.setProperty("--scale", (70 ** t).toFixed(3));
      el.style.setProperty("--maskop", (1 - clamp((p - 0.8) / 0.2)).toFixed(3));
      el.style.setProperty("--rscale", (1.25 - 0.25 * t).toFixed(3));
      el.style.setProperty("--title", clamp((p - 0.5) / 0.3).toFixed(3));
      el.style.setProperty("--hint", (1 - clamp(p / 0.1)).toFixed(3));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="zoom-section" ref={ref} aria-hidden="true">
      <div className="zoom-stage">
        {/* The scene that shows through the "27" */}
        <div className="zoom-reveal">
          <div className="zoom-reveal-inner">
            <span className="zoom-reveal-label">05 / CAPABILITIES</span>
            <h2>
              What I&apos;m <span>building with.</span>
            </h2>
            <p>{technologies.join("  ·  ")}</p>
          </div>
        </div>

        {/* Dark layer with "27" cut out as a window */}
        <div className="zoom-mask">
          <span className="zoom-text">
            <span className="zoom-dim">20</span>
            <span className="zoom-main">27</span>
          </span>
        </div>

        <span className="zoom-hint">GRADUATING · B.SC.IT · SCROLL ↓</span>
      </div>
    </div>
  );
}

function Portrait() {
  const [imageLoaded, setImageLoaded] = useState(true);

  return (
    <div className="portrait-shell">
      {/* Decorative orbital composition */}
      <div className="portrait-decoration" aria-hidden="true">
        <span className="portrait-orbit portrait-orbit-inner" />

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

      <div className="portrait-glow" />

      <div className="portrait-frame">
        {imageLoaded ? (
          <img
            src="/profile.png"
            alt="Portrait of Ritvik"
            className="portrait-image"
            onError={() => setImageLoaded(false)}
          />
        ) : (
          <div className="portrait-placeholder">
            <span>RS.</span>
            <small>YOUR PORTRAIT</small>
          </div>
        )}
      </div>

      <div className="portrait-caption">
        <span className="status-dot" />
        <span>Focused on building for the web</span>
      </div>
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="portfolio">
      <ScrollString />

      {/* NAVIGATION */}
      <header className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          RS<span>.</span>
        </a>

        <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
          <a href="#about" onClick={closeMenu}>ABOUT</a>
          <a href="#experience" onClick={closeMenu}>EXPERIENCE</a>
          <a href="#work" onClick={closeMenu}>WORK</a>
          <a href="#skills" onClick={closeMenu}>SKILLS</a>
          <a href="#contact" className="nav-contact" onClick={closeMenu}>
            LET&apos;S TALK <span>↗</span>
          </a>
        </nav>

        <button
          className={`menu-toggle ${menuOpen ? "menu-active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
        </button>
      </header>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-orb" />

        <div className="hero-inner">
          <div className="hero-copy">
            <Reveal>
              <p className="eyebrow">
                HELLO, I&apos;M RITVIK <span>—</span>
              </p>
            </Reveal>

            <h1 className="hero-title">
              <span className="title-line reveal">FULL STACK</span>
              <span className="title-line reveal">WEB</span>
              <span className="title-line title-accent reveal">
                DEVELOPER<span className="title-dot">.</span>
              </span>
            </h1>

            <Reveal>
              <p className="hero-description">
                I build modern, responsive and user-friendly web experiences
                with a focus on thoughtful design, clean code and functionality.
              </p>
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
              <a href={RESUME_URL} download className="resume-link">
                RESUME ↓
              </a>
              <a href={GITHUB_URL} target="_blank" rel="noreferrer">
                GITHUB ↗
              </a>
              <a href={LINKEDIN_URL} target="_blank" rel="noreferrer">
                LINKEDIN ↗
              </a>
              <a href={`mailto:${EMAIL}`}>EMAIL ↗</a>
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
          {stats.map((stat, index) => (
            <Reveal className="stat" key={stat.label}>
              <span className="stat-label">{stat.label}</span>
              <span className="stat-number">{stat.number}</span>
              <span className="stat-index">0{index + 1}</span>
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
          <p className="about-lead">
            I&apos;m a web developer interested in building modern websites
            that are useful, intuitive and enjoyable to use.
          </p>

          <p className="about-text">
            I enjoy exploring new technologies, improving my development skills
            and turning ideas into working projects. My focus is on learning
            through practical development and continuously improving the way I
            build for the web.
          </p>

          <a href="#skills" className="text-link">
            EXPLORE MY SKILLS <span>↗</span>
          </a>
        </Reveal>
      </section>

      {/* EXPERIENCE */}
      <section className="section experience-section" id="experience">
        <Reveal className="section-heading section-heading-row">
          <span className="section-number">02 / EXPERIENCE</span>
          <span className="section-side-label">LEARNING THROUGH PRACTICE</span>
        </Reveal>

        <Reveal className="experience-card">
          <div className="experience-meta">
            <span className="experience-tag">INTERNSHIP</span>
            <span className="experience-number">01</span>
          </div>

          <div className="experience-main">
            <h3>Rainbow Media Tech</h3>
            <p className="experience-role">
              SEO · Frontend Development · Backend System Design
            </p>
            <p className="experience-description">
              Gained practical exposure to website optimisation, frontend
              development and backend system design while working with digital
              tools and real-world development practices.
            </p>

            <div className="experience-tags">
              <span>SEO</span>
              <span>Frontend</span>
              <span>System Design</span>
            </div>
          </div>
        </Reveal>
      </section>

      {/* PROJECTS */}
      <section className="section work-section" id="work">
        <Reveal className="section-heading section-heading-row">
          <span className="section-number">03 / SELECTED WORK</span>
          <span className="section-side-label">PROJECTS BUILT WITH PURPOSE</span>
        </Reveal>

        <div className="projects-grid">
          {projects.map((project) => (
            <Reveal className="project-card" key={project.name}>
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className={`project-visual ${project.style}`}
                aria-label={`Open ${project.name} live demo`}
              >
                {/* Screenshot sits on top; if the file is missing it hides
                    itself and the text preview underneath shows instead. */}
                <img
                  src={project.image}
                  alt={`${project.name} screenshot`}
                  className="project-shot"
                  loading="lazy"
                  onError={(e) => (e.currentTarget.style.display = "none")}
                />

                <div className="project-visual-top">
                  <span>{project.name}</span>
                  <span>↗</span>
                </div>

                <div className="project-visual-content">
                  <span className="project-visual-kicker">
                    DIGITAL EXPERIENCE
                  </span>
                  <h3>{project.previewText}</h3>
                  <p>{project.previewSub}</p>
                  <span className="project-visual-index">
                    PROJECT {project.number}
                  </span>
                </div>
              </a>

              <div className="project-details">
                <div className="project-info">
                  <span className="project-number">{project.number}</span>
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
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="project-action"
                    >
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
      <section className="section education-section" id="education">
        <Reveal className="section-heading section-heading-row">
          <span className="section-number">04 / EDUCATION</span>
          <span className="section-side-label">ACADEMIC BACKGROUND</span>
        </Reveal>

        <Reveal className="education-card">
          <div className="education-top">
            <span>UNDERGRADUATE</span>
            <span>2027</span>
          </div>

          <h3>Bachelor of Science</h3>
          <h4>Information Technology (B.Sc.IT)</h4>

          <p className="education-institution">
            Abhinav College of Arts, Commerce &amp; Science
            <br />
            Mumbai University
          </p>

          <div className="education-bottom">
            <span>Learning today.</span>
            <span>Building for tomorrow.</span>
          </div>
        </Reveal>
      </section>

      {/* 27 PORTAL TRANSITION */}
      <ZoomTransition />

      {/* SKILLS */}
      <section className="section skills-section" id="skills">
        <Reveal className="section-heading section-heading-row">
          <span className="section-number">05 / CAPABILITIES</span>
          <span className="section-side-label">WHAT I&apos;M DEVELOPING</span>
        </Reveal>

        <div className="skills-layout">
          <div className="capability-grid">
            {capabilities.map((capability) => (
              <Reveal className="capability" key={capability.number}>
                <span className="capability-number">{capability.number}</span>
                <div>
                  <h3>{capability.title}</h3>
                  <p>{capability.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="technology-panel">
            <span className="panel-label">TECHNOLOGIES</span>

            <div className="technology-list">
              {technologies.map((technology, index) => (
                <div className="technology" key={technology}>
                  <span>0{index + 1}</span>
                  <strong>{technology}</strong>
                </div>
              ))}
            </div>

            <p className="technology-note">
              Continuously learning, experimenting and improving through
              practical projects.
            </p>
          </Reveal>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section process-section">
        <Reveal className="section-heading section-heading-row">
          <span className="section-number">06 / MY PROCESS</span>
          <span className="section-side-label">FROM IDEA TO DEPLOYMENT</span>
        </Reveal>

        <div className="process-grid">
          {process.map((step) => (
            <Reveal className="process-step" key={step.number}>
              <span className="process-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact-section" id="contact">
        <Reveal className="contact-inner">
          <span className="section-number">HAVE AN IDEA?</span>

          <h2>
            Let&apos;s build
            <br />
            <span>something meaningful.</span>
          </h2>

          <p>
            I&apos;m open to opportunities, collaborations and projects that
            help me learn, grow and create.
          </p>

          <a href={`mailto:${EMAIL}`} className="button button-primary">
            GET IN TOUCH <span>↗</span>
          </a>
        </Reveal>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="footer-logo">
          RS<span>.</span>
        </a>

        <div className="footer-links">
          <a href={`mailto:${EMAIL}`}>EMAIL ↗</a>
          <a href={GITHUB_URL} target="_blank" rel="noreferrer">
            GITHUB ↗
          </a>
          <a href={LINKEDIN_URL} target="_blank" rel="noreferrer">
            LINKEDIN ↗
          </a>
        </div>

        <div className="footer-bottom">
          <span>© 2026 RS. ALL RIGHTS RESERVED.</span>
          <a href="#home">BACK TO TOP ↑</a>
        </div>
      </footer>
    </main>
  );
}