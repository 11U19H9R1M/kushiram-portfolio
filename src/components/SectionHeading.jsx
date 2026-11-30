export function SectionHeading({ index, eyebrow, title, titleId, summary, light = false }) {
  return (
    <div className={`section-heading${light ? ' section-heading-light' : ''}`}>
      <p className="section-eyebrow"><span>{index}</span>{eyebrow}</p>
      <div className="section-heading-row">
        <h2 id={titleId}>{title}</h2>
        {summary && <p className="section-summary">{summary}</p>}
      </div>
    </div>
  )
}
