import { Link } from "react-router-dom";
import Button from "../../components/ui/Button";
import "./Hero.css";

const STATS = [
  { value: "20+", label: "Years in Business" },
  { value: "500+", label: "Projects Completed" },
  { value: "100%", label: "Client Satisfaction" },
];

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__bg" aria-hidden="true" />

      <div className="hero__content">
        <h1 className="hero__title">
          Building <em>Quality</em> Into
          <br />
          Every Project We Touch
        </h1>
        <p className="hero__subtitle">
          From dream kitchens and spa bathrooms to full custom home builds — R
          Quality Renovations delivers craftsmanship that lasts, on time and on
          budget.
        </p>
        <div className="hero__actions">
          <Button to="/contact" variant="primary">
            Get a Free Quote
          </Button>
          <Button to="/portfolio" variant="outline-light">
            View Our Work
          </Button>
        </div>
      </div>

      <div className="hero__stats">
        {STATS.map(({ value, label }) => (
          <div className="hero__stat" key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
