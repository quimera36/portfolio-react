import { useState, useEffect } from 'react'
import emailjs from '@emailjs/browser'
import './index.css'

const NAV_LINKS = ['Sobre mí', 'Habilidades', 'Proyectos', 'Contacto']

const SECTION_IDS = {
  'Sobre mí': 'about',
  Habilidades: 'skills',
  Proyectos: 'projects',
  Contacto: 'contact',
}

const SKILLS = [
  { name: 'JavaScript', icon: '⚡', level: 65, color: '#f7df1e' },
  { name: 'HTML', icon: '🌐', level: 75, color: '#e34f26' },
  { name: 'CSS', icon: '🎨', level: 65, color: '#264de4' },
  { name: 'React', icon: '⚛️', level: 50, color: '#61dafb' },
  { name: 'Node.js', icon: '🟢', level: 55, color: '#339933' },
  { name: 'Express', icon: '🚀', level: 50, color: '#000000' },
  { name: 'Git / GitHub', icon: '🐙', level: 60, color: '#f05032' },
  { name: 'Postman', icon: '📮', level: 50, color: '#ff6c37' },
]

const PROJECTS = [
  {
    title: 'Sistema de Autenticación JWT',
    description:
      'API desarrollada con Node.js, Express y JWT para registro, inicio de sesión, rutas protegidas y manejo de cookies httpOnly.',
    tags: ['Node.js', 'Express', 'JWT', 'Cookies'],
    github: 'https://github.com/quimera36/express-jwt-auth',
    demo: '#',
  },
  {
    title: 'Portfolio Personal',
    description:
      'Sitio web desarrollado con React y Vite para presentar información profesional, habilidades técnicas y proyectos.',
    tags: ['React', 'Vite', 'CSS', 'JavaScript'],
    github: '#',
    demo: '#',
  },
  {
    title: 'La Anomalía',
    description:
      'Proyecto de juego web multijugador desarrollado con React, Node.js y Socket.io, enfocado en comunicación en tiempo real e interacción entre usuarios.',
    tags: ['React', 'Node.js', 'Socket.io'],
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
    const id = SECTION_IDS[section]
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <nav className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <span
        className="navbar__logo"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        &lt;MagdielSC /&gt;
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

      <button
        className="navbar__burger"
        onClick={() => setMenuOpen((open) => !open)}
        aria-label="Abrir menú"
      >
        <span />
        <span />
        <span />
      </button>
    </nav>
  )
}

function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero__content">
        <p className="hero__greeting">Hola, soy</p>

        <h1 className="hero__name">Magdiel.SC</h1>

        <h2 className="hero__title">
          <span className="hero__title-highlight">
            Desarrollador Full Stack Junior
          </span>
        </h2>

        <p className="hero__subtitle">
          Desarrollador Full Stack Junior en formación, con conocimientos en
          <strong> JavaScript, React, Node.js, Express, Git y GitHub</strong>.
          Busco oportunidades para seguir creciendo profesionalmente, aportar en
          proyectos reales y fortalecer mis habilidades en desarrollo web.
        </p>

        <div className="hero__actions">
          <button
            className="btn btn--primary"
            onClick={() =>
              document.getElementById('projects')?.scrollIntoView({
                behavior: 'smooth',
              })
            }
          >
            Ver proyectos
          </button>

          <button
            className="btn btn--outline"
            onClick={() =>
              document.getElementById('contact')?.scrollIntoView({
                behavior: 'smooth',
              })
            }
          >
            Contactarme
          </button>
        </div>
      </div>

      <div className="hero__visual">
        <div className="hero__avatar">
          <span className="hero__avatar-text">MS</span>
        </div>

        <div className="hero__code-badge">
          <span className="code-line">
            <span className="kw">const</span> developer = &#123;
          </span>
          <span className="code-line indent">
            <span className="prop">name</span>:{' '}
            <span className="str">&quot;Magdiel&quot;</span>,
          </span>
          <span className="code-line indent">
            <span className="prop">role</span>:{' '}
            <span className="str">&quot;Full Stack Junior&quot;</span>,
          </span>
          <span className="code-line indent">
            <span className="prop">available</span>:{' '}
            <span className="kw">true</span>,
          </span>
          <span className="code-line">&#125;</span>
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="section about" id="about">
      <h2 className="section__title">Sobre mí</h2>

      <div className="about__grid">
        <div className="about__text">
          <p>
            Soy estudiante de Analista Programador y desarrollador Full Stack
            Junior en formación. Me interesa crear aplicaciones web funcionales,
            claras y bien estructuradas.
          </p>

          <p>
            Actualmente trabajo con <strong>JavaScript, React, Node.js,
            Express, Git y GitHub</strong>. También he desarrollado proyectos
            personales relacionados con autenticación, APIs y aplicaciones
            interactivas.
          </p>

          <p>
            Busco mi primera oportunidad laboral o práctica profesional en
            desarrollo web, donde pueda aportar compromiso, aprendizaje
            constante y capacidad para resolver problemas.
          </p>
        </div>

        <div className="about__cards">
          <div className="about__card">
            <h3>Frontend</h3>
            <p>React · HTML · CSS · JavaScript</p>
          </div>

          <div className="about__card">
            <h3>Backend</h3>
            <p>Node.js · Express · APIs REST</p>
          </div>

          <div className="about__card">
            <h3>Herramientas</h3>
            <p>Git · GitHub · VS Code · Postman</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section className="section skills" id="skills">
      <h2 className="section__title">Habilidades</h2>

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
                style={{
                  width: `${skill.level}%`,
                  background: skill.color,
                }}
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
      <h2 className="section__title">Proyectos</h2>

      <div className="projects__grid">
        {PROJECTS.map((project) => (
          <article className="project-card" key={project.title}>
            <div className="project-card__body">
              <h3 className="project-card__title">{project.title}</h3>

              <p className="project-card__desc">{project.description}</p>

              <div className="project-card__tags">
                {project.tags.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="project-card__footer">
              <a
                href={project.github}
                className="btn btn--sm btn--outline"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>

              <a
                href={project.demo}
                className="btn btn--sm btn--primary"
                target="_blank"
                rel="noreferrer"
              >
                Demo
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  })

  const [sent, setSent] = useState(false)

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    })
  }

const handleSubmit = async (event) => {
  event.preventDefault()

  try {
    await emailjs.send(
      'service_pi3ujml',
      'template_ks3818z',
      {
        name: form.name,
        email: form.email,
        message: form.message,
      },
      {
        publicKey: '5N826b8HUFkIvG9ZB',
      }
    )

    setSent(true)
    setForm({
      name: '',
      email: '',
      message: '',
    })
  } catch (error) {
    console.error('Error al enviar el mensaje:', error)
    alert('No se pudo enviar el mensaje. Revisa EmailJS.')
  }
}

  return (
    <section className="section contact" id="contact">
      <h2 className="section__title">Contacto</h2>

      <div className="contact__grid">
        <div className="contact__info">
          <p>
            Estoy disponible para oportunidades laborales, práctica profesional,
            proyectos de aprendizaje y colaboración en desarrollo web.
          </p>

          <ul className="contact__list">
            <li>
              📧{' '}
              <a href="mailto:magdiel.sc@gmail.com">
                magdiel.sc@gmail.com
              </a>
            </li>

            <li>
              🐙{' '}
              <a
                href="https://github.com/quimera36"
                target="_blank"
                rel="noreferrer"
              >
                github.com/quimera36
              </a>
            </li>

            <li>
              💼{' '}
              <a
  href="https://www.linkedin.com/in/magdielsc/"
  target="_blank"
  rel="noreferrer"
>
  LinkedIn
</a>
            </li>
          </ul>
        </div>

        <form className="contact__form" onSubmit={handleSubmit}>
          {sent ? (
            <div className="contact__success">
              ✅ Mensaje registrado. Gracias por contactarme.
            </div>
          ) : (
            <>
              <input
                className="input"
                type="text"
                name="name"
                placeholder="Tu nombre"
                value={form.name}
                onChange={handleChange}
                required
              />

              <input
                className="input"
                type="email"
                name="email"
                placeholder="Tu correo"
                value={form.email}
                onChange={handleChange}
                required
              />

              <textarea
                className="input textarea"
                name="message"
                placeholder="Tu mensaje"
                rows={5}
                value={form.message}
                onChange={handleChange}
                required
              />

              <button className="btn btn--primary" type="submit">
                Enviar mensaje
              </button>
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
      <p>
        Creado con React por <strong>Magdiel</strong> ·{' '}
        {new Date().getFullYear()}
      </p>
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