import { Reveal } from '../components/Reveal.jsx'
import { SectionHeading } from '../components/SectionHeading.jsx'
import { workflowSteps } from '../data/portfolio.js'

export function Workflow() {
  return (
    <section className="workflow-section section-pad" id="how-i-work" aria-labelledby="workflow-heading" data-scroll-signal data-signal-name="development workflow">
      <div className="page-shell">
        <SectionHeading index="06" eyebrow="FROM IDEA TO ITERATION" title="HOW I WORK." titleId="workflow-heading" summary="A six-step collaboration flow, from making the problem clear to handing over a tested solution." />
        <div className="workflow-track"><div className="workflow-line" aria-hidden="true" />{workflowSteps.map((step, index) => <Reveal as="article" className="workflow-step" delay={index * 70} key={step.number}><span className="workflow-node"><i /></span><p className="workflow-number">{step.number}<span> / {String(workflowSteps.length).padStart(2, '0')}</span></p><h3>{step.title}</h3><p className="workflow-detail">{step.detail}</p></Reveal>)}</div>
      </div>
    </section>
  )
}
