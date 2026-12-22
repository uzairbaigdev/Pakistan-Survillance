"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { homeSlides } from "@/data/home";

function Arrow({ direction }: { direction: "previous" | "next" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-2">
      {direction === "previous" ? <path d="m15 18-6-6 6-6M9 12h12" /> : <path d="m9 18 6-6-6-6m6 6H3" />}
    </svg>
  );
}

export function HeroSlider() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [autoplay, setAutoplay] = useState(true);

  useEffect(() => {
    if (!autoplay) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % homeSlides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [autoplay]);

  function goToSlide(index: number) {
    setActiveSlide((index + homeSlides.length) % homeSlides.length);
  }

  return (
    <section className="home-hero" aria-label="Company highlights" aria-roledescription="carousel">
      {homeSlides.map((slide, index) => {
        const active = activeSlide === index;
        return (
          <div className={`hero-slide${active ? " is-current" : ""}`} key={slide.title} aria-hidden={!active}>
            <Image
              className="hero-image"
              src={slide.image}
              alt=""
              fill
              sizes="100vw"
              priority={index === 0}
            />
            <div className="hero-shade" />
            <div className="site-container hero-content" aria-live={autoplay ? "off" : "polite"}>
              <div className="hero-copy">
                <p className="hero-eyebrow">{slide.eyebrow}</p>
                <h1>{slide.title}</h1>
                <p className="hero-description">{slide.description}</p>
                <div className="hero-actions">
                  <Link className="button button-light" href="/our-services/">Explore our services</Link>
                  <Link className="hero-text-link" href="/contact-us/">Talk to our team <span aria-hidden="true">→</span></Link>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      <div className="site-container hero-controls">
        <div className="hero-arrows">
          <button type="button" aria-label="Previous slide" onClick={() => goToSlide(activeSlide - 1)}>
            <Arrow direction="previous" />
          </button>
          <button type="button" aria-label="Next slide" onClick={() => goToSlide(activeSlide + 1)}>
            <Arrow direction="next" />
          </button>
        </div>
        <div className="hero-pagination" aria-label="Choose a slide">
          {homeSlides.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              className={activeSlide === index ? "is-current" : ""}
              aria-label={`Show slide ${index + 1}: ${slide.title}`}
              aria-current={activeSlide === index ? "true" : undefined}
              onClick={() => goToSlide(index)}
            />
          ))}
        </div>
        <button
          type="button"
          className="hero-autoplay"
          aria-label={autoplay ? "Pause automatic slide changes" : "Start automatic slide changes"}
          onClick={() => setAutoplay((playing) => !playing)}
        >
          {autoplay ? "Pause" : "Play"}
        </button>
      </div>
    </section>
  );
}
