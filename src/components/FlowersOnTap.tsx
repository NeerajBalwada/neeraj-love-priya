import { useState, type PointerEvent, type KeyboardEvent } from "react";
import content from "../data/content";
import { asset } from "../utils/asset";

type Flower = {
  id: number;
  x: number;
  y: number;
  emoji: string;
  size: number;
  rotate: number;
};

const FLOWER_EMOJIS = ["🌸", "🌺", "🌷", "🌹", "💮", "🌻", "🌼", "💐"];

function makeFlower(prevLength: number, x: number, y: number): Flower {
  return {
    id: Date.now() + prevLength,
    x: Math.min(92, Math.max(8, x)),
    y: Math.min(88, Math.max(12, y)),
    emoji: FLOWER_EMOJIS[prevLength % FLOWER_EMOJIS.length],
    size: 28 + Math.random() * 22,
    rotate: -25 + Math.random() * 50,
  };
}

export default function FlowersOnTap() {
  const [flowers, setFlowers] = useState<Flower[]>([]);
  const goal = content.flowers.goal;
  const grown = flowers.length;
  const complete = grown >= goal;

  const plantAt = (xPercent: number, yPercent: number) => {
    setFlowers((prev) => {
      if (prev.length >= goal) return prev;
      return [...prev, makeFlower(prev.length, xPercent, yPercent)];
    });
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (complete) return;
    const rect = event.currentTarget.getBoundingClientRect();
    plantAt(
      ((event.clientX - rect.left) / rect.width) * 100,
      ((event.clientY - rect.top) / rect.height) * 100
    );
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    plantAt(20 + Math.random() * 60, 25 + Math.random() * 50);
  };

  return (
    <section className="section flowers-section">
      <h2>{content.flowers.title}</h2>
      <p className="section-lead">{content.flowers.subtitle}</p>

      <div
        className={`flower-garden ${complete ? "flower-garden-full" : ""}`}
        onPointerDown={onPointerDown}
        role="button"
        tabIndex={0}
        onKeyDown={onKeyDown}
        aria-label="Tap to grow flowers"
      >
        {complete && (
          <img
            className="flower-reveal"
            src={asset(content.flowers.reveal)}
            alt="Beta Ji"
          />
        )}

        {!complete && (
          <>
            <div className="flower-sky" />
            <div className="flower-ground" />
          </>
        )}

        {!complete &&
          flowers.map((flower) => (
            <span
              key={flower.id}
              className="planted-flower"
              style={{
                left: `${flower.x}%`,
                top: `${flower.y}%`,
                fontSize: `${flower.size}px`,
                transform: `translate(-50%, -50%) rotate(${flower.rotate}deg)`,
              }}
            >
              {flower.emoji}
            </span>
          ))}

        {!grown && (
          <p className="flower-hint">Tap anywhere to grow a flower</p>
        )}
      </div>

      <div className="flower-progress card">
        <p>
          {complete
            ? content.flowers.completeMessage
            : `${grown} / ${goal} flowers grown`}
        </p>
        <div className="flower-bar">
          <span style={{ width: `${Math.min(100, (grown / goal) * 100)}%` }} />
        </div>
      </div>
    </section>
  );
}
