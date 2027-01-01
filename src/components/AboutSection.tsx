import { MapPin } from 'lucide-react';
import { communityData } from '../data/community';
import { useInViewOnce } from '../hooks/useMotion';

export function AboutSection() {
  const { about } = communityData;
  const [headingRef, headingVisible] = useInViewOnce<HTMLHeadingElement>();
  const [listRef, listVisible] = useInViewOnce<HTMLDivElement>();

  return (
    <section
      id="about"
      className="mx-auto flex max-w-[1440px] flex-wrap gap-x-16 gap-y-12 px-5 py-16 sm:px-8 lg:px-12 lg:py-20"
    >
      <div className="min-w-0 flex-1 basis-[360px]">
        <h2
          ref={headingRef}
          className={`ccc-wipe ccc-balance m-0 font-bold tracking-[-0.015em] text-[#0E2226] ${
            headingVisible ? '' : 'ccc-wait'
          }`}
          style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.65rem)', lineHeight: 1.08 }}
        >
          {about.heading}
        </h2>
        <p className="mt-5 max-w-[60ch] text-[20px] leading-[1.52] text-[#0E2226] sm:text-[21px]">
          {about.lead}
        </p>
        <p className="mt-4 max-w-[62ch] text-[17px] leading-[1.6] text-[#44565B]">
          {about.body}
        </p>
        <div className="mt-6 flex items-start gap-3">
          <MapPin className="mt-0.5 h-6 w-6 shrink-0 text-[rgb(0,112,122)]" aria-hidden="true" />
          <div>
            <h3 className="m-0 text-[17px] font-bold text-[#0E2226]">{about.venueLabel}</h3>
            <p className="mt-0.5 mb-0 text-[17px] leading-[1.55] text-[#44565B]">{about.venue}</p>
          </div>
        </div>
      </div>

      <div ref={listRef} className="min-w-0 flex-1 basis-[420px]">
        <h3 className="m-0 mb-3.5 text-[22px] font-bold leading-snug text-[rgb(0,112,122)]">
          {about.objectivesHeading}
        </h3>
        <div className="border-b border-[#C6D0DF]">
          {about.objectives.map((item, idx) => (
            <div
              key={item.title}
              className={`ccc-rise border-t border-[#C6D0DF] py-5 ${
                listVisible ? '' : 'ccc-wait'
              }`}
              style={{ animationDelay: `${0.12 * (idx + 1)}s` }}
            >
              <strong className="block text-[20px] font-bold text-[#0E2226]">
                {item.title}
              </strong>
              <p className="mt-1 max-w-[58ch] text-[17px] leading-[1.55] text-[#44565B]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
