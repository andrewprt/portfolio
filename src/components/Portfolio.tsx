import type { CSSProperties } from 'react'
import { companies, coverOf, featureHref, type Feature } from '../data/portfolio'
import { Description } from './Description'

function count({ screens }: Feature) {
  const videos = screens.filter((s) => s.type === 'video').length
  const images = screens.length - videos
  return [
    images && `${images} screenshot${images > 1 ? 's' : ''}`,
    videos && `${videos} video${videos > 1 ? 's' : ''}`,
  ]
    .filter(Boolean)
    .join(', ')
}

function Cover({ feature }: { feature: Feature }) {
  const cover = coverOf(feature)
  return (
    <div className="shot">
      {cover.type === 'image' ? (
        <img src={cover.src} alt="" loading="lazy" />
      ) : (
        // "#t" makes browsers show a frame from the video as its still.
        <video src={`${cover.src}#t=1`} preload="metadata" muted playsInline tabIndex={-1} />
      )}
    </div>
  )
}

export function Portfolio() {
  return (
    <section id="portfolio" className="section">
      <h2>Portfolio</h2>
      {companies.map((company) => (
        <div key={company.key} className="company">
          <header className="company-header">
            <h3>{company.key}</h3>
            <Description text={company.description} id={company.key} />
          </header>
          <div className="cards">
            {company.features.map((feature) => (
              <a
                key={feature.key}
                className="card"
                href={featureHref(feature)}
                style={{ '--mat': feature.color } as CSSProperties}
              >
                <div className="card-text">
                  <h4>{feature.name}</h4>
                  <p>{count(feature)}</p>
                  <Description text={feature.description} id={feature.key} />
                </div>
                <Cover feature={feature} />
              </a>
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}
