
"use client";

const projects = [
  {
    number: "01",
    name: "VelType",
    subtitle: "Online Typing Platform",
    description:
      "An interactive typing platform with structured lessons and WPM tests to improve typing speed and accuracy.",
    tags: ["HTML", "CSS", "JavaScript"],
    link: "https://veltype.vercel.app",
    image: "/images/veltype-preview.png",
    imageAlt: "VelType typing platform website preview",
  },
  {
    number: "02",
    name: "Bizvero",
    subtitle: "Digital Business Platform",
    description:
      "Helping small businesses grow digitally through online catalogues, digital storefronts and optional buying features.",
    tags: ["HTML", "CSS", "JavaScript", "Supabase"],
    link: "https://bizvero.vercel.app",
    image: "/images/bizvero-preview.png",
    imageAlt: "Bizvero digital storefront website preview",
  },
];

const capabilities = [
  {
    title: "Frontend Development",
    description:
      "Building responsive and interactive interfaces using modern web technologies.",
  },
  {
    title: "Web Development",
    description:
      "Creating clean, functional and user-friendly websites for the web.",
  },
  {
    title: "UI Implementation",
    description:
      "Turning design concepts into attractive and consistent web experiences.",
  },
  {
    title: "Backend Integration",
    description:
      "Connecting applications with databases and backend services.",
  },
  {
    title: "Responsive Design",
    description:
      "Making websites work smoothly across mobile, tablet and desktop.",
  },
  {
    title: "Problem Solving",
    description:
      "Writing organised code and solving practical development challenges.",
  },
];

const technologies = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "Supabase",
  "Git & GitHub",
  "Next.js",
];

const process = [
  {
    number: "01",
    title: "IDEA",
    description: "Understand the purpose and define the project.",
  },
  {
    number: "02",
    title: "PLAN",
    description: "Structure the layout, features and user experience.",
  },
  {
    number: "03",
    title: "DEVELOP",
    description: "Build the experience with clean, organised code.",
  },
  {
    number: "04",
    title: "TEST",
    description: "Check functionality, responsiveness and performance.",
  },
  {
    number: "05",
    title: "DEPLOY",
    description: "Launch the project and make it available online.",
  },
];

export default function Home() {
  return (
    <main className="portfolio" id="top">
      {/* NAVIGATION */}
      <header className="navbar">
        <a href="#top" className="logo" aria-label="RS home">
          RS<span>.</span>
        </a>

        <nav className="nav-links">
          <a href="#about">ABOUT</a>
          <a href="#experience">EXPERIENCE</a>
          <a href="#work">WORK</a>
          <a href="#skills">SKILLS</a>
          <a href="#contact" className="talk-button">
            LET'S TALK <span>↗</span>
          </a>
        </nav>

        <a href="#work" className="mobile-menu" aria-label="View projects">
          ☰
        </a>
      </header>

      {/* HERO */}
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">HELLO, I'M SANTOSH</p>

          <h1 className="hero-title">
            FULL STACK
            <br />
            <span>WEB DEVELOPER</span>
          </h1>

          <p className="hero-description">
            I build modern, responsive and user-friendly web experiences
            with a focus on thoughtful design, clean code and functionality.
          </p>

          <div className="hero-actions">
            <a href="#work" className="primary-button">
              VIEW MY PROJECTS <span>↗</span>
            </a>

            <a href="#contact" className="text-button">
              LET'S CONNECT
            </a>
          </div>

          <div className="social-links">
            <a href="https://github.com/" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href="mailto:your-email@example.com">Email</a>
          </div>
        </div>

        {/* Replace this portrait area with your own image later */}
        <div className="hero-visual">
          <div className="hero-glow" />
          <div className="portrait-frame">
            <div className="portrait-placeholder">
              <span>RS</span>
            </div>
          </div>

          <div className="hero-caption">
            <span>FOCUSED ON</span>
            <strong>BUILDING</strong>
            <span>WEB EXPERIENCES</span>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="stats">
        <div className="stat">
          <span className="stat-label">PROJECTS</span>
          <strong>02</strong>
          <p>Personal Projects</p>
        </div>

        <div className="stat">
          <span className="stat-label">EXPERIENCE</span>
          <strong>01</strong>
          <p>Internship</p>
        </div>

        <div className="stat">
          <span className="stat-label">TECH STACK</span>
          <strong>06</strong>
          <p>Technologies</p>
        </div>

        <div className="stat">
          <span className="stat-label">MINDSET</span>
          <strong>∞</strong>
          <p>Always Learning</p>
        </div>
      </section>

      {/* ABOUT ME */}
      <section className="about-section section" id="about">
        <div className="section-label">
          <span>01</span>
          ABOUT ME
        </div>

        <div className="about-content">
          <h2>
            Turning ideas into
            <span> digital experiences.</span>
          </h2>

          <div className="about-text">
            <p>
              I'm a web developer interested in building modern websites
              that are useful, intuitive and enjoyable to use.
            </p>

            <p>
              I enjoy exploring new technologies, improving my development
              skills and turning ideas into working projects. My focus is
              on learning through practical development and continuously
              improving the way I build for the web.
            </p>

            <a href="#skills" className="text-button">
              EXPLORE MY SKILLS <span>↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="experience-section section" id="experience">
        <div className="section-top">
          <div className="section-label">
            <span>02</span>
            EXPERIENCE
          </div>
        </div>

        <article className="experience-card">
          <div className="experience-left">
            <span className="experience-type">INTERNSHIP</span>
            <h2>Rainbow Media Tech</h2>
            <p className="experience-role">
              SEO Expert · Frontend Development · Backend System Design
            </p>
          </div>

          <div className="experience-right">
            <p>
              Gained practical exposure to website optimisation, frontend
              development and backend system design while working with
              digital tools and real-world development practices.
            </p>

            <div className="experience-tags">
              <span>SEO</span>
              <span>Frontend</span>
              <span>Backend System Design</span>
            </div>
          </div>
        </article>
      </section>

      {/* FEATURED WORK */}
      <section className="section work-section" id="work">
        <div className="section-top">
          <div className="section-label">
            <span>03</span>
            FEATURED WORK
          </div>

          <span className="section-note">SELECTED PROJECTS</span>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="project-image"
                aria-label={`Visit ${project.name}`}
              >
                <img
                  src={project.image}
                  alt={project.imageAlt}
                />
                <span className="project-image-arrow">↗</span>
              </a>

              <div className="project-info">
                <div className="project-heading">
                  <span className="project-number">{project.number}</span>
                  <div>
                    <h3>{project.name}</h3>
                    <p>{project.subtitle}</p>
                  </div>
                </div>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="project-bottom">
                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    LIVE PROJECT ↗
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* EDUCATION */}
      <section className="education-section section" id="education">
        <div className="section-label">
          <span>04</span>
          EDUCATION
        </div>

        <div className="education-content">
          <div>
            <span className="education-overline">ACADEMIC BACKGROUND</span>
            <h2>Learning today.<br />Building for tomorrow.</h2>
          </div>

          <div className="education-details">
            {/* Replace these details with your actual course and college */}
            <h3>Bachelor of Science Information Technology (B.Sc.IT)</h3>
            <p>Abhinav College of Arts, Commerce & Science /Mumbai University </p>
            <span>Graduation Year 2027</span>
          </div>
        </div>
      </section>

      {/* CAPABILITIES + TECHNOLOGIES */}
      <section className="skills-layout section" id="skills">
        <div className="capabilities">
          <div className="section-label">
            <span>05</span>
            CAPABILITIES
          </div>

          <div className="capability-grid">
            {capabilities.map((item, index) => (
              <article className="capability" key={item.title}>
                <span className="capability-number">
                  0{index + 1}
                </span>

                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="technology-section">
          <div className="section-label">
            TECHNOLOGIES
          </div>

          <div className="technology-grid">
            {technologies.map((technology, index) => (
              <div className="technology-card" key={technology}>
                <span>0{index + 1}</span>
                <strong>{technology}</strong>
              </div>
            ))}
          </div>

          <div className="learning-note">
            <span className="learning-dot" />
            <p>
              Continuously learning, experimenting and improving
              through practical projects.
            </p>
          </div>
        </div>
      </section>

      {/* DEVELOPMENT PROCESS */}
      <section className="process-section section">
        <div className="section-top">
          <div className="section-label">
            <span>06</span>
            MY DEVELOPMENT PROCESS
          </div>

          <span className="section-note">
            FROM IDEA TO DEPLOYMENT
          </span>
        </div>

        <div className="process-panel">
          {process.map((step) => (
            <article className="process-step" key={step.number}>
              <span className="process-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact-section" id="contact">
        <div className="contact-content">
          <span className="contact-overline">
            HAVE AN IDEA?
          </span>

          <h2>
            Let's build
            <br />
            <span>something meaningful.</span>
          </h2>

          <p>
            I'm open to opportunities, collaborations and projects
            that help me learn, grow and create.
          </p>

          <a
            href="mailto: ritvikjadhav338@gmail.com.com"
            className="primary-button"
          >
            GET IN TOUCH <span>↗</span>
          </a>
        </div>

        <div className="contact-links">
          <a href="mailto: ritvikjadhav338@gmail.com">
            EMAIL <span>↗</span>
          </a>

          <a href="https://github.com/" target="_blank" rel="noreferrer">
            GITHUB <span>↗</span>
          </a>

          <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
            LINKEDIN <span>↗</span>
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#top" className="logo">
          RS<span>.</span>
        </a>

        <span>© 2026 RS. ALL RIGHTS RESERVED.</span>

        <div className="footer-links">
          <a href="#about">ABOUT</a>
          <a href="#experience">EXPERIENCE</a>
          <a href="#work">WORK</a>
          <a href="#top">BACK TO TOP ↑</a>
        </div>
      </footer>
    </main>
  );
}
