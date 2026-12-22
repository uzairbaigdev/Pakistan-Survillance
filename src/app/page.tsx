import Image from "next/image";
import Link from "next/link";
import { HeroSlider } from "@/components/home/hero-slider";
import { TestimonialCarousel } from "@/components/home/testimonial-carousel";
import { homeServices } from "@/data/home";

const achievements = [
  { value: "1000+", label: "Projects completed" },
  { value: "100%", label: "Happy clients" },
  { value: "20 years", label: "Experience in business" },
  { value: "15+", label: "Installation teams" },
];

const strengths = [
  { title: "Open & honest", description: "Clear advice, realistic timelines, and transparent communication." },
  { title: "Reliable & proven", description: "Experienced consultants and technical teams who stand behind their work." },
  { title: "Complete support", description: "Installation, commissioning, training, and after-sales service in one place." },
];

export default function Home() {
  return (
    <>
      <HeroSlider />

      <section className="home-overview section-space">
        <div className="site-container overview-layout">
          <div className="overview-photo-wrap">
            <Image
              src="/reference/Pakistan-Surveillance-Karachi-Shop.jpg"
              alt="Pakistan Surveillance security equipment showroom in Karachi"
              fill
              sizes="(max-width: 760px) 100vw, 48vw"
              className="overview-photo"
            />
            <div className="overview-badge"><strong>Since</strong><span>2006</span></div>
          </div>
          <div className="overview-copy">
            <p className="section-kicker">A family business, passionate about surveillance security</p>
            <h2>Complete security solutions, built around you.</h2>
            <p className="section-lead">
              Pakistan Surveillance supplies and installs systems that help homes and businesses feel secure. Our team plans each project around the space, the risks, and the way you need to use your system.
            </p>
            <div className="overview-strengths">
              {strengths.map((strength) => (
                <article className="strength-item" key={strength.title}>
                  <span className="strength-check" aria-hidden="true">✓</span>
                  <div><h3>{strength.title}</h3><p>{strength.description}</p></div>
                </article>
              ))}
            </div>
            <Link className="button button-brand" href="/about-us/">More about us <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      <section className="home-services section-space" aria-labelledby="services-heading">
        <div className="site-container">
          <div className="section-heading centered-heading">
            <p className="section-kicker">Protection for every kind of space</p>
            <h2 id="services-heading">Security solutions &amp; services</h2>
            <p>From a home camera system to integrated protection for a growing business, get the equipment and support you need.</p>
          </div>
          <div className="service-grid">
            {homeServices.map((service, index) => (
              <Link className="service-card" href={service.href} key={service.title}>
                <div className="service-image-wrap">
                  <Image src={service.image} alt="" fill sizes="(max-width: 560px) 50vw, (max-width: 900px) 33vw, 25vw" />
                </div>
                <div className="service-card-copy">
                  <span className="service-number">{String(index + 1).padStart(2, "0")}</span>
                  <h3>{service.title}</h3>
                  <span className="service-arrow" aria-hidden="true">↗</span>
                </div>
              </Link>
            ))}
          </div>
          <div className="services-action"><Link className="button button-outline" href="/our-services/">View all services <span aria-hidden="true">→</span></Link></div>
        </div>
      </section>

      <section className="home-achievements section-space" aria-labelledby="achievements-heading">
        <div className="site-container achievements-content">
          <div className="achievements-intro">
            <p className="section-kicker">Experience you can count on</p>
            <h2 id="achievements-heading">A trusted security partner, project after project.</h2>
            <p>We focus on dependable equipment, careful installation, and service that continues after handover.</p>
            <Link className="achievement-link" href="/our-clients/">See who we work with <span aria-hidden="true">→</span></Link>
          </div>
          <div className="achievement-grid">
            {achievements.map((item) => (
              <div className="achievement-item" key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="home-testimonials section-space" aria-labelledby="testimonials-heading">
        <div className="site-container">
          <div className="testimonials-heading-row">
            <div className="section-heading">
              <p className="section-kicker">Testimonials</p>
              <h2 id="testimonials-heading">Our clients say</h2>
              <p>Long-term relationships and thoughtful service matter to us. Here is what our customers have shared.</p>
            </div>
            <Link className="text-link" href="/our-clients/">Meet our clients <span aria-hidden="true">→</span></Link>
          </div>
          <TestimonialCarousel />
        </div>
      </section>
    </>
  );
}
