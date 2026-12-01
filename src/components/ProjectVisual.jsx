function CandiHireVisual() {
  return <div className="visual-app candihire-app"><div className="app-topbar"><span className="app-brand"><i />candi<span>hire</span></span><span className="app-user"><i />K</span></div><div className="candidate-layout"><div className="app-sidebar"><i /><i /><i /><i /><i /></div><div className="candidate-main"><div className="visual-title-line"><i /><b /></div><div className="candidate-metrics"><i /><i /><i /></div><div className="candidate-table"><div /><div /><div /><div /><div /><div /><div /><div /><div /></div></div></div></div>
}

function HealthSyncVisual() {
  return <div className="visual-app healthsync-app"><div className="health-sidebar"><span>H<span>S</span></span><i /><i /><i /><i /></div><div className="health-main"><div className="health-top"><b /><i /></div><div className="health-welcome"><span /><b /></div><div className="health-stats"><i /><i /><i /></div><div className="health-content"><div className="health-chart"><span /><i /><i /><i /><i /><i /><i /></div><div className="health-appointments"><b /><i /><i /><i /></div></div></div></div>
}

function VoicePdfVisual() {
  return <div className="visual-app voicepdf-app"><div className="pdf-toolbar"><span>◈ PDF MAGIC</span><i /><i /><i /></div><div className="pdf-canvas"><div className="pdf-page"><b /><i /><i /><span /><i /><i /><i /><b /><i /><i /></div></div><div className="voice-command"><span className="voice-pulse">◖</span><div><b>Listening for a command</b><i>“Highlight the second paragraph”</i></div><span className="voice-mic">●</span></div></div>
}

function RescueVisual() {
  return <div className="visual-app rescue-app"><div className="rescue-top"><span><i />RESCUE / LIVE FEED</span><b>SIMULATION</b></div><div className="rescue-map"><div className="map-contours" /><div className="radar-sweep" /><span className="rescue-target target-one"><i /></span><span className="rescue-target target-two"><i /></span><span className="drone-mark">✣</span><div className="map-coordinates">17°23′N<br />78°29′E</div></div><div className="rescue-bottom"><span>PERSON DETECTION</span><b>COMPUTER VISION <i /></b></div></div>
}

function TimeVaultVisual() {
  return <div className="visual-app timevault-app"><div className="vault-top"><span>TIME<span>VAULT</span></span><i>PRIVATE ARCHIVE</i></div><div className="vault-center"><div className="vault-lock"><span /></div><b>Some things<br />are worth keeping.</b><i>SEALED UNTIL THE RIGHT TIME</i></div><div className="vault-bottom"><span>01 / MESSAGE</span><span>02 / DOCUMENT</span><span>03 / TIME</span></div></div>
}

const visuals = { candihire: CandiHireVisual, healthsync: HealthSyncVisual, 'voice-pdf': VoicePdfVisual, rescue: RescueVisual, timevault: TimeVaultVisual }

export function ProjectVisual({ type, name, screenshot }) {
  const Visual = visuals[type] ?? CandiHireVisual
  return (
    <div
      className={`project-visual visual-${type}${screenshot ? ' has-screenshot' : ''}`}
      role="img"
      aria-label={`${screenshot ? 'Screenshot preview' : 'Interface illustration'} for ${name}`}
    >
      {screenshot ? <img className="project-screenshot" src={screenshot} alt="" loading="lazy" decoding="async" /> : <Visual />}
      <span className="visual-caption">{screenshot ? 'SUPPLIED SCREENSHOT' : 'INTERFACE CONCEPT'}</span>
    </div>
  )
}
