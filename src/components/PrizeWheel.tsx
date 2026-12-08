import { useRef, useState } from "react";
import content from "../data/content";

const SEGMENT_COLORS = [
  "#ff4f87",
  "#ff8fb1",
  "#e63773",
  "#ffb6c9",
  "#ff6b9d",
  "#f06292",
  "#ec407a",
  "#f48fb1",
];

export default function PrizeWheel() {
  const prizes = content.prizeWheel;
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const spinLock = useRef(false);

  const segmentAngle = 360 / prizes.length;

  const spin = () => {
    if (spinLock.current) return;
    spinLock.current = true;
    setSpinning(true);
    setResult(null);

    const prizeIndex = Math.floor(Math.random() * prizes.length);
    const spins = 5 + Math.floor(Math.random() * 3);
    // Pointer sits at top; align chosen segment center under it
    const desired =
      (90 - (prizeIndex * segmentAngle + segmentAngle / 2) + 360) % 360;

    setRotation((prev) => {
      const current = ((prev % 360) + 360) % 360;
      const delta = (desired - current + 360) % 360;
      return prev + spins * 360 + delta;
    });

    window.setTimeout(() => {
      setResult(prizes[prizeIndex]);
      setSpinning(false);
      spinLock.current = false;
    }, 4200);
  };

  const gradient = prizes
    .map((_, i) => {
      const start = i * segmentAngle;
      const end = start + segmentAngle;
      const color = SEGMENT_COLORS[i % SEGMENT_COLORS.length];
      return `${color} ${start}deg ${end}deg`;
    })
    .join(", ");

  return (
    <section className="section prize-wheel-section">
      <h2>Wishing Wheel - kya chahiye ?</h2>
      <p className="section-lead">
      Ghumaon aur mujhse ek chhoti si gift jeeto — kuch aisa jo main sach mein tumhe doonga.
      </p>

      <div className="wheel-stage">
        <div className="wheel-pointer" aria-hidden="true" />

        <div
          className={`wheel ${spinning ? "wheel-spinning" : ""}`}
          style={{
            background: `conic-gradient(from -90deg, ${gradient})`,
            transform: `rotate(${rotation}deg)`,
          }}
        >
          {prizes.map((prize, i) => {
            const angle = i * segmentAngle + segmentAngle / 2;
            return (
              <span
                key={prize}
                className="wheel-label"
                style={{
                  transform: `rotate(${angle - 90}deg) translate(0, -118px) rotate(90deg)`,
                }}
              >
                {prize}
              </span>
            );
          })}
          <div className="wheel-center">❤️</div>
        </div>
      </div>

      <button
        className="btn"
        type="button"
        onClick={spin}
        disabled={spinning}
      >
        {spinning ? "Spinning..." : "Spin the Wheel"}
      </button>

      {result && (
        <div className="card prize-result" role="status">
          <p>You won</p>
          <h3>{result}</h3>
          <p>Claim it anytime — I promise.</p>
          <p>(Screenshot Lelo phle yr)</p>
        </div>
      )}
    </section>
  );
}
