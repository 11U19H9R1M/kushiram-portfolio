import { PageIntro } from '../components/PageIntro.jsx'
import { Projects } from '../sections/Projects.jsx'

export function ProjectsPage() {
  return <><PageIntro index="04" route="projects" title={<>SELECTED<br /><span>BUILDS.</span></>} description="Project case studies across career tools, healthcare, voice-driven editing, rescue dashboards, and secure personal archives." /><Projects /></>
}
