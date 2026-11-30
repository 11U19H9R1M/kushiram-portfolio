import { ArrowUpRight, Bot, CornerDownLeft } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { certifications, projects, profile, skillGroups, experience } from '../data/portfolio.js'

const quickAnswers = [
  { label: 'What does Kushiram build?', answer: 'Kushiram focuses on backend services, full-stack web applications, and intelligent software. The portfolio currently lists five project modules.' },
  { label: 'What is his current role?', answer: `${experience[0].role} at ${experience[0].organization}, ${experience[0].period}.` },
  { label: 'What technologies are listed?', answer: `${skillGroups.map((group) => group.title).join(', ')}. Ask about a specific project to see its stack.` },
  { label: 'Which certifications are listed?', answer: certifications.map((item) => `${item.issuer}: ${item.name} (${item.date})`).join('\n') },
]

function getLocalAnswer(question) {
  const value = question.toLowerCase()
  if (value.includes('project')) return projects.map((project) => `${project.name}: ${project.description}`).join('\n')
  if (value.includes('skill') || value.includes('technology') || value.includes('stack')) return skillGroups.map((group) => `${group.title}: ${group.skills.join(', ')}`).join('\n')
  if (value.includes('experience') || value.includes('intern') || value.includes('job')) return `${experience[0].role} at ${experience[0].organization} (${experience[0].period}). ${experience[0].highlights[0]}`
  if (value.includes('certification') || value.includes('certificate')) return certifications.map((item) => `${item.issuer}: ${item.name} (${item.date})`).join('\n')
  if (value.includes('resume') || value.includes('résumé')) return 'Preview the résumé at /resume or download the included PDF from that page.'
  if (value.includes('education') || value.includes('college') || value.includes('degree')) return `${profile.education.degree}, ${profile.education.institution}, ${profile.education.period}. ${profile.education.result}.`
  if (value.includes('email') || value.includes('contact')) return `Use the contact details on this page: ${profile.email}`
  if (value.includes('github') || value.includes('leetcode')) return 'Live profile statistics are not configured because those profile links were not included.'
  return 'I can answer from the portfolio about projects, skills, experience, education, and contact details. This local guide does not call a generative AI service.'
}

export function ContactAssistant() {
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState('Choose a quick question or ask about the portfolio.')

  function ask(event) {
    event.preventDefault()
    if (!question.trim()) return
    setAnswer(getLocalAnswer(question.trim()))
    setQuestion('')
  }

  return (
    <section className="assistant-panel" aria-labelledby="assistant-heading"><header><span><Bot size={17} aria-hidden="true" /> PORTFOLIO ASSISTANT</span><b><i /> LOCAL MODE</b></header><div className="assistant-intro"><p className="eyebrow-code">// KNOWLEDGE BASE / PORTFOLIO</p><h2 id="assistant-heading">Ask about the work.</h2><p>Answers come from the information on this site. No external AI service is connected.</p></div><div className="assistant-quick-questions">{quickAnswers.map((item) => <button type="button" onClick={() => setAnswer(item.answer)} key={item.label}>{item.label} <ArrowUpRight size={13} /></button>)}</div><form className="assistant-form" onSubmit={ask}><label className="sr-only" htmlFor="assistant-question">Ask a portfolio question</label><input id="assistant-question" value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="Ask about projects, skills, or experience…" /><button type="submit" aria-label="Send question"><CornerDownLeft size={17} /></button></form><div className="assistant-answer" aria-live="polite"><span className="answer-prompt">&gt; RESPONSE</span><p>{answer}</p></div><Link className="assistant-contact-link" to="#contact-form">Continue to the contact form <ArrowUpRight size={14} /></Link></section>
  )
}
