import Link from "next/link";
import { ContactInquiryForm } from "@/components/shared/contact-inquiry-form";

export const metadata = {
  title: "Contact Us",
  description: "Contact Pakistan Surveillance for CCTV, intercom, access control, and security system inquiries in Karachi.",
};

const offices = [
  {
    name: "Karachi Head Office",
    address: "Office #202, 2nd Floor, M Yousuf Chamber, K.C.H.S.U, Block 7/8, Shahra-e-Faisal near MCB Bank, adjacent to Masjid-e-Maqbool, 75350, Karachi, Pakistan",
    href: "/head-office/",
    map: "https://maps.google.com/?q=M+Yousuf+Chamber+Shahra-e-Faisal+Karachi",
  },
  {
    name: "DHA Experience Center",
    address: "Lane 8, Khayaban-e-Ittehad Road, Bukhari Commercial Area, Phase 6, Defence Housing Authority, Karachi, 75500, Pakistan",
    href: "/dha-office/",
    map: "https://maps.google.com/?q=Bukhari+Commercial+Area+Phase+6+Karachi",
  },
];

const contactSteps = [
  "Discuss your requirement",
  "Plan your site survey",
  "Project design and planning",
  "Quotation approval",
  "Project start",
];

export default function ContactPage() {
  return (
    <>
      <section className="contact-hero" aria-labelledby="contact-title">
        <div className="site-container contact-hero-inner">
          <p className="about-breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span> Contact</p>
          <p className="about-hero-kicker">Let’s talk about security</p>
          <h1 id="contact-title">Tell us what you need to protect.</h1>
          <p className="about-hero-intro">Talk to our team about CCTV, intercom, access control, and other security solutions for your property.</p>
          <a className="button button-light" href="tel:+923002369330">Call +92 300 2369330 <span aria-hidden="true">→</span></a>
        </div>
      </section>

      <section className="contact-details-section section-space" aria-labelledby="contact-details-title">
        <div className="site-container">
          <div className="contact-details-heading"><p className="section-kicker">Contact us</p><h2 id="contact-details-title">We’re here to help with your project.</h2></div>
          <div className="contact-detail-cards">
            <article><span className="contact-detail-icon" aria-hidden="true">☎</span><div><h3>Call us</h3><a href="tel:+923002369330">0300 2369330</a><a href="tel:+923452813317">0345 2813317</a></div></article>
            <article><span className="contact-detail-icon" aria-hidden="true">✉</span><div><h3>Drop your email</h3><a href="mailto:info@pakistansurveillance.com">info@pakistansurveillance.com</a><a href="mailto:sale@pakistansurveillance.com">sale@pakistansurveillance.com</a></div></article>
            <article><span className="contact-detail-icon" aria-hidden="true">◉</span><div><h3>WhatsApp</h3><a href="https://wa.me/923002369330" target="_blank" rel="noreferrer">Chat with our team</a><p>Ask about a system or request a quote.</p></div></article>
          </div>
        </div>
      </section>

      <section className="contact-form-section" aria-label="Send an inquiry">
        <div className="site-container contact-form-layout">
          <div className="contact-form-side">
            <p className="section-kicker">Let’s talk to us about CCTV</p>
            <h2>Start with a conversation.</h2>
            <p>Tell us about your property and what you want to monitor. Our team can help you understand the next steps and plan a suitable solution.</p>
            <div className="contact-response-note"><strong>Our process</strong><ol>{contactSteps.map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, "0")}</span>{step}</li>)}</ol></div>
          </div>
          <ContactInquiryForm />
        </div>
      </section>

      <section className="contact-offices section-space" aria-labelledby="contact-offices-title">
        <div className="site-container">
          <div className="contact-offices-heading"><div><p className="section-kicker">Visit us</p><h2 id="contact-offices-title">Our Karachi offices.</h2></div><p>Contact us before visiting so our team can help direct your inquiry.</p></div>
          <div className="contact-office-grid">
            {offices.map((office) => (
              <article className="contact-office-card" key={office.name}>
                <span className="office-pin" aria-hidden="true">⌖</span>
                <h3>{office.name}</h3>
                <address>{office.address}</address>
                <div><Link href={office.href}>Office details <span aria-hidden="true">→</span></Link><a href={office.map} target="_blank" rel="noreferrer">Open map <span aria-hidden="true">↗</span></a></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-bottom-cta"><div className="site-container contact-bottom-inner"><div><p className="section-kicker">Need a quick answer?</p><h2>Call our team to discuss your security needs.</h2></div><a className="button button-light" href="tel:+923002369330">Call now <span aria-hidden="true">→</span></a></div></section>
    </>
  );
}
