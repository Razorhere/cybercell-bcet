import { useEffect, useRef } from 'react';

interface WaveCanvasProps {
  density?: number;
  className?: string;
}

/**
 * Animated flowing topographic wave canvas inspired by modern security terminals.
 * Pauses offscreen/backgrounded animation and renders a static frame for reduced motion.
 */
export function WaveCanvas({ density = 14, className = '' }: WaveCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let animId = 0;
    let time = 0.6;
    let lastTime = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let isIntersecting = true;

    const readPalette = () => {
      const styles = getComputedStyle(document.documentElement);
      return {
        ink: styles.getPropertyValue('--wave-ink').trim() || 'rgba(233,230,227,0.08)',
        cool: styles.getPropertyValue('--wave-cool').trim() || 'rgba(111,201,216,0.16)',
        warm: styles.getPropertyValue('--wave-warm').trim() || 'rgba(224,138,109,0.10)',
      };
    };

    let palette = readPalette();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(rect.width, 1);
      height = Math.max(rect.height, 1);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (t: number) => {
      ctx.clearRect(0, 0, width, height);
      const lines = density;
      const stepX = Math.max(16, Math.floor(width / 46));

      for (let i = 0; i < lines; i++) {
        const progress = i / Math.max(lines - 1, 1);
        const baseY = height * (0.14 + progress * 0.74);
        const amp = 16 + Math.sin(progress * Math.PI) * 26;
        const freq = 0.0042 + progress * 0.0022;
        const phase = t * (0.45 + progress * 0.3) + i * 0.42;

        ctx.beginPath();
        for (let x = -stepX; x <= width + stepX; x += stepX) {
          const y =
            baseY +
            Math.sin(x * freq + phase) * amp +
            Math.cos(x * freq * 0.55 - phase * 0.7) * (amp * 0.45);
          if (x <= 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        if (i % 5 === 2) {
          ctx.strokeStyle = palette.cool;
          ctx.lineWidth = 1.25;
        } else if (i % 7 === 4) {
          ctx.strokeStyle = palette.warm;
          ctx.lineWidth = 1;
        } else {
          ctx.strokeStyle = palette.ink;
          ctx.lineWidth = 1;
        }
        ctx.stroke();
      }
    };

    const shouldAnimate = () =>
      !motionQuery.matches && isIntersecting && document.visibilityState === 'visible';

    const stopLoop = () => {
      if (animId !== 0) {
        window.cancelAnimationFrame(animId);
        animId = 0;
      }
      lastTime = 0;
    };

    const loop = (now: number) => {
      if (!shouldAnimate()) {
        animId = 0;
        lastTime = 0;
        return;
      }
      if (lastTime === 0) lastTime = now;
      const deltaTime = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;
      time += deltaTime * 0.72;
      drawFrame(time);
      animId = window.requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (animId === 0 && shouldAnimate()) {
        lastTime = 0;
        animId = window.requestAnimationFrame(loop);
      }
    };

    resize();
    drawFrame(time);
    startLoop();

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (!shouldAnimate()) drawFrame(time);
    });
    resizeObserver.observe(canvas);

    const intersectionObserver =
      'IntersectionObserver' in window
        ? new IntersectionObserver((entries) => {
            const entry = entries[0];
            isIntersecting = entry ? entry.isIntersecting : true;
            if (shouldAnimate()) startLoop();
            else stopLoop();
          })
        : null;
    intersectionObserver?.observe(canvas);

    const onVisibilityChange = () => {
      if (shouldAnimate()) startLoop();
      else stopLoop();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const onThemeChange = () => {
      palette = readPalette();
      if (!shouldAnimate()) drawFrame(time);
    };
    window.addEventListener('cybercell-theme-change', onThemeChange);

    const onMotionChange = () => {
      if (shouldAnimate()) {
        startLoop();
      } else {
        stopLoop();
        drawFrame(time);
      }
    };
    motionQuery.addEventListener('change', onMotionChange);

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver?.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('cybercell-theme-change', onThemeChange);
      motionQuery.removeEventListener('change', onMotionChange);
    };
  }, [density]);

  return <canvas ref={canvasRef} className={`wave-canvas-bg ${className}`} aria-hidden="true" />;
}
