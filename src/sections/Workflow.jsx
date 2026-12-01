import { Reveal } from '../components/Reveal.jsx'
import { SectionHeading } from '../components/SectionHeading.jsx'
import { workflowSteps } from '../data/portfolio.js'

export function Workflow() {
  return (
    <section className="workflow-section section-pad" id="experience" aria-labelledby="workflow-heading" data-scroll-signal data-signal-name="development workflow">
      <div className="page-shell">
        <SectionHeading index="04" eyebrow="FROM IDEA TO ITERATION" title="HOW I BUILD." titleId="workflow-heading" summary="A practical workflow that keeps the problem clear and the implementation intentional." />
        <div className="workflow-track"><div className="workflow-line" aria-hidden="true" />{workflowSteps.map((step, index) => <Reveal as="article" className="workflow-step" delay={index * 70} key={step.number}><span className="workflow-node"><i /></span><p className="workflow-number">{step.number}<span> / 05</span></p><h3>{step.title}</h3><p className="workflow-detail">{step.detail}</p></Reveal>)}</div>
      </div>
    </section>
  )
}
