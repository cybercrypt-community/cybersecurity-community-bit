import { Instagram, Link2, Mail } from 'lucide-react';
import { communityData } from '../data/community';
import { sanitizeExternalUrl } from '../lib/safeUrl';
import type { SocialLink } from '../types/community';

function SocialIcon({ kind }: { kind: SocialLink['kind'] }) {
  switch (kind) {
    case 'instagram':
      return <Instagram className="h-5 w-5 shrink-0" aria-hidden="true" />;
    case 'email':
      return <Mail className="h-5 w-5 shrink-0" aria-hidden="true" />;
    case 'link':
      return <Link2 className="h-5 w-5 shrink-0" aria-hidden="true" />;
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
                if (item.isPlaceholder || !item.href) {
                  return (
                    <span
                      key={item.id}
                      className="inline-flex min-h-[48px] items-center gap-2.5 rounded-[8px] border border-dashed border-[#8B98B0] bg-white/70 px-4 py-2.5 font-mono text-[0.88rem] text-[#44565B]"
                      aria-label={`Editable placeholder: ${item.label}`}
                    >
                      <SocialIcon kind={item.kind} />
                      <span>{item.label}</span>
                    </span>
                  );
                }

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
