import { useRef } from 'react'
import { projects } from '../data/portfolio'
import { useSectionReveal } from '../hooks/useSectionReveal'
import { SectionHeader } from './SectionHeader'

const selectedProjects = projects.filter(project => project.status !== 'Coming Soon')

export function ProjectsSection() {
  const root = useRef<HTMLElement>(null)
  useSectionReveal(root)

  return (
    <section className="projects section-shell" id="projects" ref={root} aria-labelledby="projects-title">
      <SectionHeader label="Selected work" title="A few things I’ve built." index="04" id="projects-title" />
      <div className="projects-grid">
        {selectedProjects.map((project) => (
          <article
            className={`project-card ${project.featured ? 'project-card--featured' : ''}`}
            data-section-reveal
            key={project.title}
          >
            <div className="project-card__top"><span>{project.category}</span><span className={`project-card__status project-card__status--${project.status.toLowerCase().replace(/\s+/g, '-')}`}><i aria-hidden="true" />{project.status}</span></div>
            {project.title === 'Code Sentinel' && (
              <div className="project-preview review-preview">
                <figure className="review-sheet">
                  <figcaption><small>Example review <span>/ queue.ts</span></small></figcaption>
                  <code>+ return tasks[0].id</code>
                  <p>What happens when the queue is empty?</p>
                </figure>
              </div>
            )}
            {project.title === 'Prep AI' && (
              <div className="project-preview" aria-hidden="true">
                <div className="interview-sheet">
                  <small>Technical round <span>/ Algorithms</span></small>
                  <strong>How would you find a cycle in a linked list?</strong>
                  <i /><i />
                </div>
              </div>
            )}
            {project.title === 'Mind Metric' && (
              <div className="project-preview" aria-hidden="true">
                <div className="pattern-sheet">
                  <small>Behavioral pattern <span>/ Sample series</span></small>
                  <div className="pattern-series">
                    {[22, 28, 25, 33, 42, 37, 51, 66, 58, 47, 54, 72, 86, 79, 63, 56, 61, 48, 39, 44, 33, 36, 28, 31].map((height, index) =>
                      <i key={index} style={{ height: height + '%' }} />)}
                  </div>
                </div>
              </div>
            )}
            <div className="project-card__body"><h3>{project.title}</h3><p>{project.description}</p></div>
            <div className="project-card__footer">
              <div>{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              <div className="project-card__actions">
                {project.href && <a href={project.href} target="_blank" rel="noreferrer" className="project-card__external">{project.linkLabel}<span>↗</span></a>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
