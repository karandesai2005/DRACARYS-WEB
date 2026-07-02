import EmbersCanvas from './EmbersCanvas';

export default function Hero() {
  return (
    <div className="hero" style={{ position: 'relative' }}>
      <EmbersCanvas />
      
      <div style={{ position: 'relative', zIndex: 1 }}>
        <div className="hero-tag">open source · sandboxed · cross-platform</div>
        <div className="hero-title">
          pentest tools.<br />
          <span>no installs.</span>
        </div>
        <div className="hero-sub">
          Run nmap, gobuster, john, and more — sandboxed, isolated, and streamed live. No VM. No sudo. No setup.
        </div>
        <div className="hero-btns">
          <button className="btn-primary">▼ download for linux</button>
          <button className="btn-secondary">★ contribute on github</button>
        </div>
        <div className="platform-pills">
          <span className="pill active">● linux ready</span>
          <span className="pill soon">macOS — soon</span>
          <span className="pill soon">windows — soon</span>
        </div>
      </div>
    </div>
  );
}
