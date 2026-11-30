import { PageIntro } from '../components/PageIntro.jsx'
import { Skills } from '../sections/Skills.jsx'

export function SkillsPage() {
  return <><PageIntro index="03" route="skills" title={<>TOOLS &<br /><span>SYSTEMS.</span></>} description="Technologies in my current toolkit, grouped by the work they support." /><Skills /></>
}
