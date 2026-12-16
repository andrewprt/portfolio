import { useEffect } from 'react'
import { Experience } from './components/Experience'
import { FeaturePage } from './components/FeaturePage'
import { Portfolio } from './components/Portfolio'
import { education, profile, skills } from './data/profile'
import { companies, featureHref, heroScreens } from './data/portfolio'
import { useHash } from './useHash'

function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1>{profile.name}</h1>
          <p className="headline">{profile.headline}</p>
          <div className="summary">
            {profile.summary.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </div>
        <div className="fan" aria-hidden="true">
          {heroScreens.map((screen) => (
            <img key={screen.key} src={screen.src} alt="" />
          ))}
        </div>
      </section>

      <Portfolio />
      <Experience />

      <section id="skills" className="section skills-band">
        <h2>Skills</h2>
        <dl className="skills">
          {skills.map(({ area, items }) => (
            <div key={area}>
              <dt>{area}</dt>
              <dd>{items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="education" className="section">
        <h2>Education</h2>
        <div className="job education">
          <p className="job-when">{education.period}</p>
          <div className="job-what">
            <h3>{education.degree}</h3>
            <p className="job-company">{education.school}</p>
            <p>{education.details}</p>
          </div>
        </div>
      </section>
    </>
  )
}

export default function App() {
  const hash = useHash()
  const company = companies.find((c) => c.features.some((f) => featureHref(f) === hash))
  const feature = company?.features.find((f) => featureHref(f) === hash)

  useEffect(() => {
    document.title = feature
      ? `${feature.name} | ${profile.name}`
      : `${profile.name} | Senior Frontend Engineer`
    // "#experience" and friends are places on the home page; "#/..." is a page of its own.
    const target = hash.startsWith('#/') ? null : document.getElementById(hash.slice(1))
    // Wait for the fonts: text reflows when they arrive, which would leave the target off position.
    if (target) document.fonts.ready.then(() => target.scrollIntoView())
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [hash, feature])

  return (
    <>
      <header className="top">
        <nav aria-label="Main">
          <a href="#/">Home</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        {company && feature ? (
          <FeaturePage key={feature.key} company={company} feature={feature} />
        ) : (
          <Home />
        )}
      </main>

      <footer id="contact" className="contact">
        <h2>Contact</h2>
        <ul className="contact-cards">
          <li>
            <a href={`mailto:${profile.email}`}>
              <strong>Email</strong>
              <span>{profile.email}</span>
            </a>
          </li>
          <li>
            <a href={`tel:${profile.phone}`}>
              <strong>Phone</strong>
              <span>{profile.phone.replace(/^(\+62)(\d{3})(\d{4})/, '$1 $2 $3 ')}</span>
            </a>
          </li>
          <li>
            <a href={profile.linkedin}>
              <strong>LinkedIn</strong>
              <span>{profile.linkedin.split('/in/')[1].replace('/', '')}</span>
            </a>
          </li>
          <li>
            <a href={profile.github}>
              <strong>GitHub</strong>
              <span>{profile.github.split('github.com/')[1]}</span>
            </a>
          </li>
        </ul>
        <p className="contact-name" aria-hidden="true">
          {profile.name}
        </p>
      </footer>
    </>
  )
}
