import { personal } from '../data/content'
import SectionReveal from './SectionReveal'
import './About.css'

export default function About() {
  return (
    <section className="section section--alt" id="about">
      <div className="container">
        <SectionReveal>
          <div className="about__inner">
            <div className="about__text">
              <div>
                <p className="section-label">About Me</p>
                <h2 className="section-title">Turning ideas into secure, reliable software.</h2>
              </div>

              <p className="about__description">{personal.about}</p>

              <div className="about__highlights">
                <div className="about__highlight">
                  <div className="about__highlight-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                  </div>
                  <div className="about__highlight-text">
                    <h4>Security-First Approach</h4>
                    <p>Backend engineering and cybersecurity at the core of every solution.</p>
                  </div>
                </div>

                <div className="about__highlight">
                  <div className="about__highlight-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                      <path d="M6 12v5c3 3 6 3 6 3s3 0 6-3v-5" />
                    </svg>
                  </div>
                  <div className="about__highlight-text">
                    <h4>Future University in Egypt</h4>
                    <p>Computer Science — Graduated July 2026</p>
                  </div>
                </div>

                <div className="about__highlight">
                  <div className="about__highlight-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                      <line x1="8" y1="21" x2="16" y2="21" />
                      <line x1="12" y1="17" x2="12" y2="21" />
                    </svg>
                  </div>
                  <div className="about__highlight-text">
                    <h4>Full-Stack Development</h4>
                    <p>From React interfaces to Node.js backends and database architecture.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="about__photo-wrapper">
              <div className="about__photo-container">
                <img
                  src={personal.photos.about}
                  alt={`${personal.name} portrait`}
                  className="about__photo"
                />
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  )
}
