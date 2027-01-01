import { ArrowUpRight, Play } from 'lucide-react';
import { communityData } from '../data/community';
import { useInstagramFeed } from '../hooks/useInstagramFeed';
import { formatPostDate } from '../lib/formatDate';
import { SafeImage } from './SafeImage';

const EARLIER_COUNT = 3;

export function WeeklyUpdateSection() {
  const { weeklyUpdate } = communityData;
  const feed = useInstagramFeed('updates');

  // No posts yet, still loading, or the feed is down: show nothing at all.
  if (feed.status !== 'live') return null;

  const [latest, ...rest] = feed.posts;
  const earlier = rest.slice(0, EARLIER_COUNT);

  return (
    <section
      id="weekly-update"
      aria-labelledby="weekly-update-heading"
      className="scroll-mt-20 border-b border-[#C6D0DF] bg-white px-5 py-16 sm:px-8 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div className="max-w-[64ch]">
            <h2
              id="weekly-update-heading"
              className="m-0 font-bold tracking-[-0.02em] text-[#0E1746] ccc-balance"
              style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.55rem)', lineHeight: 1.15 }}
            >
              {weeklyUpdate.heading}
            </h2>
            <p className="mt-3 mb-0 text-[1.05rem] text-[#44565B]">{weeklyUpdate.subtitle}</p>
          </div>
          <a
            href={weeklyUpdate.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] w-fit shrink-0 items-center gap-2 font-semibold text-[rgb(0,112,122)] underline decoration-2 underline-offset-4 hover:text-[#0E1746]"
          >
            {weeklyUpdate.profileCtaLabel}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <a
            href={latest.permalink}
            target="_blank"
            rel="noopener noreferrer"
            className={`group block text-inherit no-underline ${
              earlier.length > 0 ? 'lg:col-span-7' : 'lg:col-span-8'
            }`}
          >
            <div className="relative aspect-[3/2] overflow-hidden rounded-[10px] bg-[#16246B]">
              <SafeImage
                src={latest.thumbnail}
                alt=""
                fallbackLabel="View on Instagram"
                className="h-full w-full object-contain"
              />
              {latest.isVideo && (
                <span
                  className="absolute bottom-4 left-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#0E1746] text-[#F0DA94]"
                  aria-hidden="true"
                >
                  <Play className="h-5 w-5 fill-current" />
                </span>
              )}
            </div>
            <p className="mt-4 mb-0 text-[0.95rem] text-[#44565B]">
              <time dateTime={latest.publishedAt}>{formatPostDate(latest.publishedAt)}</time>
            </p>
            <h3 className="mt-1 mb-0 text-[1.5rem] font-bold leading-snug text-[#0E1746] group-hover:text-[rgb(0,112,122)] [overflow-wrap:anywhere]">
              {latest.title}
              <span className="sr-only">, opens Instagram</span>
            </h3>
            {latest.summary && (
              <p className="mt-2 mb-0 max-w-[62ch] text-[1.02rem] leading-relaxed text-[#44565B]">
                {latest.summary}
              </p>
            )}
          </a>

          {earlier.length > 0 && (
            <div className="lg:col-span-5">
              <h3 className="m-0 text-[1.22rem] font-bold text-[rgb(0,112,122)]">
                {weeklyUpdate.earlierHeading}
              </h3>
              <ul className="mt-4 mb-0 list-none border-t border-[#C6D0DF] p-0">
                {earlier.map((post) => (
                  <li key={post.id} className="border-b border-[#C6D0DF]">
                    <a
                      href={post.permalink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-4 py-4 text-inherit no-underline"
                    >
                      <span className="block h-[84px] w-[84px] shrink-0 overflow-hidden rounded-[8px] bg-[#16246B]">
                        <SafeImage
                          src={post.thumbnail}
                          alt=""
                          fallbackLabel=""
                          className="h-full w-full object-cover"
                        />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[1.08rem] font-bold leading-snug text-[#0E1746] group-hover:text-[rgb(0,112,122)] [overflow-wrap:anywhere]">
                          {post.title}
                        </span>
                        <time
                          dateTime={post.publishedAt}
                          className="mt-1 block text-[0.95rem] text-[#44565B]"
                        >
                          {formatPostDate(post.publishedAt)}
                        </time>
                        <span className="sr-only">Opens Instagram</span>
                      </span>
                      <ArrowUpRight
                        className="h-5 w-5 shrink-0 text-[rgb(0,112,122)]"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
