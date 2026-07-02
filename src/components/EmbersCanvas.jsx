import React, { useEffect, useRef } from 'react';

export default function EmbersCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resize = () => {
      canvas.width = window.innerWidth;
      // Use hero height specifically, or window height fallback
      canvas.height = canvas.parentElement.clientHeight || window.innerHeight;
    };
    
    window.addEventListener('resize', resize);
    // Slight delay to ensure parent is rendered
    setTimeout(resize, 0);

    const particles = [];
    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * (window.innerHeight || 800),
        size: Math.random() * 2 + 0.5,
        speedY: Math.random() * 1 + 0.2,
        speedX: (Math.random() - 0.5) * 0.5,
        opacity: Math.random(),
        type: Math.random() > 0.3 ? 'ember' : 'ash'
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach(p => {
        p.y -= p.speedY;
        p.x += p.speedX;
        
        if (p.y < 0) {
          p.y = canvas.height;
          p.x = Math.random() * canvas.width;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        
        if (p.type === 'ember') {
          const intensity = Math.sin(p.y * 0.05) * 0.5 + 0.5; // flicker
          ctx.fillStyle = `rgba(139, 26, 26, ${p.opacity * intensity})`;
          ctx.shadowBlur = 5;
          ctx.shadowColor = '#8b1a1a';
        } else {
          ctx.fillStyle = `rgba(60, 60, 60, ${p.opacity})`;
          ctx.shadowBlur = 0;
        }
        
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      style={{
        position: 'absolute',
        top: 0, left: 0,
        width: '100%', height: '100%',
        pointerEvents: 'none',
        zIndex: 0
      }} 
    />
  );
}
