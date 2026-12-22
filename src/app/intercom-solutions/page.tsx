import Image from "next/image";
import Link from "next/link";
import { intercomSolutions, intercomSteps } from "@/data/intercom";

export const metadata = {
  title: "Intercom Solutions",
  description: "Audio and video intercom, video door phone, IP intercom, and PABX systems for homes and businesses.",
};

export default function IntercomSolutionsPage() {
  return (
    <>
      <section className="intercom-hero" aria-labelledby="intercom-title">
        <div className="site-container intercom-hero-inner">
          <p className="about-breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span> Intercoms</p>
          <p className="about-hero-kicker">Intercom &amp; PABX systems</p>
          <h1 id="intercom-title">Better communication at every entrance.</h1>
          <p className="about-hero-intro">Explore audio and video intercom solutions for homes, offices, and business premises.</p>
          <Link className="button button-light" href="/contact-us/">Discuss your requirements <span aria-hidden="true">→</span></Link>
        </div>
      </section>

      <section className="intercom-intro section-space">
        <div className="site-container intercom-intro-grid">
          <div className="intercom-intro-image"><Image src="/reference/Intercom-PABX-System.png" alt="Intercom and PABX security system" fill sizes="(max-width: 760px) 100vw, 50vw" /></div>
          <div className="intercom-intro-copy">
            <p className="section-kicker">Connected communication</p>
            <h2>Know who is calling before you open the door.</h2>
            <p>Intercom systems help you communicate with visitors and coordinate access around your property. Depending on the system, you can choose audio communication, video door phones, IP stations, or a PABX setup for internal calls.</p>
            <p>We help assess the number of stations, locations, and connections required, then plan installation around the way your home or workplace is used.</p>
          </div>
        </div>
      </section>

      <section className="intercom-options section-space" aria-labelledby="intercom-options-title">
        <div className="site-container">
          <div className="intercom-heading"><p className="section-kicker">Our solutions</p><h2 id="intercom-options-title">Choose the right communication setup.</h2></div>
          <div className="intercom-option-grid">
            {intercomSolutions.map((solution) => (
              <article className="intercom-option-card" key={solution.number}>
                <span className="intercom-option-number">{solution.number}</span>
                <div className="intercom-option-icon" aria-hidden="true">
                  {solution.icon === "video" ? <svg viewBox="0 0 24 24"><rect x="3" y="5" width="13" height="14" rx="2"/><path d="m16 10 5-3v10l-5-3z"/><circle cx="9.5" cy="12" r="2.5"/></svg> : solution.icon === "network" ? <svg viewBox="0 0 24 24"><circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="m10.8 7.2-4.5 8.6m6.9-8.6 4.5 8.6M7.5 18h9"/></svg> : solution.icon === "phone" ? <svg viewBox="0 0 24 24"><path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a15 15 0 0 1-6-6l2-2z"/></svg> : <svg viewBox="0 0 24 24"><path d="M4 6h16v11H9l-5 3z"/><path d="M8 10h8m-8 3h5"/></svg>}
                </div>
                <h3>{solution.title}</h3>
                <p>{solution.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="intercom-integration section-space" aria-labelledby="intercom-integration-title">
        <div className="site-container intercom-integration-inner">
          <div><p className="section-kicker">Integrated access</p><h2 id="intercom-integration-title">Bring intercom and access control together.</h2><p>Plan visitor communication alongside entry management for a more connected setup. Intercom systems can be considered with compatible access control and PABX equipment to suit your site.</p><Link className="button button-brand" href="/our-services/">View security services <span aria-hidden="true">→</span></Link></div>
          <div className="intercom-integration-visual"><div className="integration-line"/><span>INTERCOM</span><b>+</b><span>ACCESS</span></div>
        </div>
      </section>

      <section className="intercom-process section-space" aria-labelledby="intercom-process-title">
        <div className="site-container intercom-process-layout">
          <div><p className="section-kicker">A clear process</p><h2 id="intercom-process-title">From planning to a working system.</h2></div>
          <div className="intercom-step-list">{intercomSteps.map((step) => <article key={step.number}><span>{step.number}</span><div><h3>{step.title}</h3><p>{step.description}</p></div></article>)}</div>
        </div>
      </section>

      <section className="intercom-cta"><div className="site-container intercom-cta-inner"><div><p className="section-kicker">Talk to our team</p><h2>Need an intercom or PABX system for your property?</h2></div><Link className="button button-light" href="/contact-us/">Request a consultation <span aria-hidden="true">→</span></Link></div></section>
    </>
  );
}
