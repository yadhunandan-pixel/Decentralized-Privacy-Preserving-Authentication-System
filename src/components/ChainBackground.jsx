// src/components/ChainBackground.jsx
import React from "react";
import "../App.css";

export default function ChainBackground() {
  // create 28 floating particles
  const nodes = Array.from({ length: 28 });

  return (
    <div className="scene" aria-hidden="true">
      <div className="grid" />
      <div className="particles">
        {nodes.map((_, i) => (
          <span
            key={i}
            style={{
  left: (i * 37) % 100 + "%",
  animationDuration: (10 + (i % 12)) + "s",
  animationDelay: ((i % 7) * -1.2) + "s",
  opacity: 0.8 - (i % 5) * 0.12,
}}
          />
        ))}
      </div>
    </div>
  );
}