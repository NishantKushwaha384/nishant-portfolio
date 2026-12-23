import { profile } from '../data/profile'
import { Reveal, SectionHead } from '../components/ui'
export default function About() {
  return (
    <section id="person" className="wrap sec" aria-labelledby="t-person">
      <div className="split"><SectionHead id="t-person" label="The person" title="A little about me." />
        <Reveal><div className="prose">{profile.about.map((t) => <p key={t}>{t}</p>)}</div></Reveal></div>
      <Reveal><blockquote className="quote">“{profile.quote}”</blockquote></Reveal>
    </section>
  )
}
