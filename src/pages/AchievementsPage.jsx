import { ArrowUpRight, BadgeCheck, Code2, ExternalLink, Link2, Trophy } from 'lucide-react'
import { PageIntro } from '../components/PageIntro.jsx'
import { Reveal } from '../components/Reveal.jsx'
import { certifications, codingProfiles, experience, profile } from '../data/portfolio.js'

export function AchievementsPage() {
  return (
    <>
      <PageIntro index="06" route="achievements" title={<>PROOF OF<br /><span>PROGRESS.</span></>} description="Credentials and milestones that are present in the supplied resume." />
      <section className="section-pad achievements-section" data-scroll-signal data-signal-name="certifications and milestones">
        <div className="page-shell">
          <p className="section-eyebrow"><span>01</span> CERTIFICATIONS</p>
          <div className="credential-grid">{certifications.map((item, index) => <Reveal as="article" className="credential-card" delay={index * 70} key={item.name}><span className="credential-icon"><BadgeCheck size={22} aria-hidden="true" /></span><p className="eyebrow-code">{item.issuer} / {item.date}</p><h2>{item.name}</h2><p className="credential-issuer">Course completion</p><span className="credential-corner">VERIFIED IN RESUME</span></Reveal>)}</div>
          <div className="achievement-subsection"><div><p className="section-eyebrow"><span>02</span> MILESTONES</p><h2>WORK IN PROGRESS.<br /><span>RESULTS THAT SHIP.</span></h2></div><div className="milestone-list">{experience.map((role) => <article className="milestone-row" key={role.organization}><span className="milestone-number">01</span><div><h3>{role.role} · {role.organization}</h3><p>{role.highlights[0]}</p></div><Trophy size={17} aria-hidden="true" /></article>)}<article className="milestone-row"><span className="milestone-number">02</span><div><h3>{profile.education.result}</h3><p>{profile.education.degree} · {profile.education.institution}</p></div><BadgeCheck size={17} aria-hidden="true" /></article></div></div>
          <div className="profile-links-panel"><div><p className="eyebrow-code">// PUBLIC PROFILES</p><h2>FIND ME ONLINE</h2><p>Only verified links from the resume appear here.</p></div><div className="profile-link-list">{codingProfiles.map((item) => item.url ? <a href={item.url} target="_blank" rel="noreferrer" key={item.name}><span>{item.name === 'GitHub' ? <Code2 size={17} /> : <Link2 size={17} />}{item.name}</span><b>OPEN PROFILE <ExternalLink size={13} /></b></a> : <div key={item.name} className="profile-link-unavailable"><span><Code2 size={17} />{item.name}</span><b>{item.status}</b></div>)}</div><ArrowUpRight className="profile-panel-arrow" size={22} aria-hidden="true" /></div>
        </div>
      </section>
    </>
  )
}
