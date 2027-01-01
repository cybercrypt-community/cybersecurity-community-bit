import { useEffect, useRef, useState } from 'react';
import { communityData } from '../data/community';
import { useHexDecodeText, usePrefersReducedMotion } from '../hooks/useMotion';
import { sanitizeExternalUrl } from '../lib/safeUrl';

interface CircuitPath {
  d: string;
  cx: number;
  cy: number;
  color: string;
  opacity: number;
  delay: string;
}

const CIRCUIT_PATHS: CircuitPath[] = [
  { d: 'M410 454V505L445 540V640', cx: 410, cy: 454, color: '#D9BC62', opacity: 0.6, delay: '1.40s' },
  { d: 'M447 420V480L490 523V640', cx: 447, cy: 420, color: '#AEBBEE', opacity: 0.4, delay: '2.13s' },
  { d: 'M368 482V525L400 557V640', cx: 368, cy: 482, color: '#AEBBEE', opacity: 0.4, delay: '2.86s' },
  { d: 'M470 60L520 10H760', cx: 470, cy: 60, color: '#D9BC62', opacity: 0.6, delay: '3.59s' },
  { d: 'M485 120L535 70H760', cx: 485, cy: 120, color: '#AEBBEE', opacity: 0.4, delay: '4.32s' },
  { d: 'M504 190H560L600 150H780', cx: 504, cy: 190, color: '#D9BC62', opacity: 0.6, delay: '1.65s' },
  { d: 'M508 250H600L640 290H780', cx: 508, cy: 250, color: '#AEBBEE', opacity: 0.4, delay: '2.38s' },
  { d: 'M496 320H540L590 370H780', cx: 496, cy: 320, color: '#D9BC62', opacity: 0.6, delay: '3.11s' },
  { d: 'M478 372L530 424V640', cx: 478, cy: 372, color: '#AEBBEE', opacity: 0.4, delay: '3.84s' },
  { d: 'M320 498V540L345 565V640', cx: 320, cy: 498, color: '#AEBBEE', opacity: 0.4, delay: '4.57s' },
  { d: 'M60 418L10 468V640', cx: 60, cy: 418, color: '#D9BC62', opacity: 0.6, delay: '1.90s' },
  { d: 'M95 455V520L70 545V640', cx: 95, cy: 455, color: '#AEBBEE', opacity: 0.4, delay: '2.63s' },
  { d: 'M140 482V640', cx: 140, cy: 482, color: '#D9BC62', opacity: 0.6, delay: '3.36s' },
  { d: 'M30 60L-20 10V-140', cx: 30, cy: 60, color: '#AEBBEE', opacity: 0.4, delay: '4.09s' },
  { d: 'M90 42V-140', cx: 90, cy: 42, color: '#D9BC62', opacity: 0.6, delay: '1.42s' },
];

const ELLIPSE_ANGLES = [0, 15, 30, 45, 60, 75, 90, 105, 120, 135, 150, 165];

export function HeroSection() {
  const { hero } = communityData;
  const [plain, setPlain] = useState(false);
  const decodedTagline = useHexDecodeText(hero.tagline, 1900);
  const reduced = usePrefersReducedMotion();

  const sectionRef = useRef<HTMLElement | null>(null);
  const layer6Ref = useRef<SVGGElement | null>(null);
  const layer12Ref = useRef<SVGGElement | null>(null);
  const layer20Ref = useRef<SVGGElement | null>(null);
  const layer30Ref = useRef<SVGGElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reduced) {
      return;
    }

    const layers: Array<{ el: SVGGElement | null; depth: number }> = [
      { el: layer6Ref.current, depth: 6 },
      { el: layer12Ref.current, depth: 12 },
      { el: layer20Ref.current, depth: 20 },
      { el: layer30Ref.current, depth: 30 },
    ];

    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;
    let rafId = 0;

    const tick = () => {
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      for (const layer of layers) {
        if (layer.el) {
          layer.el.style.transform = `translate(${x * layer.depth}px, ${y * layer.depth}px)`;
        }
      }
      if (Math.abs(tx - x) + Math.abs(ty - y) > 0.002) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') {
        return;
      }
      tx = (event.clientX / window.innerWidth) * 2 - 1;
      ty = Math.max(-1, Math.min(1, event.clientY / 400 - 1));
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const onLeave = () => {
      tx = 0;
      ty = 0;
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    section.addEventListener('pointermove', onMove);
    section.addEventListener('pointerleave', onLeave);
    return () => {
      section.removeEventListener('pointermove', onMove);
      section.removeEventListener('pointerleave', onLeave);
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
      for (const layer of layers) {
        if (layer.el) {
          layer.el.style.transform = '';
        }
      }
    };
  }, [reduced]);

  const primaryHref = sanitizeExternalUrl(hero.primaryCta.href) ?? '#follow';
  const secondaryHref = sanitizeExternalUrl(hero.secondaryCta.href) ?? '#activities';

  return (
    <section
      id="top"
      ref={sectionRef}
      className="ccc-dark-surface relative overflow-hidden text-white"
      style={{
        background: 'linear-gradient(150deg, #0E1746 0%, #16246B 48%, #26389A 100%)',
      }}
    >
      <div className="relative mx-auto flex max-w-[1440px] flex-wrap items-center gap-10 px-5 py-14 sm:px-8 sm:py-16 lg:flex-nowrap lg:gap-14 lg:px-12 lg:py-20">
        <div className="min-w-0 flex-1 basis-[420px]">
          <h1
            className="ccc-wipe ccc-balance m-0 max-w-[680px] font-extrabold tracking-[-0.025em] text-white"
            style={{ fontSize: 'clamp(2.25rem, 4.9vw, 4.25rem)', lineHeight: 1.03 }}
          >
            {hero.title}
          </h1>

          <div className="ccc-grow mt-6 h-[5px] w-[88px] bg-[#D9BC62]" aria-hidden="true" />

          <p
            className="mt-5 min-h-[1.35em] font-semibold tracking-[0.005em] text-white"
            style={{ fontSize: 'clamp(1.35rem, 2.2vw, 1.75rem)', lineHeight: 1.3 }}
          >
            <span>{decodedTagline}</span>
          </p>

          <p
            className="ccc-rise mt-3 max-w-[540px] text-[18px] leading-relaxed text-[#DCE2FA] sm:text-[19px]"
            style={{ animationDelay: '0.45s' }}
          >
            {hero.subtitle}
          </p>

          <div
            className="ccc-rise mt-8 flex flex-wrap gap-3.5"
            style={{ animationDelay: '0.62s' }}
          >
            <a
              href={primaryHref}
              target="_blank"
              rel="noopener noreferrer"
              className="ccc-btn inline-flex min-h-[50px] shrink-0 items-center justify-center whitespace-nowrap bg-[#D9BC62] px-6 py-3 text-[16px] font-bold text-[#0E1746] no-underline hover:bg-[#E5CC79]"
            >
              {hero.primaryCta.label}
            </a>
            <a
              href={secondaryHref}
              className="ccc-btn inline-flex min-h-[50px] shrink-0 items-center justify-center whitespace-nowrap border-2 border-[#AEBBEE] px-6 py-2.5 text-[16px] font-bold text-white no-underline hover:border-white hover:bg-white/10"
            >
              {hero.secondaryCta.label}
            </a>
          </div>

          <p
            className="ccc-rise mt-6 text-[15px] text-[#DCE2FA]"
            style={{ animationDelay: '0.8s' }}
          >
            {hero.hexHint}{' '}
            <span className="font-mono text-[#F0DA94]">
              {plain ? '(Decoded)' : '(Encoded)'}
            </span>
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-[460px] flex-1 basis-[280px] sm:max-w-[500px] lg:flex-none lg:w-[460px] xl:w-[500px]">
          <svg
            aria-hidden="true"
            viewBox="0 0 500 500"
            preserveAspectRatio="xMidYMid meet"
            className="pointer-events-none absolute inset-0 hidden h-full w-full overflow-visible md:block"
            fill="none"
            strokeWidth="2.5"
            strokeLinejoin="round"
            strokeLinecap="round"
          >
            {CIRCUIT_PATHS.map((p, index) => (
              <g key={index}>
                <path
                  className="ccc-draw1"
                  pathLength={1}
                  stroke={p.color}
                  strokeOpacity={p.opacity}
                  d={p.d}
                />
                <circle cx={p.cx} cy={p.cy} r={5} fill={p.color} />
                <path
                  className="ccc-pulse"
                  pathLength={1}
                  stroke="#FFFFFF"
                  strokeWidth={4}
                  strokeDasharray=".1 2"
                  strokeDashoffset=".1"
                  style={{ animationDelay: p.delay }}
                  d={p.d}
                />
              </g>
            ))}
          </svg>

          <svg
            aria-hidden="true"
            viewBox="-300 -300 600 600"
            preserveAspectRatio="xMidYMid meet"
            className="relative block h-auto w-full"
          >
            <defs>
              <path id="ccc-hexring" d="M0 -262A262 262 0 1 1 -0.1 -262" />
            </defs>

            <g ref={layer6Ref}>
              <g className="ccc-spin">
                <circle
                  r={286}
                  fill="none"
                  stroke="#AEBBEE"
                  strokeOpacity={0.45}
                  strokeWidth={1.5}
                />
                <text
                  className="ccc-fade font-mono"
                  fill="#C3CDF5"
                  fontSize={19}
                  fontWeight={500}
                  style={{ opacity: plain ? 0 : 1 }}
                >
                  <textPath href="#ccc-hexring" textLength={1636} lengthAdjust="spacing">
                    {hero.ringHexText}
                  </textPath>
                </text>
                <text
                  className="ccc-fade font-mono"
                  fill="#D9BC62"
                  fontSize={25}
                  fontWeight={600}
                  style={{ opacity: plain ? 1 : 0 }}
                >
                  <textPath href="#ccc-hexring" textLength={1620} lengthAdjust="spacing">
                    {hero.ringPlainText}
                  </textPath>
                </text>
              </g>
            </g>

            <g ref={layer12Ref}>
              <g className="ccc-back" fill="none" stroke="#AEBBEE" strokeOpacity={0.36}>
                {ELLIPSE_ANGLES.map((angle) => (
                  <ellipse
                    key={angle}
                    rx={244}
                    ry={178}
                    transform={`rotate(${angle})`}
                  />
                ))}
              </g>
            </g>

            <g ref={layer20Ref}>
              <circle
                r={172}
                fill="#16246B"
                stroke="#D9BC62"
                strokeOpacity={0.6}
                strokeWidth={2}
              />
              <circle r={161} fill="none" stroke="#AEBBEE" strokeOpacity={0.5} />
              <g className="ccc-sweep">
                <circle
                  r={172}
                  fill="none"
                  stroke="#D9BC62"
                  strokeWidth={7}
                  strokeLinecap="round"
                  strokeDasharray="150 931"
                />
              </g>
            </g>

            <g ref={layer30Ref}>
              <g
                fill="none"
                stroke="#FFFFFF"
                strokeWidth={7}
                strokeLinecap="round"
                strokeLinejoin="round"
                transform="scale(.9)"
              >
                <path
                  className="ccc-draw1"
                  pathLength={1}
                  d="M0 -112L88 -80V-8C88 52 50 92 0 114C-50 92 -88 52 -88 -8V-80Z"
                />
                <g stroke="#D9BC62">
                  <path className="ccc-lock" d="M-22 -12V-30a22 22 0 0 1 44 0V-12" />
                  <rect x={-36} y={-12} width={72} height={56} rx={8} fill="#16246B" />
                  <path d="M0 10V24" />
                </g>
              </g>
            </g>
          </svg>

          <button
            type="button"
            aria-label={
              plain
                ? 'Encode the shield ring back to hexadecimal'
                : 'Decode the hexadecimal shield ring'
            }
            aria-pressed={plain}
            onClick={() => setPlain((prev) => !prev)}
            className="absolute left-[21%] top-[21%] h-[58%] w-[58%] cursor-pointer rounded-full border-0 bg-transparent transition-transform duration-150 active:scale-95"
          />
        </div>
      </div>
    </section>
  );
}
