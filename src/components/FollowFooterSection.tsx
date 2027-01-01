import { ArrowUpRight, Instagram, Mail } from 'lucide-react';
import { communityData } from '../data/community';
import { sanitizeExternalUrl } from '../lib/safeUrl';
import type { SocialLink } from '../types/community';

function SocialIcon({ kind }: { kind: SocialLink['kind'] }) {
  switch (kind) {
    case 'instagram':
      return <Instagram className="h-5 w-5 shrink-0" aria-hidden="true" />;
    case 'email':
      return <Mail className="h-5 w-5 shrink-0" aria-hidden="true" />;
  }
}

export function FollowFooterSection() {
  const { follow, footer } = communityData;

  return (
    <>
      <section
        id="follow"
        aria-labelledby="follow-heading"
        className="scroll-mt-20 border-t-[5px] border-[#B5993F] bg-[#F1F4F8] px-5 py-16 sm:px-8 lg:py-20"
      >
        <div className="mx-auto max-w-[1440px]">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2
                id="follow-heading"
                className="m-0 font-bold tracking-[-0.02em] text-[#0E1746] ccc-balance"
                style={{ fontSize: 'clamp(1.75rem, 3vw, 2.4rem)', lineHeight: 1.15 }}
              >
                {follow.heading}
              </h2>
              <p className="mt-3 mb-0 max-w-[46ch] text-[1.03rem] text-[#44565B]">
                {follow.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 lg:col-span-7 lg:justify-end">
              {follow.links.map((item) => {
                const safeHref = sanitizeExternalUrl(item.href);
                if (!safeHref) return null;
                const isExternal = safeHref.startsWith('https://');

                return (
                  <a
                    key={item.id}
                    href={safeHref}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className={`ccc-btn inline-flex min-h-[48px] items-center gap-2.5 rounded-[8px] px-5 py-2.5 text-[0.98rem] font-semibold no-underline ${
                      item.kind === 'instagram'
                        ? 'bg-[#16246B] text-white hover:bg-[rgb(0,112,122)]'
                        : 'border border-[#C6D0DF] bg-white text-[#0E1746] hover:border-[rgb(0,112,122)] hover:text-[rgb(0,112,122)]'
                    }`}
                  >
                    <SocialIcon kind={item.kind} />
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </div>
          </div>

          <dl className="mt-10 mb-0 grid grid-cols-1 gap-x-12 gap-y-6 border-t border-[#C6D0DF] pt-7 sm:grid-cols-2">
            <div>
              <dt className="text-[1rem] font-bold text-[rgb(0,112,122)]">
                {follow.staffInCharge.label}
              </dt>
              <dd className="m-0 mt-1 text-[1.15rem] font-bold text-[#0E1746]">
                {follow.staffInCharge.name}
              </dd>
              <dd className="m-0">
                <a
                  href={`mailto:${follow.staffInCharge.email}`}
                  className="inline-flex min-h-[44px] items-center text-[1rem] text-[#16246B] underline underline-offset-4 hover:text-[rgb(0,112,122)] [overflow-wrap:anywhere]"
                >
                  {follow.staffInCharge.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[1rem] font-bold text-[rgb(0,112,122)]">{follow.practice.label}</dt>
              <dd className="m-0">
                <a
                  href={follow.practice.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-[1.15rem] font-bold text-[#16246B] underline underline-offset-4 hover:text-[rgb(0,112,122)]"
                >
                  {follow.practice.linkLabel}
                  <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <footer className="bg-[#0E1746] px-5 py-6 text-center text-[#DCE2FA] sm:px-8">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-2 sm:flex-row">
          <p className="m-0 font-semibold tracking-[0.01em] text-[#F0DA94]">
            {footer.tagline}
          </p>
          <p className="m-0 text-[0.9rem] text-[#C9D2F5]">
            {communityData.meta.siteName} · {communityData.meta.shortLocation}
          </p>
        </div>
      </footer>
    </>
  );
}
