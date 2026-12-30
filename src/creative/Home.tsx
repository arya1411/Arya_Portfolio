import {
  certifications,
  learningTools,
  portfolio,
  projects,
  skillGroups,
} from '../data/portfolio'

const projectColors = ['', ' blue', ' green']
const skillColors = ['yellow', 'red', 'blue', 'green']

export function Home() {
  const { personal, contact } = portfolio
  const [first, ...last] = personal.name.split(' ')

  return (
    <main className="comic-wrap">
      <section className="page" id="home">
        <header className="panel cover">
          <div className="rays" aria-hidden="true" />
          <span className="sfx pow" aria-hidden="true">
            POW!
          </span>
          <span className="sfx zap" aria-hidden="true">
            SHIP IT!
          </span>
          <div>
            <span className="cap">Issue #1 · The full-stack adventures</span>
          </div>
          <h1>
            {first}
            <br />
            {last.join(' ')}
          </h1>
          <p className="bubble">
            I build interfaces, connect them to reliable backends and explore
            practical AI!
          </p>
          <div className="actions">
            <a className="btn yellow" href="#projects">
              Read my work
            </a>
            <a
              className="btn"
              href={personal.resumeUrl}
              target="_blank"
              rel="noreferrer"
            >
              Résumé
            </a>
          </div>
        </header>
      </section>

      <section className="page" id="about" aria-label="About">
        <div className="panel half yellow">
          <span className="cap">Origin story</span>
          <h2 className="panel-title">Learning. Then applying.</h2>
          <p>{personal.bio}</p>
        </div>
        <div className="panel half green">
          <span className="cap">Meanwhile...</span>
          <h2 className="panel-title">Room to grow.</h2>
          <p>
            Looking for internships and full-stack roles with real problems to
            solve.
          </p>
        </div>
      </section>

      <section className="page" id="projects" tabIndex={-1}>
        <div className="panel red">
          <h2>The missions</h2>
        </div>
        {projects.map((project, index) => (
          <article
            className={
              'panel' +
              (index < 2 ? ' half' : '') +
              (projectColors[index] ?? '')
            }
            key={project.title}
          >
            <span className="cap">
              Chapter {index + 1} · {project.status}
            </span>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            {project.title === 'Code Sentinel' && (
              <>
                <pre>
                  <code>
                    + return tasks[0].id{'\n'}⚠ What happens when the queue is
                    empty?
                  </code>
                </pre>
                <a className="btn yellow" href="/creative/code-sentinel">
                  Read the full story
                </a>
              </>
            )}
            {project.title === 'Prep AI' && (
              <p className="bubble">
                How would you find a cycle in a linked list?
              </p>
            )}
            {project.href && (
              <a
                className="btn yellow"
                href={project.href}
                target="_blank"
                rel="noreferrer"
              >
                {project.linkLabel}
              </a>
            )}
          </article>
        ))}
      </section>

      <section className="page" id="skills">
        <div className="panel">
          <h2>Superpowers</h2>
        </div>
        {skillGroups.map((group, index) => (
          <div
            className={'panel quarter ' + (skillColors[index] ?? '')}
            key={group.title}
          >
            <h3>{group.title}</h3>
            <p>{group.items.join(', ')}</p>
          </div>
        ))}
        <div className="panel">
          <span className="cap">Training arc</span>
          <p>{learningTools.join(' · ')}</p>
        </div>
      </section>

      <section className="page" id="certificates">
        <div className="panel yellow">
          <h2>Certificates</h2>
        </div>
        {certifications.map((cert) => (
          <article className="panel quarter" key={cert.title}>
            <span className="cap">
              {cert.issuer} · {cert.date}
            </span>
            <h3>{cert.title}</h3>
            {cert.href ? (
              <a
                className="btn yellow"
                href={cert.href}
                target="_blank"
                rel="noreferrer"
              >
                Verify
              </a>
            ) : (
              <p>Certificate listed</p>
            )}
          </article>
        ))}
      </section>

      <section className="page" id="contact">
        <div className="panel blue contact">
          <h2>
            To be continued...
            <br />
            with you?
          </h2>
          <p>
            Available for full-stack roles, internships and focused project
            work.
          </p>
          <div className="actions">
            <a className="btn yellow" href={contact.inquiryEmail}>
              Contact me
            </a>
            <a
              className="btn"
              href={contact.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              className="btn"
              href={contact.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
          <div className="contact-details">
            <a href={contact.inquiryEmail}>{contact.email}</a>
            <a href={contact.phone}>{contact.phoneLabel}</a>
          </div>
        </div>
      </section>
      <footer>© 2026 {personal.name}</footer>
    </main>
  )
}
