import { training } from '../data/content'
import SectionReveal from './SectionReveal'
import './Experience.css'

function CredentialBadge({ item }) {
  if (!item.credentialId && !item.certificateImage) return null

  return (
    <div className="experience__card-footer">
      {item.credentialId && (
        <span className="experience__card-credential">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="14" height="14">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
          Credential: {item.credentialId.substring(0, 16)}…
        </span>
      )}
      {item.credentialUrl && (
        <a href={item.credentialUrl} target="_blank" rel="noopener noreferrer" className="experience__card-verify">
          Verify on Credly →
        </a>
      )}
    </div>
  )
}

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <SectionReveal>
          <p className="section-label">Experience & Training</p>
          <h2 className="section-title">Continuous learning.</h2>
          <p className="section-subtitle">
            Professional training and certifications that have shaped my engineering skills.
          </p>
        </SectionReveal>

        <SectionReveal className="reveal-children">
          <div className="experience__list">
            {training.map((item) => (
              <div key={item.title} className="experience__card">
                <p className="experience__card-org">{item.organization}</p>
                <h3 className="experience__card-title">{item.title}</h3>
                <p className="experience__card-desc">{item.description}</p>

                <CredentialBadge item={item} />

                {item.certificateImage && (
                  <div className="experience__card-cert-image">
                    <img src={item.certificateImage} alt={`${item.title} certificate`} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  )
}
