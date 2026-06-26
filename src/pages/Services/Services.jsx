import SectionHeader from "../../components/ui/SectionHeader";
import Button from "../../components/ui/Button";
import ServiceCard from "./ServiceCard";
import { SERVICES } from "../../data/services";
import "./Services.css";

export default function Services() {
  return (
    <div className="page">
      {/* Page hero */}
      <div className="services-hero">
        <div className="services-hero__content">
          <SectionHeader
            label="What We Do"
            title="Our Services"
            subtitle="From a single room transformation to a complete custom home build — every project receives the same level of care, craftsmanship, and attention to detail."
            dark
          />
          <Button to="/contact" variant="tan">
            Get a Free Estimate
          </Button>
        </div>
      </div>

      {/* Services grid */}
      <section className="section services-grid-section">
        <div className="services-grid">
          {SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </section>

      {/* Why choose us */}
      <section className="section services-why">
        <SectionHeader
          label="Why RQR"
          title="The RQR Difference"
          subtitle="We've been building and renovating homes in the GTA for over 20 years. Here's what sets us apart."
        />
        <div className="services-why__grid">
          {WHY_ITEMS.map(({ icon, title, desc }) => (
            <div className="services-why__item" key={title}>
              <div className="services-why__icon">{icon}</div>
              <h4>{title}</h4>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="services-cta">
        <h2>Have a project in mind?</h2>
        <p>Contact us today for a free, no-obligation consultation.</p>
        <div className="services-cta__actions">
          <Button href="tel:+16309301899" variant="tan">
            (630) 930-1899
          </Button>
          <Button to="/contact" variant="outline-light">
            Send Us a Message
          </Button>
        </div>
      </section>
    </div>
  );
}

const WHY_ITEMS = [
  {
    icon: "📋",
    title: "Transparent Pricing",
    desc: "Detailed written quotes upfront. No hidden fees, no surprise invoices.",
  },
  {
    icon: "🕐",
    title: "On Time, Every Time",
    desc: "We set realistic timelines and we stick to them. Your schedule matters.",
  },
  {
    icon: "✨",
    title: "Quality Workmanship",
    desc: "Skilled tradespeople with pride in their craft. We don't cut corners.",
  },
  {
    icon: "🧹",
    title: "Clean Job Sites",
    desc: "Daily cleanup. Your home stays livable while we work.",
  },
  {
    icon: "🛡️",
    title: "Workmanship Warranty",
    desc: "We stand behind everything we build. Issues after completion? We're back.",
  },
];
