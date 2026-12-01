import { ArrowRight, ArrowUpRight, BadgeDollarSign, Check, Layers3, Server, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageIntro } from '../components/PageIntro.jsx'
import { Reveal } from '../components/Reveal.jsx'
import { services } from '../data/portfolio.js'

const serviceIcons = { layers: Layers3, server: Server, sparkles: Sparkles }
const quoteTypes = [
  { title: 'Feature scope', detail: 'A focused enhancement, page flow, or API integration.' },
  { title: 'Product MVP', detail: 'A first useful version with its core user journeys connected.' },
  { title: 'Full build', detail: 'A broader application planned in clear, reviewable milestones.' },
]

export function ServicesPage() {
  return (
    <>
      <PageIntro index="05" route="services" title={<>BUILD THE<br /><span>RIGHT THING.</span></>} description="Practical development support for product interfaces, backend systems, and focused intelligent-software prototypes." />
      <section className="section-pad services-section" aria-labelledby="services-heading" data-scroll-signal data-signal-name="services directory">
        <div className="page-shell">
          <div className="services-section-heading"><div><p className="eyebrow-code">// CAPABILITIES / 03</p><h2 id="services-heading">WHAT I CAN HELP BUILD.</h2></div><p>Services are grounded in the tools and project work listed across this portfolio. We can narrow the scope together before choosing an approach.</p></div>
          <div className="service-grid">
            {services.map((service, index) => {
              const Icon = serviceIcons[service.icon]
              return (
                <Reveal as="article" className="service-card" delay={index * 80} key={service.number}>
                  <div className="service-card-top"><span>{service.number} / 03</span><Icon size={20} aria-hidden="true" /></div>
                  <h3>{service.title}</h3>
                  <p>{service.summary}</p>
                  <ul>{service.focus.map((item) => <li key={item}><Check size={14} aria-hidden="true" />{item}</li>)}</ul>
                  <Link to="/contact">Discuss this service <ArrowUpRight size={15} aria-hidden="true" /></Link>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>
      <section className="section-pad pricing-section" aria-labelledby="pricing-heading" data-scroll-signal data-signal-name="pricing desk">
        <div className="page-shell pricing-layout">
          <Reveal className="pricing-rate-card">
            <p className="eyebrow-code">// TRANSPARENT BASE RATE</p>
            <BadgeDollarSign size={23} aria-hidden="true" />
            <h2 id="pricing-heading">A CLEAR<br />STARTING POINT.</h2>
            <p className="pricing-rate"><strong>$20</strong><span>/ hour</span></p>
            <p className="pricing-rate-note">Hourly work is suited to clearly defined tasks and ongoing implementation. The expected effort is discussed before work starts.</p>
            <Link className="button button-primary" to="/contact">Start a conversation <ArrowRight size={16} aria-hidden="true" /></Link>
          </Reveal>
          <div className="pricing-quote-panel">
            <Reveal><p className="eyebrow-code">// PROJECT-BASED QUOTES</p><h2>Scope first.<br /><span>Then estimate.</span></h2><p className="pricing-quote-intro">Prefer a project quote? Share the outcome you need and the parts you already have. I’ll help shape the scope into a quote before implementation begins.</p></Reveal>
            <div className="quote-types">{quoteTypes.map((item, index) => <Reveal as="article" className="quote-type" delay={index * 70} key={item.title}><span>0{index + 1}</span><div><h3>{item.title}</h3><p>{item.detail}</p></div><ArrowUpRight size={15} aria-hidden="true" /></Reveal>)}</div>
            <Link className="pricing-how-link" to="/experience#how-i-work">See how I work <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
      <section className="services-next page-shell"><div><p className="eyebrow-code">// NEXT / PROJECT LAB</p><h2>LET’S MAKE THE SCOPE<br /><span>CONCRETE.</span></h2></div><Link className="button button-outline" to="/contact">Open contact <ArrowUpRight size={16} aria-hidden="true" /></Link></section>
    </>
  )
}
