import { useEffect, useRef } from 'react';

export function CursorOverlay() {
  const ringCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const orbRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ringCanvas = ringCanvasRef.current;
    const orbEl = orbRef.current;
    const ringCtx = ringCanvas ? ringCanvas.getContext('2d') : null;

    if (
      !ringCanvas ||
      !orbEl ||
      !ringCtx ||
      !window.matchMedia('(pointer: fine)').matches
    ) {
      return;
    }

    const resizeRingCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ringCanvas.width = window.innerWidth * dpr;
      ringCanvas.height = window.innerHeight * dpr;
      ringCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeRingCanvas();

    let mx = -120;
    let my = -120;
    let ringX = -120;
    let ringY = -120;
    let currentRadius = 17;
    let isHover = false;
    let isDown = false;
    let rafId: number | null = null;
    const SPRING_STIFFNESS = 0.17;

    const interactiveSelector =
      'button, a, [role="button"], [role="radio"], summary, .nav-item, .brand-logo, .announcement-pill, .pillar-card, .marquee-pill, .j-step, .filter-chip, .sector-tag, .wf-c-card, .opt, .chip2, .sug-item, .faq-q, .status-pill';

    const onMouseMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (ringX < 0) {
        ringX = mx;
        ringY = my;
      }
      const target = e.target as HTMLElement | null;
      isHover = Boolean(target && target.closest(interactiveSelector));
      orbEl.classList.toggle('is-hover', isHover);
    };

    const onMouseDown = () => {
      isDown = true;
      orbEl.classList.add('is-down');
    };

    const onMouseUp = () => {
      isDown = false;
      orbEl.classList.remove('is-down');
    };

    const onMouseLeave = () => {
      mx = -120;
      my = -120;
      orbEl.style.transform = 'translate3d(-120px, -120px, 0)';
    };

    document.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mousedown', onMouseDown);
    document.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('resize', resizeRingCanvas);

    const renderOrbAndRing = () => {
      ringCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      if (mx >= 0 && my >= 0) {
        ringX += (mx - ringX) * SPRING_STIFFNESS;
        ringY += (my - ringY) * SPRING_STIFFNESS;

        const targetRadius = isDown ? 13 : isHover ? 25 : 17;
        currentRadius += (targetRadius - currentRadius) * 0.22;

        orbEl.style.transform = `translate3d(${mx - 16}px, ${my - 16}px, 0)`;

        ringCtx.beginPath();
        ringCtx.arc(ringX, ringY, currentRadius, 0, Math.PI * 2);
        if (isHover) {
          ringCtx.fillStyle = 'rgba(15, 23, 42, 0.06)';
          ringCtx.fill();
        }
        ringCtx.strokeStyle = isHover
          ? 'rgba(15, 23, 42, 0.90)'
          : 'rgba(71, 85, 105, 0.55)';
        ringCtx.lineWidth = isHover ? 2 : 1.6;
        ringCtx.stroke();
      }

      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        rafId = requestAnimationFrame(renderOrbAndRing);
      }
    };

    rafId = requestAnimationFrame(renderOrbAndRing);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('resize', resizeRingCanvas);
    };
  }, []);

  return (
    <>
      <canvas ref={ringCanvasRef} id="cursor-ring-canvas" aria-hidden="true" />
      <div ref={orbRef} id="cursor-3d-orb" aria-hidden="true">
        <div id="cursor-3d-orb-inner">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <defs>
              <radialGradient id="graphiteOrb3d" cx="34%" cy="28%" r="68%">
                <stop offset="0%" stopColor="#F8FAFC" />
                <stop offset="46%" stopColor="#475569" />
                <stop offset="100%" stopColor="#0F172A" />
              </radialGradient>
            </defs>
            <circle cx="17" cy="18.5" r="7.5" fill="rgba(15, 23, 42, 0.32)" />
            <circle
              cx="16"
              cy="16"
              r="7.5"
              fill="url(#graphiteOrb3d)"
              stroke="#CBD5E1"
              strokeWidth="1.2"
            />
            <circle cx="13.5" cy="13.2" r="1.6" fill="#FFFFFF" opacity="0.72" />
          </svg>
        </div>
      </div>
    </>
  );
}
