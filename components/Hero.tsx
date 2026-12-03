"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { whatsapp } from "@/lib/site";
import Arrow from "./Arrow";

const slides = [
  { src: "/images/lembongan.webp", alt: "Traditional boats on the clear water of Jungutbatu Bay", position: "center" },
  { src: "/images/yoga-oasis.webp", alt: "A morning yoga practice at Indah Oasis", position: "65% center" },
];

export default function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="home" className="hero frame" aria-labelledby="hero-title">
      <div className="hero-copy">
        <div className="hero-copy-inner">
          <h1 id="hero-title">Yoga &amp; surf retreats <em>in Nusa Lembongan</em></h1>
          <p>Surf with a local coach, practise at Indah Oasis and explore the reef. Stay your way in Jungutbatu Village.</p>
          <div className="button-row">
            <a className="button button-gold" href={whatsapp()} target="_blank" rel="noreferrer">
              Plan your retreat <Arrow diagonal />
            </a>
            <a className="text-link text-link-light" href="#retreats">Explore retreats <Arrow /></a>
          </div>
          <p className="hero-location">Jungutbatu Village, Bali, Indonesia</p>
        </div>
      </div>
      <div className="hero-media" aria-live="off">
        {slides.map((slide, index) => (
          <Image
            key={slide.src}
            className={`hero-slide${active === index ? " is-active" : ""}`}
            src={slide.src}
            alt={slide.alt}
            fill
            priority={index === 0}
            loading={index === 0 ? "eager" : "lazy"}
            sizes="(max-width: 800px) 100vw, 58vw"
            style={{ objectPosition: slide.position }}
            aria-hidden={active !== index}
          />
        ))}
      </div>
    </section>
  );
}
