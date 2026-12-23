import { useState } from 'react'
import { profile } from '../data/profile'
import SocialLinks from '../components/SocialLinks'
import { ThemeToggle } from '../components/ThemeToggle'
import { personalPageData, type MediaTile } from '../data/personalPage'

const base = import.meta.env.BASE_URL

function MediaVisual({ tile, kind }: { tile: MediaTile; kind: string }) {
  const [failed, setFailed] = useState(false)

  if (tile.src && !failed) {
    return (
      <img
        className={`personal-media-image personal-media-image-${kind}`}
        src={`${base}${tile.src}`}
        alt={tile.alt}
        loading="lazy"
        onError={() => setFailed(true)}
      />
    )
  }

  return (
    <div
      className={`personal-media-placeholder personal-media-placeholder-${kind}`}
      role="img"
      aria-label={tile.alt}
    >
      <span className="mono" aria-hidden="true">{tile.title}</span>
    </div>
  )
}

export default function PersonalPage() {
  const { hero, sections, footer } = personalPageData
  const renderTiles = (tiles: MediaTile[], kind: string) => (
    <div className={`personal-media-strip personal-media-strip-${kind}`}>
      {tiles.map((tile, index) => (
        <figure className="personal-media-tile" key={`${tile.title}-${index}`}>
          <MediaVisual tile={tile} kind={kind} />
          {(tile.caption || tile.vibe) && (
            <figcaption>
              <span>{tile.caption ?? tile.title}</span>
              {tile.vibe && <span className="mono">{tile.vibe}</span>}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  )

  return (
    <>
      <header className="personal-nav wrap">
        <a href={base} className="logo">{profile.name}<span>.</span></a>
        <div className="nav-actions">
          <nav aria-label="Explore">
            <a href={`${base}?view=engineer`}>Engineer</a>
            <a href={base}>Home</a>
          </nav>
          <ThemeToggle compact />
        </div>
      </header>
      <main className="personal wrap">
        <section className="personal-intro personal-intro-with-photo" aria-labelledby="personal-title">
          <div>
            <p className="mono">{hero.eyebrow}</p>
            <h1 id="personal-title">{hero.titlePrefix}<br /><em>{hero.titleEmphasis}</em></h1>
            <p className="lead">{hero.subtitle}</p>
          </div>
          <figure className="personal-photo">
            <img src={`${base}${hero.portraitSrc}`} alt={hero.portraitAlt} width={703} height={711} />
          </figure>
        </section>
        <section className="personal-section" aria-labelledby="personal-gaming">
          <div className="personal-section-copy">
            <h2 id="personal-gaming">{sections.gaming.heading}</h2>
            <p>{sections.gaming.body}</p>
          </div>
          {renderTiles(sections.gaming.tiles, 'gaming')}
        </section>
        <section className="personal-section" aria-labelledby="personal-movies">
          <div className="personal-section-copy">
            <h2 id="personal-movies">{sections.movies.heading}</h2>
            <p>{sections.movies.body}</p>
          </div>
          {renderTiles(sections.movies.tiles, 'movies')}
        </section>
        <section className="personal-section" aria-labelledby="personal-hangouts">
          <div className="personal-section-copy">
            <h2 id="personal-hangouts">{sections.hangouts.heading}</h2>
            <p>{sections.hangouts.body}</p>
          </div>
          {renderTiles(sections.hangouts.tiles, 'hangouts')}
        </section>
        <footer className="personal-footer">
          <p className="personal-signoff">{footer.signOff}</p>
          <p className="mono">{footer.cta}</p>
          <SocialLinks
            className="logos quick-socials"
            exclude={footer.showLinkedIn ? [] : ['LinkedIn']}
          />
          <a className="mono personal-back" href={base}>← Back to the beginning</a>
        </footer>
      </main>
    </>
  )
}
