"use client";

import Image from "next/image";
import { useState, useEffect, useCallback } from "react";

const screenshots = [
  { src: "/screenshots/lesson-vocab.png", alt: "Lesson vocabulary view" },
  { src: "/screenshots/lesson-grammar.png", alt: "Lesson grammar view" },
  { src: "/screenshots/episode-lines.png", alt: "Episode study lines" },
  { src: "/screenshots/episode-playing.png", alt: "Episode playing" },
  { src: "/screenshots/now-playing.png", alt: "Now playing screen" },
];

const INTERVAL = 4000;

export default function ScreenshotCarousel() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(
    () => setCurrent((i) => (i + 1) % screenshots.length),
    [],
  );

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, INTERVAL);
    return () => clearInterval(id);
  }, [paused, next]);

  return (
    <div
      className="flex flex-col items-center gap-5"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Phone frame */}
      <div className="nb-tilt">
        <div className="relative w-[260px] sm:w-[280px] overflow-hidden nb-card">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {screenshots.map((s) => (
              <div key={s.src} className="w-full flex-shrink-0">
                <Image
                  src={s.src}
                  alt={s.alt}
                  width={280}
                  height={560}
                  className="w-full h-auto block"
                  priority
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Dots */}
      <div className="flex gap-3">
        {screenshots.map((s, i) => (
          <button
            key={s.src}
            onClick={() => setCurrent(i)}
            className={`w-3 h-3 rounded-full border-2 border-ink transition-all duration-200 ${
              i === current
                ? "bg-purple shadow-[1px_1px_0_var(--nb-ink)] scale-110"
                : "bg-cream"
            }`}
            aria-label={`Go to screenshot ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
