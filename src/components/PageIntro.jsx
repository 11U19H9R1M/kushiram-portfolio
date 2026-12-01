export function PageIntro({ index, route, title, description }) {
  return (
    <section className="page-intro page-shell" aria-labelledby="page-title" data-scroll-signal data-signal-name={`${route} route`}>
      <p className="terminal-prompt"><span aria-hidden="true">&gt;</span> kushiram@portfolio:~$ ./open-page <b>{route}</b></p>
      <div className="page-intro-row">
        <div><p className="page-kicker">[{index}] / {route.toUpperCase()} / SYSTEM VIEW</p><h1 id="page-title">{title}</h1></div>
        <p className="page-intro-copy">{description}</p>
      </div>
      <div className="page-intro-rule"><span>SESSION ACTIVE</span><i /><span>PORTFOLIO / 2026</span></div>
    </section>
  )
}
