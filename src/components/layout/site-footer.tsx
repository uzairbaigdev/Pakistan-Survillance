import Image from "next/image";
import Link from "next/link";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about-us/" },
  { label: "Our clients", href: "/our-clients/" },
  { label: "Services", href: "/our-services/" },
  { label: "Wireless solution", href: "/wireless-cctv-solution/" },
  { label: "Intercom solutions", href: "/intercom-solutions/" },
  { label: "Packages", href: "/packages/" },
  { label: "Contact us", href: "/contact-us/" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container footer-main">
        <div className="footer-about">
          <Link className="footer-brand" href="/" aria-label="Pakistan Surveillance home">
            <Image
              src="/reference/pakistan-surveillance-horizontal.png"
              alt="Pakistan Surveillance"
              width={620}
              height={150}
              className="footer-logo"
            />
          </Link>
          <p>
            Integrated surveillance and security systems, with installation and support for homes and businesses.
          </p>
          <a className="footer-call" href="tel:+923002369330">Call: +92 300 2369330</a>
          <a className="footer-whatsapp" href="https://wa.me/923002369330" target="_blank" rel="noreferrer">
            Chat with us on WhatsApp
          </a>
        </div>

        <div className="footer-column">
          <h2>Explore</h2>
          <ul>
            {footerLinks.map((link) => (
              <li key={link.href}><Link href={link.href}>{link.label}</Link></li>
            ))}
          </ul>
        </div>

        <div className="footer-column">
          <h2>Our offices</h2>
          <ul>
            <li><Link href="/head-office/">Head Office</Link></li>
            <li><Link href="/dha-office/">DHA Experience Center</Link></li>
            <li><Link href="/contact-us/">Request a consultation</Link></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="site-container footer-bottom-inner">
          <p>Copyright 2023 © Pakistan Surveillance.</p>
          <p>Experience transparency, skill, and dedication in our top-quality products and services.</p>
        </div>
      </div>
    </footer>
  );
}
