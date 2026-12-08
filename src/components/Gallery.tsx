import { useState } from "react";
import content from "../data/content";
import { asset } from "../utils/asset";

export default function Gallery() {
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const [popping, setPopping] = useState<number | null>(null);

  const reveal = (index: number) => {
    setPopping(index);
    setRevealed((prev) => ({ ...prev, [index]: true }));
    window.setTimeout(() => setPopping(null), 280);
  };

  return (
    <section className="section">
      <h2>Our Memories</h2>
      <p className="section-lead">Tap a photo to bring the memory into focus</p>

      <div className="photo-gallery">
        {content.photos.map((photo, index) => {
          const isOpen = !!revealed[index];
          return (
            <button
              type="button"
              className={`photo-card ${isOpen ? "photo-card-revealed" : ""} ${
                popping === index ? "photo-card-pop" : ""
              }`}
              key={index}
              onClick={() => reveal(index)}
              aria-label={`Reveal memory ${index + 1}`}
            >
              <img
                src={asset(photo)}
                alt={`memory-${index}`}
                className={isOpen ? "photo-clear" : "photo-blurred"}
              />
              <p>Memory #{index + 1} 💖</p>
            </button>
          );
        })}
      </div>
    </section>
  );
}
