import { ArrowUpRight } from 'lucide-react';
import { communityData } from '../data/community';
import { sanitizeExternalUrl } from '../lib/safeUrl';

export function CuratedPostsSection() {
  const { recentPosts } = communityData;
  const profileUrl = sanitizeExternalUrl(recentPosts.profileUrl) ?? '#follow';

  return (
    <section
      aria-labelledby="recent-posts-heading"
      className="border-t border-[#C6D0DF] bg-white px-5 py-16 sm:px-8 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-[64ch]">
            <h2
              id="recent-posts-heading"
              className="m-0 font-bold tracking-[-0.02em] text-[#0E1746] ccc-balance"
              style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)', lineHeight: 1.18 }}
            >
              {recentPosts.heading}
            </h2>
            <p className="mt-2.5 mb-0 text-[1rem] text-[#44565B]">
              {recentPosts.subtitle}
            </p>
          </div>

          <a
            href={profileUrl}
            target={profileUrl.startsWith('https://') ? '_blank' : undefined}
            rel={profileUrl.startsWith('https://') ? 'noopener noreferrer' : undefined}
            className="inline-flex min-h-[44px] w-fit shrink-0 items-center gap-2 font-semibold text-[rgb(0,112,122)] underline decoration-2 underline-offset-4 transition-colors hover:text-[#0E1746]"
          >
            {recentPosts.profileCtaLabel}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#C6D0DF] pt-8 md:grid-cols-3">
          {recentPosts.items.map((post) => {
            const postHref = sanitizeExternalUrl(post.href) ?? profileUrl;
            const isExternal = postHref.startsWith('https://');
            return (
              <article
                key={post.id}
                className="flex flex-col justify-between border-b border-[#C6D0DF] pb-6 md:border-b-0 md:border-r md:pr-6 md:pb-0 md:last:border-r-0 md:last:pr-0"
              >
                <div>
                  <p className="m-0 font-mono text-[0.78rem] text-[rgb(0,112,122)]">
                    {post.category} · {post.dateLabel}
                  </p>
                  <h3 className="mt-2.5 mb-0 text-[1.12rem] font-bold leading-snug text-[#0E1746]">
                    {post.title}
                  </h3>
                  <p className="mt-2 mb-0 text-[0.96rem] leading-relaxed text-[#44565B]">
                    {post.summary}
                  </p>
                </div>

                <a
                  href={postHref}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  className="mt-4 inline-flex min-h-[44px] w-fit items-center gap-1.5 text-[0.95rem] font-semibold text-[#16246B] transition-colors hover:text-[rgb(0,112,122)]"
                >
                  View on Instagram
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
