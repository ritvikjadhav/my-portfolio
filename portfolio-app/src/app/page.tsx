"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";

/* ---------- Content ---------- */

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

const sections = {
  about: { id: "about", label: "ABOUT", note: "" },
  experience: { id: "experience", label: "EXPERIENCE", note: "LEARNING THROUGH PRACTICE" },
  work: { id: "work", label: "WORK", note: "PROJECTS BUILT WITH PURPOSE" },
  education: { id: "education", label: "EDUCATION", note: "ACADEMIC BACKGROUND" },
  skills: { id: "skills", label: "SKILLS", note: "WHAT I BUILD WITH" },
};

const navSections = [
  sections.about,
  sections.experience,
  sections.work,
  sections.skills,
];

const hero = {
  eyebrow: "HELLO, I'M RITVIK",
  titleLines: ["FULL STACK", "WEB", "DEVELOPER"],
  description:
    "I build modern, responsive web experiences with a focus on thoughtful design, clean code and functionality.",
  scrollHint: "SCROLL TO EXPLORE",
  badges: { craft: ["DESIGN", "CODE"], status: ["AVAILABLE", "FOR PROJECTS"] },
};

const about = {
  title: "Turning ideas into",
  accent: "digital experiences.",
  lead: "I build websites that are useful, intuitive and enjoyable to use.",
  text: "I turn ideas into working products, from the interface to the database, and improve them through real use.",
  linkLabel: "EXPLORE MY SKILLS",
};

const experience = [
  {
    company: "Rainbow Media Tech",
    type: "INTERNSHIP",
    role: "SEO · Frontend Development · Backend System Design",
    description:
      "Worked on website optimisation, frontend development and backend system design.",
    tags: ["SEO", "Frontend", "System Design"],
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
  level: "UNDERGRADUATE",
  year: 2027,
  degree: "Bachelor of Science",
  field: "Information Technology (B.Sc.IT)",
  institution: "Abhinav College of Arts, Commerce & Science",
  university: "Mumbai University",
  motto: ["Learning today.", "Building for tomorrow."],
};

const capabilities = [
  {
    title: "Frontend",
    text: "Responsive, interactive interfaces built from design ideas.",
  },
  {
    title: "Backend Integration",
    text: "Connecting applications with databases and backend services.",
  },
  {
    title: "Deployment",
    text: "Testing, shipping and maintaining projects online.",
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

const contact = {
  eyebrow: "HAVE AN IDEA?",
  title: "Let's build",
  accent: "something meaningful.",
  text: "I'm open to internships, junior roles and collaborations.",
  cta: "GET IN TOUCH",
};

/* ---------- Helpers ---------- */

const pad = (value: number) => String(value).padStart(2, "0");

const sectionNumber = (id: string) =>
  pad(Object.keys(sections).indexOf(id) + 1);

/* ---------- Components ---------- */

type RevealProps = {
  children: ReactNode;
  className?: string;
};

function Reveal({ children, className = "" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        element.classList.add("revealed");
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

      <nav id="primary-nav" className={`nav-links ${isOpen ? "nav-open" : ""}`}>
        {navSections.map(({ id, label }) => (
          <a key={id} href={`#${id}`} onClick={close}>
            {label}
          </a>
        ))}

        <a href="#contact" className="nav-contact" onClick={close}>
          LET&apos;S TALK <span>↗</span>
        </a>
      </nav>

      <button
        type="button"
        className={`menu-toggle ${isOpen ? "menu-active" : ""}`}
        onClick={() => setIsOpen((open) => !open)}
        aria-label="Toggle navigation"
        aria-expanded={isOpen}
        aria-controls="primary-nav"
      >
        <span />
        <span />
      </button>
    </header>
  );
}

const MAX_TILT = 12;
const MAX_SHIFT = 14;
const GYRO_RANGE = 25;
const PHONE_REST_ANGLE = 45;

const DECORATIONS = [
  { className: "portrait-sphere portrait-sphere-left", glyph: "" },
  { className: "portrait-sphere portrait-sphere-right", glyph: "" },
  { className: "portrait-star portrait-star-one", glyph: "✦" },
  { className: "portrait-star portrait-star-two", glyph: "✧" },
  { className: "portrait-star portrait-star-three", glyph: "✦" },
];

const clamp = (value: number) => Math.max(-1, Math.min(1, value));

function Portrait() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const shell = ref.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!shell || reducedMotion.matches) return;

    const tilt = (x: number, y: number) => {
      const values = {
        "--rx": clamp(x) * MAX_TILT,
        "--ry": clamp(y) * -MAX_TILT,
        "--dx": clamp(x) * MAX_SHIFT,
        "--dy": clamp(y) * MAX_SHIFT,
      };

      Object.entries(values).forEach(([name, value]) => {
        shell.style.setProperty(name, value.toFixed(2));
      });
    };

    const onPointerMove = ({ clientX, clientY }: PointerEvent) => {
      tilt(
        (clientX / window.innerWidth) * 2 - 1,
        (clientY / window.innerHeight) * 2 - 1
      );
    };

    const onOrientation = ({ beta, gamma }: DeviceOrientationEvent) => {
      if (beta === null || gamma === null) return;

      tilt(gamma / GYRO_RANGE, (beta - PHONE_REST_ANGLE) / GYRO_RANGE);
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("deviceorientation", onOrientation);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("deviceorientation", onOrientation);
    };
  }, []);

  const { craft, status } = hero.badges;

  return (
    <div ref={ref} className="portrait-shell">
      <div className="portrait-decoration" aria-hidden="true">
        <span className="portrait-orbit" />

        {DECORATIONS.map(({ className, glyph }) => (
          <span key={className} className={className}>
            {glyph}
          </span>
        ))}

        <span className="portrait-label portrait-label-left">
          {craft[0]} <b>×</b> {craft[1]}
        </span>

        <span className="portrait-label portrait-label-right">
          <span className="portrait-label-dot" />
          <span>
            {status[0]}
            <br />
            {status[1]}
          </span>
        </span>
      </div>

      <div className="portrait-float">
        <div className="portrait-frame">
          <Image
            src={profile.portrait}
            alt={`Portrait of ${profile.firstName}`}
            fill
            priority
            sizes="(max-width: 900px) 62vw, 370px"
            className="portrait-image"
            draggable={false}
          />
        </div>
      </div>
    </div>
  );
}

/* ---------- Sections ---------- */

type Section = (typeof sections)[keyof typeof sections];

function SectionHeading({ id, label, note }: Section) {
  return (
    <Reveal className="section-heading section-heading-row">
      <span className="section-number">
        {sectionNumber(id)} / {label}
      </span>
      <span className="section-side-label">{note}</span>
    </Reveal>
  );
}

function SocialLinks() {
  return socials.map(({ label, href }) => (
    <a key={label} href={href} target="_blank" rel="noreferrer">
      {label} ↗
    </a>
  ));
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-orb" />

      <div className="hero-inner">
        <div className="hero-copy">
          <p className="eyebrow">
            {hero.eyebrow} <span>—</span>
          </p>

          <h1 className="hero-title">
            {hero.titleLines.map((line, index) => (
              <span key={line} className="title-line">
                {line}
                {index === hero.titleLines.length - 1 && (
                  <span className="title-dot">.</span>
                )}
              </span>
            ))}
          </h1>

          <p className="hero-description">{hero.description}</p>

          <div className="hero-actions">
            <a href={`#${sections.work.id}`} className="button button-primary">
              VIEW MY PROJECTS <span>↗</span>
            </a>
            <a href="#contact" className="button button-ghost">
              LET&apos;S CONNECT
            </a>
          </div>

          <div className="hero-socials">
            <a href={profile.resume} download className="resume-link">
              RESUME ↓
            </a>
            <SocialLinks />
          </div>
        </div>

        <div className="hero-portrait">
          <Portrait />
        </div>
      </div>

      <div className="hero-bottom">
        <span>{hero.scrollHint}</span>
        <span className="scroll-line" />
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section about-section" id={sections.about.id}>
      <Reveal className="section-heading">
        <span className="section-number">
          {sectionNumber(sections.about.id)} / {sections.about.label}
        </span>
        <h2>
          {about.title}
          <br />
          <span className="accent-text">{about.accent}</span>
        </h2>
      </Reveal>

      <Reveal>
        <p className="about-lead">{about.lead}</p>
        <p className="about-text">{about.text}</p>
        <a href={`#${sections.skills.id}`} className="text-link">
          {about.linkLabel} <span>↗</span>
        </a>
      </Reveal>
    </section>
  );
}

function Experience() {
  return (
    <section className="section" id={sections.experience.id}>
      <SectionHeading {...sections.experience} />

      {experience.map((job, index) => (
        <Reveal key={job.company} className="experience-card">
          <div className="experience-meta">
            <span className="experience-tag">{job.type}</span>
            <span className="experience-number">{pad(index + 1)}</span>
          </div>

          <div className="experience-main">
            <h3>{job.company}</h3>
            <p className="experience-role">{job.role}</p>
            <p className="experience-description">{job.description}</p>

            <div className="experience-tags">
              {job.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>
        </Reveal>
      ))}
    </section>
  );
}

function Work() {
  return (
    <section className="section" id={sections.work.id}>
      <SectionHeading {...sections.work} />

      <div className="projects-grid">
        {projects.map((project, index) => (
          <Reveal key={project.name} className="project-card">
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="project-visual"
              aria-label={`Open ${project.name} live demo`}
            >
              <Image
                src={project.image}
                alt={`${project.name} screenshot`}
                fill
                sizes="(max-width: 760px) 100vw, 620px"
                className="project-shot"
              />
            </a>

            <div className="project-details">
              <div>
                <span className="project-number">{pad(index + 1)}</span>
                <div className="project-info">
                  <h3>{project.name}</h3>
                  <p className="project-category">{project.category}</p>
                </div>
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
                  href={project.live}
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
  );
}

function Education() {
  return (
    <section className="section" id={sections.education.id}>
      <SectionHeading {...sections.education} />

      <Reveal className="education-card">
        <div className="education-top">
          <span>{education.level}</span>
          <span>{education.year}</span>
        </div>

        <h3>{education.degree}</h3>
        <h4>{education.field}</h4>

        <p className="education-institution">
          {education.institution}
          <br />
          {education.university}
        </p>

        <div className="education-bottom">
          {education.motto.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

function Skills() {
  return (
    <section className="section" id={sections.skills.id}>
      <SectionHeading {...sections.skills} />

      <div className="skills-layout">
        <div className="capability-grid">
          {capabilities.map((capability, index) => (
            <Reveal key={capability.title} className="capability">
              <span className="capability-number">{pad(index + 1)}</span>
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
              <div key={technology} className="technology">
                <span>{pad(index + 1)}</span>
                <strong>{technology}</strong>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <Reveal className="contact-inner">
        <span className="section-number">{contact.eyebrow}</span>

        <h2>
          {contact.title}
          <br />
          <span>{contact.accent}</span>
        </h2>

        <p>{contact.text}</p>

        <a href={`mailto:${profile.email}`} className="button button-primary">
          {contact.cta} <span>↗</span>
        </a>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <a href="#home" className="footer-logo">
        {profile.initials}
      </a>

      <div className="footer-links">
        <SocialLinks />
      </div>

      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} {profile.initials}. ALL RIGHTS RESERVED.
        </span>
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
      <Skills />
      <Contact />
      <Footer />
    </main>
  );
}
