import { communityData } from '../data/community';
import { SafeImage } from './SafeImage';

export function Header() {
  const { logos, nav } = communityData;

  return (
    <header className="border-b-[5px] border-[#B5993F] bg-white">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-4 sm:px-8 lg:px-12">
        <a
          href="#top"
          aria-label="Back to top"
          className="inline-flex shrink-0 items-center py-1"
        >
          <SafeImage
            src={logos.bit.src}
            alt={logos.bit.alt}
            fallbackLabel="BIT"
            width={logos.bit.width}
            height={logos.bit.height}
            loading="eager"
            variant="logo"
            className="h-[64px] w-[78px] object-contain sm:h-[76px] sm:w-[94px]"
          />
        </a>

        <nav
          aria-label="Page sections"
          className="order-3 flex w-full flex-wrap items-center justify-between gap-x-2 gap-y-1 border-t border-[#E2E8F0] pt-2 text-[16px] font-semibold text-[#0E2226] sm:order-2 sm:w-auto sm:flex-1 sm:justify-center sm:gap-x-8 sm:border-t-0 sm:pt-0 lg:gap-x-10"
        >
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="ccc-nav-link inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap px-1.5 py-2 text-[#0E2226] no-underline"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="order-2 flex shrink-0 items-center sm:order-3">
          <SafeImage
            src={logos.cyberspace.src}
            alt={logos.cyberspace.alt}
            fallbackLabel="BIT Cyberspace"
            width={logos.cyberspace.width}
            height={logos.cyberspace.height}
            loading="eager"
            variant="logo"
            className="h-[66px] w-[66px] object-contain sm:h-[80px] sm:w-[80px]"
          />
        </div>
      </div>
    </header>
  );
}
