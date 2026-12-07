import Image from "next/image";
import { SiteHeader } from "@/components/site-header";
import { TruckHero } from "@/components/truck-hero";
import { DriverTransitionSystem } from "@/components/driver-transition-system";
import { ContactForms } from "@/components/contact-forms";
import { Reveal } from "@/components/reveal";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Box,
  Compass,
  Factory,
  Layers3,
  Leaf,
  ShieldCheck,
  Truck,
  Warehouse,
  Workflow,
} from "lucide-react";

const services = [
  {
    no: "01",
    title: "Road freight",
    description:
      "Direct, dependable road transport for the goods your business depends on.",
    icon: Truck,
    image:
      "https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=1000&q=85",
  },
  {
    no: "02",
    title: "Container transport",
    description:
      "A considered connection between port, warehouse and final destination.",
    icon: Box,
    image:
      "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1000&q=85",
  },
  {
    no: "03",
    title: "Long-haul delivery",
    description:
      "Carefully planned longer routes, with clear communication along the way.",
    icon: Compass,
    image:
      "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1000&q=85",
  },
  {
    no: "04",
    title: "Project cargo",
    description:
      "Practical transport planning for oversized, heavy or specialist loads.",
    icon: Layers3,
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=85",
  },
];

const industries = [
  { title: "Construction", icon: Factory, image: "photo-1504307651254-35680f356dfd" },
  { title: "Manufacturing", icon: Workflow, image: "photo-1567789884554-0b844b597180" },
  { title: "Retail & distribution", icon: Warehouse, image: "photo-1586528116311-ad8dd3c8310d" },
  { title: "Agriculture", icon: Leaf, image: "photo-1500382017468-9049fed747ef" },
];

const reasons = [
  ["01", "Reliability, by design", "Thoughtful planning and dependable communication from collection to delivery."],
  ["02", "People who take care", "Experienced professionals who treat every shipment with attention."],
  ["03", "A practical approach", "Flexible transport support built around your cargo and operating schedule."],
  ["04", "Safety at every mile", "Careful handling and a safety-first mindset throughout the journey."],
];

const steps = [
  ["01", "Tell us what’s moving", "Share your cargo, route and timing with our team."],
  ["02", "Plan the right solution", "We’ll clarify the details and shape a practical transport plan."],
  ["03", "Move with confidence", "Your shipment is coordinated with clear, helpful communication."],
  ["04", "Confirm delivery", "We close the loop and make sure everything arrived as expected."],
];

function SectionHeading({
  eyebrow,
  title,
  detail,
}: {
  eyebrow: string;
  title: string;
  detail?: string;
}) {
  return (
    <div className="section-heading">
      <p className="eyebrow"><span />{eyebrow}</p>
      <h2>{title}</h2>
      {detail && <p className="section-detail">{detail}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <TruckHero />

        <section className="intro-section" id="about" data-driver-stop="about">
          <div className="page-wrap intro-grid">
            <Reveal>
              <p className="eyebrow"><span />A steady hand in a moving world</p>
              <h2>Every mile matters.<br /><em>We make it count.</em></h2>
            </Reveal>
            <Reveal delay={0.12}>
              <div className="intro-copy">
                <p className="intro-lead">
                  The right transport partner does more than move freight. They
                  make the complex feel clear, and keep your business moving.
                </p>
                <p>
                  Waymark is a transport and logistics partner for businesses
                  that value a thoughtful, dependable service. We bring practical
                  planning, attentive people and a clear line of communication
                  to every shipment.
                </p>
                <a className="text-link" href="#process">How we work <ArrowUpRight size={16} /></a>
              </div>
            </Reveal>
          </div>
          <div className="page-wrap values-strip">
            <div><span>Our mission</span><p>Make transport feel dependable, from first conversation to final delivery.</p></div>
            <div><span>Our promise</span><p>Careful coordination, honest communication and respect for every load.</p></div>
            <div><span>Our approach</span><p>Listen first. Plan clearly. Deliver with purpose.</p></div>
          </div>
        </section>

        <section className="services-section" id="services" data-driver-stop="services">
          <div className="page-wrap">
            <div className="section-topline">
              <SectionHeading
                eyebrow="What we do"
                title="The right move, made well."
                detail="Transport solutions grounded in real-world experience and built around the needs of your operation."
              />
              <a className="text-link desktop-link" href="#quote">Discuss your requirements <ArrowUpRight size={16} /></a>
            </div>
            <div className="service-grid">
              {services.map(({ no, title, description, icon: Icon, image }) => (
                <Reveal key={no} className="service-card">
                  <a className="service-image" href="#quote" aria-label={`Discuss ${title}`}>
                    <img src={image} alt="" loading="lazy" />
                    <span className="service-number">{no}</span>
                    <span className="service-icon"><Icon size={20} strokeWidth={1.6} /></span>
                  </a>
                  <div className="service-card-copy">
                    <h3>{title}</h3>
                    <p>{description}</p>
                    <a href="#quote" className="text-link">Learn more <ArrowUpRight size={15} /></a>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="fleet-section" id="fleet" data-driver-stop="fleet">
          <div className="fleet-photo">
            <img
              src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=2000&q=88"
              alt="Freight truck on an open road"
              loading="lazy"
            />
            <div className="fleet-photo-label"><span>On the road</span><span>01 — Fleet</span></div>
          </div>
          <div className="fleet-copy">
            <p className="eyebrow eyebrow-light"><span />Our fleet</p>
            <h2>Built for the<br /><em>road ahead.</em></h2>
            <p className="fleet-description">
              The right vehicle makes a real difference. Our transport capability
              is matched to the cargo, route and requirements of each job—not a
              one-size-fits-all promise.
            </p>
            <div className="fleet-facts">
              <div><Truck size={19} /><span>Road freight vehicles</span></div>
              <div><Box size={19} /><span>Container-ready transport</span></div>
              <div><Layers3 size={19} /><span>Project cargo capability</span></div>
            </div>
            <a className="button button-outline-light" href="#quote">Talk fleet requirements <ArrowUpRight size={16} /></a>
          </div>
        </section>

        <section className="industries-section" id="industries" data-driver-stop="industries">
          <div className="page-wrap">
            <div className="section-topline">
              <SectionHeading
                eyebrow="Industries we serve"
                title="Different sectors. One steady partner."
                detail="We support the people and businesses behind the supply chains that keep things moving."
              />
              <span className="industry-index">A trusted link in your supply chain</span>
            </div>
            <div className="industry-grid">
              {industries.map(({ title, icon: Icon, image }, index) => (
                <a
                  className="industry-card"
                  href="#quote"
                  key={title}
                  style={{ backgroundImage: `linear-gradient(180deg,rgba(13,17,18,.04) 20%,rgba(13,17,18,.75) 100%),url(https://images.unsplash.com/${image}?auto=format&fit=crop&w=900&q=82)` }}
                >
                  <span className="industry-icon"><Icon size={20} /></span>
                  <span className="industry-card-bottom"><span>0{index + 1}</span><strong>{title}</strong><ArrowUpRight size={18} /></span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="why-section" data-driver-stop="why">
          <div className="page-wrap why-grid">
            <div className="why-intro">
              <p className="eyebrow"><span />Why Waymark</p>
              <h2>Good journeys<br />start with <em>good people.</em></h2>
              <p>Behind every well-run delivery is a team that cares about the detail. That’s the standard we bring to work.</p>
              <a className="text-link" href="#contact">Meet your transport partner <ArrowUpRight size={16} /></a>
            </div>
            <div className="reason-list">
              {reasons.map(([number, title, copy]) => (
                <div className="reason-item" key={number}>
                  <span className="reason-no">{number}</span>
                  <div><h3>{title}</h3><p>{copy}</p></div>
                  <ShieldCheck size={21} strokeWidth={1.4} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="process-section" id="process" data-driver-stop="process">
          <div className="page-wrap">
            <SectionHeading
              eyebrow="The way forward"
              title="Clear from the first call."
              detail="A straightforward process, with a real team helping you at every step."
            />
            <div className="process-grid">
              {steps.map(([number, title, copy], index) => (
                <div className="process-step" key={number}>
                  <div className="process-node">{number}{index < steps.length - 1 && <span />}</div>
                  <h3>{title}</h3><p>{copy}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="metrics-section" aria-label="Company information" data-driver-stop="metrics">
          <div className="page-wrap metrics-grid">
            <div className="metrics-heading">
              <p className="eyebrow eyebrow-light"><span />Our track record</p>
              <h2>Measured in<br /><em>more than miles.</em></h2>
              <p>We believe in sharing figures that mean something. Our verified company metrics will be published here as they’re confirmed.</p>
            </div>
            <div className="metric-list">
              {["Deliveries completed", "Years of experience", "Fleet capacity", "Clients served"].map((item, index) => (
                <div className="metric-row" key={item}>
                  <span>0{index + 1}</span><strong>—</strong><p>{item}</p><small>Company figure to be confirmed</small>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="cta-section" data-driver-stop="cta">
          <div className="page-wrap cta-inner">
            <div>
              <p className="eyebrow"><span />Let’s get moving</p>
              <h2>Moving your business<br /><em>forward.</em></h2>
              <p>Reliable transport solutions, shaped around your cargo, your schedule and your business needs.</p>
            </div>
            <div className="cta-actions">
              <a className="button button-dark" href="#quote">Get a quote <ArrowRight size={17} /></a>
              <a className="text-link" href="#contact">Contact our team <ArrowUpRight size={16} /></a>
            </div>
            <ArrowDownRight className="cta-mark" size={76} strokeWidth={0.8} />
          </div>
        </section>

        <section className="contact-section" id="contact" data-driver-stop="contact">
          <div className="page-wrap contact-grid">
            <div className="contact-info">
              <p className="eyebrow eyebrow-light"><span />Start a conversation</p>
              <h2>Let’s find your<br /><em>way forward.</em></h2>
              <p className="contact-lead">Tell us what you need to move. A member of our team will be in touch to discuss the details.</p>
              <div className="contact-detail">
                <span>EMAIL</span>
                <p>Set your company email</p>
              </div>
              <div className="contact-detail">
                <span>PHONE</span>
                <p>Set your company phone</p>
              </div>
              <div className="contact-detail">
                <span>LOCATION</span>
                <p>Set your company address</p>
              </div>
            </div>
            <ContactForms />
          </div>
        </section>
      </main>
      <DriverTransitionSystem />
      <footer className="site-footer">
        <div className="page-wrap footer-main">
          <a className="brand brand-footer" href="#top" aria-label="Waymark home">
            <Image
              className="brand-logo"
              src="/waymark-global-logistics-logo.png"
              alt=""
              width={1774}
              height={887}
              sizes="220px"
            />
          </a>
          <p>Transport, carried with care.<br />A steady partner for every mile.</p>
          <div className="footer-links">
            <div><span>Explore</span><a href="#about">About us</a><a href="#services">Services</a><a href="#fleet">Our fleet</a><a href="#industries">Industries</a></div>
            <div><span>Get in touch</span><a href="#quote">Request a quote</a><a href="#contact">Contact</a><a href="#process">Our process</a></div>
            <div><span>Information</span><a href="/privacy">Privacy policy</a><a href="/terms">Terms & conditions</a></div>
          </div>
        </div>
        <div className="page-wrap footer-bottom">
          <span>© {new Date().getFullYear()} Waymark Transport. All rights reserved.</span>
          <span>Thoughtful transport. Dependable delivery.</span>
        </div>
      </footer>
    </>
  );
}
