"use client";

import Image from "next/image";
import { useState } from "react";
import Arrow from "./Arrow";

const experiences = [
  {
    id: "surf",
    title: "Surf lessons",
    description: "Try your first wave or return to the board with a local surf coach.",
    image: "/images/surf.webp",
    alt: "A surfer riding a wave with Monkey Surfing",
  },
  {
    id: "yoga",
    title: "Yoga & meditation",
    description: "Explore Hatha, Vinyasa and Yin in the light-filled Indah Oasis shala.",
    image: "/images/yoga-oasis.webp",
    alt: "Yoga students practising at Indah Oasis",
  },
  {
    id: "snorkeling",
    title: "Snorkeling",
    description: "Take a morning boat trip to the reefs and look for manta rays.",
    image: "/images/manta.webp",
    alt: "A manta ray near the surface around the Nusa islands",
  },
  {
    id: "massage",
    title: "Balinese massage",
    description: "Slow down with a restorative massage between island adventures.",
    image: "/images/wellness.webp",
    alt: "A small group enjoying a restorative wellness session",
  },
];

export default function ExperienceTabs() {
  const [active, setActive] = useState(0);
  const current = experiences[active];

  return (
    <div className="experience-browser">
      <div className="experience-tabs" role="tablist" aria-label="Island experiences">
        {experiences.map((experience, index) => (
          <button
            key={experience.id}
            id={`tab-${experience.id}`}
            type="button"
            role="tab"
            aria-selected={active === index}
            aria-controls="experience-panel"
            tabIndex={active === index ? 0 : -1}
            className={active === index ? "is-active" : ""}
            onClick={() => setActive(index)}
            onKeyDown={(event) => {
              if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
              event.preventDefault();
              const direction = event.key === "ArrowDown" ? 1 : -1;
              const next = (active + direction + experiences.length) % experiences.length;
              setActive(next);
              document.getElementById(`tab-${experiences[next].id}`)?.focus();
            }}
          >
            <span>{experience.title}</span>
            <Arrow />
          </button>
        ))}
        <p className="experience-description" aria-live="polite">{current.description}</p>
      </div>
      <figure id="experience-panel" className="experience-panel" role="tabpanel" aria-labelledby={`tab-${current.id}`}>
        <div className="experience-image-wrap">
          <Image
            key={current.image}
            src={current.image}
            alt={current.alt}
            fill
            sizes="(max-width: 800px) 100vw, 58vw"
            className="experience-image"
          />
        </div>
        <figcaption>{current.title}</figcaption>
      </figure>
    </div>
  );
}
