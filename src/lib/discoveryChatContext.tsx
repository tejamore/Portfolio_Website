import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';

interface DiscoveryChatContextValue {
  isOpen: boolean;
  suggestedOffering: string | null;
  openTriggerId: number;
  openDiscoveryChat: (offering?: string) => void;
  closeDiscoveryChat: () => void;
}

const DiscoveryChatContext = createContext<DiscoveryChatContextValue>({
  isOpen: false,
  suggestedOffering: null,
  openTriggerId: 0,
  openDiscoveryChat: () => {},
  closeDiscoveryChat: () => {},
});

export function DiscoveryChatProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [suggestedOffering, setSuggestedOffering] = useState<string | null>(null);
  const [openTriggerId, setOpenTriggerId] = useState(0);

  const openDiscoveryChat = useCallback((offering?: string) => {
    setSuggestedOffering(offering ?? null);
    setIsOpen(true);
    setOpenTriggerId((id) => id + 1);
  }, []);

  const closeDiscoveryChat = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <DiscoveryChatContext.Provider
      value={{
        isOpen,
        suggestedOffering,
        openTriggerId,
        openDiscoveryChat,
        closeDiscoveryChat,
      }}
    >
      {children}
    </DiscoveryChatContext.Provider>
  );
}

export function useDiscoveryChat() {
  return useContext(DiscoveryChatContext);
}
