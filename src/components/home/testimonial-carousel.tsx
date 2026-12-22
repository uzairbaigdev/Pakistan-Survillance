"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { homeTestimonials } from "@/data/home";

export function TestimonialCarousel() {
  const [visibleCards, setVisibleCards] = useState(3);
  const [activeIndex, setActiveIndex] = useState(0);
  const maxIndex = homeTestimonials.length - visibleCards;

  useEffect(() => {
    const query = window.matchMedia("(max-width: 720px)");
    const updateVisibleCards = () => {
      const count = query.matches ? 1 : 3;
      setVisibleCards(count);
      setActiveIndex((index) => Math.min(index, homeTestimonials.length - count));
    };

    updateVisibleCards();
    query.addEventListener("change", updateVisibleCards);
    return () => query.removeEventListener("change", updateVisibleCards);
  }, []);

  function move(direction: -1 | 1) {
    setActiveIndex((index) => {
      if (direction < 0) return index === 0 ? maxIndex : index - 1;
      return index === maxIndex ? 0 : index + 1;
    });
  }

  return (
    <div className="testimonial-carousel" aria-roledescription="carousel" aria-label="Customer testimonials">
      <div className="testimonial-window">
        <div
          className="testimonial-track"
          style={{ transform: `translateX(-${activeIndex * (100 / visibleCards)}%)` }}
          aria-live="polite"
        >
          {homeTestimonials.map((testimonial, index) => {
            const visible = index >= activeIndex && index < activeIndex + visibleCards;
            return (
              <figure
                className="testimonial-slide"
                key={testimonial.name}
                style={{ flexBasis: `${100 / visibleCards}%` }}
                aria-hidden={!visible}
              >
                <div className="testimonial-card">
                  <span className="quote-mark" aria-hidden="true">“</span>
                  <blockquote>{testimonial.quote}</blockquote>
                  <figcaption>
                    <Image src="/reference/avatar.png" width={48} height={48} alt="" />
                    <span>
                      <strong>{testimonial.name}</strong>
                      <small>{testimonial.role}</small>
                    </span>
                  </figcaption>
                </div>
              </figure>
            );
          })}
        </div>
      </div>
      <div className="testimonial-controls">
        <p aria-live="polite">Showing {activeIndex + 1}–{Math.min(activeIndex + visibleCards, homeTestimonials.length)} of {homeTestimonials.length} testimonials</p>
        <div>
          <button type="button" aria-label="Previous testimonials" onClick={() => move(-1)}>←</button>
          <button type="button" aria-label="Next testimonials" onClick={() => move(1)}>→</button>
        </div>
      </div>
    </div>
  );
}
