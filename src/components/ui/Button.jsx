import { Link } from 'react-router-dom'
import './Button.css'

/**
 * Reusable button component.
 * If `to` is provided, renders as a React Router <Link>.
 * If `href` is provided, renders as a plain <a>.
 * Otherwise renders as a <button>.
 */
export default function Button({
  children,
  variant = 'primary', // 'primary' | 'outline' | 'ghost'
  to,
  href,
  onClick,
  className = '',
  ...rest
}) {
  const cls = `btn btn--${variant} ${className}`

  if (to) {
    return <Link to={to} className={cls} {...rest}>{children}</Link>
  }

  if (href) {
    return <a href={href} className={cls} {...rest}>{children}</a>
  }

  return (
    <button onClick={onClick} className={cls} {...rest}>
      {children}
    </button>
  )
}
