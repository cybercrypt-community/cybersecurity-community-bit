import { ArrowUpRight, Play } from 'lucide-react';
import { communityData } from '../data/community';
import { useInstagramFeed } from '../hooks/useInstagramFeed';
import { useInViewOnce } from '../hooks/useMotion';
import { formatPostDate } from '../lib/formatDate';
import { sanitizeExternalUrl } from '../lib/safeUrl';
import type { InstagramPost, ReelKey } from '../types/community';
import { SafeImage } from './SafeImage';

function ReelGraphic({ id }: { id: ReelKey }) {
  if (id === 'linux') {
    const folders = [
      { label: 'home', x: 58, delay: 0.3 },
      { label: 'etc', x: 108, delay: 0.45 },
      { label: 'bin', x: 158, delay: 0.6 },
      { label: 'var', x: 208, delay: 0.75 },
      { label: 'usr', x: 83, delay: 0.9 },
      { label: 'tmp', x: 133, delay: 1.05 },
      { label: 'dev', x: 183, delay: 1.2 },
    ];
    return (
      <svg viewBox="0 0 266 150" className="mt-5 h-auto w-full" aria-hidden="true">
        <g className="ccc-draw" stroke="#1F5FE0" strokeWidth="2.2" fill="none" strokeLinecap="round">
          <path pathLength="1" d="M133 34v22" />
          <path pathLength="1" d="M58 56h150" />
          <path pathLength="1" d="M58 56v14M108 56v14M158 56v14M208 56v14" />
          <path pathLength="1" d="M83 56v52M133 56v52M183 56v52" />
        </g>

        {/* Animated signal pulse */}
        <path
          d="M133 34v22H58v14"
          pathLength="1"
          fill="none"
          stroke="#D9BC62"
          strokeWidth="3"
          strokeDasharray="0.14 1"
          className="ccc-pulse"
        />

        {/* Root node */}
        <g className="ccc-pop" style={{ transformOrigin: '133px 22px' }}>
          <rect x="115" y="10" width="36" height="24" rx="5" fill="#16246B" />
          <text
            x="133"
            y="27"
            textAnchor="middle"
            fill="#F0DA94"
            fontSize="14"
            fontWeight="700"
            style={{ fontFamily: 'IBM Plex Mono, monospace' }}
          >
            /
          </text>
        </g>

        {/* Folder nodes */}
        {folders.map((folder, idx) => {
          const y = idx < 4 ? 70 : 108;
          return (
            <g
              key={folder.label}
              className="ccc-pop"
              style={{
                animationDelay: `${folder.delay}s`,
                transformOrigin: `${folder.x}px ${y + 12}px`,
              }}
            >
              <rect
                x={folder.x - 21}
                y={y}
                width="42"
                height="24"
                rx="4"
                fill="#FFFFFF"
                stroke="#1F5FE0"
                strokeWidth="1.7"
              />
              <text
                x={folder.x}
                y={y + 16}
                textAnchor="middle"
                fill="#0E1746"
                fontSize="10.5"
                fontWeight="600"
                style={{ fontFamily: 'IBM Plex Mono, monospace' }}
              >
                {folder.label}
              </text>
            </g>
          );
        })}
      </svg>
    );
  }

  if (id === 'ports') {
    const ports = [
      { num: '22', x: 16, delay: '0s' },
      { num: '53', x: 66, delay: '0.45s' },
      { num: '80', x: 116, delay: '0.9s' },
      { num: '443', x: 166, delay: '1.35s' },
      { num: '3306', x: 216, delay: '1.8s' },
    ];
    return (
      <svg viewBox="0 0 266 150" className="mt-5 h-auto w-full" aria-hidden="true">
        <line x1="8" y1="126" x2="258" y2="126" stroke="#C6D0DF" strokeWidth="2" />
        {ports.map((port) => (
          <g key={port.num}>
            <rect
              x={port.x}
              y="40"
              width="38"
              height="86"
              rx="4"
              fill="#E6EEFD"
              stroke="#16246B"
              strokeWidth="2"
              className="ccc-port"
              style={{ animationDelay: port.delay }}
            />
            <circle cx={port.x + 30} cy="86" r="2.6" fill="#D9BC62" />
            <text
              x={port.x + 19}
              y="32"
              textAnchor="middle"
              fill="#0E1746"
              fontSize="11"
              fontWeight="700"
              style={{ fontFamily: 'IBM Plex Mono, monospace' }}
            >
              {port.num}
            </text>
          </g>
        ))}
        {/* Scanner sweep line */}
        <line
          x1="18"
          y1="14"
          x2="18"
          y2="136"
          stroke="rgb(0, 112, 122)"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.78"
          className="ccc-scan"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 266 150" className="mt-5 h-auto w-full" aria-hidden="true">
      {/* Browser address bar */}
      <rect
        x="10"
        y="40"
        width="246"
        height="40"
        rx="8"
        fill="#FFFFFF"
        stroke="#C6D0DF"
        strokeWidth="2"
      />
      <circle cx="24" cy="60" r="3.5" fill="#B5993F" />
      <text
        x="34"
        y="64"
        fill="#44565B"
        fontSize="9.8"
        style={{ fontFamily: 'IBM Plex Mono, monospace' }}
      >
        mybank.
      </text>
      <text
        x="79"
        y="64"
        fill="#B42318"
        fontSize="9.8"
        fontWeight="700"
        style={{ fontFamily: 'IBM Plex Mono, monospace' }}
      >
        free-gift.example
      </text>
      <text
        x="189"
        y="64"
        fill="#44565B"
        fontSize="9.8"
        style={{ fontFamily: 'IBM Plex Mono, monospace' }}
      >
        /login
      </text>

      {/* Highlight bracket under real domain */}
      <path
        pathLength="1"
        d="M78 86v8h109v-8"
        fill="none"
        stroke="#B42318"
        strokeWidth="2.4"
        strokeLinecap="round"
        className="ccc-draw1"
      />

      {/* Callout text */}
      <text
        x="133"
        y="114"
        textAnchor="middle"
        fill="#B42318"
        fontSize="11.5"
        fontWeight="700"
        className="ccc-pop"
        style={{
          fontFamily: 'Inter, system-ui, sans-serif',
          animationDelay: '0.9s',
          transformOrigin: '133px 110px',
        }}
      >
        the real owner
      </text>

      {/* Scanner vertical beam */}
      <line
        x1="18"
        y1="30"
        x2="18"
        y2="92"
        stroke="#1F5FE0"
        strokeWidth="2"
        opacity="0.6"
        className="ccc-scan"
      />
    </svg>
  );
}

function LiveReelCard({ reel }: { reel: InstagramPost }) {
  return (
    <a
      href={reel.permalink}
      target="_blank"
      rel="noopener noreferrer"
      className="ccc-reel group flex h-full flex-col overflow-hidden rounded-[14px] border border-[#D4DCF0] bg-white text-inherit no-underline"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-[#16246B]">
        <SafeImage
          src={reel.thumbnail}
          alt=""
          fallbackLabel="Watch on Instagram"
          className="h-full w-full object-cover"
        />
        <span
          className="absolute bottom-4 left-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#0E1746] text-[#F0DA94]"
          aria-hidden="true"
        >
          <Play className="h-5 w-5 fill-current" />
        </span>
      </div>
      <div className="flex flex-1 items-start justify-between gap-3 p-5">
        <div className="min-w-0">
          <h3 className="m-0 text-[1.2rem] font-bold leading-snug text-[#0E1746] [overflow-wrap:anywhere]">
            {reel.title}
          </h3>
          <p className="mt-2 mb-0 text-[0.95rem] text-[#44565B]">
            <time dateTime={reel.publishedAt}>
              {formatPostDate(reel.publishedAt)}
            </time>
            <span className="sr-only">, opens Instagram</span>
          </p>
        </div>
        <ArrowUpRight
          className="mt-1 h-5 w-5 shrink-0 text-[rgb(0,112,122)]"
          aria-hidden="true"
        />
      </div>
    </a>
  );
}

export function ReelsSection() {
  const { reels } = communityData;
  const feed = useInstagramFeed('reels');
  const [sectionRef, visible] = useInViewOnce<HTMLDivElement>('0px 0px -8% 0px');

  return (
    <section
      aria-labelledby="reels-heading"
      className="bg-white px-5 py-16 sm:px-8 lg:py-24"
    >
      <div ref={sectionRef} className="mx-auto max-w-[1440px]">
        <div className="max-w-[64ch]">
          <h2
            id="reels-heading"
            className={`m-0 font-bold tracking-[-0.02em] text-[#0E1746] ccc-balance ${
              visible ? 'ccc-rise' : 'ccc-wait'
            }`}
            style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.55rem)', lineHeight: 1.15 }}
          >
            {reels.heading}
          </h2>
          <p className="mt-3 mb-0 text-[1.05rem] text-[#44565B]">
            {reels.subtitle}
          </p>
        </div>

        {feed.status === 'loading' && (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" role="status">
            <span className="sr-only">Loading Reels</span>
            {[0, 1, 2].map((slot) => (
              <div
                key={slot}
                className="aspect-[4/5] rounded-[14px] bg-[#E6EEFD]"
                aria-hidden="true"
              />
            ))}
          </div>
        )}

        {feed.status === 'live' && (
          <ul className="mt-10 mb-0 grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {feed.posts.map((reel) => (
              <li key={reel.id}>
                <LiveReelCard reel={reel} />
              </li>
            ))}
          </ul>
        )}

        {feed.status === 'fallback' && (
          <div
            className="mt-10 grid gap-6"
            style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 270px), 1fr))' }}
          >
            {reels.items.map((reel, idx) => {
              const safeHref = sanitizeExternalUrl(reel.href) ?? '#follow';
              const isExternal = safeHref.startsWith('https://');
              return (
                <a
                  key={reel.id}
                  href={safeHref}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  aria-label={reel.accessibleLabel}
                  className={`ccc-reel ccc-reel-bg group flex flex-col justify-between overflow-hidden rounded-[14px] border border-[#D4DCF0] p-6 text-inherit no-underline ${
                    visible ? 'ccc-rise' : 'ccc-wait'
                  }`}
                  style={{ animationDelay: `${idx * 80}ms` }}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3
                        className="m-0 font-extrabold leading-[1.06] tracking-[-0.025em] text-[#0E1746]"
                        style={{ fontSize: 'clamp(1.55rem, 2.4vw, 1.95rem)' }}
                      >
                        {reel.titleTop}
                        <br />
                        <span className="text-[#1F5FE0]">{reel.titleAccent}</span>
                      </h3>
                      <ArrowUpRight
                        className="mt-1 h-5 w-5 shrink-0 text-[rgb(0,112,122)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>

                    <ReelGraphic id={reel.id} />
                  </div>

                  <div className="mt-5 flex items-center gap-1 rounded-[8px] bg-[#0E1746] px-3.5 py-2.5 font-mono text-[0.82rem] text-[#F0DA94]">
                    <span className="text-[#AEBBEE]" aria-hidden="true">$</span>
                    <span className="overflow-hidden whitespace-nowrap ccc-type">
                      {reel.command}
                    </span>
                    <span
                      className="inline-block h-[14px] w-[7px] bg-[#F0DA94] ccc-blink"
                      aria-hidden="true"
                    />
                  </div>
                </a>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
