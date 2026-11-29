
import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  Code2,
  Download,
  ExternalLink,
  FileText,
  Mail,
  Menu,
  Search,
  Sparkles,
  X,
  Layers3,
  Workflow,
} from 'lucide-react';

import { FaGithub, FaLinkedin } from 'react-icons/fa6';

import {
  academicWork,
  projects,
  profile,
  skills,
} from './data/portfolio';

type Category =
  | 'All'
  | 'AI & ML'
  | 'Web Development'
  | 'Automation'
  | 'Data Science';

const categories: Category[] = [
  'All',
  'AI & ML',
  'Web Development',
  'Automation',
  'Data Science',
];

function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      <p>{subtitle}</p>
    </div>
  );
}

export default function App() {
  const [activeCategory, setActiveCategory] =
    useState<Category>('All');

  const [search, setSearch] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showAll, setShowAll] = useState(false);

  const filteredProjects = useMemo(
    () =>
      projects.filter((project) => {
        const categoryMatch =
          activeCategory === 'All' ||
          project.category === activeCategory;

        const text = `
          ${project.title}
          ${project.description}
          ${project.technologies.join(' ')}
        `.toLowerCase();

        return (
          categoryMatch &&
          text.includes(search.toLowerCase())
        );
      }),
    [activeCategory, search]
  );

  const visibleProjects = showAll
    ? filteredProjects
    : filteredProjects.slice(0, 6);

  const nav = [
    ['About', '#about'],
    ['Skills', '#skills'],
    ['Projects', '#projects'],
    ['Learning', '#learning'],
    ['Experience', '#experience'],
    ['Contact', '#contact'],
  ];

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="topbar">
        <a className="brand" href="#home">
          <span className="brand-mark">JS</span>
          <span>
            JILANEE<span className="accent">.</span>
          </span>
        </a>

        <nav
          className={`nav-links ${
            mobileOpen ? 'nav-open' : ''
          }`}
        >
          {nav.map(([label, href]) => (
            <a
              key={label}
              href={href}
              onClick={() => setMobileOpen(false)}
            >
              {label}
            </a>
          ))}

          <a
            className="nav-cta"
            href="#contact"
            onClick={() => setMobileOpen(false)}
          >
            Let's talk <ArrowUpRight size={15} />
          </a>
        </nav>

        <button
          className="mobile-toggle"
          aria-label="Toggle navigation"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        {/* HERO SECTION */}

        <section id="home" className="hero container">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
          >
            <div className="availability">
              <span className="pulse-dot" />
              PORTFOLIO · PROJECTS · CONTINUOUS LEARNING
            </div>

            <p className="hero-kicker">Hello, I'm</p>

            <h1>
              Jilanee <span>Shaikh</span>
            </h1>

            <h2>
              Building at the intersection of{' '}
              <em>AI, data & software.</em>
            </h2>

            <p className="hero-description">
              {profile.intro}
            </p>

            <div className="hero-actions">
              <a
                className="button button-primary"
                href="#projects"
              >
                Explore my work <ArrowRight size={17} />
              </a>

              <a
                className="button button-secondary"
                href="./resume.pdf"
                target="_blank"
                rel="noreferrer"
              >
                <Download size={17} /> Resume PDF
              </a>
            </div>

            <div className="social-row">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
              >
                <FaGithub size={17} /> GitHub
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                <FaLinkedin size={17} /> LinkedIn
              </a>

              <a href={`mailto:${profile.email}`}>
                <Mail size={17} /> Email
              </a>
            </div>
          </motion.div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.12 }}
          >
            <div className="orbit orbit-a" />
            <div className="orbit orbit-b" />

            <div className="hero-core">
              <div className="core-icon">
                <Code2 size={48} />
              </div>

              <span>BUILD · LEARN · SHIP</span>

              <strong>
                Curiosity into
                <br />
                working systems.
              </strong>
            </div>

            <div className="float-card float-card-top">
              <Sparkles size={17} />
              <span>Generative AI</span>
            </div>

            <div className="float-card float-card-bottom">
              <Workflow size={17} />
              <span>Automation</span>
            </div>

            <div className="visual-caption">
              A growing collection of real work
            </div>
          </motion.div>

          <a className="scroll-cue" href="#about">
            <ArrowDown size={15} />
            SCROLL TO EXPLORE
          </a>
        </section>

        {/* ABOUT SECTION */}

        <section id="about" className="section container">
          <SectionHeading
            eyebrow="01 / ABOUT"
            title="A little about me"
            subtitle="A practical, project-led journey across technology and problem solving."
          />

          <div className="about-grid">
            <article className="glass-card about-main">
              <div className="card-icon">
                <BriefcaseBusiness />
              </div>

              <h3>What I work on</h3>

              <p>
                I enjoy turning ideas into useful digital
                products. My work and learning span
                AI-assisted applications, machine learning
                experiments, data analysis, full-stack
                development and workflow automation.
              </p>

              <p>
                This website is my public work index: a
                place to explore what I have built, what I
                am learning and the tools I use.
              </p>
            </article>

            <article className="glass-card about-focus">
              <span className="eyebrow">CURRENT FOCUS</span>

              <h3>Applied AI & intelligent workflows</h3>

              <p>
                Local AI, retrieval-augmented generation,
                agent orchestration, document intelligence
                and practical automation.
              </p>

              <div className="focus-tags">
                <span>RAG</span>
                <span>LLM apps</span>
                <span>Agents</span>
                <span>Data</span>
              </div>
            </article>
          </div>
        </section>

        {/* SKILLS SECTION */}

        <section id="skills" className="section container">
          <SectionHeading
            eyebrow="02 / TOOLKIT"
            title="Skills & technologies"
            subtitle="Tools and concepts I have used or explored across my projects."
          />

          <div className="skills-grid">
            {Object.entries(skills).map(
              ([group, items], index) => (
                <motion.article
                  className="glass-card skill-card"
                  key={group}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                >
                  <div className="skill-card-head">
                    <Layers3 size={19} />
                    <h3>{group}</h3>
                  </div>

                  <div className="skill-tags">
                    {items.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </motion.article>
              )
            )}
          </div>
        </section>

        {/* PROJECTS SECTION */}

        <section id="projects" className="section container">
          <SectionHeading
            eyebrow="03 / SELECTED WORK"
            title="Projects & builds"
            subtitle="Explore projects by discipline, search technologies, and follow the links to source code or live demos when published."
          />

          <div className="project-toolbar">
            <div className="filter-list">
              {categories.map((category) => (
                <button
                  key={category}
                  className={
                    activeCategory === category
                      ? 'filter active'
                      : 'filter'
                  }
                  onClick={() => {
                    setActiveCategory(category);
                    setShowAll(false);
                  }}
                >
                  {category}
                </button>
              ))}
            </div>

            <label className="search-box">
              <Search size={16} />

              <input
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                placeholder="Search projects or tools"
              />
            </label>
          </div>

          <div className="project-grid">
            {visibleProjects.map((project, index) => (
              <motion.article
                className="project-card"
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: (index % 3) * 0.07,
                }}
              >
                <div className="project-card-top">
                  <span className="project-type">
                    {project.category}
                  </span>

                  <span
                    className={`status status-${project.status
                      .toLowerCase()
                      .replace(' ', '-')}`}
                  >
                    {project.status}
                  </span>
                </div>

                <div className="project-symbol">
                  <Code2 size={25} />
                </div>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="tech-list">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="project-links">
                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Source code <FaGithub size={15} />
                    </a>
                  ) : (
                    <span className="link-pending">
                      Repository link to be added
                    </span>
                  )}

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Live demo <ExternalLink size={15} />
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="empty-state">
              No projects match that search. Try another
              keyword.
            </div>
          )}

          {filteredProjects.length > 6 && (
            <button
              className="button button-secondary show-more"
              onClick={() => setShowAll(!showAll)}
            >
              {showAll ? 'Show fewer' : 'Show all projects'}
              <ArrowDown size={16} />
            </button>
          )}
        </section>

        {/* LEARNING SECTION */}

        <section id="learning" className="section container">
          <SectionHeading
            eyebrow="04 / LEARNING LOG"
            title="Assignments & practical work"
            subtitle="A growing archive of coursework, experiments and hands-on exercises."
          />

          <div className="learning-list">
            {academicWork.map((item, index) => (
              <article
                className="learning-row"
                key={item.title}
              >
                <div className="learning-number">
                  0{index + 1}
                </div>

                <div className="learning-info">
                  <span className="eyebrow">
                    {item.type}
                  </span>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                  <div className="tech-list">
                    {item.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </div>

                <span className="learning-status">
                  {item.status}
                </span>
              </article>
            ))}
          </div>

          <p className="section-note">
            Add lab reports, screenshots, notebooks and
            submission links to the data file as you publish
            them. Do not upload private course credentials
            or restricted materials.
          </p>
        </section>

        {/* EXPERIENCE SECTION */}

        <section id="experience" className="section container">
          <SectionHeading
            eyebrow="05 / EXPERIENCE & EDUCATION"
            title="Professional journey"
            subtitle="A concise overview of experience and ongoing development."
          />

          <div className="timeline">
            <article className="timeline-item">
              <div className="timeline-marker" />

              <div className="timeline-content">
                <span className="eyebrow">
                  PROFESSIONAL EXPERIENCE
                </span>

                <h3>Design Engineer</h3>

                <p className="timeline-org">
                  IPSCOM Returnable Packaging
                </p>

                <p>
                  Professional experience in design
                  engineering, alongside continued
                  development in software, data and
                  AI-focused projects.
                </p>
              </div>
            </article>

            <article className="timeline-item">
              <div className="timeline-marker" />

              <div className="timeline-content">
                <span className="eyebrow">
                  EDUCATION & DEVELOPMENT
                </span>

                <h3>
                  MBA · Data Science · Continuous learning
                </h3>

                <p>
                  Academic study and practical learning
                  through data science, AI/ML, analytics
                  and software development projects.
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* CERTIFICATIONS SECTION */}

        <section
          id="certifications"
          className="section container compact-section"
        >
          <div className="credential-card">
            <div className="credential-icon">
              <Award size={28} />
            </div>

            <div>
              <span className="eyebrow">
                06 / CREDENTIALS
              </span>

              <h2>Certifications & achievements</h2>

              <p>
                Certificate records will be added here
                with issuer, completion date and a
                verification or PDF link when available.
              </p>
            </div>

            <a
              href={`mailto:${profile.email}?subject=Portfolio%20certifications`}
              aria-label="Ask about certifications"
            >
              <ArrowUpRight />
            </a>
          </div>
        </section>

        {/* RESUME SECTION */}

        <section
          id="resume"
          className="section container compact-section"
        >
          <div className="resume-banner">
            <div>
              <span className="eyebrow">YOUR NEXT STEP</span>

              <h2>Want the full overview?</h2>

              <p>
                Download my resume for a concise summary
                of experience, skills and education.
              </p>
            </div>

            <a
              className="button button-primary"
              href="./resume.pdf"
              target="_blank"
              rel="noreferrer"
            >
              <FileText size={17} />
              View resume
              <ArrowUpRight size={16} />
            </a>
          </div>

          <p className="section-note">
            Before publishing, place your latest PDF at
            <code> public/resume.pdf</code>. The resume
            buttons will work once that file is added.
          </p>
        </section>

        {/* CONTACT SECTION */}

        <section
          id="contact"
          className="section container contact-section"
        >
          <SectionHeading
            eyebrow="07 / GET IN TOUCH"
            title="Let's build something useful."
            subtitle="For opportunities, collaboration or questions about a project, feel free to reach out."
          />

          <div className="contact-actions">
            <a
              className="button button-primary"
              href={`mailto:${profile.email}`}
            >
              <Mail size={17} />
              {profile.email}
            </a>

            <a
              className="button button-secondary"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub size={17} />
              GitHub
              <ArrowUpRight size={15} />
            </a>

            <a
              className="button button-secondary"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin size={17} />
              LinkedIn
              <ArrowUpRight size={15} />
            </a>
          </div>
        </section>
      </main>

      {/* FOOTER */}

      <footer className="footer container">
        <a className="brand" href="#home">
          <span className="brand-mark">JS</span>
          <span>
            JILANEE<span className="accent">.</span>
          </span>
        </a>

        <p>
          Designed as a living archive of projects,
          learning and ideas.
        </p>

        <span>
          © {new Date().getFullYear()} Jilanee Shaikh
        </span>
      </footer>
    </div>
  );
}
