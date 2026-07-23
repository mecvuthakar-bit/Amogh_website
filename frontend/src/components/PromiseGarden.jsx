export default function PromiseGarden({ promises }) {
  return (
    <section className="section promise-section" id="promises">
      <div className="section-heading reveal">
        <span>Not grand claims—daily choices</span>
        <h2>A garden of promises</h2>
        <p>
          These are not temporary words. They are the small, consistent actions I
          want to prove every day.
        </p>
      </div>

      <div className="promise-grid">
        {promises.map((promise, index) => (
          <article className="promise-card reveal" key={promise.title}>
            <span className="promise-number">0{index + 1}</span>
            <span className="flower-emoji" aria-hidden="true">
              {promise.flower}
            </span>
            <div className="promise-copy">
              <h3>{promise.title}</h3>
              <p>{promise.detail}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
