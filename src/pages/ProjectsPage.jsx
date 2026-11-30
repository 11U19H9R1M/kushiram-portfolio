import { PageIntro } from '../components/PageIntro.jsx'
import { Projects } from '../sections/Projects.jsx'

export function ProjectsPage() {
  return <><PageIntro index="04" route="projects" title={<>SELECTED<br /><span>BUILDS.</span></>} description="Software projects across hiring, healthcare, document tools, computer vision, and personal data." /><Projects /></>
}
