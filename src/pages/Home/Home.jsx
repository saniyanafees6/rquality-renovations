import Hero from "./Hero";
import SectionHeader from "../../components/ui/SectionHeader";
import Button from "../../components/ui/Button";
import { SERVICES } from "../../data/services";
import { PROJECTS } from "../../data/portfolio";
import "./Home.css";

export default function Home() {
  return (
    <div className="page">
      <Hero />

      {/* Services preview */}
      <section className="section home-services">
        <SectionHeader
          label="What We Do"
          title="Comprehensive Renovation Services"
          subtitle="From a single room update to a complete custom home build — our team has the skills to bring your vision to life."
        />
        <div className="home-services__grid">
          {SERVICES.map((s) => (
            <div className="home-services__card" key={s.id}>
              <div className="home-services__icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </div>
          ))}
        </div>
        <div className="home-services__cta">
          <Button to="/services" variant="outline">
            See All Services
          </Button>
        </div>
      </section>

      {/* Before & After preview */}
      <section className="section home-portfolio">
        <SectionHeader
          label="Before & After"
          title="See the Transformations"
          subtitle="Real results from real homes"
        />
        <div className="home-portfolio__grid home-portfolio__grid--ba">
          {PROJECTS.slice(0, 2).map((p) => (
            <div className="home-portfolio__ba-pair" key={p.id}>
              <div className="home-portfolio__ba-img">
                <img
                  src={p.before[0].img}
                  alt={`Before — ${p.label}`}
                  loading="lazy"
                />
                <span className="home-portfolio__ba-tag home-portfolio__ba-tag--before">
                  Before
                </span>
              </div>
              <div className="home-portfolio__ba-img">
                <img
                  src={p.after[0].img}
                  alt={`After — ${p.label}`}
                  loading="lazy"
                />
                <span className="home-portfolio__ba-tag home-portfolio__ba-tag--after">
                  After
                </span>
              </div>
              <p className="home-portfolio__ba-label">
                {p.label} — {p.description}
              </p>
            </div>
          ))}
        </div>
        <div className="home-portfolio__cta">
          <Button to="/portfolio" variant="outline">
            View All Transformations
          </Button>
        </div>
      </section>

      {/* CTA band */}
      <section className="home-cta-band">
        <div className="home-cta-band__inner">
          <h2>Ready to start your project?</h2>
          <p>
            Get a free, no-obligation estimate. We'd love to hear about your
            vision.
          </p>
          <div className="home-cta-band__actions">
            <Button href="tel:+16309301899" variant="tan">
              (630) 930-1899
            </Button>
            <Button to="/contact" variant="outline-light">
              Email Us
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
