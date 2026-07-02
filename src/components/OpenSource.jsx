export default function OpenSource() {
  return (
    <div className="section">
      <div className="section-label">open source</div>
      <div className="section-title">we need you</div>
      <div className="section-sub">
        Apache-2.0. Real threat model. Full contribution guide. Pick an issue and ship it.
      </div>
      <div className="contrib-grid">
        <div className="contrib-card">
          <span className="contrib-tag tag-good">good first issue</span>
          <div className="contrib-title">add a new tool integration</div>
          <div className="contrib-desc">
            Follow the CONTRIBUTING checklist. Add a JSON definition, a Firejail profile, and test it. Any pentest tool counts.
          </div>
        </div>
        <div className="contrib-card">
          <span className="contrib-tag tag-hard">wanted: macOS</span>
          <div className="contrib-title">sandbox-exec implementation</div>
          <div className="contrib-desc">
            Own a Mac? Implement the sandbox-exec Seatbelt profiles for nmap and gobuster. Interface is already defined.
          </div>
        </div>
        <div className="contrib-card">
          <span className="contrib-tag tag-hard">wanted: windows</span>
          <div className="contrib-title">WSL2 or AppContainer path</div>
          <div className="contrib-desc">
            Design and implement Windows sandbox strategy. WSL2 bridge or native AppContainer — you decide.
          </div>
        </div>
        <div className="contrib-card">
          <span className="contrib-tag tag-design">design</span>
          <div className="contrib-title">AI assist layer</div>
          <div className="contrib-desc">
            Build the contextual hint system — scan output goes in, "what to try next" suggestions come out. Claude API or local LLM.
          </div>
        </div>
      </div>
    </div>
  );
}
