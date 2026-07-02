export default function Navbar() {
  return (
    <nav className="nav">
      <div className="nav-logo">
        <span className="nav-dot"></span>
        <span className="nav-name">DRACARYS</span>
      </div>
      <div className="nav-links">
        <a>docs</a>
        <a>contribute</a>
        <a>threat model</a>
      </div>
      <div className="nav-gh">★ github</div>
    </nav>
  );
}
