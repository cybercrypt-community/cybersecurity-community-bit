import { communityData } from './data/community';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { CaesarCipherSection } from './components/CaesarCipherSection';
import { ActivitiesSection } from './components/ActivitiesSection';
import { HighlightsSection } from './components/HighlightsSection';
import { ReelsSection } from './components/ReelsSection';
import { WeeklyUpdateSection } from './components/WeeklyUpdateSection';
import { FollowFooterSection } from './components/FollowFooterSection';

export default function App() {
  return (
    <div className="ccc-root">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[6px] focus:bg-[#0E1746] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <CaesarCipherSection />
        <ActivitiesSection />
        {communityData.highlights.visible && <HighlightsSection />}
        <WeeklyUpdateSection />
        <ReelsSection />
      </main>
      <FollowFooterSection />
    </div>
  );
}
