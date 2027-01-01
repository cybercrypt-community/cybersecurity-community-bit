import { useEffect, useRef, useState } from 'react';
import { communityData } from '../data/community';
import { useInViewOnce, usePrefersReducedMotion } from '../hooks/useMotion';
import type { ActivityIconKey } from '../types/community';

function ActivityIcon({ icon }: { icon: ActivityIconKey }) {
  switch (icon) {
    case 'quiz':
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7 ccc-draw" fill="none" stroke="#E6CD80" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path pathLength="1" d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z" />
          <path pathLength="1" d="M9.5 9.5a2.5 2.5 0 0 1 4.9.7c0 1.8-2.4 2-2.4 3.8" />
          <path pathLength="1" d="M12 17.1v.1" />
        </svg>
      );
    case 'session':
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7 ccc-draw" fill="none" stroke="#E6CD80" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect pathLength="1" x="3" y="4" width="18" height="12" rx="1.5" />
          <path pathLength="1" d="M8 20l4-4 4 4" />
          <path pathLength="1" d="M7 9h6M7 12h10" />
        </svg>
      );
    case 'workshop':
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7 ccc-draw" fill="none" stroke="#E6CD80" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect pathLength="1" x="3" y="5" width="18" height="14" rx="2" />
          <path pathLength="1" d="M7 10l3 2.5L7 15" />
          <path pathLength="1" d="M12.5 15H17" />
        </svg>
      );
    case 'ctf':
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7 ccc-draw" fill="none" stroke="#E6CD80" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path pathLength="1" d="M5 21V4" />
          <path pathLength="1" d="M5 4h11l-2.5 4L16 12H5" />
        </svg>
      );
    case 'reels':
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7 ccc-draw" fill="none" stroke="#E6CD80" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect pathLength="1" x="6" y="3" width="12" height="18" rx="2" />
          <path pathLength="1" d="M10.5 9.5l4.5 2.5-4.5 2.5z" />
        </svg>
      );
  }
}

export function ActivitiesSection() {
  const { activities } = communityData;
  const listRef = useRef<HTMLDivElement | null>(null);
  const reduced = usePrefersReducedMotion();
  const [sectionRef, visible] = useInViewOnce<HTMLDivElement>('0px 0px -8% 0px');
  const [railScale, setRailScale] = useState<number>(reduced ? 1 : 0);

  useEffect(() => {
    if (reduced) {
      setRailScale(1);
      return;
    }

    const updateRail = () => {
      const node = listRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const progress = Math.max(
        0,
        Math.min(1, (window.innerHeight * 0.72 - rect.top) / Math.max(1, rect.height))
      );
      setRailScale(progress);
    };

    updateRail();
    window.addEventListener('scroll', updateRail, { passive: true });
    window.addEventListener('resize', updateRail, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateRail);
      window.removeEventListener('resize', updateRail);
    };
  }, [reduced]);

  return (
    <section
      id="activities"
      aria-labelledby="activities-heading"
      className="scroll-mt-20 bg-[#F1F4F8] px-5 py-16 sm:px-8 lg:py-24"
    >
      <div ref={sectionRef} className="mx-auto max-w-[1440px]">
        <div className="max-w-[66ch]">
          <h2
            id="activities-heading"
            className={`m-0 font-bold tracking-[-0.02em] text-[#0E1746] ccc-balance ${
              visible ? 'ccc-rise' : 'ccc-wait'
            }`}
            style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.55rem)', lineHeight: 1.15 }}
          >
            {activities.heading}
          </h2>
          <p className="mt-3 mb-0 text-[1.05rem] text-[#44565B]">
            {activities.subtitle}
          </p>
        </div>

        <div ref={listRef} className="relative mt-10 border-t border-[#C6D0DF]">
          {/* Scroll-progress gold rail */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 left-[23px] w-[3px] origin-top bg-[#B5993F] sm:left-[26px]"
            style={{ transform: `scaleY(${railScale})` }}
          />

          {activities.items.map((item, idx) => (
            <div
              key={item.id}
              className={`grid grid-cols-[48px_minmax(0,1fr)] items-start gap-x-5 gap-y-4 border-b border-[#C6D0DF] py-6 sm:grid-cols-[56px_minmax(0,1fr)] lg:grid-cols-[64px_minmax(0,1.25fr)_minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-x-7 lg:py-7 ${
                visible ? 'ccc-rise' : 'ccc-wait'
              }`}
              style={{ animationDelay: `${Math.min(idx * 70, 320)}ms` }}
            >
              <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#F1F4F8] bg-[#16246B] sm:h-14 sm:w-14">
                <ActivityIcon icon={item.icon} />
              </div>

              <div className="min-w-0">
                <h3 className="m-0 text-[1.22rem] font-bold leading-snug text-[#0E1746]">
                  {item.title}
                </h3>
                <p className="mt-1 mb-0 text-[0.98rem] text-[#44565B]">
                  {item.description}
                </p>
              </div>

              <div className="col-start-2 min-w-0 lg:col-start-auto">
                <div className="text-[0.8rem] font-semibold uppercase tracking-[0.06em] text-[rgb(0,112,122)]">
                  {activities.deliverableLabel}
                </div>
                <p className="mt-1 mb-0 text-[0.98rem] text-[#0E2226]">
                  {item.deliverable}
                </p>
              </div>

              <div className="col-start-2 min-w-0 lg:col-start-auto">
                <div className="text-[0.8rem] font-semibold uppercase tracking-[0.06em] text-[rgb(0,112,122)]">
                  {activities.outcomeLabel}
                </div>
                <p className="mt-1 mb-0 text-[0.98rem] text-[#0E2226]">
                  {item.outcome}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
