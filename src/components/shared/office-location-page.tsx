import Image from "next/image";
import Link from "next/link";

type OfficeLocation = {
  name: string;
  eyebrow: string;
  title: string;
  description: string;
  address: string;
  phone: string;
  phoneHref: string;
  mapHref: string;
  image: string;
  imageAlt: string;
};

export function OfficeLocationPage({ office }: { office: OfficeLocation }) {
  return (
    <>
      <section className="office-page-hero" aria-labelledby="office-page-title">
        <div className="site-container office-page-hero-inner">
          <p className="about-breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/contact-us/">Contact</Link><span aria-hidden="true">/</span>{office.name}</p>
          <p className="about-hero-kicker">{office.eyebrow}</p>
          <h1 id="office-page-title">{office.title}</h1>
          <p className="about-hero-intro">{office.description}</p>
          <a className="button button-light" href={office.phoneHref}>Call {office.phone} <span aria-hidden="true">→</span></a>
        </div>
      </section>

      <section className="office-details section-space">
        <div className="site-container office-details-layout">
          <div className="office-details-copy">
            <p className="section-kicker">{office.name}</p>
            <h2>We’re ready to discuss your security needs.</h2>
            <p>Contact the team before visiting so we can help with your inquiry and arrange the right person to speak with you.</p>
            <div className="office-contact-item"><span aria-hidden="true">⌖</span><div><strong>Address</strong><address>{office.address}</address></div></div>
            <div className="office-contact-item"><span aria-hidden="true">☎</span><div><strong>Call us</strong><a href={office.phoneHref}>{office.phone}</a></div></div>
            <div className="office-contact-item"><span aria-hidden="true">✉</span><div><strong>Email</strong><a href="mailto:info@pakistansurveillance.com">info@pakistansurveillance.com</a></div></div>
            <div className="office-action-row">
              <a className="button button-brand" href={office.mapHref} target="_blank" rel="noreferrer">Get directions <span aria-hidden="true">↗</span></a>
              <Link className="office-inline-link" href="/contact-us/">Send an inquiry <span aria-hidden="true">→</span></Link>
            </div>
          </div>
          <div className="office-location-visual">
            <Image src={office.image} alt={office.imageAlt} fill sizes="(max-width: 760px) 100vw, 50vw" />
            <div><span>Pakistan Surveillance</span><strong>{office.name}</strong></div>
          </div>
        </div>
      </section>

      <section className="office-visit-note"><div className="site-container"><p><strong>Planning a visit?</strong> Please call ahead to confirm availability and discuss what you need help with.</p></div></section>
    </>
  );
}
