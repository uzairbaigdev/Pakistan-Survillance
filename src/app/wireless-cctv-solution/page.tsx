import Image from "next/image";
import Link from "next/link";
import { wirelessBenefits, wirelessSteps, wirelessUseCases } from "@/data/wireless";

export const metadata = {
  title: "Wireless CCTV Solutions",
  description: "Wireless CCTV planning, installation, and remote viewing solutions for homes and businesses in Pakistan.",
};

export default function WirelessSolutionsPage() {
  return (
    <>
      <section className="wireless-hero" aria-labelledby="wireless-title">
        <div className="site-container wireless-hero-inner">
          <p className="about-breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span> Wireless solution</p>
          <p className="about-hero-kicker">Wireless CCTV solution</p>
          <h1 id="wireless-title">Flexible surveillance. Clear visibility.</h1>
          <p className="about-hero-intro">Explore wireless CCTV options for homes, businesses, and locations where camera cabling needs careful planning.</p>
          <div className="wireless-hero-actions">
            <Link className="button button-light" href="/contact-us/">Discuss your requirements <span aria-hidden="true">→</span></Link>
            <a className="wireless-call-link" href="tel:+923002369330">Call +92 300 2369330</a>
          </div>
        </div>
      </section>

      <section className="wireless-intro section-space">
        <div className="site-container wireless-intro-grid">
          <div className="wireless-intro-image">
            <Image src="/reference/home-bg.png" alt="Outdoor surveillance cameras installed on a building" fill sizes="(max-width: 760px) 100vw, 50vw" />
            <span>Plan a system around your property</span>
          </div>
          <div className="wireless-intro-copy">
            <p className="section-kicker">Connected security</p>
            <h2>Wireless CCTV systems planned for the way you need to monitor.</h2>
            <p>Wireless CCTV can provide a flexible option for properties where a wired camera route is difficult to run. We help you consider camera placement, connectivity, recording, and remote access before installation.</p>
            <p>Every property is different. Our team can discuss your needs and recommend a setup that fits your space and how you plan to use it.</p>
            <Link className="button button-brand" href="/our-services/">Explore all services <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      <section className="wireless-benefits section-space" aria-labelledby="wireless-benefits-title">
        <div className="site-container">
          <div className="wireless-section-heading">
            <p className="section-kicker">Why consider wireless</p>
            <h2 id="wireless-benefits-title">A practical option for the right site.</h2>
            <p>We’ll help you understand what a wireless system can do for your property and what needs to be considered before installation.</p>
          </div>
          <div className="wireless-benefit-grid">
            {wirelessBenefits.map((benefit) => (
              <article className="wireless-benefit-card" key={benefit.number}>
                <span>{benefit.number}</span><h3>{benefit.title}</h3><p>{benefit.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="wireless-use-cases section-space" aria-labelledby="wireless-use-title">
        <div className="site-container">
          <div className="wireless-section-heading">
            <p className="section-kicker">Where it can help</p>
            <h2 id="wireless-use-title">Wireless camera solutions for different spaces.</h2>
          </div>
          <div className="wireless-use-grid">
            {wirelessUseCases.map((useCase) => (
              <article className="wireless-use-card" key={useCase.title}>
                <div><Image src={useCase.image} alt="" fill sizes="(max-width: 650px) 100vw, 33vw" /></div>
                <h3>{useCase.title}</h3><p>{useCase.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="wireless-process section-space" aria-labelledby="wireless-process-title">
        <div className="site-container wireless-process-layout">
          <div><p className="section-kicker">From first conversation to setup</p><h2 id="wireless-process-title">A straightforward installation process.</h2><p className="wireless-process-lead">We take time to understand the property and help you choose the right way to monitor it.</p></div>
          <div className="wireless-step-list">
            {wirelessSteps.map((step) => <article key={step.number}><span>{step.number}</span><div><h3>{step.title}</h3><p>{step.description}</p></div></article>)}
          </div>
        </div>
      </section>

      <section className="wireless-cta">
        <div className="site-container wireless-cta-inner">
          <div><p className="section-kicker">Talk with our team</p><h2>Not sure if wireless CCTV is right for your site?</h2><p>Tell us what you need to monitor and we’ll help you plan the next step.</p></div>
          <Link className="button button-light" href="/contact-us/">Request a consultation <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </>
  );
}
