
import React, { useRef, useEffect } from 'react';
import { Particle } from '../types';

const ParticleCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef<{ x: number | null; y: number | null; radius: number }>({ 
    x: null, 
    y: null, 
    radius: 150 
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];

    const handleMouseMove = (event: MouseEvent) => {
        mouse.current.x = event.clientX;
        mouse.current.y = event.clientY;
    };

    const handleMouseOut = () => {
        mouse.current.x = null;
        mouse.current.y = null;
    }

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      createParticles();
    };
    
    const createParticles = () => {
        particles = [];
        const particleCount = window.innerWidth < 768 ? 50 : 100;
        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 2 + 1,
                speedX: Math.random() * 1 - 0.5,
                speedY: Math.random() * 1 - 0.5,
                color: `hsl(${Math.random() * 60 + 180}, 100%, 70%)`
            });
        }
    };

    const animateParticles = () => {
      if(!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        let size = p.size;
        let color = p.color;

        // Interactive hover effect
        if (mouse.current.x !== null && mouse.current.y !== null) {
            const dx = mouse.current.x - p.x;
            const dy = mouse.current.y - p.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < mouse.current.radius) {
                const proximity = 1 - (distance / mouse.current.radius);
                size = p.size + proximity * 5;

                const baseColor = p.color.match(/\d+/g);
                if (baseColor) {
                    const hue = baseColor[0];
                    const saturation = baseColor[1];
                    const newLightness = Math.min(100, 70 + proximity * 30);
                    color = `hsl(${hue}, ${saturation}%, ${newLightness}%)`;
                }
            }
        }
        
        // Gradient for glowing orb effect
        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, size);
        const coreColor = color.replace('hsl', 'hsla').replace(')', ', 0.8)');
        const glowColor = color.replace('hsl', 'hsla').replace(')', ', 0)');
        
        gradient.addColorStop(0.3, coreColor);
        gradient.addColorStop(1, glowColor);

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
        ctx.fill();

        p.x += p.speedX;
        p.y += p.speedY;

        if (p.x - size < 0 || p.x + size > canvas.width) p.speedX *= -1;
        if (p.y - size < 0 || p.y + size > canvas.height) p.speedY *= -1;
      });
      animationFrameId = requestAnimationFrame(animateParticles);
    };

    resizeCanvas();
    animateParticles();
    
    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseout', handleMouseOut);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseout', handleMouseOut);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute top-0 left-0 w-full h-full z-0" />;
};

export default ParticleCanvas;
