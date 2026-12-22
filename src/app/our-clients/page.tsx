import Image from "next/image";
import Link from "next/link";
import { featuredClients, projectHighlights } from "@/data/clients";

export const metadata = {
  title: "Our Clients",
  description: "Explore a selection of Pakistan Surveillance clients and featured projects across Pakistan.",
};

export default function ClientsPage() {
  return (
    <>
      <section className="clients-hero" aria-labelledby="clients-title">
        <div className="site-container clients-hero-content">
          <p className="about-breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span> Clientele</p>
          <p className="about-hero-kicker">Some of our elite clients</p>
          <h1 id="clients-title">Trusted by organizations across Pakistan.</h1>
          <p className="about-hero-intro">We provide end-to-end surveillance and security solutions to businesses across retail, management, corporate, healthcare, hospitality, and education.</p>
        </div>
      </section>

      <section className="client-intro section-space">
        <div className="site-container client-intro-inner">
          <div>
            <p className="section-kicker">Clientele</p>
            <h2>Partnerships built around real needs.</h2>
          </div>
          <p>From single locations to organizations with multiple sites, our work is shaped around each customer’s space and security requirements. The names below are a selection of projects and clients we have served.</p>
        </div>
      </section>

      <section className="client-projects section-space" aria-labelledby="projects-heading">
        <div className="site-container">
          <div className="client-section-heading">
            <div><p className="section-kicker">A selection of our work</p><h2 id="projects-heading">Prime mega projects.</h2></div>
            <p>Client projects across automotive, finance, aviation, education, and hospitality.</p>
          </div>
          <div className="project-showcase-grid">
            {projectHighlights.map((project, index) => (
              <article className="project-showcase-card" key={project.title}>
                <div className="project-showcase-image">
                  <Image src={project.image} alt="" fill sizes="(max-width: 650px) 100vw, (max-width: 950px) 50vw, 33vw" />
                  <span className="project-index">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <div className="project-showcase-info">
                  <div className="project-client-logo">
                    <Image src={project.logo} alt={`${project.title} logo`} fill sizes="160px" />
                  </div>
                  <div>
                    <p className="project-sector">{project.category}</p>
                    <h3>{project.title}</h3>
                    <p className="project-description">{project.description}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="client-logo-wall section-space" aria-labelledby="client-wall-heading">
        <div className="site-container">
          <div className="client-wall-heading">
            <p className="section-kicker">Across industries</p>
            <h2 id="client-wall-heading">Organizations we have worked with.</h2>
            <p>A partial list of Pakistan based businesses, institutions, and organizations.</p>
          </div>
          <div className="client-logo-grid">
            {featuredClients.map((client) => (
              <article className="client-logo-card" key={client.name}>
                <div className={`client-logo-visual${client.logo ? " has-image" : " text-only"}`}>
                  {client.logo ? (
                    <Image src={client.logo} alt={`${client.name} logo`} fill sizes="(max-width: 520px) 40vw, (max-width: 900px) 25vw, 16vw" />
                  ) : (
                    <span>{client.name}</span>
                  )}
                </div>
                <h3>{client.name}</h3>
                <p>{client.sector}</p>
              </article>
            ))}
          </div>
          <p className="client-partial-note">This is a partial selection of our clientele and projects.</p>
        </div>
      </section>

      <section className="clients-cta">
        <div className="site-container clients-cta-inner">
          <div><p className="section-kicker">Start a conversation</p><h2>Let’s discuss the right security setup for your organization.</h2></div>
          <Link className="button button-light" href="/contact-us/">Contact our team <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </>
  );
}
