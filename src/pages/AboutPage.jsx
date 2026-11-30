import { PageIntro } from '../components/PageIntro.jsx'
import { About } from '../sections/About.jsx'
import { Learning } from '../sections/Learning.jsx'

export function AboutPage() {
  return <><PageIntro index="02" route="about" title={<>MEET THE<br /><span>DEVELOPER.</span></>} description="Software Developer focused on backend systems, full-stack applications, and intelligent software." /><About /><Learning /></>
}
