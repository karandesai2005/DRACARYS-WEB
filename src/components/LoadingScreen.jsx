import React, { useState } from 'react';

export default function LoadingScreen({ onComplete }) {
  const [stage, setStage] = useState('waiting'); // waiting, igniting, fading

  const handleIgnite = () => {
    setStage('igniting');
    const audio = new Audio('/theme.mp3');
    audio.play().catch(e => console.log("Audio play failed, please add theme.mp3 to public directory:", e));
    
    setTimeout(() => {
      setStage('fading');
      setTimeout(() => {
        onComplete();
      }, 1000);
    }, 3000);
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      background: '#080808',
      zIndex: 9999,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      transition: 'opacity 1s ease',
      opacity: stage === 'fading' ? 0 : 1,
    }}>
      {stage === 'waiting' && (
        <button 
          className="btn-primary" 
          onClick={handleIgnite}
          style={{ fontSize: '16px', padding: '16px 40px', cursor: 'pointer' }}
        >
          ENTER THE FORGE
        </button>
      )}
      {stage === 'igniting' && (
        <div style={{ color: '#8b1a1a', fontSize: '24px', letterSpacing: '0.2em', animation: 'pulse 1s infinite' }}>
          DRACARYS...
        </div>
      )}
    </div>
  );
}
