export default function CTA() {
  return (
    <div className="cta">
      <div className="cta-title">fire it up.</div>
      <div className="cta-sub">
        linux · open source · apache-2.0 · no installs required
      </div>
      <div className="cta-btns">
        <button className="btn-primary">▼ download v0.2</button>
        <button className="btn-secondary">★ star on github</button>
      </div>
      <div className="stat-row">
        <div className="stat">
          <div className="stat-num">4</div>
          <div className="stat-label">tools bundled</div>
        </div>
        <div className="stat">
          <div className="stat-num">0</div>
          <div className="stat-label">installs needed</div>
        </div>
        <div className="stat">
          <div className="stat-num">Apache-2.0</div>
          <div className="stat-label">license</div>
        </div>
        <div className="stat">
          <div className="stat-num">open</div>
          <div className="stat-label">threat model</div>
        </div>
      </div>
    </div>
  );
}
