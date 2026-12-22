import Image from "next/image";
import Link from "next/link";
import { companyValues, partnerBrands, teamMembers } from "@/data/about";

export const metadata = {
  title: "About Us",
  description: "Learn about Pakistan Surveillance, our history, values, security expertise, and team.",
};

export default function AboutPage() {
  return (
    <>
      <section className="about-hero" aria-labelledby="about-title">
        <div className="site-container about-hero-content">
          <p className="about-breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span> About us</p>
          <p className="about-hero-kicker">The beginning</p>
          <h1 id="about-title">A family business, passionate about surveillance security.</h1>
          <p className="about-hero-intro">Since 2006, we have helped homes and businesses plan, install, and maintain security systems built for the way they work.</p>
        </div>
      </section>

      <section className="about-history section-space">
        <div className="site-container about-history-layout">
          <div className="about-history-image">
            <Image
              src="/reference/WhatsApp-Image-2020-05-02-at-6.35.15-PM-1024x482.jpeg"
              alt="Surveillance equipment installed on a building"
              fill
              sizes="(max-width: 760px) 100vw, 50vw"
            />
            <div className="history-stamp"><strong>2006</strong><span>Established in Karachi</span></div>
          </div>
          <div className="about-history-copy">
            <p className="section-kicker">Our history</p>
            <h2>Security expertise, delivered with a personal approach.</h2>
            <p>Pakistan Surveillance is an independent family business with deep experience in the surveillance security sector. We provide complete project design, supply, installation, commissioning, and maintenance for a wide range of safety and security needs.</p>
            <p>We work with customers from the first conversation through handover and support. That means practical recommendations, careful installation, and a team that remains available when you need help.</p>
            <Link className="button button-brand" href="/our-services/">Explore our services <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      <section className="about-values section-space" aria-labelledby="values-title">
        <div className="site-container">
          <div className="about-section-heading">
            <div>
              <p className="section-kicker">Our vision &amp; values</p>
              <h2 id="values-title">The principles behind every project.</h2>
            </div>
            <p>We want to build lasting partnerships and create security systems that stay useful as your needs change.</p>
          </div>
          <div className="about-value-grid">
            {companyValues.map((value) => (
              <article className="about-value-card" key={value.number}>
                <span>{value.number}</span>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-benefits section-space" aria-labelledby="benefits-title">
        <div className="site-container about-benefits-layout">
          <div className="about-benefits-copy">
            <p className="section-kicker">Competitive values</p>
            <h2 id="benefits-title">A complete partner for your security needs.</h2>
            <p>Our nationwide network and experienced technical teams help us support projects for businesses of different sizes, from a single Karachi location to multiple sites across Pakistan.</p>
            <Link className="about-benefits-link" href="/our-clients/">View our clientele <span aria-hidden="true">→</span></Link>
          </div>
          <ul className="about-benefits-list">
            <li>Maintain a good customer relationship</li>
            <li>Skilled, experienced service technicians</li>
            <li>Trusted partnerships with leading brands</li>
            <li>Locally owned and operated</li>
            <li>Nationwide network of technicians</li>
            <li>Customer service oriented</li>
          </ul>
        </div>
      </section>

      <section className="about-mission section-space" aria-labelledby="mission-title">
        <div className="site-container about-mission-layout">
          <div className="about-mission-mark" aria-hidden="true"><span>PS</span><i /></div>
          <div className="about-mission-copy">
            <p className="section-kicker">Our mission</p>
            <h2 id="mission-title">Bring thoughtful technology and dependable service together.</h2>
            <div className="mission-points">
              <p><span>01</span> Innovate and integrate technology solutions with businesses.</p>
              <p><span>02</span> Build long-term partnerships with clients, not just relationships.</p>
              <p><span>03</span> Provide intelligent business solutions for enterprises.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-team section-space" aria-labelledby="team-title">
        <div className="site-container">
          <div className="about-team-heading">
            <div>
              <p className="section-kicker">Warriors</p>
              <h2 id="team-title">Meet the core team.</h2>
            </div>
            <p>A committed and experienced team of consultants and technicians brings care and accountability to the work we do.</p>
          </div>
          <div className="about-team-grid">
            {teamMembers.map((member, index) => (
              <article className="about-team-card" key={member.name}>
                <div className="team-photo">
                  <Image src="/reference/avatar.png" alt="" fill sizes="(max-width: 560px) 50vw, (max-width: 900px) 33vw, 16vw" />
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-partners section-space" aria-labelledby="partners-title">
        <div className="site-container">
          <div className="about-partners-heading">
            <p className="section-kicker">Working with world’s leading brands</p>
            <h2 id="partners-title">Solution partners.</h2>
            <p>We work with established manufacturers to offer reliable equipment and long-term security solutions.</p>
          </div>
          <div className="partner-logo-grid">
            {partnerBrands.map((brand) => (
              <div className="partner-logo" key={brand.name}>
                <Image src={brand.image} alt={brand.name} width={160} height={90} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about-cta">
        <div className="site-container about-cta-inner">
          <div><p className="section-kicker">Let’s plan your project</p><h2>Need a security solution built around your space?</h2></div>
          <Link className="button button-light" href="/contact-us/">Talk to our team <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </>
  );
}
