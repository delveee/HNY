import React, { useEffect, useRef } from 'react';
import { Particle } from '../types';

const BackgroundParticles: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    
    // Configuration
    const particleCount = 75; // Increased count for density
    const colors = ['rgba(255, 182, 193, 0.7)', 'rgba(255, 215, 0, 0.5)', 'rgba(255, 255, 255, 0.4)', 'rgba(236, 72, 153, 0.3)']; 

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const createParticle = (): Particle => {
      // Create depth: 0 (far) to 1 (near)
      const depth = Math.random();
      
      return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        // Nearer particles are bigger
        size: (depth * 3) + 1, 
        // Nearer particles move faster (Parallax)
        speedX: (Math.random() - 0.5) * (depth * 0.8 + 0.1),
        speedY: (Math.random() - 0.5) * (depth * 0.8 + 0.1),
        opacity: Math.random() * 0.5 + 0.1,
        color: colors[Math.floor(Math.random() * colors.length)],
        // Farther particles are blurrier
        blur: (1 - depth) * 2 
      };
    };

    const initParticles = () => {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(createParticle());
      }
    };

    const drawParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        
        // Apply blur based on depth
        if (p.blur > 0.5) {
          ctx.shadowBlur = p.blur * 2;
          ctx.shadowColor = p.color;
        } else {
          ctx.shadowBlur = 0;
        }
        
        ctx.fill();
        ctx.shadowBlur = 0; // Reset for next particle

        // Update position
        p.x += p.speedX;
        p.y += p.speedY;

        // Pulse opacity
        p.opacity += (Math.random() - 0.5) * 0.02;
        if (p.opacity < 0.1) p.opacity = 0.1;
        if (p.opacity > 0.8) p.opacity = 0.8;

        // Wrap around screen
        if (p.x < -10) p.x = canvas.width + 10;
        if (p.x > canvas.width + 10) p.x = -10;
        if (p.y < -10) p.y = canvas.height + 10;
        if (p.y > canvas.height + 10) p.y = -10;
      });

      animationFrameId = requestAnimationFrame(drawParticles);
    };

    // Initialize
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    initParticles();
    drawParticles();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
    />
  );
};

export default BackgroundParticles;