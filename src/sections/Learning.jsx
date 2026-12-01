import { ArrowUpRight, BookOpenCheck } from 'lucide-react'
import { Reveal } from '../components/Reveal.jsx'
import { SectionHeading } from '../components/SectionHeading.jsx'
import { learningTopics } from '../data/portfolio.js'

export function Learning() {
  return (
    <section className="learning-section section-pad" id="learning" aria-labelledby="learning-heading" data-scroll-signal data-signal-name="learning roadmap">
      <div className="page-shell">
        <SectionHeading index="05" eyebrow="ROOM TO GROW" title={<>ALWAYS BUILDING.<br />ALWAYS LEARNING.</>} titleId="learning-heading" summary="Technology keeps moving. So does the curiosity to understand what’s next." />
        <div className="learning-layout"><Reveal className="learning-statement"><div className="learning-icon"><BookOpenCheck size={23} strokeWidth={1.4} aria-hidden="true" /></div><p>Learning is part of the build.</p><span>Current areas of focus</span><ArrowUpRight className="learning-arrow" size={20} aria-hidden="true" /></Reveal><Reveal className="learning-topics" delay={100}>{learningTopics.map((topic, index) => <div className="learning-topic" key={topic}><span>0{index + 1}</span><p>{topic}</p><i>↗</i></div>)}</Reveal></div>
      </div>
    </section>
  )
}
