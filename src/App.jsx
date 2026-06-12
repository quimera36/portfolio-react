import { useState, useEffect } from 'react'
import './index.css'

const NAV_LINKS = ['About', 'Skills', 'Projects', 'Contact']

const SKILLS = [
  { name: 'JavaScript', icon: '⚡', level: 90, color: '#f7df1e' },
  { name: 'HTML', icon: '🌐', level: 95, color: '#e34f26' },
  { name: 'CSS', icon: '🎨', level: 88, color: '#264de4' },
  { name: 'Node.js', icon: '🟢', level: 85, color: '#339933' },
  { name: 'Express', icon: '🚀', level: 82, color: '#000000' },
  { name: 'React', icon: '⚛️', level: 80, color: '#61dafb' },
  { name: 'Git / GitHub', icon: '🐙', level: 87, color: '#f05032' },
  { name: 'Postman', icon: '📮', level: 83, color: '#ff6c37' },
]

const PROJECTS = [
  {
    title: 'REST API — Task Manager',
    description:
      'A RESTful API built with Node.js and Express that handles authentication, CRUD operations for tasks, and user management. Fully documented and tested with Postman.',
    tags: ['Node.js', 'Express', 'JavaScript', 'Postman'],
    github: '#',
    demo: '#',
  },
  {
    title: 'React Dashboard',
    description:
      'A responsive admin dashboard built with React that consumes a custom Express backend. Features dynamic charts, data tables and JWT-based authentication.',
    tags: ['React', 'Express', 'CSS', 'JavaScript'],
    github: '#',
    demo: '#',
  },
  {
    title: 'Portfolio Website',
    description:
      'This very portfolio! Designed and developed from scratch using React and CSS. Fully responsive, with smooth scroll navigation and theme transitions.',
    tags: ['React', 'HTML', 'CSS', 'JavaScript'],
    github: '#',
    demo: '#',
  },
]

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (section) => {
    document.getElementById(section.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <nav className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <span className="navbar__logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        &lt;AlexDev /&gt;
      </span>
      <ul className={`navbar__links${menuOpen ? ' navbar__links--open' : ''}`}>
        {NAV_LINKS.map((link) => (
          <li key={link}>
            <button className="navbar__link" onClick={() => handleNav(link)}>
              {link}
            </button>
          </li>
        ))}
      </ul>
      <button className="navbar__burger" onClick={() => setMenuOpen((o) => !o)} aria-label="Toggle menu">
        <span /><span /><span />
      </button>
    </nav>
  )
}

function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero__content">
        <p className="hero__greeting">Hello, I&apos;m</p>
        <h1 className="hero__name">Alex Dev</h1>
        <h2 className="hero__title">
          <span className="hero__title-highlight">Fullstack Developer</span>
        </h2>
        <p className="hero__subtitle">
          I build robust backends with <strong>Node.js &amp; Express</strong> and craft
          engaging frontends with <strong>React</strong>. Passionate about clean code,
          RESTful APIs and great user experiences.
        </p>
        <div className="hero__actions">
          <button
            className="btn btn--primary"
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
          >
            View Projects
          </button>
          <button
            className="btn btn--outline"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Contact Me
          </button>
        </div>
      </div>
      <div className="hero__visual">
        <div className="hero__avatar">
          <span className="hero__avatar-text">AD</span>
        </div>
        <div className="hero__code-badge">
          <span className="code-line"><span className="kw">const</span> dev = &#123;</span>
          <span className="code-line indent"><span className="prop">name</span>: <span className="str">&quot;Alex Dev&quot;</span>,</span>
          <span className="code-line indent"><span className="prop">stack</span>: <span className="str">&quot;Fullstack&quot;</span>,</span>
          <span className="code-line indent"><span className="prop">open</span>: <span className="kw">true</span>,</span>
          <span className="code-line">&#125;</span>
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="section about" id="about">
      <h2 className="section__title">About Me</h2>
      <div className="about__grid">
        <div className="about__text">
          <p>
            I&apos;m a Fullstack Developer specializing in the <strong>JavaScript ecosystem</strong>.
            I enjoy turning complex problems into simple, elegant solutions — both on the server
            and in the browser.
          </p>
          <p>
            On the backend I work with <strong>Node.js</strong> and <strong>Express</strong> to build
            scalable REST APIs. On the frontend I use <strong>React</strong> to create responsive,
            user-friendly interfaces. I rely on <strong>Git &amp; GitHub</strong> for version control
            and <strong>Postman</strong> for API testing and documentation.
          </p>
          <p>
            I&apos;m always learning and looking for new challenges. Currently open to fullstack or
            backend-focused roles.
          </p>
        </div>
        <div className="about__cards">
          {[
            { label: 'Frontend', tech: 'React · HTML · CSS · JavaScript' },
            { label: 'Backend', tech: 'Node.js · Express · REST APIs' },
            { label: 'Tooling', tech: 'Git · GitHub · Postman · VS Code' },
          ].map((c) => (
            <div className="about__card" key={c.label}>
              <h3>{c.label}</h3>
              <p>{c.tech}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section className="section skills" id="skills">
      <h2 className="section__title">Skills</h2>
      <div className="skills__grid">
        {SKILLS.map((skill) => (
          <div className="skill-card" key={skill.name}>
            <div className="skill-card__header">
              <span className="skill-card__icon">{skill.icon}</span>
              <span className="skill-card__name">{skill.name}</span>
              <span className="skill-card__level">{skill.level}%</span>
            </div>
            <div className="skill-card__bar-bg">
              <div
                className="skill-card__bar-fill"
                style={{ width: `${skill.level}%`, background: skill.color }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Projects() {
  return (
    <section className="section projects" id="projects">
      <h2 className="section__title">Projects</h2>
      <div className="projects__grid">
        {PROJECTS.map((p) => (
          <article className="project-card" key={p.title}>
            <div className="project-card__body">
              <h3 className="project-card__title">{p.title}</h3>
              <p className="project-card__desc">{p.description}</p>
              <div className="project-card__tags">
                {p.tags.map((tag) => (
                  <span className="tag" key={tag}>{tag}</span>
                ))}
              </div>
            </div>
            <div className="project-card__footer">
              <a href={p.github} className="btn btn--sm btn--outline" target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href={p.demo} className="btn btn--sm btn--primary" target="_blank" rel="noreferrer">
                Live Demo
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section className="section contact" id="contact">
      <h2 className="section__title">Contact</h2>
      <div className="contact__grid">
        <div className="contact__info">
          <p>Have a project in mind or want to chat? Feel free to reach out!</p>
          <ul className="contact__list">
            <li>📧 <a href="mailto:alex@example.com">alex@example.com</a></li>
            <li>💼 <a href="#" target="_blank" rel="noreferrer">linkedin.com/in/alexdev</a></li>
            <li>🐙 <a href="#" target="_blank" rel="noreferrer">github.com/alexdev</a></li>
          </ul>
        </div>
        <form className="contact__form" onSubmit={handleSubmit}>
          {sent ? (
            <div className="contact__success">
              ✅ Message sent! I&apos;ll get back to you soon.
            </div>
          ) : (
            <>
              <input
                className="input"
                type="text"
                name="name"
                placeholder="Your name"
                value={form.name}
                onChange={handleChange}
                required
              />
              <input
                className="input"
                type="email"
                name="email"
                placeholder="Your email"
                value={form.email}
                onChange={handleChange}
                required
              />
              <textarea
                className="input textarea"
                name="message"
                placeholder="Your message"
                rows={5}
                value={form.message}
                onChange={handleChange}
                required
              />
              <button className="btn btn--primary" type="submit">Send Message</button>
            </>
          )}
        </form>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <p>Built with React &amp; ❤️ by <strong>Alex Dev</strong> · {new Date().getFullYear()}</p>
    </footer>
  )
}

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
