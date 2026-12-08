import ScratchCard from "react-scratchcard-v2";
import content from "../data/content";
import { asset } from "../utils/asset";

export default function ScratchMemory() {
  const settings = {
    width: 320,
    height: 420,
    image: asset(content.scratch.cover),
    finishPercent: 50,
  };

  return (
    <section className="section">
      <h2>Our Special Memory 💖</h2>

      <div className="scratch-wrapper">
        <ScratchCard {...settings}>
          <img
            src={asset(content.scratch.reveal)}
            alt="memory"
            className="scratch-image"
          />
        </ScratchCard>

        <p className="scratch-text">Scratch to reveal our memory ❤️</p>
      </div>
    </section>
  );
}
