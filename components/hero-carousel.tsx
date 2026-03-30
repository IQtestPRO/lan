"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import type { HeroSlide } from "@/lib/site-content";

type HeroCarouselProps = {
  slides: HeroSlide[];
};

export function HeroCarousel({ slides }: HeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [slides.length]);

  const activeSlide = slides[activeIndex];

  return (
    <div className="hero-card">
      <div className="hero-card__copy">
        <span className="eyebrow">{activeSlide.eyebrow}</span>
        <h2>{activeSlide.title}</h2>
        <p>{activeSlide.description}</p>
      </div>

      <div className="hero-card__media">
        {slides.map((slide, index) => (
          <div
            key={slide.src}
            className={`hero-card__image ${index === activeIndex ? "is-active" : ""}`}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={index === 0}
              sizes="(max-width: 960px) 100vw, 44vw"
            />
          </div>
        ))}

        <div className="hero-card__controls">
          {slides.map((slide, index) => (
            <button
              key={slide.alt}
              type="button"
              className={index === activeIndex ? "is-active" : ""}
              onClick={() => setActiveIndex(index)}
              aria-label={`Ir para slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

