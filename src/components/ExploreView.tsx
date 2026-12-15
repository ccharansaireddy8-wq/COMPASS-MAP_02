import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ALL_SECTORS,
  CLUSTERS,
  DETAIL_PILLARS,
  FAQ_ITEMS,
  JOURNEY_STEPS,
} from '../data/taxonomy';
import type { AppView, SectorFilterType } from '../types';

interface ExploreViewProps {
  selectedClusterId: string;
  filterType: SectorFilterType;
  searchQuery: string;
  onSetClusterFilter: (clusterId: string) => void;
  onSetTypeFilter: (type: SectorFilterType) => void;
  onClearAllFilters: () => void;
  onSwitchView: (view: AppView, clusterId?: string) => void;
  onOpenCluster: (clusterId: string) => void;
  onOpenSector: (sectorName: string) => void;
  onTogglePassDemo: () => void;
}

const MARQUEE_GEMS = [
  { label: 'VLSI & Semiconductor Design', gem: true, sector: 'VLSI & Semiconductor Design' },
  { label: 'Investing & Equity Research', gem: false, sector: 'Investing' },
  { label: 'Stock Market Careers', gem: false, sector: 'Stock Market Overview' },
  { label: 'Crypto Trading', gem: true, sector: 'Crypto Trading' },
  { label: 'Mechatronics & Robotics', gem: false, sector: 'Mechatronics' },
  { label: 'Aqua Industry & RAS Tech', gem: true, sector: 'Aqua Industry' },
  { label: 'Data Science & Causal AI', gem: false, sector: 'Data Science' },
  { label: 'Medical Electronics', gem: true, sector: 'Medical Electronics' },
  { label: 'Quantum Computing', gem: true, sector: 'Quantum Computing' },
  { label: 'Actuarial Science', gem: true, sector: 'Actuarial Science' },
  { label: 'SpaceTech & Propulsion', gem: true, sector: 'SpaceTech & Propulsion' },
];

const KINETIC_STATES = [
  { word: 'exploring', cls: 'kinetic-bbox' },
  { word: 'discovering', cls: 'kinetic-bbox mode-matrix' },
  { word: 'choosing', cls: 'kinetic-bbox mode-serif' },
];

const EDITORIAL_SEGMENTS: Array<{ text: string; italic?: boolean }> = [
  { text: 'Most career advice focuses on what sounds impressive. CompassMap focuses on ' },
  { text: "what's useful:", italic: true },
  { text: ' seeing your options clearly, verifying each path, and checking it against the life you want. We can\u2019t promise the right answer for everyone, but we can help you ask better questions and make a more informed choice.' },
];

export function ExploreView({
  selectedClusterId,
  filterType,
  searchQuery,
  onSetClusterFilter,
  onSetTypeFilter,
  onClearAllFilters,
  onSwitchView,
  onOpenCluster,
  onOpenSector,
  onTogglePassDemo,
}: ExploreViewProps) {
  const [wheelActiveClusterId, setWheelActiveClusterId] = useState('A');
  const [activePillarIdx, setActivePillarIdx] = useState(0);
  const [journeyStep, setJourneyStep] = useState(1);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const [kineticIdx, setKineticIdx] = useState(0);
  const [litCount, setLitCount] = useState(0);

  const heroWaveRef = useRef<HTMLCanvasElement | null>(null);
  const sphereCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const matrixCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const pillArenaRef = useRef<HTMLDivElement | null>(null);
  const scrubBandRef = useRef<HTMLElement | null>(null);
  const directoryAnchorRef = useRef<HTMLElement | null>(null);

  const totalSectors = ALL_SECTORS.length;
  const coreCount = useMemo(
    () => ALL_SECTORS.filter((s) => s.type === 'core').length,
    []
  );
  const nicheCount = totalSectors - coreCount;

  const activeJourney =
    JOURNEY_STEPS.find((j) => j.num === journeyStep) || JOURNEY_STEPS[0];
  const activePillar = DETAIL_PILLARS[activePillarIdx] || DETAIL_PILLARS[0];
  const activeWheelCluster =
    CLUSTERS.find((c) => c.id === wheelActiveClusterId) || CLUSTERS[0];
  const activeWheelCount = activeWheelCluster.subcategories.reduce(
    (acc, sc) => acc + sc.sectors.length,
    0
  );

  const tokenizedEditorial = useMemo(() => {
    let idx = 0;
    return EDITORIAL_SEGMENTS.map((seg) => {
      const tokens = seg.text.split(/(\s+)/).map((tok) => {
        if (!tok.trim()) return { tok, isWord: false as const };
        return { tok, isWord: true as const, wIdx: idx++, italic: Boolean(seg.italic) };
      });
      return tokens;
    }).flat();
  }, []);

  const totalEditorialWords = useMemo(
    () => tokenizedEditorial.filter((t) => t.isWord).length,
    [tokenizedEditorial]
  );

  const filteredClusters = useMemo(() => {
    return CLUSTERS.filter(
      (c) => selectedClusterId === 'all' || c.id === selectedClusterId
    )
      .map((c) => {
        const subcats = c.subcategories
          .map((sc) => {
            const secs = sc.sectors.filter((s) => {
              const matchesType = filterType === 'all' || s.type === filterType;
              const matchesSearch =
                !searchQuery ||
                s.name.toLowerCase().includes(searchQuery) ||
                sc.name.toLowerCase().includes(searchQuery) ||
                c.name.toLowerCase().includes(searchQuery);
              return matchesType && matchesSearch;
            });
            return { ...sc, sectors: secs };
          })
          .filter((sc) => sc.sectors.length > 0);
        return { ...c, subcategories: subcats };
      })
      .filter((c) => c.subcategories.length > 0);
  }, [selectedClusterId, filterType, searchQuery]);

  // Kinetic headline word cycling
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      setKineticIdx((prev) => (prev + 1) % KINETIC_STATES.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, []);

  // Scroll-scrubbed editorial manifesto
  useEffect(() => {
    const updateScrub = () => {
      const band = scrubBandRef.current;
      if (!band) return;
      const rect = band.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const progress = Math.min(1, Math.max(0, (vh * 0.85 - rect.top) / (vh * 0.55)));
      setLitCount(Math.floor(progress * totalEditorialWords));
    };
    window.addEventListener('scroll', updateScrub, { passive: true });
    updateScrub();
    return () => window.removeEventListener('scroll', updateScrub);
  }, [totalEditorialWords]);

  // Hero wave-dot canvas
  useEffect(() => {
    let animId: number | null = null;
    const init = () => {
      if (animId !== null) cancelAnimationFrame(animId);
      const canvas = heroWaveRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const w = rect.width;
      const h = rect.height;
      const cols = 42;
      const rows = 20;
      let phase = 0;

      const drawWave = () => {
        phase += 0.025;
        ctx.clearRect(0, 0, w, h);

        for (let r = 0; r < rows; r++) {
          const v = r / (rows - 1);
          const perspective = 0.45 + v * 0.75;
          const baseY = h * 0.14 + v * (h * 0.82);

          for (let c = 0; c < cols; c++) {
            const u = c / (cols - 1) - 0.5;
            const x = w * 0.52 + u * w * 1.08 * perspective;
            const wave1 = Math.sin(c * 0.24 + phase + r * 0.18);
            const wave2 = Math.cos(r * 0.32 - phase * 0.8 + c * 0.12);
            const crest = (wave1 + wave2) * 0.5;
            const y = baseY + crest * 14 * perspective;

            const radius = Math.max(1.1, (1.5 + crest * 0.85) * perspective);
            if (crest > 0.42) {
              ctx.fillStyle = `rgba(242, 107, 29, ${(0.22 + crest * 0.28).toFixed(2)})`;
            } else {
              ctx.fillStyle = `rgba(148, 163, 184, ${(0.18 + v * 0.22).toFixed(2)})`;
            }

            ctx.beginPath();
            ctx.arc(x, y, radius, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          animId = requestAnimationFrame(drawWave);
        }
      };
      drawWave();
    };

    const raf = requestAnimationFrame(init);
    window.addEventListener('resize', init);
    return () => {
      cancelAnimationFrame(raf);
      if (animId !== null) cancelAnimationFrame(animId);
      window.removeEventListener('resize', init);
    };
  }, []);

  // Kinetic sphere canvas
  useEffect(() => {
    let animId: number | null = null;
    const init = () => {
      if (animId !== null) cancelAnimationFrame(animId);
      const canvas = sphereCanvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const w = rect.width;
      const h = rect.height;
      const cx = w / 2;
      const cy = h / 2;
      const R = Math.min(w, h) * 0.42;
      const rings = [
        'VLSI • QUANT • AI • ROBOTICS • ',
        'INVESTING • TRADING • SPACE • ',
        'BIOTECH • AQUA • DESIGN • EV • ',
      ];
      let angle = 0;

      const drawSphere = () => {
        angle += 0.016;
        ctx.clearRect(0, 0, w, h);

        ctx.beginPath();
        ctx.arc(cx, cy, R, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        rings.forEach((text, rIdx) => {
          const lat = (rIdx - 1) * 0.48;
          const ringRadius = Math.cos(lat) * R;
          const yOffset = Math.sin(lat) * R * 0.85;
          const chars = text.split('');

          chars.forEach((ch, cIdx) => {
            const theta =
              (cIdx / chars.length) * Math.PI * 2 +
              angle * (rIdx % 2 === 0 ? 1 : -0.85);
            const z = Math.sin(theta);
            const x = cx + Math.cos(theta) * ringRadius;
            const y = cy + yOffset + z * 10;
            const scale = 0.65 + (z + 1) * 0.32;
            const alpha = 0.22 + (z + 1) * 0.39;

            ctx.font = `800 ${Math.round(12 * scale)}px ui-monospace, Menlo, monospace`;
            ctx.fillStyle =
              z > 0.35
                ? `rgba(242, 107, 29, ${alpha.toFixed(2)})`
                : `rgba(255, 255, 255, ${alpha.toFixed(2)})`;
            ctx.fillText(ch, x, y);
          });
        });

        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          animId = requestAnimationFrame(drawSphere);
        }
      };

      drawSphere();
    };

    const raf = requestAnimationFrame(init);
    window.addEventListener('resize', init);
    return () => {
      cancelAnimationFrame(raf);
      if (animId !== null) cancelAnimationFrame(animId);
      window.removeEventListener('resize', init);
    };
  }, []);

  // Falling & bouncing sector pills physics
  useEffect(() => {
    let animId: number | null = null;
    const arena = pillArenaRef.current;
    if (!arena) return;

    const pillSpecs = [
      { label: 'VLSI Design', bg: '#E0F2FE', fg: '#0369A1', rot: -0.14 },
      { label: 'Investing', bg: '#FEF3C7', fg: '#B45309', rot: 0.12 },
      { label: 'Trading', bg: '#DCFCE7', fg: '#15803D', rot: -0.08 },
      { label: 'Mechatronics', bg: '#F3E8FF', fg: '#6D28D9', rot: 0.18 },
      { label: 'Aqua Tech', bg: '#CCFBF1', fg: '#0F766E', rot: -0.11 },
      { label: 'Actuarial', bg: '#FCE7F3', fg: '#BE185D', rot: 0.09 },
      { label: 'SpaceTech', bg: '#FFEDD5', fg: '#C2410C', rot: -0.06 },
    ];

    const els = Array.from(arena.querySelectorAll<HTMLElement>('.phys-pill'));
    const rect = arena.getBoundingClientRect();
    const W = rect.width || 300;
    const H = rect.height || 188;

    const bodies = els.map((el, i) => {
      const bw = el.offsetWidth || 88;
      const bh = el.offsetHeight || 28;
      return {
        el,
        w: bw,
        h: bh,
        x: 18 + ((i * 47) % Math.max(40, W - bw - 36)),
        y: -30 - i * 28,
        vx: (Math.random() - 0.5) * 1.4,
        vy: 0,
        rot: pillSpecs[i]?.rot ?? 0,
      };
    });

    const tossPills = () => {
      bodies.forEach((b, i) => {
        b.vy = -4.5 - Math.random() * 3.5;
        b.vx = (Math.random() - 0.5) * 5;
        b.y = Math.min(b.y, H - b.h - 10 - (i % 3) * 12);
      });
    };

    arena.addEventListener('click', tossPills);

    const stepPhysics = () => {
      bodies.forEach((b, i) => {
        b.vy += 0.34;
        b.x += b.vx;
        b.y += b.vy;

        const floorY = H - b.h - 10 - Math.floor(i / 3) * 28;
        if (b.y > floorY) {
          b.y = floorY;
          b.vy *= -0.38;
          b.vx *= 0.85;
          if (Math.abs(b.vy) < 0.4) b.vy = 0;
        }
        if (b.x < 8) {
          b.x = 8;
          b.vx *= -0.6;
        }
        if (b.x > W - b.w - 8) {
          b.x = W - b.w - 8;
          b.vx *= -0.6;
        }

        b.el.style.transform = `translate3d(${b.x.toFixed(1)}px, ${b.y.toFixed(1)}px, 0) rotate(${b.rot}rad)`;
      });

      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        animId = requestAnimationFrame(stepPhysics);
      }
    };

    stepPhysics();

    return () => {
      if (animId !== null) cancelAnimationFrame(animId);
      arena.removeEventListener('click', tossPills);
    };
  }, []);

  // Kinetic dot-matrix wordmark footer canvas
  useEffect(() => {
    let animId: number | null = null;
    const init = () => {
      if (animId !== null) cancelAnimationFrame(animId);
      const canvas = matrixCanvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const off = document.createElement('canvas');
      off.width = Math.floor(rect.width);
      off.height = Math.floor(rect.height);
      const octx = off.getContext('2d');
      if (!octx) return;
      const fontSize = Math.min(76, Math.max(36, Math.floor(rect.width / 10.5)));
      octx.font = `900 ${fontSize}px Inter, -apple-system, sans-serif`;
      octx.textAlign = 'center';
      octx.textBaseline = 'middle';
      octx.fillStyle = '#000';
      octx.fillText('CompassMap', off.width / 2, off.height / 2 + 2);

      const imgData = octx.getImageData(0, 0, off.width, off.height).data;
      const step = 6;
      const glyphs = ['C', 'M', '8', '+', '•', 'A', 'H'];
      let tick = 0;

      const draw = () => {
        tick += 0.04;
        ctx.clearRect(0, 0, off.width, off.height);
        ctx.font = '700 6.5px ui-monospace, Menlo, monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        for (let y = 4; y < off.height - 2; y += step) {
          for (let x = 4; x < off.width - 2; x += step) {
            const idx = (y * off.width + x) * 4 + 3;
            const isLetter = imgData[idx] > 110;
            const wave = Math.sin(x * 0.03 + y * 0.05 - tick);

            if (isLetter) {
              ctx.fillStyle = wave > 0.35 ? '#F26B1D' : '#16A34A';
              const ch = glyphs[Math.floor(x / step + y / step + tick * 2) % glyphs.length];
              ctx.fillText(ch, x, y);
            } else {
              ctx.fillStyle = 'rgba(180, 180, 174, 0.42)';
              ctx.fillText('·', x, y);
            }
          }
        }
        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          animId = requestAnimationFrame(draw);
        }
      };
      draw();
    };

    const raf = requestAnimationFrame(init);
    window.addEventListener('resize', init);
    return () => {
      cancelAnimationFrame(raf);
      if (animId !== null) cancelAnimationFrame(animId);
      window.removeEventListener('resize', init);
    };
  }, []);

  const scrollToDirectory = () => {
    directoryAnchorRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handlePillarAction = (idx: number) => {
    if (idx === 0) scrollToDirectory();
    else if (idx === 1 || idx === 2) onSwitchView('assessment');
    else onOpenSector('VLSI & Semiconductor Design');
  };

  const handleJourneyAction = (stepNum: number) => {
    if (stepNum === 1) scrollToDirectory();
    else if (stepNum === 2) onTogglePassDemo();
    else if (stepNum === 3) onSwitchView('assessment');
    else onOpenSector('VLSI & Semiconductor Design');
  };

  const currentKinetic = KINETIC_STATES[kineticIdx];

  return (
    <>
      {/* HERO SECTION */}
      <section
        className="hero-card"
        style={{
          position: 'relative',
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-light)',
          borderRadius: '20px',
          padding: '36px 40px 0',
          marginBottom: '24px',
          boxShadow: 'var(--shadow-md)',
          overflow: 'hidden',
        }}
      >
        <canvas
          ref={heroWaveRef}
          id="hero-wave-canvas"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />

        <div className="hero-grid">
          <div>
            <div
              className="announcement-pill"
              onClick={() => onSwitchView('assessment')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '5px 12px',
                borderRadius: '999px',
                background: 'var(--accent-soft)',
                border: '1px solid var(--accent-border)',
                fontSize: '11.5px',
                fontWeight: 700,
                color: 'var(--accent)',
                marginBottom: '18px',
                cursor: 'pointer',
              }}
            >
              <span
                className="mono"
                style={{
                  background: 'var(--accent)',
                  color: '#fff',
                  padding: '1px 6px',
                  borderRadius: '999px',
                  fontSize: '10px',
                }}
              >
                LIVE
              </span>
              <span>{totalSectors} SECTORS ACROSS 8 CLUSTERS · ADAPTIVE FIT ENGINE →</span>
            </div>

            <div
              style={{
                width: '48px',
                height: '4px',
                borderRadius: '999px',
                background: 'var(--amber-bar)',
                marginBottom: '16px',
              }}
            />

            <h1
              style={{
                margin: '0 0 12px',
                fontSize: 'clamp(30px, 4.2vw, 48px)',
                fontWeight: 800,
                lineHeight: 1.15,
                letterSpacing: '-0.03em',
                color: 'var(--text-main)',
              }}
            >
              Stop guessing and start{' '}
              <span className={currentKinetic.cls} id="hero-kinetic-word">
                <span id="hero-kinetic-text">{currentKinetic.word}</span>
              </span>
            </h1>

            <p
              style={{
                margin: '0 0 24px',
                fontSize: 'clamp(16px, 1.8vw, 20px)',
                fontWeight: 500,
                color: 'var(--text-sec)',
                lineHeight: 1.45,
              }}
            >
              Know what&apos;s out there before you choose.
            </p>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '12px',
                alignItems: 'center',
              }}
            >
              <button className="btn or" onClick={() => onSwitchView('assessment')}>
                Start 20-Q Fit Check →
              </button>
              <button className="btn dark" onClick={() => onSwitchView('mindmap')}>
                Open Visual Mind Map
              </button>
              <button className="btn" onClick={scrollToDirectory}>
                Browse {totalSectors} Sectors ↓
              </button>
            </div>
          </div>

          {/* 8-CLUSTERS 3D PERSPECTIVE ORBITAL CAROUSEL */}
          <div className="hero-wheel-panel">
            <div
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '2px',
              }}
            >
              <span className="wf-badge mono">3D CLUSTER ORBIT</span>
              <span className="mono" style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                Hover to pause · Click card
              </span>
            </div>

            <div className="orbit-3d-stage">
              <div className="orbit-3d-ring">
                {CLUSTERS.map((c, idx) => {
                  const deg = idx * 45;
                  const cnt = c.subcategories.reduce(
                    (acc, sc) => acc + sc.sectors.length,
                    0
                  );
                  return (
                    <div
                      key={c.id}
                      className="orbit-card-3d"
                      style={{
                        background: `linear-gradient(145deg, ${c.color}, #18181B)`,
                        transform: `rotateY(${deg}deg) translateZ(155px)`,
                      }}
                      onMouseEnter={() => setWheelActiveClusterId(c.id)}
                      onClick={() => onOpenCluster(c.id)}
                    >
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                        }}
                      >
                        <span
                          className="mono"
                          style={{
                            fontSize: '10px',
                            fontWeight: 800,
                            background: 'rgba(255,255,255,0.2)',
                            padding: '2px 6px',
                            borderRadius: '5px',
                          }}
                        >
                          0{idx + 1} · {c.id}
                        </span>
                        <span className="mono" style={{ fontSize: '9.5px', opacity: 0.85 }}>
                          {cnt}
                        </span>
                      </div>
                      <div>
                        <div
                          style={{
                            fontWeight: 800,
                            fontSize: '12px',
                            lineHeight: 1.25,
                            marginBottom: '3px',
                          }}
                        >
                          {c.short}
                        </div>
                        <div style={{ fontSize: '9.5px', opacity: 0.8, lineHeight: 1.25 }}>
                          {c.subcategories[0].name}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div
                className="orbit-center-badge"
                onClick={() => onOpenCluster(wheelActiveClusterId)}
              >
                <span
                  className="mono"
                  id="orbit-hub-cluster"
                  style={{
                    fontSize: '10px',
                    fontWeight: 800,
                    color: activeWheelCluster.color,
                    letterSpacing: '0.05em',
                  }}
                >
                  CLUSTER {activeWheelCluster.id}
                </span>
                <div
                  id="orbit-hub-title"
                  style={{
                    fontWeight: 800,
                    fontSize: '13.5px',
                    lineHeight: 1.25,
                    margin: '3px 0',
                    color: 'var(--text-main)',
                  }}
                >
                  {activeWheelCluster.short}
                </div>
                <div
                  className="mono"
                  id="orbit-hub-count"
                  style={{ fontSize: '10.5px', color: 'var(--text-muted)' }}
                >
                  {activeWheelCount} sectors →
                </div>
              </div>
            </div>

            <div
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '8px',
                paddingTop: '10px',
                borderTop: '1px solid var(--border-light)',
                fontSize: '12px',
              }}
            >
              <span
                id="orbit-footer-text"
                style={{
                  color: 'var(--text-sec)',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                <strong>{activeWheelCluster.id}.</strong> {activeWheelCluster.name}
              </span>
              <button
                className="btn sm"
                style={{ flexShrink: 0 }}
                onClick={() => onOpenCluster(wheelActiveClusterId)}
              >
                Explore →
              </button>
            </div>
          </div>
        </div>

        {/* NO PAID 1:1 MENTORS PANEL */}
        <div className="no-mentor-panel">
          <div>
            <span
              className="wf-badge mono"
              style={{
                background: 'var(--accent-soft)',
                color: 'var(--accent)',
                border: '1px solid var(--accent-border)',
                marginBottom: '8px',
              }}
            >
              UNBIASED BY DESIGN
            </span>
            <h3 className="phil-title" style={{ fontSize: '18px', marginBottom: '6px' }}>
              Why there are no paid 1:1 mentors here
            </h3>
            <p
              style={{
                margin: 0,
                fontSize: '13px',
                color: 'var(--text-sec)',
                lineHeight: 1.55,
              }}
            >
              Every 1:1 mentor carries personal bias toward their own industry and college path.
              Instead of one person&apos;s opinion, CompassMap gives you structured sector data,
              conflict checks, and trade-offs for different paths.
            </p>
          </div>

          <ul className="phil-list">
            <li>
              <span className="phil-check">✓</span>
              <span>
                <strong>Zero single-mentor bias:</strong> Compare all {totalSectors} sectors
                objectively without being sold a coaching batch or commission-backed degree.
              </span>
            </li>
            <li>
              <span className="phil-check">✓</span>
              <span>
                <strong>Honest lifestyle conflict checks:</strong> Explicitly flags when a career
                clashes with your city, schedule, or exam-tolerance limits.
              </span>
            </li>
            <li>
              <span className="phil-check">✓</span>
              <span>
                <strong>Trade-offs side by side:</strong> Compare both Private portfolio tracks and
                Government exams.
              </span>
            </li>
          </ul>
        </div>

        {/* 4-CARD DETAIL POINTS SHOWCASE */}
        <div style={{ position: 'relative', zIndex: 2, marginBottom: '26px' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
              gap: '12px',
              marginBottom: '12px',
            }}
          >
            {DETAIL_PILLARS.map((p, idx) => (
              <div
                key={p.num}
                className="pillar-card"
                onClick={() => setActivePillarIdx(idx)}
                style={{
                  background: activePillarIdx === idx ? '#fff' : 'rgba(255,255,255,0.85)',
                  border: `1.5px solid ${
                    activePillarIdx === idx ? 'var(--accent)' : 'var(--border-light)'
                  }`,
                  borderRadius: '14px',
                  padding: '16px',
                  cursor: 'pointer',
                  transition: 'all 0.16s ease',
                  boxShadow: activePillarIdx === idx ? 'var(--shadow-md)' : 'var(--shadow-sm)',
                }}
              >
                <div className="phil-header">
                  <span
                    className="mono"
                    style={{
                      fontSize: '11px',
                      fontWeight: 700,
                      color: activePillarIdx === idx ? 'var(--accent)' : 'var(--text-muted)',
                    }}
                  >
                    {p.num}
                  </span>
                  <span className="phil-tag">
                    {activePillarIdx === idx ? 'Active' : 'Inspect'}
                  </span>
                </div>
                <div className="phil-title">{p.title}</div>
                <p
                  style={{
                    margin: 0,
                    fontSize: '12.5px',
                    color: 'var(--text-sec)',
                    lineHeight: 1.45,
                  }}
                >
                  {p.desc}
                </p>
              </div>
            ))}
          </div>

          <div
            style={{
              background: 'rgba(255,255,255,0.92)',
              border: '1px solid var(--border-light)',
              borderRadius: '12px',
              padding: '14px 18px',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
            }}
          >
            <div>
              <span
                className="mono"
                style={{ fontSize: '10.5px', fontWeight: 700, color: 'var(--accent)' }}
              >
                {activePillar.badge}
              </span>
              <div style={{ fontWeight: 700, fontSize: '14.5px', margin: '2px 0' }}>
                {activePillar.headline}
              </div>
              <div style={{ fontSize: '12.5px', color: 'var(--text-sec)' }}>
                {activePillar.detail}
              </div>
            </div>
            <button
              className="btn sm dark"
              onClick={() => handlePillarAction(activePillarIdx)}
            >
              {activePillar.ctaLabel}
            </button>
          </div>
        </div>

        {/* PAUSE-ON-HOVER MARQUEE STRIP */}
        <div className="hero-marquee-strip">
          <div className="marquee-track">
            {[...MARQUEE_GEMS, ...MARQUEE_GEMS].map((m, i) => (
              <button
                key={`${m.sector}-${i}`}
                className={`marquee-pill ${m.gem ? 'hidden-gem' : ''}`}
                onClick={() => onOpenSector(m.sector)}
              >
                <span
                  className="tag-dot"
                  style={{ background: m.gem ? '#0D9488' : 'var(--accent)' }}
                />
                <span>{m.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SCROLL-SCRUBBED EDITORIAL MANIFESTO BAND */}
      <section ref={scrubBandRef} className="editorial-scrub-band" id="editorial-scrub-band">
        <div
          className="mono"
          style={{
            fontSize: '11px',
            fontWeight: 700,
            color: 'var(--accent)',
            letterSpacing: '0.06em',
            marginBottom: '12px',
          }}
        >
          BUILT FOR CLARITY, NOT GUESSWORK
        </div>
        <p className="editorial-scrub-text" id="editorial-scrub-text">
          {tokenizedEditorial.map((tok, i) => {
            if (!tok.isWord) return <span key={i}>{tok.tok}</span>;
            const litClass =
              tok.wIdx <= litCount ? (tok.italic ? 'lit-accent' : 'lit') : '';
            return (
              <span
                key={i}
                className={`scrub-word ${tok.italic ? 'serif-italic' : ''} ${litClass}`.trim()}
              >
                {tok.tok}
              </span>
            );
          })}
        </p>
      </section>

      {/* 3-CARD KINETIC FEATURE SHOWCASE */}
      <section className="kinetic-showcase-grid">
        <article className="k-feature-card">
          <div>
            <span className="wf-badge mono" style={{ marginBottom: '8px' }}>
              01 · STRUCTURED DATA
            </span>
            <h3 style={{ margin: '0 0 6px', fontSize: '16px', fontWeight: 800 }}>
              Structured data, not guesswork
            </h3>
            <p style={{ margin: 0, fontSize: '12.5px', color: 'var(--text-sec)' }}>
              Every sector includes sub-fields, exam guidance, and workspace constraints.
            </p>
          </div>
          <div
            className="k-feature-visual"
            style={{
              padding: '12px',
              flexDirection: 'column',
              alignItems: 'stretch',
              justifyContent: 'space-between',
              background: '#fff',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderBottom: '1px solid var(--border-light)',
                paddingBottom: '6px',
              }}
            >
              <span className="mono" style={{ fontSize: '10.5px', fontWeight: 700 }}>
                CLUSTER E · INVESTING &amp; TRADING
              </span>
              <span
                className="mono"
                style={{
                  fontSize: '10px',
                  color: 'var(--green-text)',
                  background: 'var(--green-bg)',
                  padding: '1px 6px',
                  borderRadius: '4px',
                }}
              >
                EXAMPLE
              </span>
            </div>
            <div
              style={{
                fontSize: '11.5px',
                display: 'flex',
                flexDirection: 'column',
                gap: '5px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '4px 8px',
                  background: 'var(--bg-subtle)',
                  borderRadius: '6px',
                }}
              >
                <span>Equity &amp; Value Investing</span>
                <span className="mono" style={{ color: 'var(--accent)' }}>
                  NISM XV
                </span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '4px 8px',
                  background: 'var(--bg-subtle)',
                  borderRadius: '6px',
                }}
              >
                <span>Forex Trading</span>
                <span className="mono" style={{ color: 'var(--accent)' }}>
                  NISM I
                </span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '4px 8px',
                  background: 'var(--bg-subtle)',
                  borderRadius: '6px',
                }}
              >
                <span>VLSI &amp; Semiconductor Design</span>
                <span className="mono" style={{ color: 'var(--accent)' }}>
                  GATE EC
                </span>
              </div>
            </div>
          </div>
        </article>

        <article className="k-feature-card">
          <div>
            <span className="wf-badge mono" style={{ marginBottom: '8px' }}>
              02 · 360° PERSPECTIVE
            </span>
            <h3 style={{ margin: '0 0 6px', fontSize: '16px', fontWeight: 800 }}>
              Explore in three dimensions
            </h3>
            <p style={{ margin: 0, fontSize: '12.5px', color: 'var(--text-sec)' }}>
              Wrap your interests around 8 clusters—discover hidden-in-plain-sight domains before
              locking a degree.
            </p>
          </div>
          <div className="k-feature-visual" style={{ background: '#141413' }}>
            <canvas
              ref={sphereCanvasRef}
              id="kinetic-sphere-canvas"
              style={{ width: '100%', height: '100%', display: 'block' }}
            />
          </div>
        </article>

        <article className="k-feature-card">
          <div>
            <span className="wf-badge mono" style={{ marginBottom: '8px' }}>
              03 · INTERACTIVE DISCOVERY
            </span>
            <h3 style={{ margin: '0 0 6px', fontSize: '16px', fontWeight: 800 }}>
              Hidden-in-plain-sight sectors
            </h3>
            <p style={{ margin: 0, fontSize: '12.5px', color: 'var(--text-sec)' }}>
              Click inside the tray to toss high-fit specialized disciplines you rarely hear about
              in school.
            </p>
          </div>
          <div className="k-feature-visual" style={{ background: '#FAF9F5' }}>
            <div
              ref={pillArenaRef}
              className="pill-drop-arena"
              id="pill-drop-arena"
              title="Click to shake & toss sector pills"
            >
              {[
                { label: 'VLSI Design', bg: '#E0F2FE', fg: '#0369A1' },
                { label: 'Investing', bg: '#FEF3C7', fg: '#B45309' },
                { label: 'Trading', bg: '#DCFCE7', fg: '#15803D' },
                { label: 'Mechatronics', bg: '#F3E8FF', fg: '#6D28D9' },
                { label: 'Aqua Tech', bg: '#CCFBF1', fg: '#0F766E' },
                { label: 'Actuarial', bg: '#FCE7F3', fg: '#BE185D' },
                { label: 'SpaceTech', bg: '#FFEDD5', fg: '#C2410C' },
              ].map((p, i) => (
                <div
                  key={p.label}
                  className="phys-pill"
                  data-pidx={i}
                  style={{
                    background: p.bg,
                    color: p.fg,
                    border: '1px solid rgba(0,0,0,0.06)',
                  }}
                >
                  {p.label}
                </div>
              ))}
            </div>
          </div>
        </article>
      </section>

      {/* INTERACTIVE 4-STEP USER JOURNEY */}
      <section className="journey-card">
        <div className="journey-header">
          <div>
            <span className="wf-badge mono" style={{ marginBottom: '6px' }}>
              HOW IT WORKS
            </span>
            <h2
              style={{
                margin: 0,
                fontSize: '20px',
                fontWeight: 800,
                letterSpacing: '-0.02em',
              }}
            >
              Explore free. Go deep when you&apos;re ready.
            </h2>
          </div>
          <span className="mono" style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>
            Click any step 1–4 to preview
          </span>
        </div>

        <div className="journey-grid">
          <div className="journey-steps">
            {JOURNEY_STEPS.map((st) => (
              <div
                key={st.num}
                className={`j-step ${journeyStep === st.num ? 'active' : ''}`}
                onClick={() => setJourneyStep(st.num)}
              >
                <div className="j-num mono">{st.num}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '14.5px', marginBottom: '2px' }}>
                    {st.title}
                  </div>
                  <div style={{ fontSize: '12.5px', color: 'var(--text-sec)' }}>{st.sub}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="j-preview-pane">
            <div>
              <span
                className="wf-badge mono"
                style={{
                  background: 'var(--accent-soft)',
                  color: 'var(--accent)',
                  border: '1px solid var(--accent-border)',
                  marginBottom: '10px',
                }}
              >
                {activeJourney.badge}
              </span>
              <h3 style={{ margin: '0 0 8px', fontSize: '18px', fontWeight: 700 }}>
                {activeJourney.previewTitle}
              </h3>
              <p
                style={{
                  margin: '0 0 18px',
                  fontSize: '13.5px',
                  color: 'var(--text-sec)',
                  lineHeight: 1.55,
                }}
              >
                {activeJourney.previewBody}
              </p>
            </div>
            <div>
              <button className="btn or" onClick={() => handleJourneyAction(activeJourney.num)}>
                {activeJourney.ctaText}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 8-CLUSTER / 160-SECTOR DIRECTORY */}
      <section ref={directoryAnchorRef} id="directory-anchor">
        <div className="toolbar">
          <div className="filter-pills">
            <button
              className={`filter-chip ${selectedClusterId === 'all' ? 'active' : ''}`}
              onClick={() => onSetClusterFilter('all')}
            >
              All 8 Clusters
            </button>
            {CLUSTERS.map((c) => (
              <button
                key={c.id}
                className={`filter-chip ${selectedClusterId === c.id ? 'active' : ''}`}
                onClick={() => onSetClusterFilter(c.id)}
              >
                {c.id}. {c.short}
              </button>
            ))}
          </div>

          <div className="filter-pills">
            <button
              className={`filter-chip ${filterType === 'all' ? 'active' : ''}`}
              onClick={() => onSetTypeFilter('all')}
            >
              All ({totalSectors})
            </button>
            <button
              className={`filter-chip ${filterType === 'core' ? 'active' : ''}`}
              onClick={() => onSetTypeFilter('core')}
            >
              ● Core ({coreCount})
            </button>
            <button
              className={`filter-chip ${filterType === 'niche' ? 'active' : ''}`}
              onClick={() => onSetTypeFilter('niche')}
            >
              ◌ Niche &amp; Hidden-Fit ({nicheCount})
            </button>
          </div>
        </div>

        {filteredClusters.length === 0 ? (
          <div className="assess-card" style={{ margin: '24px auto', textAlign: 'center' }}>
            <h3 style={{ margin: '0 0 8px' }}>No matching sectors found</h3>
            <p className="sub-txt">
              Try clearing your search query or switching back to All 8 Clusters.
            </p>
            <button className="btn dark" onClick={onClearAllFilters}>
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="cluster-grid">
            {filteredClusters.map((c) => {
              const cTotal = c.subcategories.reduce((acc, sc) => acc + sc.sectors.length, 0);
              return (
                <article key={c.id} className="cluster-card">
                  <div className="cluster-head">
                    <div className="cluster-letter mono" style={{ background: c.color }}>
                      {c.id}
                    </div>
                    <div className="cluster-title-wrap">
                      <h3 className="cluster-name">{c.name}</h3>
                      <div className="mono" style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                        {c.subcategories.length} Sub-Categories · {cTotal} Sectors
                      </div>
                    </div>
                    <button className="btn sm" onClick={() => onOpenCluster(c.id)}>
                      Open →
                    </button>
                  </div>
                  <p className="cluster-desc">{c.desc}</p>

                  {c.subcategories.map((sc) => (
                    <div key={sc.name} className="subcat-block">
                      <div className="subcat-title">
                        <span>{sc.name}</span>
                        <span className="mono" style={{ fontSize: '10px', color: 'var(--text-muted)' }}>
                          {sc.sectors.length}
                        </span>
                      </div>
                      <div className="sector-tags">
                        {sc.sectors.map((s) => (
                          <button
                            key={s.name}
                            className={`sector-tag ${s.type === 'niche' ? 'niche' : ''}`}
                            onClick={() => onOpenSector(s.name)}
                          >
                            <span className="tag-dot" />
                            <span>{s.name}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* BEFORE YOU ASK FAQ ACCORDION */}
      <section className="faq-section">
        <div>
          <span className="wf-badge mono" style={{ marginBottom: '8px' }}>
            CLARITY &amp; TRANSPARENCY
          </span>
          <h2
            style={{
              margin: '0 0 10px',
              fontSize: '26px',
              fontWeight: 800,
              letterSpacing: '-0.025em',
            }}
          >
            Before you <span className="serif-italic">ask</span>
          </h2>
          <p
            style={{
              margin: '0 0 18px',
              fontSize: '13.5px',
              color: 'var(--text-sec)',
              lineHeight: 1.55,
            }}
          >
            How CompassMap differs from coaching institutes, generic career portals, and sycophantic
            AI chatbots.
          </p>
          <button className="btn sm dark" onClick={() => onSwitchView('ai')}>
            Ask Doubt-Solver AI →
          </button>
        </div>

        <div className="faq-list">
          {FAQ_ITEMS.map((item, idx) => (
            <div key={item.q} className={`faq-item ${openFaqIdx === idx ? 'open' : ''}`}>
              <button
                className="faq-q"
                onClick={() => setOpenFaqIdx(openFaqIdx === idx ? -1 : idx)}
              >
                <span>{item.q}</span>
                <span className="faq-plus">+</span>
              </button>
              <div className="faq-a">{item.a}</div>
            </div>
          ))}
        </div>
      </section>

      {/* KINETIC DOT-MATRIX WORDMARK FOOTER */}
      <footer className="matrix-footer">
        <div className="matrix-footer-top">
          <span>
            <strong>CompassMap</strong> — See the whole map of careers. Then choose your own path.
          </span>
          <span className="mono">8 Clusters · 23 Sub-Categories · {totalSectors} Sectors</span>
        </div>
        <div className="matrix-canvas-wrap">
          <canvas ref={matrixCanvasRef} id="matrix-wordmark-canvas" />
        </div>
      </footer>
    </>
  );
}
