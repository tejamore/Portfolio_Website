import { useCallback, useEffect, useState } from 'react';
import { ScrollTrigger } from './lib/gsap';
import {
  DiscoveryChatProvider,
  useDiscoveryChat,
} from './lib/discoveryChatContext';
import { ProposalHeader, type SiteRoute } from './components/ProposalHeader';
import { CuteWhatsAppBot } from './components/CuteWhatsAppBot';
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
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] clean-arch-grid">
      <ProposalHeader
        activeRoute={activeRoute}
        scrollProgress={scrollProgress}
        onNavigate={navigate}
        onJumpToBooking={handleBookDiscovery}
      />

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

      <CuteWhatsAppBot />

      <footer className="border-t border-slate-200 bg-white pt-8 pb-24 sm:pb-12">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <span className="font-display text-sm font-bold text-[#0F172A]">
            Nhurdel
          </span>
          <nav
            aria-label="Footer pages"
            className="flex flex-wrap items-center gap-5 text-xs font-medium text-slate-600"
          >
            {(
              [
                { id: 'home', label: 'Architecture' },
                { id: 'erp-wrapper', label: 'ERP Wrapper' },
                { id: 'excel-automation', label: 'Excel & Mail' },
                { id: 'chatbot', label: 'Alerts & Bot' },
                { id: 'web-cloud', label: 'Web & Cloud' },
                { id: 'custom-automation', label: 'Custom ETL' },
              ] as const
            ).map((item) => (
              <a
                key={item.id}
                href={routeToHash(item.id)}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(item.id);
                }}
                className={`transition-colors hover:text-[#0F172A] ${
                  activeRoute === item.id ? 'font-semibold text-[#2563EB]' : ''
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
