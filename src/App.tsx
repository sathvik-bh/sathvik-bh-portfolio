import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Navbar } from './components/navigation/Navbar';
import { HeroSection } from './components/hero/HeroSection';
import { CoreExperience } from './components/experience/CoreExperience';
import { AboutSection } from './components/about/AboutSection';
import { SelectedWorkSection } from './components/projects/SelectedWorkSection';
import { SkillsSection } from './components/skills/SkillsSection';
import { JourneySection } from './components/journey/JourneySection';
import { ContactSection } from './components/contact/ContactSection';
import { FooterSection } from './components/footer/FooterSection';
import { IntroCurtain } from './components/ui/IntroCurtain';
import { CustomCursor } from './components/ui/CustomCursor';
import { NotFoundPage } from './components/ui/NotFoundPage';
import { useTheme } from './hooks/useTheme';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useLowPowerMode } from './hooks/useLowPowerMode';
import { useMousePosition } from './hooks/useMousePosition';
import { useResponsive } from './hooks/useResponsive';
import { startScrollEngine } from './utils/scrollEngine';
import { watchReveals } from './animations/scrollAnimations';
import { bindTypographyReveals } from './animations/typographyReveals';
import { bindSectionDividers } from './animations/sectionTransitions';

const LazyInspectionMode = lazy(() =>
  import('./components/experience/InspectionMode').then((mod) => ({
    default: mod.InspectionMode,
  }))
);

const SECTION_IDS = ['home', 'about', 'work', 'skills', 'journey', 'contact'] as const;

function isKnownPortfolioPath(): boolean {
  if (typeof window === 'undefined') return true;
  const path = window.location.pathname;
  return path === '/' || path === '/index.html';
}

export function App() {
  const { theme, toggleTheme } = useTheme();
  const reducedMotion = useReducedMotion();
  const { lowPowerMode, toggleLowPowerMode } = useLowPowerMode();
  const pointerRef = useMousePosition();
  const { isMobile, isTablet } = useResponsive();
  const [activeSection, setActiveSection] = useState<string>('home');
  const [inspectionOpen, setInspectionOpen] = useState(false);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [, setIntroComplete] = useState(false);
  const mainRef = useRef<HTMLElement>(null);

  const isRootRoute = isKnownPortfolioPath();
  const effectiveReducedMotion = reducedMotion || lowPowerMode;

  // Single unified Lenis + scroll loop
  useEffect(() => {
    if (!isRootRoute) return;
    const stopScroll = startScrollEngine();
    const stopReveals = watchReveals(document);
    return () => {
      stopReveals();
      stopScroll();
    };
  }, [isRootRoute]);

  useEffect(() => {
    if (!isRootRoute) return;
    const stopType = bindTypographyReveals(mainRef.current, effectiveReducedMotion);
    const stopDividers = bindSectionDividers(mainRef.current, effectiveReducedMotion);
    return () => {
      stopType();
      stopDividers();
    };
  }, [isRootRoute, effectiveReducedMotion]);

  // Track active navigation section cleanly without scroll-state thrashing
  useEffect(() => {
    if (!isRootRoute || !('IntersectionObserver' in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-38% 0px -48% 0px', threshold: 0.01 }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });

    return () => {
      io.disconnect();
    };
  }, [isRootRoute]);

  if (!isRootRoute) {
    return <NotFoundPage />;
  }

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[90] focus:rounded-full focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[var(--accent-ink)]"
      >
        Skip to content
      </a>

      <IntroCurtain
        reducedMotion={effectiveReducedMotion}
        onFinish={() => setIntroComplete(true)}
      />

      <CustomCursor reducedMotion={effectiveReducedMotion} />

      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        lowPowerMode={lowPowerMode}
        onToggleLowPower={toggleLowPowerMode}
        activeSection={activeSection}
      />

      <main ref={mainRef} id="main-content">
        <HeroSection
          pointerRef={pointerRef}
          reducedMotion={effectiveReducedMotion}
          lowPowerMode={lowPowerMode}
          isLightTheme={theme === 'light'}
          isMobile={isMobile}
          isTablet={isTablet}
          onOpenInspection={() => setInspectionOpen(true)}
        />

        <CoreExperience
          pointerRef={pointerRef}
          reducedMotion={reducedMotion}
          lowPowerMode={lowPowerMode}
          isLightTheme={theme === 'light'}
          isMobile={isMobile}
          isTablet={isTablet}
          inspectionOpen={inspectionOpen}
          onOpenInspection={() => setInspectionOpen(true)}
        />

        <AboutSection reducedMotion={effectiveReducedMotion} />

        <SelectedWorkSection activeProjectId={activeProjectId} />

        <SkillsSection onSelectProject={(id) => setActiveProjectId(id)} />

        <JourneySection reducedMotion={effectiveReducedMotion} />

        <ContactSection />
      </main>

      <FooterSection />

      {inspectionOpen && (
        <Suspense fallback={null}>
          <LazyInspectionMode
            open={inspectionOpen}
            onClose={() => setInspectionOpen(false)}
            pointerRef={pointerRef}
            reducedMotion={effectiveReducedMotion}
            isLightTheme={theme === 'light'}
            isMobile={isMobile}
            isTablet={isTablet}
          />
        </Suspense>
      )}
    </>
  );
}

export default App;
