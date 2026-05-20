import React, { useRef, useEffect } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  alpha: number;
  color: string;
}

interface ParticleCanvasProps {
  count: number;
  speedMultiplier: number;
  primaryColor: string;
}

export default function ParticleCanvas({ count, speedMultiplier, primaryColor }: ParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 600);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 450);

    // Dynamic resize handler
    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.parentElement?.clientWidth || 600;
      height = canvas.height = canvas.parentElement?.clientHeight || 450;
    };

    const resizeObserver = new ResizeObserver(() => {
      handleResize();
    });
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    // Initialize particles
    const particlesList: Particle[] = [];
    const hexToRgb = (hex: string) => {
      // standard short or long hex
      const cleanHex = hex.replace('#', '');
      const r = parseInt(cleanHex.substring(0, 2), 16) || 168;
      const g = parseInt(cleanHex.substring(2, 4), 16) || 85;
      const b = parseInt(cleanHex.substring(4, 6), 16) || 247;
      return `${r}, ${g}, ${b}`;
    };

    const rgbColor = hexToRgb(primaryColor);

    for (let i = 0; i < count; i++) {
      particlesList.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 3 + 0.5,
        speedX: (Math.random() - 0.5) * 0.4,
        speedY: (Math.random() - 0.5) * 0.4 - 0.2, // subtle upward drift
        alpha: Math.random() * 0.6 + 0.1,
        color: rgbColor
      });
    }

    // Rendering loop
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Re-evaluate color if it changes
      const currentRgb = hexToRgb(primaryColor);

      for (let i = 0; i < particlesList.length; i++) {
        const p = particlesList[i];
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${currentRgb}, ${p.alpha})`;
        ctx.fill();

        // Update positions based on velocity and setting values
        p.x += p.speedX * speedMultiplier;
        p.y += p.speedY * speedMultiplier;

        // Boundaries checks with wrap-around
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
    };
  }, [count, speedMultiplier, primaryColor]);

  return (
    <canvas
      id="particles-ambient-canvas"
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none mix-blend-screen opacity-70"
    />
  );
}
