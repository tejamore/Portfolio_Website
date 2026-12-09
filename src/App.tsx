import { useCallback, useEffect, useState } from 'react';
import { Code2 } from 'lucide-react';
import { ScrollTrigger } from './lib/gsap';
import { PACKET_STAGES } from './data/proposalScenes';
import {
  DiscoveryChatProvider,
  useDiscoveryChat,
} from './lib/discoveryChatContext';
import { ProposalHeader, type SiteRoute } from './components/ProposalHeader';
import { DataPacketRail } from './components/DataPacketRail';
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
  if (route === 'erp-wrapper') return 'ERP Wrapper · Manufacturing';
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
  const [showTechnical, setShowTechnical] = useState(false);
  const { openDiscoveryChat } = useDiscoveryChat();

  const navigate = useCallback((nextRoute: SiteRoute) => {
    setActiveRoute(nextRoute);
    const targetHash = routeToHash(nextRoute);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
    setScrollProgress(0);
  }, []);

  const handleBookDiscovery = useCallback(() => {
    openDiscoveryChat(routeToDefaultOffering(activeRoute));
  }, [activeRoute, openDiscoveryChat]);

  // Sync browser Back/Forward hash navigation
  useEffect(() => {
    const onHashChange = () => {
      const next = parseRouteFromHash(window.location.hash);
      setActiveRoute(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
      setScrollProgress(0);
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

  const packetStageIndex = Math.min(
    PACKET_STAGES.length - 1,
    Math.floor(scrollProgress * PACKET_STAGES.length)
  );

  return (
    <div className="min-h-screen bg-[#F8F5EE] text-[#18221D] paper-grid">
      <ProposalHeader
        activeRoute={activeRoute}
        scrollProgress={scrollProgress}
        onNavigate={navigate}
        onJumpToBooking={handleBookDiscovery}
      />

      {/* Persistent glowing data packet rail (glides in cleanly below the full-screen top dashboard) */}
      {!(activeRoute === 'home' && scrollProgress < 0.08) && (
        <DataPacketRail
          packetStageIndex={packetStageIndex}
          scrollProgress={scrollProgress}
        />
      )}

      {/* Unobtrusive IT specs switch on desktop */}
      <div className="hidden lg:block fixed bottom-4 left-4 z-40">
        <button
          type="button"
          role="switch"
          aria-checked={showTechnical}
          onClick={() => setShowTechnical((prev) => !prev)}
          className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap shadow-sm transition-colors focus-visible:outline-2 focus-visible:outline-[#1B5E3C] ${
            showTechnical
              ? 'border-[#1B5E3C] bg-[#1B5E3C] text-white'
              : 'border-[#DFD7C8] bg-white/95 text-[#3D4A43] hover:bg-[#EFEAE0]'
          }`}
        >
          <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>IT Specs</span>
        </button>
      </div>

      {/* Active Multisite Page */}
      <main key={activeRoute}>
        {activeRoute === 'home' && (
          <HomePage showTechnical={showTechnical} onNavigate={navigate} />
        )}
        {activeRoute === 'erp-wrapper' && (
          <ErpWrapperPage showTechnical={showTechnical} onNavigate={navigate} />
        )}
        {activeRoute === 'excel-automation' && (
          <ExcelAutomationPage showTechnical={showTechnical} onNavigate={navigate} />
        )}
        {activeRoute === 'chatbot' && (
          <ChatbotPage showTechnical={showTechnical} onNavigate={navigate} />
        )}
        {activeRoute === 'web-cloud' && (
          <WebCloudPage showTechnical={showTechnical} onNavigate={navigate} />
        )}
        {activeRoute === 'custom-automation' && (
          <CustomAutomationPage showTechnical={showTechnical} onNavigate={navigate} />
        )}
      </main>

      {/* Cute floating automatic Discovery & WhatsApp Chatbot */}
      <CuteWhatsAppBot />

      {/* Compact Multisite Footer */}
      <footer className="border-t border-[#DFD7C8] bg-[#F8F5EE] pt-6 pb-20 sm:pb-10">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 xl:pr-44">
          <span className="font-display text-sm font-bold text-[#18221D]">
            Nhurdel
          </span>
          <nav
            aria-label="Footer sub-sites"
            className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#526058]"
          >
            {(
              [
                { id: 'home', label: 'Overview' },
                { id: 'erp-wrapper', label: 'ERP Wrapper' },
                { id: 'excel-automation', label: 'Excel Automation' },
                { id: 'chatbot', label: 'Chatbot' },
                { id: 'web-cloud', label: 'Web & Cloud' },
                { id: 'custom-automation', label: 'Custom Automation' },
              ] as const
            ).map((item) => (
              <a
                key={item.id}
                href={routeToHash(item.id)}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(item.id);
                }}
                className={`transition-colors hover:text-[#18221D] ${
                  activeRoute === item.id ? 'font-semibold text-[#1B5E3C]' : ''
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
