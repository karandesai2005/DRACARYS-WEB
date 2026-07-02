export default function Architecture() {
  return (
    <div className="section">
      <div className="section-label">architecture</div>
      <div className="section-title">layered, least-privilege</div>
      <div className="section-sub">
        Four trust boundaries. Renderer has zero exec privilege. Sandbox never touches the host filesystem.
      </div>
      <div className="arch">
        <div className="arch-diagram">
          <div className="arch-row">
            <div className="arch-box highlight">electron renderer</div>
            <div className="arch-label">no node access</div>
          </div>
          <div style={{ textAlign: "center", color: "#1a1a1a", fontSize: "11px", margin: "4px 0" }}>↓</div>
          <div className="arch-row">
            <div className="arch-box">fastapi orchestrator</div>
            <div className="arch-label">tool allowlist</div>
          </div>
          <div style={{ textAlign: "center", color: "#1a1a1a", fontSize: "11px", margin: "4px 0" }}>↓</div>
          <div className="arch-row">
            <div className="arch-box">go sandbox runtime</div>
            <div className="arch-label">exec.Command</div>
          </div>
          <div style={{ textAlign: "center", color: "#1a1a1a", fontSize: "11px", margin: "4px 0" }}>↓</div>
          <div className="arch-row">
            <div className="arch-box highlight">firejail · tool</div>
            <div className="arch-label">isolated cage</div>
          </div>
        </div>
        <div>
          <div style={{ fontSize: "11px", color: "#444", lineHeight: 2, marginBottom: "16px" }}>
            <div>→ <span style={{ color: "#666" }}>contextIsolation: true, sandbox: true</span></div>
            <div>→ <span style={{ color: "#666" }}>CORS locked to localhost only</span></div>
            <div>→ <span style={{ color: "#666" }}>sandbox bound to 127.0.0.1:9000</span></div>
            <div>→ <span style={{ color: "#666" }}>no bash -c on any active tool</span></div>
            <div>→ <span style={{ color: "#666" }}>SHA256 verified on every download</span></div>
          </div>
          <a style={{ fontSize: "10px", color: "#8b1a1a", letterSpacing: "0.08em", textDecoration: "none", cursor: "pointer" }}>
            read the full threat model →
          </a>
        </div>
      </div>
    </div>
  );
}
