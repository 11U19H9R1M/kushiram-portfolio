import { ArrowUpRight, Maximize2, Minimize2, Volume2, VolumeX, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { certifications, experience, navigation, profile, projects, services, skillGroups } from '../data/portfolio.js'

const commands = ['help', 'about', 'skills', 'projects', 'services', 'experience', 'how-i-work', 'education', 'certifications', 'github', 'leetcode', 'resume', 'contact', 'clear', 'whoami', 'neofetch', 'date', 'exit']

function TypedResponse({ line, delay = 0 }) {
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [visibleCharacters, setVisibleCharacters] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches ? line.length : 0)
  const characterCountRef = useRef(visibleCharacters)

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onPreferenceChange = (event) => {
      setReducedMotion(event.matches)
      if (event.matches) { characterCountRef.current = line.length; setVisibleCharacters(line.length) }
    }
    preference.addEventListener?.('change', onPreferenceChange)
    return () => preference.removeEventListener?.('change', onPreferenceChange)
  }, [line.length])

  useEffect(() => {
    if (reducedMotion || !line.length) return undefined
    let index = characterCountRef.current
    if (index >= line.length) return undefined
    let interval = 0
    const start = window.setTimeout(() => {
      interval = window.setInterval(() => {
        index += 1
        characterCountRef.current = index
        setVisibleCharacters(index)
        if (index >= line.length) window.clearInterval(interval)
      }, 9)
    }, delay)
    return () => { window.clearTimeout(start); window.clearInterval(interval) }
  }, [delay, line, reducedMotion])

  return <p className="terminal-response-line" aria-label={line}><span className="terminal-typed-text" aria-hidden="true">{line.slice(0, visibleCharacters)}{visibleCharacters < line.length && <i className="terminal-typed-cursor" />}</span><span className="sr-only">{line}</span></p>
}

function outputFor(commandText) {
  const [command, ...args] = commandText.trim().split(/\s+/)
  const argText = args.join(' ').toLowerCase()
  switch ((command ?? '').toLowerCase()) {
    case 'help': return ['AVAILABLE COMMANDS', commands.join('  ·  '), 'Use ↑ / ↓ to browse command history. Tab completes a command.']
    case 'whoami': return [`${profile.name} / ${profile.title}`, 'Backend · Full-stack · Intelligent applications']
    case 'neofetch': return ['KUSHIRAM.DEV', '━━━━━━━━━━━━━━━━━━━━━━━━━━', `${profile.name}`, `${profile.title}`, `${skillGroups.length} skill domains`, `${projects.length} project modules`, `Resume: ${profile.resumeUrl}`]
    case 'skills': return skillGroups.map((group) => `${group.title}: ${group.skills.join(', ')}`)
    case 'projects': return projects.filter((project) => !argText || project.name.toLowerCase().includes(argText)).map((project) => `${project.number}  ${project.name} — ${project.category}`)
    case 'experience': return experience.map((item) => `${item.role} · ${item.organization} · ${item.period}`)
    case 'services': return services.map((item) => `${item.title} — ${item.summary}`)
    case 'how-i-work': return ['Discovery → Planning → Design → Development → Testing → Delivery', 'Open /experience#how-i-work to view the workflow.']
    case 'education': return [`${profile.education.degree}`, `${profile.education.institution} · ${profile.education.period} · ${profile.education.result}`]
    case 'certifications': return certifications.map((item) => `${item.issuer} — ${item.name} (${item.date})`)
    case 'matrix': return ['DEVELOPER PROFILE / UNLOCKED', `${profile.name} · ${profile.title}`, profile.objective, 'Tip: the standard portfolio modules remain available from navigation.']
    case 'sudo': return args.join(' ').toLowerCase() === 'reveal' ? ['DEVELOPER PROFILE / UNLOCKED', `${profile.name} · ${profile.title}`, profile.objective] : ['Permission denied. Try the hidden command: sudo reveal']
    case 'github': return profile.links.github ? [profile.links.github] : ['GitHub profile link not provided. Live repository analytics are unavailable.']
    case 'leetcode': return profile.links.leetcode ? [profile.links.leetcode] : ['LeetCode profile link not provided. Live problem statistics are unavailable.']
    case 'date': return [new Date().toLocaleDateString()]
    default: return [`Command not found: ${command}. Type help to list available commands.`]
  }
}

export function CommandPalette({ open, onClose, onSecret }) {
  const [value, setValue] = useState('')
  const [entries, setEntries] = useState([{ command: 'boot', output: ['Terminal online. Type help to list commands.', 'This local console reads the portfolio data only.'] }])
  const [history, setHistory] = useState([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const [soundEnabled, setSoundEnabled] = useState(false)
  const [fullScreen, setFullScreen] = useState(false)
  const inputRef = useRef(null)
  const navigate = useNavigate()
  const suggestions = useMemo(() => value.trim() ? commands.filter((command) => command.startsWith(value.trim().toLowerCase())) : [], [value])

  useEffect(() => { if (open) inputRef.current?.focus() }, [open])

  function playKeyTone() {
    if (!soundEnabled) return
    try {
      const audio = new window.AudioContext()
      const oscillator = audio.createOscillator()
      const gain = audio.createGain()
      oscillator.frequency.value = 540
      gain.gain.setValueAtTime(.012, audio.currentTime)
      gain.gain.exponentialRampToValueAtTime(.0001, audio.currentTime + .035)
      oscillator.connect(gain).connect(audio.destination)
      oscillator.start()
      oscillator.stop(audio.currentTime + .04)
      oscillator.onended = () => audio.close()
    } catch { setSoundEnabled(false) }
  }

  function submit(event) {
    event.preventDefault()
    const commandText = value.trim()
    if (!commandText) return
    const command = commandText.split(/\s+/)[0].toLowerCase()
    if (command === 'clear') { setEntries([]); setHistory((items) => [...items, commandText]); setValue(''); setHistoryIndex(-1); return }
    if (command === 'exit') { onClose(); setValue(''); return }
    if (commandText.toLowerCase() === 'matrix' || commandText.toLowerCase() === 'sudo reveal') onSecret?.()
    const navigateTo = navigation.find((item) => item.label.toLowerCase() === command)
    if (command === 'how-i-work') { navigate('/experience#how-i-work'); onClose(); setValue(''); return }
    if (navigateTo) { navigate(navigateTo.href); onClose(); setValue(''); return }
    setEntries((items) => [...items, { command: commandText, output: outputFor(commandText) }])
    setHistory((items) => [...items, commandText])
    setHistoryIndex(-1)
    setValue('')
  }

  function onInputKeyDown(event) {
    if (event.key === 'Escape') { onClose(); return }
    if (event.key === 'Tab' && suggestions.length) { event.preventDefault(); setValue(suggestions[0]); return }
    if (event.key === 'ArrowUp' && history.length) { event.preventDefault(); const next = historyIndex < 0 ? history.length - 1 : Math.max(0, historyIndex - 1); setHistoryIndex(next); setValue(history[next]); return }
    if (event.key === 'ArrowDown' && history.length) {
      event.preventDefault()
      if (historyIndex >= history.length - 1) { setHistoryIndex(-1); setValue(''); return }
      const next = historyIndex + 1
      setHistoryIndex(next)
      setValue(history[next] ?? '')
    }
  }

  if (!open) return null

  return (
    <div className="terminal-overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <section className={`command-terminal${fullScreen ? ' is-fullscreen' : ''}`} role="dialog" aria-modal="true" aria-labelledby="terminal-dialog-title">
        <header className="command-terminal-head"><span><i /><i /><i /></span><h2 id="terminal-dialog-title">KUSHIRAM.DEV / COMMAND LINE</h2><button className="terminal-sound-control" type="button" onClick={() => setSoundEnabled((on) => !on)} aria-label={soundEnabled ? 'Mute terminal key sound' : 'Enable terminal key sound'}>{soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />} <span>SOUND {soundEnabled ? 'ON' : 'OFF'}</span></button><button className="terminal-fullscreen-toggle" type="button" onClick={() => setFullScreen((value) => !value)} aria-label={fullScreen ? 'Exit full-screen terminal' : 'Expand terminal to full screen'}>{fullScreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />} <span>{fullScreen ? 'WINDOW' : 'FULL SCREEN'}</span></button><button type="button" className="terminal-close" onClick={onClose} aria-label="Close terminal"><X size={18} /></button></header>
        <div className="command-terminal-body" aria-live="polite"><div className="terminal-welcome"><p>Welcome, visitor.</p><span>Local portfolio terminal · No external system access</span></div>{entries.map((entry, index) => <div className="terminal-entry" key={`${entry.command}-${index}`}><p className="terminal-command-line"><i>visitor@kushiram.dev:~$</i> {entry.command}</p>{entry.output.map((line, lineIndex) => <TypedResponse line={line} delay={lineIndex * 120} key={`${lineIndex}-${line}`} />)}</div>)}</div>
        <form className="command-input-row" onSubmit={submit}><label htmlFor="command-input"><span>visitor@kushiram.dev:~$</span><input ref={inputRef} id="command-input" value={value} onChange={(event) => { setValue(event.target.value); playKeyTone() }} onKeyDown={onInputKeyDown} autoComplete="off" spellCheck="false" aria-describedby="command-help" placeholder="type a command…" /></label><button type="submit" aria-label="Run command"><ArrowUpRight size={18} /></button><p id="command-help">ENTER to run · ↑/↓ history · TAB complete · ESC close</p>{suggestions.length > 0 && <div className="command-suggestions" role="listbox">{suggestions.slice(0, 5).map((item) => <button type="button" role="option" aria-selected="false" key={item} onClick={() => { setValue(item); inputRef.current?.focus() }}>{item}</button>)}</div>}</form>
      </section>
    </div>
  )
}
