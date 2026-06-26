import './PortfolioItem.css'

export default function PortfolioItem({ project }) {
  const { label, description, before, after } = project

  return (
    <article className="project-card">
      {/* Header */}
      <div className="project-card__header">
        <h3 className="project-card__label">{label}</h3>
        {description && <p className="project-card__desc">{description}</p>}
      </div>

      {/* Before / After columns */}
      <div className="project-card__columns">
        {/* Before */}
        <div className="project-col project-col--before">
          <div className="project-col__heading">
            <span className="project-col__badge project-col__badge--before">Before</span>
          </div>
          <div className="project-col__grid">
            {before.map((item, i) => (
              <div className="project-col__img-wrap" key={i}>
                <img src={item.img} alt={item.caption || `Before ${i + 1}`} loading="lazy" />
                {item.caption && (
                  <p className="project-col__caption">{item.caption}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="project-card__divider" aria-hidden="true">
          <span>→</span>
        </div>

        {/* After */}
        <div className="project-col project-col--after">
          <div className="project-col__heading">
            <span className="project-col__badge project-col__badge--after">After</span>
          </div>
          <div className="project-col__grid">
            {after.map((item, i) => (
              <div className="project-col__img-wrap" key={i}>
                <img src={item.img} alt={item.caption || `After ${i + 1}`} loading="lazy" />
                {item.caption && (
                  <p className="project-col__caption">{item.caption}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}
