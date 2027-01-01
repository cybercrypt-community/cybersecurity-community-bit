import { communityData } from '../data/community';
import { useInViewOnce } from '../hooks/useMotion';
import type { ActivityIconKey } from '../types/community';

function ActivityIcon({ icon }: { icon: ActivityIconKey }) {
  switch (icon) {
    case 'quiz':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 ccc-draw" fill="none" stroke="#E6CD80" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path pathLength="1" d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z" />
          <path pathLength="1" d="M9.5 9.5a2.5 2.5 0 0 1 4.9.7c0 1.8-2.4 2-2.4 3.8" />
          <path pathLength="1" d="M12 17.1v.1" />
        </svg>
      );
    case 'session':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 ccc-draw" fill="none" stroke="#E6CD80" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect pathLength="1" x="3" y="4" width="18" height="12" rx="1.5" />
          <path pathLength="1" d="M8 20l4-4 4 4" />
          <path pathLength="1" d="M7 9h6M7 12h10" />
        </svg>
      );
    case 'workshop':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 ccc-draw" fill="none" stroke="#E6CD80" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect pathLength="1" x="3" y="5" width="18" height="14" rx="2" />
          <path pathLength="1" d="M7 10l3 2.5L7 15" />
          <path pathLength="1" d="M12.5 15H17" />
        </svg>
      );
    case 'ctf':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 ccc-draw" fill="none" stroke="#E6CD80" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path pathLength="1" d="M5 21V4" />
          <path pathLength="1" d="M5 4h11l-2.5 4L16 12H5" />
        </svg>
      );
    case 'reels':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 ccc-draw" fill="none" stroke="#E6CD80" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect pathLength="1" x="6" y="3" width="12" height="18" rx="2" />
          <path pathLength="1" d="M10.5 9.5l4.5 2.5-4.5 2.5z" />
        </svg>
      );
    case 'lab':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 ccc-draw" fill="none" stroke="#E6CD80" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path pathLength="1" d="M9 3h6" />
          <path pathLength="1" d="M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3" />
          <path pathLength="1" d="M7.5 15h9" />
        </svg>
      );
    case 'project':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 ccc-draw" fill="none" stroke="#E6CD80" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path pathLength="1" d="M8 8l-4 4 4 4" />
          <path pathLength="1" d="M16 8l4 4-4 4" />
          <path pathLength="1" d="M13.5 5l-3 14" />
        </svg>
      );
    case 'safety':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 ccc-draw" fill="none" stroke="#E6CD80" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path pathLength="1" d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z" />
          <path pathLength="1" d="M9 12l2 2 4-4" />
        </svg>
      );
  }
}

export function ActivitiesSection() {
  const { activities } = communityData;
  const [sectionRef, visible] = useInViewOnce<HTMLDivElement>('0px 0px -8% 0px');

  return (
    <section
      id="activities"
      aria-labelledby="activities-heading"
      className="scroll-mt-20 bg-[#F1F4F8] px-5 py-14 sm:px-8 lg:py-16"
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

        <ul className="mt-8 mb-0 grid list-none grid-cols-1 gap-x-12 border-t border-[#C6D0DF] p-0 md:grid-cols-2">
          {activities.items.map((item, idx) => (
            <li
              key={item.id}
              className={`flex items-start gap-4 border-b border-[#C6D0DF] py-4 ${
                visible ? 'ccc-rise' : 'ccc-wait'
              }`}
              style={{ animationDelay: `${Math.min(idx * 50, 320)}ms` }}
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#16246B]">
                <ActivityIcon icon={item.icon} />
              </span>
              <div className="min-w-0">
                <h3 className="m-0 text-[1.08rem] font-bold leading-snug text-[#0E1746]">
                  {item.title}
                </h3>
                <p className="mt-0.5 mb-0 text-[0.95rem] leading-normal text-[#44565B]">
                  {item.description}
                </p>
                <dl className="mt-1.5 mb-0 text-[0.9rem] leading-normal text-[#0E2226]">
                  {[
                    [activities.deliverableLabel, item.deliverable],
                    [activities.outcomeLabel, item.outcome],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <dt className="inline font-semibold text-[rgb(0,112,122)]">{label}: </dt>
                      <dd className="m-0 inline">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
