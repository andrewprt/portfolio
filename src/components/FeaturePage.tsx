import { useState, type CSSProperties } from 'react'
import { companies, featureHref, type Company, type Feature } from '../data/portfolio'
import { Description } from './Description'
import { Lightbox } from './Lightbox'

export function FeaturePage({ company, feature }: { company: Company; feature: Feature }) {
  const [open, setOpen] = useState<number | null>(null)
  const images = feature.screens.filter((s) => s.type === 'image')

  return (
    <div className="feature-page" style={{ '--mat': feature.color } as CSSProperties}>
      <div className="feature-band">
        <nav className="tabs" aria-label="Portfolio sections">
          {companies.flatMap((c) =>
            c.features.map((f) => (
              <a
                key={f.key}
                href={featureHref(f)}
                aria-current={f === feature ? 'page' : undefined}
              >
                {f.name}
              </a>
            )),
          )}
        </nav>

        <header className="feature-intro">
          <h1>{feature.name}</h1>
          <p className="feature-company">{company.key}</p>
          <Description text={feature.description} id={feature.key} />
        </header>
      </div>

      <div className={feature.screens.length > 1 ? 'screens screens-many' : 'screens'}>
        {feature.screens.map((screen) => (
          <figure key={screen.key}>
            {screen.type === 'video' ? (
              <video
                className="shot"
                src={`${screen.src}#t=0.1`}
                controls
                playsInline
                preload="metadata"
                aria-label={`Video: ${feature.name}, ${screen.title}`}
              />
            ) : (
              <button
                type="button"
                className="shot"
                onClick={() => setOpen(images.indexOf(screen))}
                aria-label={`Enlarge screenshot: ${feature.name}, ${screen.title}`}
              >
                <img src={screen.src} alt="" loading="lazy" />
              </button>
            )}
            <figcaption>
              <strong>{screen.title}</strong>
              <Description text={screen.description} id={screen.key} />
            </figcaption>
          </figure>
        ))}
      </div>

      {open !== null && (
        <Lightbox
          feature={feature}
          screens={images}
          index={open}
          onIndex={setOpen}
          onClose={() => setOpen(null)}
        />
      )}
    </div>
  )
}
