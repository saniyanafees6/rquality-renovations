import './SectionHeader.css'

/**
 * Shared section header pattern:
 *   label (green uppercase tag)
 *   title (serif h2)
 *   subtitle (body copy)
 */
export default function SectionHeader({ label, title, subtitle, dark = false }) {
  return (
    <div className={`section-header${dark ? ' section-header--dark' : ''}`}>
      {label && <p className="section-header__label">{label}</p>}
      <h2 className="section-header__title">{title}</h2>
      {subtitle && <p className="section-header__subtitle">{subtitle}</p>}
    </div>
  )
}
