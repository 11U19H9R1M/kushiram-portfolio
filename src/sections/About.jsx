import { ArrowDownRight, Network, ScanLine } from 'lucide-react'
import { profile } from '../data/portfolio.js'
import { Reveal } from '../components/Reveal.jsx'
import { SectionHeading } from '../components/SectionHeading.jsx'

export function About() {
  return (
    <section className="about-section section-pad" id="about" aria-labelledby="about-heading" data-scroll-signal data-signal-name="developer profile">
      <div className="page-shell">
        <SectionHeading index="01" eyebrow="THE PERSON BEHIND THE CODE" title="MORE THAN JUST CODE." titleId="about-heading" summary="Curiosity is the starting point. Thoughtful engineering is how an idea becomes useful." />
        <div className="about-layout">
          <Reveal className="about-art"><div className="about-figure" aria-hidden="true"><div className="figure-sun" /><div className="figure-orbit orbit-one" /><div className="figure-orbit orbit-two" /><div className="figure-block block-back" /><div className="figure-block block-front"><span>K<br />G</span></div><span className="figure-star">✳</span></div><div className="about-art-caption"><span>ENGINEERING WITH CURIOSITY</span><span>KG / 01</span></div></Reveal>
          <Reveal className="about-copy" delay={110}>
            <p className="about-lead">“I am a passionate software developer focused on building scalable backend systems, modern web applications, and intelligent AI-powered solutions.”</p>
            <p className="about-body">I enjoy solving complex problems, learning emerging technologies, and transforming ideas into practical products. My interests span backend architecture, full-stack development, and intelligent applications—with a focus on clarity, usefulness, and steady improvement.</p>
            <div className="career-objective"><span className="eyebrow-code">// CAREER OBJECTIVE</span><p>{profile.objective}</p></div>
            <div className="about-principles"><div><span className="principle-icon"><Network size={17} aria-hidden="true" /></span><p><b>Think in systems</b><small>Build foundations that make room for growth.</small></p></div><div><span className="principle-icon"><ScanLine size={17} aria-hidden="true" /></span><p><b>Stay curious</b><small>Keep learning, testing, and asking better questions.</small></p></div><div><span className="principle-icon"><ArrowDownRight size={17} aria-hidden="true" /></span><p><b>Make it useful</b><small>Connect technical decisions to a clear user need.</small></p></div></div>
            <a className="education-card" href="#learning"><span className="education-index">EDUCATION / 01 · {profile.education.period}</span><span className="education-degree">{profile.education.degree}</span><span className="education-school">{profile.education.institution} <i>·</i> {profile.education.location} <i>·</i> {profile.education.result}</span><ArrowDownRight size={18} aria-hidden="true" /></a>
          </Reveal>
        </div>
        <div className="about-marquee" aria-label="Software development, thoughtful by design"><span>SOFTWARE DEVELOPMENT</span><i>✳</i><span>THOUGHTFUL BY DESIGN</span><i>✳</i><span>BUILT TO BE USEFUL</span><i>✳</i></div>
      </div>
    </section>
  )
}
