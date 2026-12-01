import { ArrowUpRight, BriefcaseBusiness, GraduationCap, MapPin, Network } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageIntro } from '../components/PageIntro.jsx'
import { Reveal } from '../components/Reveal.jsx'
import { certifications, experience, profile, skillGroups } from '../data/portfolio.js'

export function LinkedInPage() {
  const featuredSkills = skillGroups.flatMap((group) => group.skills).filter((skill) => ['Java', 'Spring Boot', 'React.js', 'PostgreSQL', 'REST APIs', 'Python'].includes(skill)).slice(0, 6)
  const latestRole = experience[0]

  return (
    <>
      <PageIntro index="11" route="linkedin" title={<>PROFESSIONAL<br /><span>NETWORK.</span></>} description="A portfolio-backed introduction, with a direct route to Kushiram’s LinkedIn profile." />
      <section className="section-pad profile-showcase-section linkedin-showcase-section" data-scroll-signal data-signal-name="linkedin profile">
        <div className="page-shell">
          <Reveal className="linkedin-profile-shell">
            <div className="linkedin-cover"><span>CONNECTION / OPEN</span><i /><i /><i /></div>
            <div className="linkedin-profile-body">
              <div className="linkedin-profile-avatar" aria-hidden="true">KG</div>
              <div className="linkedin-profile-heading">
                <p className="eyebrow-code">// LINKEDIN / PROFESSIONAL PROFILE</p>
                <h2>{profile.name}</h2>
                <p>{profile.title} · Backend systems · Full-stack applications · AI engineering</p>
                <span><MapPin size={14} aria-hidden="true" />{profile.education.location}, India</span>
              </div>
              <a className="button button-primary linkedin-open-button" href={profile.links.linkedin} target="_blank" rel="noreferrer">Open LinkedIn <ArrowUpRight size={15} aria-hidden="true" /></a>
            </div>
            <div className="linkedin-profile-foot"><span><Network size={15} aria-hidden="true" /> PROFILE LINK VERIFIED</span><span>LINKEDIN CONTENT OPENS ON LINKEDIN</span></div>
          </Reveal>

          <div className="linkedin-content-grid">
            <div className="linkedin-main-column">
              <Reveal as="article" className="linkedin-info-card">
                <p className="eyebrow-code">01 / ABOUT</p>
                <h3>Building useful software with clear foundations.</h3>
                <p>{profile.objective}</p>
                <div className="linkedin-skill-tags">{featuredSkills.map((skill) => <span key={skill}>{skill}</span>)}</div>
              </Reveal>
              {latestRole && <Reveal as="article" className="linkedin-info-card" delay={80}>
                <p className="eyebrow-code">02 / EXPERIENCE</p>
                <div className="linkedin-experience-heading"><span><BriefcaseBusiness size={17} aria-hidden="true" /></span><div><h3>{latestRole.role}</h3><p>{latestRole.organization} · {latestRole.period}</p></div></div>
                <p>{latestRole.organizationDescription}</p>
                <ul className="linkedin-highlight-list">{latestRole.highlights.slice(0, 2).map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
              </Reveal>}
            </div>
            <aside className="linkedin-side-column">
              <Reveal as="article" className="linkedin-info-card" delay={90}>
                <p className="eyebrow-code">03 / EDUCATION</p>
                <div className="linkedin-experience-heading"><span><GraduationCap size={17} aria-hidden="true" /></span><div><h3>{profile.education.degree}</h3><p>{profile.education.period}</p></div></div>
                <p>{profile.education.institution} · {profile.education.location}</p>
                <small>{profile.education.result}</small>
              </Reveal>
              <Reveal as="article" className="linkedin-info-card linkedin-credentials-card" delay={145}>
                <p className="eyebrow-code">04 / CERTIFICATIONS</p>
                {certifications.map((certification) => <div key={certification.name}><b>{certification.name}</b><span>{certification.issuer} · {certification.date}</span></div>)}
              </Reveal>
              <Reveal className="linkedin-connect-card" delay={190}>
                <Network size={22} aria-hidden="true" /><p>Open the full profile for updates, connections, and professional details.</p><a href={profile.links.linkedin} target="_blank" rel="noreferrer">Visit LinkedIn <ArrowUpRight size={14} /></a>
              </Reveal>
            </aside>
          </div>
          <div className="profile-route-footer"><Link to="/github">See the GitHub code profile <ArrowUpRight size={15} /></Link><span>PROFILE SNAPSHOT / SOURCED FROM PORTFOLIO RECORD</span></div>
        </div>
      </section>
    </>
  )
}
