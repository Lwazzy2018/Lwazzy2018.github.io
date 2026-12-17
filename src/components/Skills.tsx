import { skillGroups } from '../data/content'
import SectionHeader from './SectionHeader'

export default function Skills() {
  return (
    <section id="skills" className="container-x py-12 sm:py-16">
      <SectionHeader eyebrow="Skills" title="Technical skills" />
      <div className="grid gap-6 md:grid-cols-2">
        {skillGroups.map((g) => (
          <div key={g.title} className="card p-6 sm:p-7">
            <h3 className="font-display text-xl font-bold">{g.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {g.skills.map((s) => (
                <li key={s} className="tag">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
