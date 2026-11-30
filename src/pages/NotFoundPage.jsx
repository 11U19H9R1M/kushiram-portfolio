import { ArrowLeft, ShieldAlert } from 'lucide-react'
import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return <section className="not-found page-shell"><ShieldAlert size={34} aria-hidden="true" /><p className="eyebrow-code">ERROR / 404</p><h1>ACCESS DENIED<span>.</span></h1><p>This route is not available in the portfolio system.</p><Link className="button button-outline" to="/"><ArrowLeft size={16} /> Return to dashboard</Link></section>
}
