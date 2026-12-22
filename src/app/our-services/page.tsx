import Image from "next/image";
import Link from "next/link";
import { serviceProcess, serviceSolutions } from "@/data/services";

export const metadata = {
  title: "Our Services",
  description: "CCTV installation, access control, intercom, fire alarm, and structured cabling services in Pakistan.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="services-page-hero" aria-labelledby="services-page-title">
        <div className="site-container services-page-hero-content">
          <p className="about-breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span> Services</p>
          <p className="about-hero-kicker">Services &amp; solutions</p>
          <h1 id="services-page-title">Security designed around your space.</h1>
          <p className="about-hero-intro">From CCTV systems to access control, intercoms, and fire safety, we help plan and install security solutions for your needs.</p>
          <Link className="button button-light" href="/contact-us/">Discuss your project <span aria-hidden="true">→</span></Link>
        </div>
      </section>

      <section className="services-overview section-space">
        <div className="site-container services-overview-layout">
          <div className="services-overview-copy">
            <p className="section-kicker">Our services</p>
            <h2>End-to-end protection, from planning to ongoing support.</h2>
          </div>
          <p>Pakistan Surveillance has the experience and resources to design and install a security solution for your home or business. We provide professional installation for CCTV, biometric access control, PABX intercom, fire alarm, and structured network cabling systems in Karachi and across Pakistan.</p>
        </div>
        <div className="site-container services-overview-tags" aria-label="Service categories">
          <span>CCTV surveillance</span><span>Access control</span><span>Fire safety</span><span>Intercom &amp; PABX</span><span>Network cabling</span>
        </div>
      </section>

      <section className="services-catalog section-space" aria-labelledby="service-catalog-title">
        <div className="site-container">
          <div className="services-catalog-heading">
            <div><p className="section-kicker">Protection for every kind of space</p><h2 id="service-catalog-title">Explore our solutions.</h2></div>
            <p>Each system is planned to suit the site, the people who use it, and the way the business operates.</p>
          </div>
          <div className="services-catalog-grid">
            {serviceSolutions.map((service) => (
              <article className="service-detail-card" id={service.id} key={service.id}>
                <div className="service-detail-image">
                  <Image src={service.image} alt="" fill sizes="(max-width: 650px) 100vw, (max-width: 1000px) 50vw, 33vw" />
                  <span>{service.number}</span>
                </div>
                <div className="service-detail-copy">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <ul>{service.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                  <Link href="/contact-us/">Ask about this service <span aria-hidden="true">→</span></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="services-process section-space" aria-labelledby="service-process-title">
        <div className="site-container services-process-layout">
          <div className="services-process-intro">
            <p className="section-kicker">The experience</p>
            <h2 id="service-process-title">A clear process from first visit to handover.</h2>
            <p>We bring assessment, planning, installation, and support together to make your project straightforward.</p>
            <Link className="button button-brand" href="/contact-us/">Arrange an assessment <span aria-hidden="true">→</span></Link>
          </div>
          <div className="services-process-steps">
            {serviceProcess.map((step) => (
              <article className="service-process-step" key={step.number}>
                <span>{step.number}</span>
                <div><h3>{step.title}</h3><p>{step.description}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="services-promise">
        <div className="site-container services-promise-inner">
          <div><p className="section-kicker">Experienced technical teams</p><h2>Reliable advice, quality equipment, and support after installation.</h2></div>
          <Link className="button button-light" href="/packages/">View CCTV packages <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </>
  );
}
