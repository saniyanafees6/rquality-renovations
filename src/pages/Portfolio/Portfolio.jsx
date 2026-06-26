import SectionHeader from "../../components/ui/SectionHeader";
import Button from "../../components/ui/Button";
import PortfolioItem from "./PortfolioItem";
import { PROJECTS } from "../../data/portfolio";
import "./Portfolio.css";

export default function Portfolio() {
  return (
    <div className="page">
      {/* Page hero */}
      <div className="portfolio-hero">
        <div className="portfolio-hero__content">
          <SectionHeader
            label="Before & After"
            title="Our Transformations"
            subtitle="Drag the slider on any comparison to reveal the before and after. Real results, real homes."
            dark
          />
        </div>
      </div>

      {/* Projects */}
      <section className="section portfolio-section">
        <div className="portfolio-projects">
          {PROJECTS.map((project) => (
            <PortfolioItem key={project.id} project={project} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="portfolio-cta">
        <h2>Ready for your transformation?</h2>
        <p>
          Let's discuss your project and start planning your before &amp; after
          story.
        </p>
        <div className="portfolio-cta__actions">
          <Button href="tel:+16309301899" variant="tan">
            (630) 930-1899
          </Button>
          <Button to="/contact" variant="outline-light">
            Get a Free Quote
          </Button>
        </div>
      </section>
    </div>
  );
}
