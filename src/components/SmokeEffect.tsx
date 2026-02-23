import { useEffect, useRef } from 'react';

export default function SmokeEffect() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Particle system
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      alpha: number;
      size: number;
      decay: number;
    }> = [];

    const particleCount = 20;
    const createParticles = () => {
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.3,
          alpha: Math.random() * 0.3,
          size: Math.random() * 100 + 50,
          decay: Math.random() * 0.001 + 0.0005,
        });
      }
    };

    createParticles();

    let animationFrameId: number;
    const animate = () => {
      // Clear canvas with semi-transparent black
      ctx.fillStyle = 'rgba(0, 0, 0, 0.02)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Update and draw particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];

        // Update position
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        // Recycle particle if alpha is too low
        if (p.alpha <= 0) {
          particles.splice(i, 1);
          // Create new particle to maintain count
          if (particles.length < particleCount) {
            particles.push({
              x: Math.random() * canvas.width,
              y: Math.random() * canvas.height,
              vx: (Math.random() - 0.5) * 0.5,
              vy: (Math.random() - 0.5) * 0.3,
              alpha: Math.random() * 0.3,
              size: Math.random() * 100 + 50,
              decay: Math.random() * 0.001 + 0.0005,
            });
          }
          continue;
        }

        // Draw particle
        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
        gradient.addColorStop(0, `rgba(217, 119, 6, ${p.alpha * 0.5})`);
        gradient.addColorStop(0.5, `rgba(249, 115, 22, ${p.alpha * 0.2})`);
        gradient.addColorStop(1, `rgba(217, 119, 6, 0)`);

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // Handle window resize
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{
        background: 'transparent',
        zIndex: 5,
      }}
    />
  );
}
