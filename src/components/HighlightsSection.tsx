import { Award } from 'lucide-react';
import { communityData } from '../data/community';
import { useCountUp, useInViewOnce } from '../hooks/useMotion';
import { SafeImage } from './SafeImage';

const ARC_CIRCUMFERENCE = 2 * Math.PI * 66;
const PLAYER_POSITIONS: ReadonlyArray<{ x: number; y: number }> = [
  { x: 16, y: 12 },
  { x: 46, y: 12 },
  { x: 76, y: 12 },
  { x: 106, y: 12 },
  { x: 136, y: 12 },
  { x: 166, y: 12 },
  { x: 16, y: 50 },
  { x: 46, y: 50 },
  { x: 76, y: 50 },
  { x: 106, y: 50 },
  { x: 136, y: 50 },
];

export function HighlightsSection() {
  const { highlights } = communityData;
  const { featuredQuiz, achievements, photos } = highlights;
  const [sectionRef, visible] = useInViewOnce<HTMLDivElement>('0px 0px -10% 0px');

  const accuracy = useCountUp(featuredQuiz.accuracyPercent, visible, 1250);
  const players = useCountUp(featuredQuiz.dayOnePlayers, visible, 1100);
  const dashOffset = ARC_CIRCUMFERENCE * (1 - accuracy / 100);

  return (
    <section
      id="highlights"
      aria-labelledby="highlights-heading"
      className="ccc-dark-surface scroll-mt-20 px-5 py-16 text-white sm:px-8 lg:py-24"
      style={{
        background: 'linear-gradient(150deg, #0E1746 0%, #16246B 60%, #26389A 100%)',
      }}
    >
      <div ref={sectionRef} className="mx-auto max-w-[1440px]">
        <h2
          id="highlights-heading"
          className={`m-0 font-bold tracking-[-0.02em] text-white ccc-balance ${
            visible ? 'ccc-rise' : 'ccc-wait'
          }`}
          style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.55rem)', lineHeight: 1.15 }}
        >
          {highlights.heading}
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Weekly Quiz 1 highlight */}
          <article className="lg:col-span-5">
            <figure className="m-0">
              <div className="aspect-[3/2] w-full overflow-hidden rounded-[10px] border border-white/15 bg-[#2C3C8F]">
                <SafeImage
                  src={photos.weeklyQuiz.src}
                  alt={photos.weeklyQuiz.alt}
                  fallbackLabel={photos.weeklyQuiz.label}
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-2 font-mono text-[0.78rem] text-[#C9D2F5]">
                {photos.weeklyQuiz.caption}
              </figcaption>
            </figure>

            <h3
              className="mt-6 mb-0 font-bold text-[#F0DA94]"
              style={{ fontSize: 'clamp(1.55rem, 2.6vw, 2rem)', lineHeight: 1.2 }}
            >
              {featuredQuiz.title}
            </h3>
            <p className="mt-1 mb-0 text-[1rem] text-[#DCE2FA]">
              {featuredQuiz.dateRange}
            </p>

            {/* Radial accuracy arc + day 1 player silhouettes */}
            <div className="mt-7 flex flex-wrap items-center gap-8 border-t border-white/20 pt-7">
              <div className="flex flex-col items-start">
                <svg
                  viewBox="0 0 170 170"
                  className="h-[156px] w-[156px] sm:h-[168px] sm:w-[168px]"
                  role="img"
                  aria-label={`${featuredQuiz.accuracyPercent}% average accuracy`}
                >
                  <circle
                    cx="85"
                    cy="85"
                    r="66"
                    fill="none"
                    stroke="rgba(255,255,255,0.16)"
                    strokeWidth="12"
                  />
                  <circle
                    cx="85"
                    cy="85"
                    r="66"
                    fill="none"
                    stroke="#D9BC62"
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeDasharray={ARC_CIRCUMFERENCE}
                    strokeDashoffset={dashOffset}
                    transform="rotate(-90 85 85)"
                    style={{ transition: 'stroke-dashoffset 120ms linear' }}
                  />
                  <text
                    x="85"
                    y="83"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="40"
                    fontWeight="800"
                    className="ccc-tabular"
                    style={{ fontFamily: 'Inter, system-ui, sans-serif' }}
                  >
                    {accuracy}%
                  </text>
                  <text
                    x="85"
                    y="108"
                    textAnchor="middle"
                    fill="#DCE2FA"
                    fontSize="13.5"
                    style={{ fontFamily: 'Inter, system-ui, sans-serif' }}
                  >
                    {featuredQuiz.accuracyLabelLine1}
                  </text>
                  <text
                    x="85"
                    y="125"
                    textAnchor="middle"
                    fill="#DCE2FA"
                    fontSize="13.5"
                    style={{ fontFamily: 'Inter, system-ui, sans-serif' }}
                  >
                    {featuredQuiz.accuracyLabelLine2}
                  </text>
                </svg>
              </div>

              <div className="min-w-[170px] flex-1">
                <svg
                  viewBox="0 0 184 82"
                  className="h-auto w-full max-w-[200px]"
                  aria-hidden="true"
                >
                  {PLAYER_POSITIONS.slice(0, featuredQuiz.dayOnePlayers).map((pos, idx) => (
                    <g
                      key={idx}
                      transform={`translate(${pos.x},${pos.y})`}
                      className={visible ? 'ccc-pop' : 'ccc-wait'}
                      style={{
                        animationDelay: `${idx * 65}ms`,
                        transformOrigin: `${pos.x}px ${pos.y + 14}px`,
                      }}
                    >
                      <circle cx="0" cy="0" r="6" fill="#F0DA94" />
                      <path
                        d="M-9 22a9 9 0 0 1 18 0z"
                        fill="#F0DA94"
                      />
                    </g>
                  ))}
                </svg>
                <div className="mt-2 font-bold leading-none text-white ccc-tabular" style={{ fontSize: '2.5rem' }}>
                  {players}
                </div>
                <div className="mt-1.5 text-[0.98rem] text-[#DCE2FA]">
                  {featuredQuiz.playersLabel}
                </div>
              </div>
            </div>
          </article>

          {/* Right column: 3 editable achievement slots + temporary campus photos */}
          <div className="lg:col-span-7">
            <h3 className="m-0 text-[1.45rem] font-bold text-[#F0DA94]">
              {highlights.achievementsHeading}
            </h3>

            <ul className="mt-5 mb-0 list-none border-t border-white/20 p-0">
              {achievements.map((slot) => (
                <li
                  key={slot.id}
                  className="flex items-start gap-4 border-b border-white/20 py-4"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D9BC62]/60 bg-[#0E1746]/60 text-[#F0DA94]"
                  >
                    <Award className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="font-mono text-[0.96rem] font-semibold tracking-[0.01em] text-white">
                      {slot.title}
                    </div>
                    <div className="mt-0.5 text-[0.9rem] text-[#C9D2F5]">
                      {slot.details}
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            {/* Event & Team photo slots */}
            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[photos.event, photos.team].map((photo) => (
                <figure key={photo.id} className="m-0">
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-[8px] border border-white/15 bg-[#2C3C8F]">
                    <SafeImage
                      src={photo.src}
                      alt={photo.alt}
                      fallbackLabel={photo.label}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="mt-2 font-mono text-[0.76rem] text-[#C9D2F5]">
                    {photo.caption}
                  </figcaption>
                </figure>
              ))}
            </div>

            {/* 4th temporary image slot (shield / extra gallery slot) */}
            <figure className="mt-4 grid grid-cols-1 overflow-hidden rounded-[8px] border border-white/15 bg-[#0E1746]/55 sm:grid-cols-[176px_minmax(0,1fr)]">
              <div className="flex aspect-[4/3] w-full items-center justify-center bg-[#0B1236] p-2 sm:aspect-auto sm:h-[144px]">
                <SafeImage
                  src={photos.extra.src}
                  alt={photos.extra.alt}
                  fallbackLabel={photos.extra.label}
                  className="h-full w-full object-contain"
                />
              </div>
              <figcaption className="flex flex-col justify-center gap-1 p-4">
                <span className="font-mono text-[0.75rem] uppercase tracking-[0.06em] text-[#D9BC62]">
                  {photos.extra.label}
                </span>
                <span className="text-[0.95rem] font-medium text-white">
                  {photos.extra.caption}
                </span>
                <span className="text-[0.84rem] text-[#C9D2F5]">
                  {photos.extra.replaceNote}
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
