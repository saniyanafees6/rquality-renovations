import SectionHeader from "../../components/ui/SectionHeader";
import Button from "../../components/ui/Button";
import "./Contact.css";

const CONTACT_ITEMS = [
  {
    icon: "📞",
    label: "Phone",
    content: <a href="tel:+16309301899">(630) 930-1899</a>,
  },
  {
    icon: "✉️",
    label: "Email",
    content: (
      <a href="mailto:rqualityrenovations@gmail.com">
        rqualityrenovations@gmail.com
      </a>
    ),
  },
  {
    icon: "🕐",
    label: "Hours",
    content: (
      <>
        Mon - Fri: 7am - 6pm
        <br />
        Saturday: 8am - 3pm
        <br />
        <span style={{ opacity: 0.6, fontSize: "0.85em" }}>Sunday: Closed</span>
      </>
    ),
  },
  {
    icon: "📍",
    label: "Service Area",
    content: "Chicago",
  },
];

const TRUST_ITEMS = [
  "Licensed, bonded & fully insured",
  "Free on-site estimates — no obligation",
  "Competitive, transparent pricing",
  "Workmanship warranty on all projects",
  "Clean & respectful job sites, every day",
  "Permits & inspections handled for you",
];

export default function Contact() {
  return (
    <div className="page">
      {/* Page hero */}
      <div className="contact-hero">
        <div className="contact-hero__content">
          <SectionHeader
            label="Get In Touch"
            title="Let's Build Something Together"
            subtitle="Reach out today for a free, no-obligation consultation. We'd love to hear about your vision."
            dark
          />
        </div>
      </div>

      {/* Main contact section */}
      <section className="section contact-main">
        <div className="contact-layout">
          {/* Contact info */}
          <div className="contact-info">
            <h3>Contact Us Directly</h3>
            <div className="contact-items">
              {CONTACT_ITEMS.map(({ icon, label, content }) => (
                <div className="contact-item" key={label}>
                  <div className="contact-item__icon">{icon}</div>
                  <div className="contact-item__text">
                    <strong>{label}</strong>
                    <span>{content}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Trust card */}
          <div className="contact-trust">
            <h3>Why Clients Choose RQR</h3>
            <p>
              We believe every home deserves exceptional craftsmanship. When you
              work with us, you get transparent pricing, skilled tradespeople,
              and a team that treats your home like our own.
            </p>
            <Button href="mailto:rqualityrenovations@gmail.com" variant="tan">
              Email Us Today
            </Button>
            <ul className="contact-trust__list">
              {TRUST_ITEMS.map((item) => (
                <li key={item}>
                  <span className="contact-trust__check">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Quick reach band */}
      <section className="contact-reach">
        <div className="contact-reach__inner">
          <div>
            <h2>Prefer to call?</h2>
            <p>Speak directly with our team — we're available Mon - Sat.</p>
          </div>
          <Button href="tel:+16309301899" variant="primary">
            📞 (630) 930-1899
          </Button>
        </div>
      </section>
    </div>
  );
}
