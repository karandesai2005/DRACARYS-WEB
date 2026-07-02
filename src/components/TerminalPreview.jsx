import React, { useState, useEffect } from 'react';

const dragonHead = `       ,  ,
      / \\/ \\
     (/ //_ \\_
      .-.  '- \\
     / o \\     \\
    (_\`-'_)\\    \\
     \`-'\`   \\    \\
            |     \\`;

const dragonFire = `       ,  ,
      / \\/ \\
     (/ //_ \\_
      .-.  '- \\
     / o \\     \\
    (_\`-'_)\\    \\   <span style="color:var(--dragonfire); animation: pulse 0.5s infinite">~*~🔥~*~🔥~*~</span>
     \`-'\`   \\    \\
            |     \\`;

export default function TerminalPreview() {
  const [stage, setStage] = useState('booting'); // booting -> breathing -> ready

  useEffect(() => {
    const timer1 = setTimeout(() => setStage('breathing'), 1500);
    const timer2 = setTimeout(() => setStage('ready'), 3500);
    return () => { clearTimeout(timer1); clearTimeout(timer2); };
  }, []);

  return (
    <div className="terminal-preview">
      <div className="term-bar">
        <div className="term-dot"></div>
        <div className="term-dot"></div>
        <div className="term-dot"></div>
        <span className="term-title">dracarys — nmap · service scan · 127.0.0.1</span>
      </div>
      <div className="term-body" style={{ minHeight: '220px' }}>
        {stage !== 'ready' ? (
          <div style={{ color: '#4a4a4a', whiteSpace: 'pre', fontFamily: 'monospace' }}>
            <div style={{ marginBottom: '10px', color: '#666' }}>[dracarys] awakening the forge...</div>
            <div dangerouslySetInnerHTML={{ __html: stage === 'booting' ? dragonHead : dragonFire }} />
          </div>
        ) : (
          <>
            <div className="t-system">[dracarys] nmap found on system — /usr/bin/nmap</div>
            <div className="t-system">[dracarys] firejail profile loaded — nmap.profile</div>
            <div className="t-dim">——————————————————————————————</div>
            <div style={{ color: "#3a3a3a" }}>starting nmap 7.99 at 2026-07-03 · sandboxed</div>
            <div style={{ color: "#3a3a3a" }}>host is up (0.000070s latency) · 998 closed ports</div>
            <div className="t-data">8000/tcp  open  http  uvicorn</div>
            <div className="t-data">9000/tcp  open  http  go net/http</div>
            <div style={{ color: "#2d4a2d" }}>
              nmap done · [exit 0] <span className="t-cursor"></span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
