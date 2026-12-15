import { useEffect, useRef, useState } from 'react';
import { CLUSTERS } from '../data/taxonomy';

interface BrandSplashProps {
  playTrigger: number;
  onFinish?: () => void;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);
}

function easeInOutCubic(t: number): number {
  const x = Math.min(1, Math.max(0, t));
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

export function BrandSplash({ playTrigger, onFinish }: BrandSplashProps) {
  const [visible, setVisible] = useState(true);
  const [stageLockup, setStageLockup] = useState(false);
  const [exiting, setExiting] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animIdRef = useRef<number | null>(null);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const handleFinish = () => {
    clearTimers();
    setExiting(true);
    const id = window.setTimeout(() => {
      setVisible(false);
      if (animIdRef.current !== null) {
        cancelAnimationFrame(animIdRef.current);
        animIdRef.current = null;
      }
      onFinish?.();
    }, 800);
    timersRef.current.push(id);
  };

  useEffect(() => {
    clearTimers();
    if (animIdRef.current !== null) {
      cancelAnimationFrame(animIdRef.current);
      animIdRef.current = null;
    }

    setVisible(true);
    setStageLockup(false);
    setExiting(false);

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = 340;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cx = size / 2;
    const cy = size / 2;
    const startTime = performance.now();
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const orbitNodes = CLUSTERS.map((c) => ({ id: c.id, color: c.color }));

    const drawFrame = (now: number) => {
      const elapsed = isReduced ? 3600 : now - startTime;
      ctx.clearRect(0, 0, size, size);

      const gridFadeIn = easeOutCubic(elapsed / 320);
      const gridFadeOut = elapsed < 1150 ? 1 : Math.max(0, 1 - (elapsed - 1150) / 360);
      const gridAlpha = gridFadeIn * gridFadeOut;

      const circleDraw = easeOutCubic((elapsed - 140) / 520);
      const fillMorph = easeInOutCubic((elapsed - 720) / 480);

      if (gridAlpha > 0.01) {
        ctx.save();
        ctx.globalAlpha = gridAlpha;

        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cx, 18);
        ctx.lineTo(cx, size - 18);
        ctx.moveTo(18, cy);
        ctx.lineTo(size - 18, cy);
        ctx.stroke();

        ctx.save();
        ctx.setLineDash([5, 5]);
        ctx.strokeStyle = '#CBD5E1';
        ctx.beginPath();
        ctx.moveTo(cx - 46, 26);
        ctx.lineTo(cx - 46, size - 26);
        ctx.moveTo(cx + 46, 26);
        ctx.lineTo(cx + 46, size - 26);
        ctx.moveTo(26, cy - 46);
        ctx.lineTo(size - 26, cy - 46);
        ctx.moveTo(26, cy + 46);
        ctx.lineTo(size - 26, cy + 46);
        ctx.stroke();
        ctx.restore();

        ctx.fillStyle = 'rgba(26, 26, 26, 0.07)';
        ctx.fillRect(cx - 46, 44, 42, 18);
        ctx.fillStyle = 'rgba(242, 107, 29, 0.14)';
        ctx.fillRect(cx + 4, 44, 38, 18);

        ctx.font = '700 10px ui-monospace, Menlo, monospace';
        ctx.fillStyle = '#575753';
        ctx.textAlign = 'center';
        ctx.fillText('8C', cx - 25, 39);
        ctx.fillStyle = '#F26B1D';
        ctx.fillText('160', cx + 23, 39);

        ctx.textAlign = 'left';
        ctx.fillStyle = '#6B6B6B';
        ctx.fillText('08.0', cx + 68, cy - 10);
        ctx.fillText('13.8', cx + 68, cy + 16);

        if (circleDraw > 0) {
          const rOuter = 44;
          const offset = 22;
          ctx.strokeStyle = '#1A1A1A';
          ctx.lineWidth = 1.25;
          for (let k = 0; k < 3; k++) {
            const ang = -Math.PI / 2 + (k * Math.PI * 2) / 3;
            const lx = cx + Math.cos(ang) * offset;
            const ly = cy + Math.sin(ang) * offset;
            ctx.beginPath();
            ctx.arc(lx, ly, rOuter, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * circleDraw);
            ctx.stroke();
          }
          ctx.strokeStyle = 'rgba(242, 107, 29, 0.65)';
          ctx.beginPath();
          ctx.arc(cx, cy, 48, 0, Math.PI * 2 * circleDraw);
          ctx.stroke();
        }
        ctx.restore();
      }

      if (fillMorph > 0.01) {
        const spinAngle =
          elapsed < 2650
            ? easeInOutCubic((elapsed - 720) / 1850) * Math.PI * 0.66
            : Math.PI * 0.66;

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(spinAngle);
        ctx.globalAlpha = fillMorph;

        const lobeDist = 21 * fillMorph;
        const lobeRadius = 29 * (0.78 + 0.22 * fillMorph);

        ctx.save();
        ctx.translate(0, 4);
        ctx.fillStyle = 'rgba(26, 26, 26, 0.12)';
        for (let k = 0; k < 3; k++) {
          const ang = -Math.PI / 2 + (k * Math.PI * 2) / 3;
          ctx.beginPath();
          ctx.arc(Math.cos(ang) * lobeDist, Math.sin(ang) * lobeDist, lobeRadius, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();

        for (let k = 0; k < 3; k++) {
          const ang = -Math.PI / 2 + (k * Math.PI * 2) / 3;
          const lx = Math.cos(ang) * lobeDist;
          const ly = Math.sin(ang) * lobeDist;

          ctx.beginPath();
          ctx.arc(lx, ly, lobeRadius, 0, Math.PI * 2);
          ctx.fillStyle = k === 0 ? '#F26B1D' : '#1A1A1A';
          ctx.fill();

          const cutAng = ang + 0.68;
          ctx.beginPath();
          ctx.arc(
            lx + Math.cos(cutAng) * (lobeRadius * 0.56),
            ly + Math.sin(cutAng) * (lobeRadius * 0.56),
            lobeRadius * 0.46,
            0,
            Math.PI * 2
          );
          ctx.fillStyle = '#FAFAF8';
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(0, 0, 5.5, 0, Math.PI * 2);
        ctx.fillStyle = '#FAFAF8';
        ctx.fill();

        ctx.restore();
      }

      if (elapsed > 1300 && elapsed < 2620) {
        const orbitT = (elapsed - 1300) / 1320;
        let expandProgress = 0;
        if (orbitT < 0.28) {
          expandProgress = easeOutCubic(orbitT / 0.28);
        } else if (orbitT < 0.72) {
          expandProgress = 1;
        } else {
          expandProgress = 1 - easeInOutCubic((orbitT - 0.72) / 0.28);
        }

        const ringRadius = 114 * expandProgress;
        const orbitSpin = orbitT * Math.PI * 0.85;

        if (expandProgress > 0.04) {
          ctx.save();
          ctx.globalAlpha = expandProgress;

          ctx.save();
          ctx.setLineDash([4, 5]);
          ctx.strokeStyle = 'rgba(26, 26, 26, 0.28)';
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.arc(cx, cy, ringRadius, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();

          orbitNodes.forEach((node, i) => {
            const theta = -Math.PI / 2 + (i / orbitNodes.length) * Math.PI * 2 + orbitSpin;
            const nx = cx + Math.cos(theta) * ringRadius;
            const ny = cy + Math.sin(theta) * ringRadius;

            ctx.beginPath();
            ctx.arc(nx, ny, 16, 0, Math.PI * 2);
            ctx.fillStyle = '#FFFFFF';
            ctx.fill();
            ctx.lineWidth = 2;
            ctx.strokeStyle = node.color;
            ctx.stroke();

            ctx.font = '800 11px Inter, -apple-system, sans-serif';
            ctx.fillStyle = node.color;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(node.id, nx, ny + 0.5);
          });

          ctx.restore();
        }
      }

      if (elapsed < 4400) {
        animIdRef.current = requestAnimationFrame(drawFrame);
      }
    };

    animIdRef.current = requestAnimationFrame(drawFrame);

    if (isReduced) {
      setStageLockup(true);
      timersRef.current.push(window.setTimeout(handleFinish, 1200));
    } else {
      timersRef.current.push(window.setTimeout(() => setStageLockup(true), 2550));
      timersRef.current.push(window.setTimeout(handleFinish, 4550));
    }

    return () => {
      clearTimers();
      if (animIdRef.current !== null) {
        cancelAnimationFrame(animIdRef.current);
        animIdRef.current = null;
      }
    };
  }, [playTrigger]);

  if (!visible) return null;

  const brandName = 'CompassMap';

  return (
    <div
      id="compass-splash-overlay"
      className={`${stageLockup ? 'stage-lockup' : ''} ${exiting ? 'splash-exit' : ''}`.trim()}
      aria-label="CompassMap Intro Animation"
    >
      <div className="splash-radial-vignette" aria-hidden="true" />

      <div className="splash-lockup-stage">
        <canvas ref={canvasRef} id="splash-geo-canvas" aria-hidden="true" />
        <div className="splash-wordmark" id="splash-wordmark" aria-label="CompassMap">
          {brandName.split('').map((ch, idx) => {
            const isAccent = idx >= 7;
            return (
              <span
                key={idx}
                className={`splash-char ${isAccent ? 'accent-char' : ''}`}
                style={{ transitionDelay: `${idx * 38}ms` }}
              >
                {ch}
              </span>
            );
          })}
          <span className="splash-tm mono">TM</span>
        </div>
      </div>

      <div className="splash-sub-tagline mono">8 Clusters · 160 Sectors · Career Clarity</div>
      <button className="splash-skip-btn mono" onClick={handleFinish}>
        Enter Platform →
      </button>
    </div>
  );
}
