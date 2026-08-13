import { skills } from '../data/content'
import SectionReveal from './SectionReveal'
import './Skills.css'

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <SectionReveal>
          <p className="section-label">Skills & Technologies</p>
          <h2 className="section-title">My technical toolkit.</h2>
          <p className="section-subtitle">
            Technologies I work with to build secure, scalable applications.
          </p>
        </SectionReveal>

        <SectionReveal className="reveal-children">
          <div className="skills__grid">
            {skills.map((group) => (
              <div key={group.category} className="skills__group">
                <h3 className="skills__group-title">{group.category}</h3>
                <div className="skills__items">
                  {group.items.map((item) => (
                    <span key={item} className="skills__item">{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  )
}
