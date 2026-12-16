import type { CSSProperties } from 'react'
import { jobs } from '../data/profile'

const first = Math.min(...jobs.map((j) => j.start))
const last = Math.max(...jobs.map((j) => j.end))
const percent = (years: number) => `${(years / (last - first)) * 100}%`
const anchor = (index: number) => `job-${jobs.length - index}`

/** Every job drawn to scale on one line; each piece links to its entry below. */
function Timeline() {
  return (
    <nav className="timeline" aria-label="Career timeline">
      {jobs.map((job, index) => (
        <a
          key={anchor(index)}
          href={`#${anchor(index)}`}
          aria-label={`${job.title}, ${job.short}, ${job.period}`}
          title={`${job.title}, ${job.short}`}
          style={
            {
              '--from': percent(job.start - first),
              '--length': percent(job.end - job.start),
              '--color': job.color,
            } as CSSProperties
          }
        >
          {/* Short stints have no room for a name. */}
          {job.end - job.start > 1.9 && <span>{job.short}</span>}
        </a>
      ))}
      <p aria-hidden="true">
        <span>{Math.floor(first)}</span>
        <span>{Math.floor(last)}</span>
      </p>
    </nav>
  )
}

export function Experience() {
  return (
    <section id="experience" className="section">
      <h2>Experience</h2>
      <Timeline />
      <ol className="jobs">
        {jobs.map((job, index) => (
          <li
            key={anchor(index)}
            id={anchor(index)}
            className="job"
            style={{ '--color': job.color } as CSSProperties}
          >
            <div className="job-when">
              <p className="job-short">{job.short}</p>
              <p>{job.period}</p>
            </div>
            <div className="job-what">
              <h3>{job.title}</h3>
              <p className="job-company">{job.company}</p>
              <ul>
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              {job.link && <a href={job.link.href}>{job.link.label}</a>}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
