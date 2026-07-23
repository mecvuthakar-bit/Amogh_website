import { useState } from "react";

export default function MemoryVault({ memories }) {
  const [active, setActive] = useState(null);

  return (
    <section className="section memory-section" id="memories">
      <div className="section-heading reveal">
        <span>Not a timeline—just little pieces</span>
        <h2>Memory vault</h2>
        <p>Some moments do not need dates to remain meaningful.</p>
      </div>

      <div className="memory-grid">
        {memories.map((memory, index) => (
          <button
            type="button"
            className="memory-card reveal"
            key={memory.title}
            onClick={() => setActive(memory)}
          >
            <div
              className={`memory-photo ${memory.image ? "has-image" : ""}`}
              style={memory.image ? { backgroundImage: `url(${memory.image})`, backgroundPosition: memory.position || "center" } : {}}
            >
              {!memory.image && <span>{String(index + 1).padStart(2, "0")}</span>}
            </div>
            <div className="memory-caption">
              <strong>{memory.title}</strong>
              <span>tap to open</span>
            </div>
          </button>
        ))}
      </div>

      {active && (
        <div className="modal-backdrop" role="presentation" onClick={() => setActive(null)}>
          <article className="memory-modal" role="dialog" aria-modal="true" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setActive(null)} aria-label="Close">×</button>
            {active.image ? (
              <img src={active.image} alt={active.title} />
            ) : (
              <div className="modal-placeholder">♡</div>
            )}
            <span className="micro-label">A SMALL PIECE OF US</span>
            <h3>{active.title}</h3>
            <p>{active.note}</p>
          </article>
        </div>
      )}
    </section>
  );
}
