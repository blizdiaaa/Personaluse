
import React, { useEffect, useRef } from 'react';

const Atmosphere: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let seeds: Seed[] = [];
    const count = 30;

    class Seed {
      x: number; y: number; vx: number; vy: number; size: number; opacity: number; length: number;
      constructor() { this.reset(); }
      reset() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + Math.random() * 200;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = -0.3 - Math.random() * 1.2;
        this.size = 1 + Math.random() * 2;
        this.length = 5 + Math.random() * 10;
        this.opacity = 0.05 + Math.random() * 0.2;
      }
      update() {
        this.y += this.vy;
        this.x += this.vx;
        if (this.y < -100) this.reset();
      }
      draw() {
        ctx.strokeStyle = `rgba(255, 255, 255, ${this.opacity})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(this.x + this.vx * 10, this.y + this.length);
        ctx.stroke();

        ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity * 2})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const init = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      seeds = Array.from({ length: count }, () => new Seed());
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      seeds.forEach(s => { s.update(); s.draw(); });
      requestAnimationFrame(draw);
    };

    window.addEventListener('resize', init);
    init();
    draw();
    return () => window.removeEventListener('resize', init);
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 z-0 pointer-events-none" />;
};

export default Atmosphere;
