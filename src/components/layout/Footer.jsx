import { Link } from "react-router-dom";
import "./Footer.css";

const LINKS = [
  { label: "Services", to: "/services" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Contact", to: "/contact" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        {/* Brand */}
        <div className="footer__brand">
          <Link to="/" className="footer__logo">
            <img src="/images/logo.png" alt="R Quality Renovations" className="footer__logo-img" />
          </Link>
          <p className="footer__tagline">
            Building quality into every project we touch
          </p>
        </div>

        {/* Quick links */}
        <div className="footer__nav">
          <h4>Quick Links</h4>
          <ul>
            {LINKS.map(({ label, to }) => (
              <li key={to}>
                <Link to={to}>{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="footer__contact">
          <h4>Get In Touch</h4>
          <p>
            <a href="tel:+16309301899">(630) 930-1899</a>
          </p>
          <p>
            <a href="mailto:rqualityrenovations@gmail.com">
              rqualityrenovations@gmail.com
            </a>
          </p>
          <p className="footer__hours">Mon - Fri: 7am - 6pm · Sat: 8am - 3pm</p>
        </div>
      </div>

      <div className="footer__bottom">
        <p>
          © {new Date().getFullYear()} R Quality Renovations. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}
