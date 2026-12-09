import { useCallback, useEffect, useState } from 'react';
import { ScrollTrigger } from './lib/gsap';
import {
  DiscoveryChatProvider,
  useDiscoveryChat,
} from './lib/discoveryChatContext';
import { ProposalHeader, type SiteRoute } from './components/ProposalHeader';
import { CuteWhatsAppBot } from './components/CuteWhatsAppBot';
import { StudioMotionLayer } from './components/StudioMotionLayer';
import { HomePage } from './pages/HomePage';
import { ErpWrapperPage } from './pages/ErpWrapperPage';
import { ExcelAutomationPage } from './pages/ExcelAutomationPage';
import { ChatbotPage } from './pages/ChatbotPage';
import { WebCloudPage } from './pages/WebCloudPage';
import { CustomAutomationPage } from './pages/CustomAutomationPage';

function parseRouteFromHash(hash: string): SiteRoute {
  const normalized = hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (normalized === 'erp-wrapper') return 'erp-wrapper';
  if (normalized === 'excel-automation') return 'excel-automation';
  if (normalized === 'chatbot') return 'chatbot';
  if (normalized === 'web-cloud') return 'web-cloud';
  if (normalized === 'custom-automation') return 'custom-automation';
  return 'home';
}

function routeToHash(route: SiteRoute): string {
  return route === 'home' ? '#/' : `#/${route}`;
}

function routeToDefaultOffering(route: SiteRoute): string | undefined {
  if (route === 'erp-wrapper') return 'ERP Wrapper · Real Estate';
  if (route === 'excel-automation') return 'Excel & Apps Script Mail';
  if (route === 'chatbot') return 'Operations Chatbot';
  if (route === 'web-cloud') return 'Web Dev & Cloud Hosting';
  if (route === 'custom-automation') return 'Custom Automation';
  return undefined;
}

function AppShell() {
  const [activeRoute, setActiveRoute] = useState<SiteRoute>(() =>
    parseRouteFromHash(window.location.hash)
  );
  const [scrollProgress, setScrollProgress] = useState(0);
  const { openDiscoveryChat } = useDiscoveryChat();

  const navigate = useCallback((nextRoute: SiteRoute) => {
    setActiveRoute(nextRoute);
    const targetHash = routeToHash(nextRoute);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setScrollProgress(0);
  }, []);

  const handleBookDiscovery = useCallback(() => {
    openDiscoveryChat(routeToDefaultOffering(activeRoute));
  }, [activeRoute, openDiscoveryChat]);

  // Sync browser Back/Forward hash navigation + smooth #who / section anchor jumps
  useEffect(() => {
    const scrollToHashSection = (rawHash: string) => {
      const anchor = rawHash.replace(/^#\/?/, '').trim();
      if (!anchor || anchor.includes('/')) return false;
      const target = document.getElementById(anchor);
      if (target) {
        window.requestAnimationFrame(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
        return true;
      }
      return false;
    };

    scrollToHashSection(window.location.hash);

    const onHashChange = () => {
      const next = parseRouteFromHash(window.location.hash);
      setActiveRoute(next);
      if (!scrollToHashSection(window.location.hash)) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setScrollProgress(0);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Refresh GSAP ScrollTrigger positions cleanly whenever the sub-site changes
  useEffect(() => {
    let raf2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    });
    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
    };
  }, [activeRoute]);

  // Track smooth page scroll progress across all sub-sites
  useEffect(() => {
    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const nextProgress =
        docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      setScrollProgress(nextProgress);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [activeRoute]);

  return (
    <div className="min-h-screen bg-[#070C09] text-[#F4F7F5] dark-cinema-grid">
      <StudioMotionLayer />
      <ProposalHeader
        activeRoute={activeRoute}
        scrollProgress={scrollProgress}
        onNavigate={navigate}
        onJumpToBooking={handleBookDiscovery}
      />

      {/* Active Cinema Experience with Smooth Route Transition */}
      <main key={activeRoute} className="animate-route-enter">
        {activeRoute === 'home' && (
          <HomePage showTechnical={false} onNavigate={navigate} />
        )}
        {activeRoute === 'erp-wrapper' && (
          <ErpWrapperPage showTechnical={false} onNavigate={navigate} />
        )}
        {activeRoute === 'excel-automation' && (
          <ExcelAutomationPage showTechnical={false} onNavigate={navigate} />
        )}
        {activeRoute === 'chatbot' && (
          <ChatbotPage showTechnical={false} onNavigate={navigate} />
        )}
        {activeRoute === 'web-cloud' && (
          <WebCloudPage showTechnical={false} onNavigate={navigate} />
        )}
        {activeRoute === 'custom-automation' && (
          <CustomAutomationPage showTechnical={false} onNavigate={navigate} />
        )}
      </main>

      {/* Guided Voice Discovery & WhatsApp Chatbot */}
      <CuteWhatsAppBot />

      {/* Minimal Dark Studio Footer */}
      <footer className="border-t border-white/10 bg-[#070C09] pt-8 pb-24 sm:pb-12">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <span className="font-display text-sm font-bold tracking-tight text-white">
            Nhurdel
          </span>
          <nav
            aria-label="Footer pages"
            className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#8FA89B]"
          >
            {(
              [
                { id: 'home', label: 'Overview' },
                { id: 'erp-wrapper', label: 'ERP Wrapper' },
                { id: 'excel-automation', label: 'Excel Mail' },
                { id: 'chatbot', label: 'Chatbot' },
                { id: 'web-cloud', label: 'Web & Cloud' },
                { id: 'custom-automation', label: 'Custom' },
              ] as const
            ).map((item) => (
              <a
                key={item.id}
                href={routeToHash(item.id)}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(item.id);
                }}
                className={`transition-colors hover:text-white ${
                  activeRoute === item.id ? 'font-semibold text-[#6EE7B7]' : ''
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <DiscoveryChatProvider>
      <AppShell />
    </DiscoveryChatProvider>
  );
}
