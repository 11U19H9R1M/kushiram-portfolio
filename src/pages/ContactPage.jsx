import { PageIntro } from '../components/PageIntro.jsx'
import { ContactAssistant } from '../components/ContactAssistant.jsx'
import { Reveal } from '../components/Reveal.jsx'
import { Contact } from '../sections/Contact.jsx'

export function ContactPage() {
  return <><PageIntro index="09" route="contact" title={<>ESTABLISH A<br /><span>CONNECTION.</span></>} description="Have an interesting idea or opportunity? Let's connect and create something meaningful." /><Contact /><section className="section-pad assistant-section" data-scroll-signal data-signal-name="portfolio assistant"><div className="page-shell"><Reveal><ContactAssistant /></Reveal></div></section></>
}
