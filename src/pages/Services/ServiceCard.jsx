import './ServiceCard.css'

export default function ServiceCard({ service }) {
  const { icon, title, tagline, description, details } = service

  return (
    <article className="service-card">
      <div className="service-card__header">
        <div className="service-card__icon">{icon}</div>
        <div>
          <h3 className="service-card__title">{title}</h3>
          <p className="service-card__tagline">{tagline}</p>
        </div>
      </div>
      <p className="service-card__description">{description}</p>
      <ul className="service-card__details">
        {details.map((item) => (
          <li key={item}>
            <span className="service-card__check">✓</span>
            {item}
          </li>
        ))}
      </ul>
    </article>
  )
}
