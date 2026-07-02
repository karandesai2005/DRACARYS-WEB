export default function Features() {
  return (
    <div className="section" style={{ marginTop: 0, paddingTop: "48px" }}>
      <div className="section-label">why dracarys</div>
      <div className="section-title">built different</div>
      <div className="section-sub">
        Every other tool wrapper gives you a GUI around raw shell commands. We gave you a real sandbox.
      </div>
      <div className="features">
        <div className="feat">
          <div className="feat-icon ember">🔥</div>
          <div className="feat-title">firejail sandboxed</div>
          <div className="feat-desc">
            Every tool runs in an isolated cage. <span className="ember-text">caps.drop all</span>, private-bin, network-scoped. Your system stays clean.
          </div>
        </div>
        <div className="feat">
          <div className="feat-icon">⚡</div>
          <div className="feat-title">live streaming output</div>
          <div className="feat-desc">
            Results stream line by line via SSE. No waiting for scans to finish. Watch it happen in real time.
          </div>
        </div>
        <div className="feat">
          <div className="feat-icon">🛡</div>
          <div className="feat-title">no shell injection</div>
          <div className="feat-desc">
            Preset-driven flags only. No free-text CLI input. The attack surface is a typed allowlist.
          </div>
        </div>
        <div className="feat">
          <div className="feat-icon ember">📦</div>
          <div className="feat-title">auto binary fetch</div>
          <div className="feat-desc">
            Missing a tool? Dracarys downloads it, verifies SHA256, and caches it. <span className="ember-text">~/.dracarys/bin/</span>
          </div>
        </div>
        <div className="feat">
          <div className="feat-icon">🔍</div>
          <div className="feat-title">crypto identifier</div>
          <div className="feat-desc">
            Paste a hash, get the type back. MD5, SHA256, bcrypt, JWT, Base64 — all detected and crackable via john.
          </div>
        </div>
        <div className="feat">
          <div className="feat-icon">🌐</div>
          <div className="feat-title">network aware</div>
          <div className="feat-desc">
            Live interface inspector shows your IPs, MACs, and CIDRs. Pick your target interface before you scan.
          </div>
        </div>
      </div>
    </div>
  );
}
