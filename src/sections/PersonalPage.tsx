import { profile } from '../data/profile'
import SocialLinks from '../components/SocialLinks'
import { ThemeToggle } from '../components/ThemeToggle'

const base = import.meta.env.BASE_URL

export default function PersonalPage() {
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
            <p className="mono">THE PERSON / BEYOND THE CODE</p>
            <h1 id="personal-title">A little about<br /><em>who I am.</em></h1>
            <p className="lead">I’m Nishant — a B.Tech Artificial Intelligence student at Kathmandu University, learning to understand both the technology we build and the intelligence we hope to create.</p>
          </div>
          <figure className="personal-photo">
            <img src={`${base}personal-casual.png`} alt="Nishant relaxing in a chair" width={703} height={711} />
          </figure>
        </section>
        <section className="personal-grid" aria-label="About Nishant">
          <article>
            <span className="mono">01 / BACKGROUND</span>
            <h2>Still finding the map.</h2>
            <p>I began my B.Tech in Artificial Intelligence at Kathmandu University in September 2025. I like being at the beginning of a field where there is still so much to question, learn, and discover.</p>
          </article>
          <article>
            <span className="mono">02 / PERSPECTIVE</span>
            <h2>Curiosity before certainty.</h2>
            <p>I’m drawn to the questions underneath the tools: what does it mean for a machine to understand, and how might technology shape the way we think and live? I’d rather test an idea and learn from it than accept a claim at face value.</p>
          </article>
          <article>
            <span className="mono">03 / INTERESTS</span>
            <h2>Ideas across disciplines.</h2>
            <p>Artificial intelligence, computer science, cognitive science, language models, and engineering all offer different ways to explore intelligence and make useful things.</p>
          </article>
          <article>
            <span className="mono">04 / DIRECTION</span>
            <h2>Build with understanding.</h2>
            <p>I want to become an engineer who makes software that is genuinely useful—and can explain why it works. Small experiments, steady learning, and building are how I keep moving toward that.</p>
          </article>
        </section>
        <blockquote className="personal-quote">“{profile.quote}”</blockquote>
        <footer className="personal-footer">
          <p className="mono">IF SOMETHING HERE RESONATED, SAY HELLO.</p>
          <SocialLinks className="logos quick-socials" />
          <a className="mono personal-back" href={base}>← Back to the beginning</a>
        </footer>
      </main>
    </>
  )
}
