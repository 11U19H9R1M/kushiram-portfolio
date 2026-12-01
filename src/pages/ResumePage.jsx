import { ArrowDownToLine, ArrowUpRight, FileText } from 'lucide-react'
import { PageIntro } from '../components/PageIntro.jsx'
import { Reveal } from '../components/Reveal.jsx'
import { certifications, experience, profile } from '../data/portfolio.js'

export function ResumePage() {
  return (
    <>
      <PageIntro
        index="08"
        route="resume"
        title={<>CAREER<br /><span>DOCUMENT.</span></>}
        description="Preview the résumé currently included with the portfolio, then download the PDF."
      />
      <section className="section-pad resume-section" data-scroll-signal data-signal-name="resume archive">
        <div className="page-shell resume-layout">
          <Reveal className="resume-preview-shell">
            <div className="resume-preview-toolbar">
              <span><FileText size={14} aria-hidden="true" /> KUSHIRAM-GADDE-RESUME.PDF</span>
              <span>LOCAL PREVIEW</span>
            </div>
            <div className="resume-sheet">
              <header>
                <h2>{profile.name}</h2>
                <p>{profile.title} · Java Backend · Full-Stack Development</p>
                <div>
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                  <i>·</i> Hyderabad, Telangana <i>·</i>
                  <a href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                </div>
              </header>
              <section>
                <h3>EXPERIENCE</h3>
                {experience.map((item) => (
                  <article key={item.organization}>
                    <b>{item.role}</b><span>{item.period}</span>
                    <p>{item.organization} — {item.organizationDescription}</p>
                    <ul>{item.highlights.slice(0, 2).map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
                  </article>
                ))}
              </section>
              <section>
                <h3>EDUCATION</h3>
                <b>{profile.education.institution}</b>
                <p>{profile.education.degree} · {profile.education.period} · {profile.education.result}</p>
              </section>
              <section>
                <h3>CERTIFICATIONS</h3>
                {certifications.map((item) => (
                  <p key={item.name}><b>{item.issuer}</b> — {item.name} <span>{item.date}</span></p>
                ))}
              </section>
            </div>
            <div className="resume-preview-foot">
              <span>Rendered summary from the included résumé</span>
              <a href={profile.resumeUrl} target="_blank" rel="noreferrer">Open original PDF <ArrowUpRight size={13} aria-hidden="true" /></a>
            </div>
          </Reveal>
          <Reveal as="aside" className="resume-actions" delay={100}>
            <span className="resume-mark"><FileText size={24} aria-hidden="true" /></span>
            <p className="eyebrow-code">DOCUMENT / INCLUDED PDF</p>
            <h2>READY WHEN<br />YOU ARE.</h2>
            <p>Download the original résumé PDF to keep a copy or share it with a recruiter.</p>
            <a className="button button-primary" href={profile.resumeUrl} download>
              <ArrowDownToLine size={17} aria-hidden="true" /> Download résumé PDF
            </a>
            <span className="resume-filename">Kushiram-Gadde-Resume.pdf</span>
          </Reveal>
        </div>
      </section>
    </>
  )
}
