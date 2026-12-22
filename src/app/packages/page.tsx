import Image from "next/image";
import Link from "next/link";
import { cctvPackages, packageBenefits, packageTerms } from "@/data/packages";

export const metadata = {
  title: "CCTV Packages & Prices",
  description: "Compare CCTV camera packages, specifications, and prices in PKR from Pakistan Surveillance.",
};

function offerLink(name: string) {
  return `https://wa.me/923002369330?text=${encodeURIComponent(`Hello, I’m interested in the ${name} CCTV package. Please share more details.`)}`;
}

export default function PackagesPage() {
  return (
    <>
      <section className="packages-hero" aria-labelledby="packages-title">
        <div className="site-container packages-hero-inner">
          <p className="about-breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span> Packages</p>
          <p className="about-hero-kicker">What we offer</p>
          <h1 id="packages-title">CCTV packages for home and business.</h1>
          <p className="about-hero-intro">Compare pre-made camera packages and choose a setup to discuss with our team.</p>
        </div>
      </section>

      <section className="packages-intro section-space">
        <div className="site-container packages-intro-layout">
          <div><p className="section-kicker">Self-install pre-made CCTV packages</p><h2>Choose a starting point for your surveillance system.</h2></div>
          <p>Packages include Dahua 2-megapixel 1080p night vision cameras, a DVR, surveillance storage, power adapters, and connectors. The right camera count and recorder depend on your property and coverage needs.</p>
        </div>
      </section>

      <section className="package-cards-section" aria-label="CCTV package prices">
        <div className="site-container package-grid">
          {cctvPackages.map((item) => (
            <article className={`package-card${item.featured ? " is-featured" : ""}`} key={item.name}>
              {item.featured && <span className="package-ribbon">Popular choice</span>}
              <div className="package-card-top">
                <div className="package-camera-icon" aria-hidden="true"><Image src="/reference/home-ser-img-100x100.png" alt="" width={62} height={62} /></div>
                <h2>{item.name} Package</h2>
                <p>{item.cameras} camera{item.cameras > 1 ? "s" : ""} for home or business</p>
                <div className="package-price"><del>PKR {item.oldPrice}</del><strong><small>PKR</small> {item.price}</strong></div>
                <a className="button button-brand package-offer" href={offerLink(item.name)} target="_blank" rel="noreferrer">Get this offer <span aria-hidden="true">→</span></a>
              </div>
              <ul className="package-inclusions">
                <li>{item.cameras} × 2MP 1080p night vision cameras</li>
                <li>{item.recorder}</li>
                <li>{item.storage}</li>
                <li>{item.adapters} × 12V 1.5A power adapters</li>
                <li>{item.connectors} BNC connectors and short cables</li>
                <li>One-year equipment warranty</li>
              </ul>
            </article>
          ))}
        </div>
        <p className="site-container package-price-note">Prices shown are from the reference package listing; contact the team to confirm current availability and quotation.</p>
      </section>

      <section className="packages-benefits section-space" aria-labelledby="package-benefits-title">
        <div className="site-container packages-benefits-layout">
          <div><p className="section-kicker">Package highlights</p><h2 id="package-benefits-title">Help choosing, installation, and support.</h2><p>Our team can help you choose equipment for the site and discuss installation options before you place an order.</p></div>
          <ul>{packageBenefits.map((benefit) => <li key={benefit}>{benefit}</li>)}</ul>
        </div>
      </section>

      <section className="package-terms section-space" aria-labelledby="package-terms-title">
        <div className="site-container package-terms-inner">
          <div><p className="section-kicker">Please note</p><h2 id="package-terms-title">Package terms &amp; conditions.</h2></div>
          <ul>{packageTerms.map((term) => <li key={term}>{term}</li>)}</ul>
        </div>
      </section>

      <section className="packages-cta"><div className="site-container packages-cta-inner"><div><p className="section-kicker">Need help choosing?</p><h2>Ask us about a package or request a custom system.</h2></div><Link className="button button-light" href="/contact-us/">Contact our team <span aria-hidden="true">→</span></Link></div></section>
    </>
  );
}
