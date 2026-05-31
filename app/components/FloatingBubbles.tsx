"use client";

import { useEffect, useState } from "react";

interface Bubble {
  id: number;
  size: number;
  left: number;
  top: number;
  duration: number;
  delay: number;
  opacity: number;
  dx1: number;
  dy1: number;
  dx2: number;
  dy2: number;
  dx3: number;
  dy3: number;
}

interface FloatingBubblesProps {
  count?: number;
  theme?: "hero" | "services" | "portfolio" | "contact";
}

export default function FloatingBubbles({
  count = 10,
  theme = "hero",
}: FloatingBubblesProps) {
  const [bubbles, setBubbles] = useState<Bubble[]>([]);

  useEffect(() => {
    const generated: Bubble[] = Array.from({ length: count }).map((_, i) => {
      // Size: 25px to 130px
      const size = Math.floor(Math.random() * 105) + 25;
      // Position: 2% to 95%
      const left = Math.random() * 93 + 2;
      const top = Math.random() * 90 + 5;
      // Duration: 14s to 28s for smooth, slow float
      const duration = Math.random() * 14 + 14;
      // Negative delay: start the animations immediately at a random phase
      const delay = Math.random() * -20;
      // Opacity: 0.3 to 0.75
      const opacity = Math.random() * 0.45 + 0.3;

      // Random wavy path offsets
      const dx1 = Math.floor(Math.random() * 80) - 40;
      const dy1 = Math.floor(Math.random() * 80) - 40;
      const dx2 = Math.floor(Math.random() * 120) - 60;
      const dy2 = Math.floor(Math.random() * 120) - 60;
      const dx3 = Math.floor(Math.random() * 80) - 40;
      const dy3 = Math.floor(Math.random() * 80) - 40;

      return {
        id: i,
        size,
        left,
        top,
        duration,
        delay,
        opacity,
        dx1,
        dy1,
        dx2,
        dy2,
        dx3,
        dy3,
      };
    });

    setBubbles(generated);
  }, [count]);

  if (bubbles.length === 0) {
    return <div className="absolute inset-0 -z-10 pointer-events-none" />;
  }

  // Theme-based class mapping
  const themeClasses = {
    hero: "bubble--hero",
    services: "bubble--services",
    portfolio: "bubble--portfolio",
    contact: "bubble--contact",
  };

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
      {bubbles.map((bubble) => (
        <div
          key={bubble.id}
          className={`bubble-element ${themeClasses[theme]}`}
          style={
            {
              width: `${bubble.size}px`,
              height: `${bubble.size}px`,
              left: `${bubble.left}%`,
              top: `${bubble.top}%`,
              "--bubble-opacity": bubble.opacity,
              "--duration": `${bubble.duration}s`,
              "--delay": `${bubble.delay}s`,
              "--dx1": `${bubble.dx1}px`,
              "--dy1": `${bubble.dy1}px`,
              "--dx2": `${bubble.dx2}px`,
              "--dy2": `${bubble.dy2}px`,
              "--dx3": `${bubble.dx3}px`,
              "--dy3": `${bubble.dy3}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
