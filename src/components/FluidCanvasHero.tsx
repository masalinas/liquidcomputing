import { useEffect, useRef } from 'react';
import type { LabPhase } from '../lib/catalog-core';

interface FluidCanvasHeroProps {
  phaseCounts: Record<LabPhase, number>;
  activePhase: LabPhase | 'all';
  onSelectPhase: (phase: LabPhase) => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  seed: number;
  zone: 0 | 1 | 2;
}

const PHASE_CARDS: Array<{
  phase: LabPhase;
  label: string;
  category: string;
  symbol: string;
  desc: string;
  href: string;
}> = [
  {
    phase: 'vapor',
    label: 'Vapor',
    category: 'Ideas',
    symbol: 'o',
    desc: 'Architecture sparks, RFCs & hypotheses',
    href: '/ideas',
  },
  {
    phase: 'liquid',
    label: 'Liquid',
    category: 'PoCs',
    symbol: '~',
    desc: 'Working prototypes & GitHub deep-dives',
    href: '/pocs',
  },
  {
    phase: 'solid',
    label: 'Solid',
    category: 'Products',
    symbol: '#',
    desc: 'Hardened packages & reusable tools',
    href: '/products',
  },
];

export default function FluidCanvasHero({
  phaseCounts,
  activePhase,
  onSelectPhase,
}: FluidCanvasHeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;
    let isVisible = true;
    let rafId = 0;
    let width = 0;
    let height = 0;
    let pointerX = -999;
    let pointerY = -999;

    const particles: Particle[] = [];

    const initParticles = (w: number, h: number) => {
      particles.length = 0;
      const count = Math.min(84, Math.max(48, Math.floor(w / 16)));
      for (let i = 0; i < count; i++) {
        const ratio = i / count;
        const zone: 0 | 1 | 2 = ratio < 0.34 ? 0 : ratio < 0.68 ? 1 : 2;
        const zoneStart = (zone / 3) * w;
        const zoneWidth = w / 3;
        particles.push({
          x: zoneStart + Math.random() * zoneWidth,
          y: Math.random() * h,
          vx: zone === 0 ? (Math.random() - 0.5) * 0.35 : zone === 1 ? 0.45 + Math.random() * 0.45 : 0,
          vy: zone === 0 ? -0.25 - Math.random() * 0.3 : zone === 1 ? (Math.random() - 0.5) * 0.25 : 0,
          radius: zone === 0 ? 1.8 + Math.random() * 2.2 : zone === 1 ? 2 + Math.random() * 2.4 : 2.2,
          seed: Math.random() * Math.PI * 2,
          zone,
        });
      }
    };

    const resize = () => {
      const rect = section.getBoundingClientRect();
      width = Math.max(320, Math.floor(rect.width));
      height = Math.max(360, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles(width, height);
      drawFrame(0);
    };

    const getPalette = () => {
      const isLight = document.documentElement.classList.contains('light');
      return isLight
        ? {
            vapor: 'rgba(2, 132, 199, 0.34)',
            vaporGlow: 'rgba(2, 132, 199, 0.08)',
            liquid: 'rgba(8, 145, 178, 0.32)',
            liquidWave: 'rgba(37, 99, 235, 0.16)',
            solid: 'rgba(5, 150, 105, 0.32)',
            solidGrid: 'rgba(5, 150, 105, 0.14)',
          }
        : {
            vapor: 'rgba(56, 189, 248, 0.55)',
            vaporGlow: 'rgba(56, 189, 248, 0.12)',
            liquid: 'rgba(34, 211, 238, 0.52)',
            liquidWave: 'rgba(59, 130, 246, 0.24)',
            solid: 'rgba(52, 211, 153, 0.55)',
            solidGrid: 'rgba(52, 211, 153, 0.16)',
          };
    };

    const drawFrame = (timeMs: number) => {
      const t = timeMs * 0.001;
      const palette = getPalette();
      ctx.clearRect(0, 0, width, height);

      // 1. Center flowing liquid wave ribbons spanning Vapor -> Liquid -> Solid
      for (let wIdx = 0; wIdx < 3; wIdx++) {
        ctx.beginPath();
        const baseY = height * (0.34 + wIdx * 0.16);
        const amp = 14 + wIdx * 6;
        for (let x = 0; x <= width; x += 24) {
          const progress = x / width;
          // Damping as flow solidifies on the right
          const zoneDamp = progress > 0.72 ? Math.max(0.25, 1 - (progress - 0.72) * 2.5) : 1;
          const y =
            baseY +
            Math.sin(progress * Math.PI * 3.2 - t * (0.9 + wIdx * 0.2) + wIdx) * amp * zoneDamp;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = wIdx === 1 ? palette.liquid : palette.liquidWave;
        ctx.lineWidth = wIdx === 1 ? 1.8 : 1.1;
        ctx.stroke();
      }

      // 2. Right zone crystalline lattice (Solid)
      const latticeStartX = width * 0.72;
      const step = 46;
      ctx.strokeStyle = palette.solidGrid;
      ctx.lineWidth = 1;
      for (let x = latticeStartX; x < width - 16; x += step) {
        for (let y = 36; y < height - 24; y += step) {
          const pulse = reducedMotion ? 1 : 0.72 + 0.28 * Math.sin(t * 1.4 + x * 0.02 + y * 0.02);
          ctx.beginPath();
          ctx.rect(x - 3, y - 3, 6, 6);
          ctx.stroke();
          ctx.fillStyle = palette.solid;
          ctx.globalAlpha = pulse * 0.55;
          ctx.fillRect(x - 1.5, y - 1.5, 3, 3);
          ctx.globalAlpha = 1;
        }
      }

      // 3. Particles per phase zone
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!reducedMotion) {
          if (p.zone === 0) {
            p.x += p.vx + Math.sin(t + p.seed) * 0.18;
            p.y += p.vy;
            if (p.y < -10) p.y = height + 10;
            if (p.x < 0) p.x = width * 0.36;
            if (p.x > width * 0.38) p.x = 0;
          } else if (p.zone === 1) {
            p.x += p.vx;
            p.y += Math.sin(t * 1.5 + p.seed + p.x * 0.01) * 0.45;
            if (pointerX > 0) {
              const dx = p.x - pointerX;
              const dy = p.y - pointerY;
              const dist = Math.hypot(dx, dy);
              if (dist < 110 && dist > 1) {
                p.y += (dy / dist) * 0.55;
              }
            }
            if (p.x > width * 0.74) {
              p.x = width * 0.3;
              p.y = Math.random() * height;
            }
          }
        }

        if (p.zone === 0) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 3.2, 0, Math.PI * 2);
          ctx.fillStyle = palette.vaporGlow;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = palette.vapor;
          ctx.fill();
        } else if (p.zone === 1) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = palette.liquid;
          ctx.fill();

          // Connect nearby liquid droplets
          for (let j = i + 1; j < particles.length; j++) {
            const q = particles[j];
            if (q.zone !== 1) continue;
            const d = Math.hypot(p.x - q.x, p.y - q.y);
            if (d < 68) {
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(q.x, q.y);
              ctx.strokeStyle = palette.liquidWave;
              ctx.lineWidth = 0.8;
              ctx.stroke();
            }
          }
        }
      }
    };

    const tick = (now: number) => {
      if (!isVisible || reducedMotion) return;
      drawFrame(now);
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      window.cancelAnimationFrame(rafId);
      if (reducedMotion) {
        drawFrame(0);
        return;
      }
      if (isVisible) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) startLoop();
        else window.cancelAnimationFrame(rafId);
      },
      { threshold: 0.05 },
    );
    observer.observe(section);

    const onMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      startLoop();
    };
    motionQuery.addEventListener('change', onMotionChange);

    const onThemeChange = () => drawFrame(performance.now());
    window.addEventListener('lc-theme-change', onThemeChange);
    window.addEventListener('resize', resize);

    const onPointerMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;
    };
    const onPointerLeave = () => {
      pointerX = -999;
      pointerY = -999;
    };
    section.addEventListener('pointermove', onPointerMove);
    section.addEventListener('pointerleave', onPointerLeave);

    resize();
    startLoop();

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      motionQuery.removeEventListener('change', onMotionChange);
      window.removeEventListener('lc-theme-change', onThemeChange);
      window.removeEventListener('resize', resize);
      section.removeEventListener('pointermove', onPointerMove);
      section.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  const handlePhaseClick = (phase: LabPhase) => {
    onSelectPhase(phase);
    const target = document.getElementById('lab-index');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-b"
      style={{
        borderColor: 'var(--lc-border)',
        background:
          'radial-gradient(circle at 20% 20%, var(--lc-vapor-soft), transparent 45%), radial-gradient(circle at 80% 75%, var(--lc-solid-soft), transparent 45%), var(--lc-bg)',
      }}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="mb-8 max-w-3xl">
          <div
            className="mb-4 inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs"
            style={{
              borderColor: 'var(--lc-border-strong)',
              backgroundColor: 'var(--lc-glass)',
              color: 'var(--lc-liquid)',
            }}
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: 'var(--lc-liquid)' }}
            />
            liquidcomputing.io · Open Engineering Lab
          </div>

          <h1
            className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl"
            style={{ color: 'var(--lc-text-strong)' }}
          >
            Ideas, prototypes, docs &amp; tools — organized to flow.
          </h1>

          <p className="mb-6 text-base leading-relaxed sm:text-lg" style={{ color: 'var(--lc-text-muted)' }}>
            An independent technology think tank and engineering lab turning raw hypotheses into
            working proofs of concept, structured documentation, and reusable open-source packages.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#lab-index"
              className="rounded-xl px-5 py-2.5 text-sm font-semibold transition-transform hover:-translate-y-0.5"
              style={{
                background: 'linear-gradient(135deg, var(--lc-liquid), var(--lc-liquid-2))',
                color: '#04111d',
              }}
            >
              Browse Lab Index &darr;
            </a>
            <a
              href="/docs"
              className="rounded-xl border px-5 py-2.5 text-sm font-semibold transition-colors"
              style={{
                borderColor: 'var(--lc-border-strong)',
                backgroundColor: 'var(--lc-glass)',
                color: 'var(--lc-text-strong)',
              }}
            >
              Explore Field Manual Docs
            </a>
            <a
              href="#knowledge-map"
              className="rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors"
              style={{
                borderColor: 'var(--lc-border)',
                backgroundColor: 'var(--lc-glass)',
                color: 'var(--lc-text-muted)',
              }}
            >
              Knowledge Map
            </a>
          </div>
        </div>

        {/* Interactive Vapor -> Liquid -> Solid Phase Strip */}
        <div className="grid gap-3 md:grid-cols-3">
          {PHASE_CARDS.map((card, index) => {
            const selected = activePhase === card.phase;
            return (
              <div
                key={card.phase}
                className="relative flex flex-col justify-between rounded-2xl border p-4 backdrop-blur-md transition-all"
                style={{
                  borderColor: selected ? `var(--lc-${card.phase})` : `var(--lc-${card.phase}-border)`,
                  borderStyle: card.phase === 'vapor' ? 'dashed' : 'solid',
                  backgroundColor: 'var(--lc-glass)',
                }}
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className={`phase-badge phase-badge-${card.phase}`}>
                    <span>({card.symbol})</span>
                    {card.label}: {card.category}
                  </span>
                  <span className="font-mono text-xs" style={{ color: 'var(--lc-text-muted)' }}>
                    {phaseCounts[card.phase]} items
                  </span>
                </div>

                <p className="mb-4 text-xs leading-relaxed" style={{ color: 'var(--lc-text-muted)' }}>
                  {card.desc}
                </p>

                <div className="flex items-center justify-between gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => handlePhaseClick(card.phase)}
                    className="rounded-lg border px-3 py-1.5 font-medium transition-colors cursor-pointer"
                    style={{
                      borderColor: `var(--lc-${card.phase}-border)`,
                      backgroundColor: `var(--lc-${card.phase}-soft)`,
                      color: 'var(--lc-text-strong)',
                    }}
                  >
                    Filter in Index
                  </button>
                  <a
                    href={card.href}
                    className="font-medium hover:underline"
                    style={{ color: `var(--lc-${card.phase})` }}
                  >
                    Open {card.category} &rarr;
                  </a>
                </div>

                {index < 2 && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-2.5 top-1/2 z-10 hidden -translate-y-1/2 rounded-full border px-1.5 py-0.5 font-mono text-[10px] md:inline-block"
                    style={{
                      borderColor: 'var(--lc-border-strong)',
                      backgroundColor: 'var(--lc-bg-elevated)',
                      color: 'var(--lc-text-muted)',
                    }}
                  >
                    &rarr;
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
