import { useState } from "react";

export default function Letter() {
  const [open, setOpen] =
    useState(false);

  return (
    <section className="section">
      <h2>My Letter</h2>

      {!open && (
        <button
          className="btn"
          onClick={() => setOpen(true)}
        >
          Open Letter ❤️
        </button>
      )}

      {open && (
        <div className="card">
          <p>Dear Priya - Mera pyar Mera subkuch,</p>

          <br />

          <p>
          25 March दिसंबर 2022 (Yaad hai muze aaj bhi wo din) से शुरू हुई यह कहानी,
        आज भी हर दिन और खूबसूरत हो रही है।
        तुम साथ हो तो हर सफर आसान लगता है,
        और हर सपना अपना सा लगता है। 
          </p>

          <br />

          <p>
            You make ordinary days
            feel extraordinary.
          </p>

          <br />

          <p>
            Love,
            <br />
            Neeraj ❤️
          </p>
        </div>
      )}
    </section>
  );
}