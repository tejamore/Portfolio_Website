import { type FormEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  MessageCircle,
  RotateCcw,
  Send,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useDiscoveryChat } from '../lib/discoveryChatContext';

const WHATSAPP_NUMBER = '917558641371';

export const AUTOMATION_OPTIONS = [
  {
    value: 'ERP Wrapper · Manufacturing',
    label: 'ERP Wrapper · Manufacturing',
    hint: 'SO to Delivery Challan & dispatch',
  },
  {
    value: 'ERP Wrapper · Real Estate',
    label: 'ERP Wrapper · Real Estate',
    hint: 'Plot map, collections & tracking',
  },
  {
    value: 'Excel & Apps Script Mail',
    label: 'Excel & Apps Script Mail',
    hint: 'Auto-scheduled daily reports',
  },
  {
    value: 'Operations Chatbot',
    label: 'Operations Chatbot',
    hint: 'WhatsApp & Web role Q&A bot',
  },
  {
    value: 'Web Dev & Cloud Hosting',
    label: 'Web Dev & Cloud Hosting',
    hint: 'Business website & managed cloud',
  },
  {
    value: 'Custom Automation',
    label: 'Custom Automation',
    hint: 'Tailored to your exact workflow',
  },
] as const;

type ChatStep = 'ask-name' | 'ask-automation' | 'ask-contact' | 'saving' | 'done';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  subtext?: string;
}

function buildRequirementWhatsAppUrl(params: {
  name: string;
  offering: string;
  phone: string;
  email: string;
  notes: string;
}): string {
  const lines = [
    'Hii Nhurdel! I just shared my requirement via your website discovery chatbot:',
    '',
    `Name: ${params.name}`,
    `Automation Needed: ${params.offering}`,
    `Phone: ${params.phone}`,
    `Email: ${params.email}`,
  ];
  if (params.notes.trim()) {
    lines.push(`Additional Details: ${params.notes.trim()}`);
  }
  lines.push('', 'Please connect with me to discuss further.');
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

function CuteRobotSvg({
  hovered,
  isSpeaking,
  sizeClass = 'h-[56px] w-[56px] sm:h-[72px] sm:w-[72px]',
}: {
  hovered: boolean;
  isSpeaking: boolean;
  sizeClass?: string;
}) {
  return (
    <svg viewBox="0 0 96 96" fill="none" aria-hidden="true" className={`${sizeClass} overflow-visible`}>
      <ellipse cx="48" cy="86" rx="20" ry="4" fill="#18221D" fillOpacity="0.12" />
      <line x1="48" y1="22" x2="48" y2="12" stroke="#1B5E3C" strokeWidth="3" strokeLinecap="round" />
      <circle
        cx="48"
        cy="9"
        r={isSpeaking ? 6.5 : 5.5}
        fill={hovered || isSpeaking ? '#C25934' : '#D97706'}
        stroke="#FFFFFF"
        strokeWidth="1.8"
      />
      <rect x="14" y="40" width="8" height="16" rx="4" fill="#C25934" />
      <rect x="74" y="40" width="8" height="16" rx="4" fill="#C25934" />
      <path d="M23 64 C16 66, 15 73, 21 75" stroke="#1B5E3C" strokeWidth="5" strokeLinecap="round" />
      <g className="animate-bot-wave">
        <path d="M73 62 C82 56, 86 48, 82 42" stroke="#1B5E3C" strokeWidth="5" strokeLinecap="round" />
        <circle cx="82" cy="40" r="4" fill="#D97706" />
      </g>
      <rect x="28" y="62" width="40" height="20" rx="10" fill="#1B5E3C" stroke="#14492E" strokeWidth="1.8" />
      <circle cx="48" cy="72" r="5" fill="#25D366" stroke="#FFFFFF" strokeWidth="1.4" />
      <path d="M46 72 L47.5 73.5 L50.5 70.5" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="20" y="22" width="56" height="44" rx="20" fill="#1B5E3C" stroke="#14492E" strokeWidth="2" />
      <rect x="26" y="29" width="44" height="30" rx="13" fill="#FAF8F3" />
      <ellipse cx="33" cy="50" rx="4.2" ry="2.4" fill="#C25934" fillOpacity="0.42" />
      <ellipse cx="63" cy="50" rx="4.2" ry="2.4" fill="#C25934" fillOpacity="0.42" />
      {hovered || isSpeaking ? (
        <g>
          <path d="M34 45 Q38 39 42 45" stroke="#18221D" strokeWidth="2.8" strokeLinecap="round" fill="none" />
          <path d="M54 45 Q58 39 62 45" stroke="#18221D" strokeWidth="2.8" strokeLinecap="round" fill="none" />
        </g>
      ) : (
        <g className="animate-bot-blink">
          <circle cx="38" cy="43" r="4.2" fill="#18221D" />
          <circle cx="39.4" cy="41.4" r="1.4" fill="#FFFFFF" />
          <circle cx="58" cy="43" r="4.2" fill="#18221D" />
          <circle cx="59.4" cy="41.4" r="1.4" fill="#FFFFFF" />
        </g>
      )}
      {isSpeaking ? (
        <ellipse cx="48" cy="52" rx="4.5" ry="3.2" fill="#C25934" stroke="#18221D" strokeWidth="1.6" />
      ) : (
        <path
          d={hovered ? 'M42 50 Q48 56 54 50' : 'M43 50 Q48 54 53 50'}
          stroke="#18221D"
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
        />
      )}
    </svg>
  );
}

export function CuteWhatsAppBot() {
  const {
    isOpen,
    suggestedOffering,
    openTriggerId,
    openDiscoveryChat,
    closeDiscoveryChat,
  } = useDiscoveryChat();

  const [hovered, setHovered] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voiceMuted, setVoiceMuted] = useState(false);

  // Conversational Discovery State
  const [step, setStep] = useState<ChatStep>('ask-name');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [botTyping, setBotTyping] = useState(false);

  const [userName, setUserName] = useState('');
  const [nameInput, setNameInput] = useState('');

  const [selectedOffering, setSelectedOffering] = useState('');
  const [customRequirementInput, setCustomRequirementInput] = useState('');

  const [phoneInput, setPhoneInput] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [notesInput, setNotesInput] = useState('');
  const [savedNotes, setSavedNotes] = useState('');

  const [inputError, setInputError] = useState('');
  const [saveError, setSaveError] = useState('');

  const botReplyTimerRef = useRef<number | null>(null);
  const chatScrollRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const phoneInputRef = useRef<HTMLInputElement>(null);

  const activeAudioRef = useRef<HTMLAudioElement | null>(null);
  const activeFetchAbortRef = useRef<AbortController | null>(null);
  const audioUrlCacheRef = useRef<Map<string, string>>(new Map());
  const speechTokenRef = useRef<number>(0);
  // Keep one single consistent voice engine & voice identity for the entire session
  const lockedEngineRef = useRef<'auto' | 'server' | 'browser'>('auto');
  const lockedBrowserVoiceRef = useRef<SpeechSynthesisVoice | null>(null);
  const lastSpokenLineRef = useRef<string>('');

  const stopActiveSpeech = useCallback(() => {
    speechTokenRef.current += 1;
    if (activeFetchAbortRef.current) {
      activeFetchAbortRef.current.abort();
      activeFetchAbortRef.current = null;
    }
    if (activeAudioRef.current) {
      activeAudioRef.current.pause();
      activeAudioRef.current.currentTime = 0;
      activeAudioRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore cleanup errors
      }
    }
    setIsSpeaking(false);
  }, []);

  const pickConsistentHumanVoice = useCallback((): SpeechSynthesisVoice | null => {
    if (lockedBrowserVoiceRef.current) return lockedBrowserVoiceRef.current;
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;

    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return null;

    // Prefer the single cleanest, warmest neural/human English voice on the user's device
    const priorityMatchers = [
      /microsoft\s+(aria|jenny|sonia|neerja).*natural/i,
      /google\s+uk\s+english\s+female/i,
      /google\s+us\s+english/i,
      /samantha|ava|allison|karen|moira|tessa/i,
      /natural|online/i,
    ];

    let chosen: SpeechSynthesisVoice | undefined;
    for (const pattern of priorityMatchers) {
      chosen = voices.find((v) => /en/i.test(v.lang) && pattern.test(v.name));
      if (chosen) break;
    }
    if (!chosen) {
      chosen = voices.find((v) => /en/i.test(v.lang)) ?? voices[0];
    }

    lockedBrowserVoiceRef.current = chosen ?? null;
    return lockedBrowserVoiceRef.current;
  }, []);

  const speakConsistentBrowserVoice = useCallback(
    (line: string, token: number) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        setIsSpeaking(false);
        return;
      }
      try {
        const synth = window.speechSynthesis;
        if (synth.speaking || synth.pending) synth.cancel();
        if (synth.paused) synth.resume();

        const utterance = new SpeechSynthesisUtterance(line);
        // Steady, relaxed, crystal-clear human conversational cadence
        utterance.pitch = 1.0;
        utterance.rate = 0.93;
        utterance.volume = 0.94;

        const chosenVoice = pickConsistentHumanVoice();
        if (chosenVoice) {
          utterance.voice = chosenVoice;
        }

        utterance.onstart = () => {
          if (speechTokenRef.current === token) setIsSpeaking(true);
        };
        utterance.onend = () => {
          if (speechTokenRef.current === token) setIsSpeaking(false);
        };
        utterance.onerror = () => {
          if (speechTokenRef.current === token) setIsSpeaking(false);
        };

        window.setTimeout(() => {
          if (speechTokenRef.current !== token) return;
          try {
            synth.speak(utterance);
          } catch {
            setIsSpeaking(false);
          }
        }, 35);
      } catch {
        if (speechTokenRef.current === token) setIsSpeaking(false);
      }
    },
    [pickConsistentHumanVoice]
  );

  const speakHumanLine = useCallback(
    async (line: string, options: { ignoreMute?: boolean } = {}) => {
      const { ignoreMute = false } = options;
      lastSpokenLineRef.current = line;
      if (voiceMuted && !ignoreMute) return;

      stopActiveSpeech();
      const currentToken = speechTokenRef.current;

      // If this session already locked onto the consistent local human voice (e.g. server quota hit),
      // keep using that EXACT same voice for every remaining step so the voice never changes!
      if (lockedEngineRef.current === 'browser') {
        speakConsistentBrowserVoice(line, currentToken);
        return;
      }

      const playWavUrl = async (objectUrl: string) => {
        if (speechTokenRef.current !== currentToken) return;
        const audio = new Audio(objectUrl);
        activeAudioRef.current = audio;
        audio.onplay = () => {
          if (speechTokenRef.current === currentToken) setIsSpeaking(true);
        };
        audio.onended = () => {
          if (speechTokenRef.current === currentToken) {
            setIsSpeaking(false);
            activeAudioRef.current = null;
          }
        };
        audio.onerror = () => {
          if (speechTokenRef.current === currentToken) {
            setIsSpeaking(false);
            activeAudioRef.current = null;
          }
        };
        await audio.play();
      };

      const cacheKey = line.trim().toLowerCase();
      const cachedUrl = audioUrlCacheRef.current.get(cacheKey);
      if (cachedUrl) {
        try {
          await playWavUrl(cachedUrl);
          return;
        } catch {
          if (speechTokenRef.current === currentToken) setIsSpeaking(false);
          return;
        }
      }

      const controller = new AbortController();
      activeFetchAbortRef.current = controller;

      try {
        const res = await fetch('/api/bot-voice', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: line }),
          signal: controller.signal,
        });

        if (speechTokenRef.current !== currentToken) return;
        if (!res.ok) {
          // Lock to the single consistent device human voice on 429/503 so voice never flips mid-chat
          if (res.status === 429 || res.status === 503) {
            lockedEngineRef.current = 'browser';
          }
          throw new Error(`TTS status ${res.status}`);
        }

        const wavBlob = await res.blob();
        if (speechTokenRef.current !== currentToken) return;

        lockedEngineRef.current = 'server';
        const objectUrl = URL.createObjectURL(wavBlob);
        audioUrlCacheRef.current.set(cacheKey, objectUrl);

        await playWavUrl(objectUrl);
      } catch (err) {
        if (controller.signal.aborted || speechTokenRef.current !== currentToken) {
          return;
        }
        if ((err as { name?: string })?.name === 'NotAllowedError') {
          setIsSpeaking(false);
          return;
        }
        speakConsistentBrowserVoice(line, currentToken);
      }
    },
    [voiceMuted, stopActiveSpeech, speakConsistentBrowserVoice]
  );

  // Initialize conversation cleanly and guide Step 1 in a clear, easy-to-understand human voice
  const startFreshChat = useCallback(
    (speakPrompt = true) => {
      if (botReplyTimerRef.current) {
        window.clearTimeout(botReplyTimerRef.current);
      }
      setStep('ask-name');
      setUserName('');
      setNameInput('');
      setSelectedOffering('');
      setCustomRequirementInput('');
      setPhoneInput('');
      setEmailInput('');
      setNotesInput('');
      setSavedNotes('');
      setInputError('');
      setSaveError('');
      setMessages([]);
      setBotTyping(true);

      if (speakPrompt) {
        void speakHumanLine(
          'Hi, welcome to Nhurdel. I will guide you step by step. First, please type your name.'
        );
      }

      botReplyTimerRef.current = window.setTimeout(() => {
        setBotTyping(false);
        setMessages([
          {
            id: `bot-welcome-${Date.now()}`,
            sender: 'bot',
            text: 'Hi, welcome to Nhurdel! I will guide you step by step. First, please type your name.',
            subtext: 'Step 1 of 3 · Enter your name below.',
          },
        ]);
      }, 260);
    },
    [speakHumanLine]
  );

  // Start chat when opened for the first time (or after a completed chat is re-opened),
  // and speak contextual guidance in the exact same voice if re-opening an in-progress chat
  useEffect(() => {
    if (!isOpen) return;
    if (messages.length === 0 || step === 'done') {
      startFreshChat(true);
    } else if (step === 'ask-name') {
      void speakHumanLine(
        'Hi, welcome to Nhurdel. I will guide you step by step. First, please type your name.'
      );
    } else if (step === 'ask-automation') {
      void speakHumanLine(
        `Welcome back, ${userName}. Please choose the type of automation you want from the options below.`
      );
    } else if (step === 'ask-contact') {
      void speakHumanLine(
        `Almost done, ${userName}. Please enter your phone number and email ID so we can connect with you.`
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, openTriggerId]);

  // Stop voice cleanly when user closes the chat drawer
  useEffect(() => {
    if (!isOpen) {
      stopActiveSpeech();
    }
  }, [isOpen, stopActiveSpeech]);

  // Auto-scroll chat log to bottom on new messages/steps
  useEffect(() => {
    const el = chatScrollRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
  }, [messages, botTyping, step]);

  // Auto-focus active input cleanly
  useEffect(() => {
    if (!isOpen || botTyping) return;
    if (step === 'ask-name') {
      window.setTimeout(() => nameInputRef.current?.focus(), 60);
    } else if (step === 'ask-contact') {
      window.setTimeout(() => phoneInputRef.current?.focus(), 60);
    }
  }, [isOpen, step, botTyping]);

  // Escape key closes chat cleanly
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDiscoveryChat();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, closeDiscoveryChat]);

  // Preload fallback voices & cleanup audio URLs on unmount
  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
      const handleVoicesChanged = () => {
        pickConsistentHumanVoice();
      };
      window.speechSynthesis.addEventListener?.('voiceschanged', handleVoicesChanged);
    }
    const cache = audioUrlCacheRef.current;
    return () => {
      if (botReplyTimerRef.current) window.clearTimeout(botReplyTimerRef.current);
      stopActiveSpeech();
      for (const url of cache.values()) {
        URL.revokeObjectURL(url);
      }
      cache.clear();
    };
  }, [stopActiveSpeech, pickConsistentHumanVoice]);

  const handleBotHover = () => {
    setHovered(true);
  };

  const handleVoiceToggle = () => {
    if (voiceMuted) {
      setVoiceMuted(false);
      const lineToSpeak = isOpen
        ? lastSpokenLineRef.current ||
          'Hi, welcome to Nhurdel. I will guide you step by step. First, please type your name.'
        : 'Hi! Click me to start your automation guide.';
      void speakHumanLine(lineToSpeak, { ignoreMute: true });
    } else if (!isOpen) {
      // Clicking the speaker icon while closed plays the clear human welcome
      void speakHumanLine('Hi! Click me to start your automation guide.', {
        ignoreMute: true,
      });
    } else {
      stopActiveSpeech();
      setVoiceMuted(true);
    }
  };

  // Step 1: User submits their Name -> Bot greets them BY NAME in the exact same human voice and guides Step 2
  const handleNameSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = nameInput.trim();
    if (cleaned.length < 2) {
      setInputError('Please type your name (at least 2 characters).');
      return;
    }

    setInputError('');
    setUserName(cleaned);
    setNameInput('');

    setMessages((prev) => [
      ...prev,
      { id: `user-name-${Date.now()}`, sender: 'user', text: cleaned },
    ]);
    setBotTyping(true);

    void speakHumanLine(
      `Thank you, ${cleaned}. Now, please choose the type of automation you want from the options below.`
    );

    botReplyTimerRef.current = window.setTimeout(() => {
      setBotTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-ask-auto-${Date.now()}`,
          sender: 'bot',
          text: `Thank you, ${cleaned}! Which type of automation do you want?`,
          subtext: 'Step 2 of 3 · Pick an option below or type your custom workflow.',
        },
      ]);
      setStep('ask-automation');
    }, 300);
  };

  // Step 2: User chooses an Automation Option -> Bot guides Step 3 in the same voice with their name
  const proceedFromAutomation = (offeringValue: string, displayLabel: string, customNote = '') => {
    setInputError('');
    setSelectedOffering(offeringValue);
    if (customNote) {
      setNotesInput(customNote);
    }

    setMessages((prev) => [
      ...prev,
      {
        id: `user-auto-${Date.now()}`,
        sender: 'user',
        text: displayLabel,
      },
    ]);
    setBotTyping(true);

    void speakHumanLine(
      `Thanks for your response, ${userName}. Now, please enter your phone number and email ID for further communication.`
    );

    botReplyTimerRef.current = window.setTimeout(() => {
      setBotTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-ask-contact-${Date.now()}`,
          sender: 'bot',
          text: `Thanks for your response, ${userName}! Please share your phone number and email ID for further communication.`,
          subtext: 'Step 3 of 3 · Enter your phone number and email below.',
        },
      ]);
      setStep('ask-contact');
    }, 300);
  };

  const handleCustomAutomationSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = customRequirementInput.trim();
    if (cleaned.length < 3) {
      setInputError('Select an automation option above or describe your requirement.');
      return;
    }
    setCustomRequirementInput('');
    proceedFromAutomation('Custom Automation', `Custom Automation — ${cleaned}`, cleaned);
  };

  // Step 3: User shares Phone Number & Email ID -> Silent Backend Excel Save -> Final Thank You + 2 Buttons
  const saveAndFinishBooking = async (phoneVal: string, emailVal: string, noteVal: string) => {
    setSaveError('');
    setStep('saving');
    setBotTyping(true);

    try {
      const res = await fetch('/api/discovery-bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: userName,
          phone: phoneVal,
          email: emailVal,
          contact: `${phoneVal} | ${emailVal}`,
          offering: selectedOffering,
          notes: noteVal,
          sourcePage: window.location.hash || '#/',
        }),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setSaveError(data.error || 'Could not confirm your request right now.');
      }
    } catch {
      setSaveError('Connection interrupted — you can still send your requirement directly on WhatsApp below.');
    } finally {
      setBotTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-thanks-${Date.now()}`,
          sender: 'bot',
          text: `Thank you, ${userName}! We have received your requirement for ${selectedOffering} and will connect shortly.`,
          subtext: 'Click "Chat on WhatsApp Directly" below to send all your requirements straight to WhatsApp.',
        },
      ]);
      setStep('done');
      void speakHumanLine(
        `Thank you, ${userName}. We have received your details and will connect shortly. Please click Chat on WhatsApp directly to send all your requirements.`
      );
    }
  };

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phoneInput.trim();
    const cleanedEmail = emailInput.trim();
    const cleanedNotes = notesInput.trim();

    const phoneDigits = cleanedPhone.replace(/\D/g, '');
    if (phoneDigits.length < 7 || cleanedPhone.length > 40) {
      setInputError('Please enter a valid phone number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanedEmail)) {
      setInputError('Please enter a valid email ID.');
      return;
    }

    setInputError('');
    setSavedNotes(cleanedNotes);

    const summaryLines = [
      `Phone: ${cleanedPhone}`,
      `Email: ${cleanedEmail}`,
      ...(cleanedNotes ? [`Note: ${cleanedNotes}`] : []),
    ].join('\n');

    setMessages((prev) => [
      ...prev,
      {
        id: `user-contact-${Date.now()}`,
        sender: 'user',
        text: summaryLines,
      },
    ]);

    void saveAndFinishBooking(cleanedPhone, cleanedEmail, cleanedNotes);
  };

  const whatsappDirectUrl = useMemo(() => {
    return buildRequirementWhatsAppUrl({
      name: userName,
      offering: selectedOffering,
      phone: phoneInput.trim(),
      email: emailInput.trim(),
      notes: savedNotes,
    });
  }, [userName, selectedOffering, phoneInput, emailInput, savedNotes]);

  return (
    <div className="fixed bottom-3 right-3 sm:bottom-5 sm:right-5 z-50 flex flex-col items-end">
      {/* Interactive Automatic Discovery Chatbot Drawer */}
      {isOpen && (
        <section
          role="dialog"
          aria-label="Nhurdel Discovery Chatbot"
          className="mb-3 flex w-[calc(100vw-1.5rem)] max-w-[410px] max-h-[min(620px,82dvh)] flex-col overflow-hidden rounded-2xl border border-[#141D18]/20 bg-[#FAF7F0] shadow-[0_24px_60px_-16px_rgba(20,29,24,0.38)]"
        >
          {/* Chat Header */}
          <div className="flex items-center justify-between gap-2 bg-[#141D18] px-4 py-3 text-white">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C25934]/60 bg-[#FAF7F0]">
                <CuteRobotSvg hovered={false} isSpeaking={isSpeaking} sizeClass="h-9 w-9" />
              </div>
              <div className="min-w-0">
                <h2 className="flex items-center gap-2 font-display text-sm font-bold leading-tight text-white truncate">
                  <span className="truncate">
                    {userName ? `Hi ${userName} · Nhurdel Bot` : 'Nhurdel Discovery Bot'}
                  </span>
                  {isSpeaking && (
                    <span aria-hidden="true" className="inline-flex h-3 shrink-0 items-end gap-[2px]">
                      <span className="animate-voice-bar-1 h-3 w-[2.5px] rounded-full bg-[#FDE68A]" />
                      <span className="animate-voice-bar-2 h-3 w-[2.5px] rounded-full bg-[#6EE7B7]" />
                      <span className="animate-voice-bar-3 h-3 w-[2.5px] rounded-full bg-[#FDE68A]" />
                    </span>
                  )}
                </h2>
                <p className="text-[11px] text-[#B8D4C5] truncate">
                  {isSpeaking ? 'Guiding you by voice...' : 'Step-by-step discovery · Live in 4 weeks'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={handleVoiceToggle}
                aria-label={voiceMuted ? 'Unmute bot voice' : 'Mute bot voice'}
                title={voiceMuted ? 'Unmute voice' : 'Mute voice'}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#D5E6DC] transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-[#FDE68A]"
              >
                {voiceMuted ? (
                  <VolumeX className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Volume2 className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={() => startFreshChat(false)}
                aria-label="Restart discovery chat"
                title="Start over"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#D5E6DC] transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-[#FDE68A]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={closeDiscoveryChat}
                aria-label="Close discovery chatbot"
                title="Close"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#D5E6DC] transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-[#FDE68A]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Step Progress Strip */}
          <div className="flex items-center justify-between border-b border-[#DFD7C8] bg-[#F2ECE0] px-4 py-1.5 text-[11px] text-[#526058]">
            <span>
              {step === 'ask-name' && 'Step 1 of 3 · Your Name'}
              {step === 'ask-automation' && 'Step 2 of 3 · Automation Type'}
              {(step === 'ask-contact' || step === 'saving') && 'Step 3 of 3 · Contact Details'}
              {step === 'done' && 'Complete · Ready to Connect'}
            </span>
            <span className="tabular-nums-mono text-[10px] font-semibold text-[#1B5E3C]">
              {step === 'ask-name' && '33%'}
              {step === 'ask-automation' && '66%'}
              {(step === 'ask-contact' || step === 'saving') && '90%'}
              {step === 'done' && '100%'}
            </span>
          </div>

          {/* Chat Message Stream */}
          <div
            ref={chatScrollRef}
            className="flex-1 space-y-3 overflow-y-auto px-3.5 py-4"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed whitespace-pre-line ${
                    msg.sender === 'user'
                      ? 'rounded-br-sm bg-[#1B5E3C] text-white'
                      : 'rounded-bl-sm border border-[#DFD7C8] bg-white text-[#18221D]'
                  }`}
                >
                  <p className="font-medium">{msg.text}</p>
                  {msg.subtext && (
                    <p
                      className={`mt-1 text-[11px] ${
                        msg.sender === 'user' ? 'text-[#D5E6DC]' : 'text-[#526058]'
                      }`}
                    >
                      {msg.subtext}
                    </p>
                  )}
                </div>
              </div>
            ))}

            {/* Step 2 Interactive Automation Options inside Chat */}
            {step === 'ask-automation' && !botTyping && (
              <div className="space-y-1.5 pt-1" role="group" aria-label="Select automation type">
                {AUTOMATION_OPTIONS.map((opt) => {
                  const isSuggested = suggestedOffering === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => proceedFromAutomation(opt.value, opt.label)}
                      className={`group flex w-full min-h-11 items-center justify-between gap-2 rounded-xl border px-3.5 py-2 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#1B5E3C] ${
                        isSuggested
                          ? 'border-[#1B5E3C] bg-[#E8F1EC] text-[#141D18] hover:bg-[#1B5E3C] hover:text-white'
                          : 'border-[#DFD7C8] bg-white text-[#141D18] hover:border-[#1B5E3C] hover:bg-[#18221D] hover:text-white'
                      }`}
                    >
                      <span className="min-w-0">
                        <span className="block text-xs font-semibold leading-snug">
                          {opt.label}
                        </span>
                        <span
                          className={`block text-[11px] transition-colors ${
                            isSuggested
                              ? 'text-[#14492E] group-hover:text-[#D5E6DC]'
                              : 'text-[#526058] group-hover:text-[#D5E6DC]'
                          }`}
                        >
                          {opt.hint}
                        </span>
                      </span>
                      <ArrowRight
                        className="h-3.5 w-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>
            )}

            {/* Typing Indicator */}
            {botTyping && (
              <div className="flex justify-start">
                <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-[#DFD7C8] bg-white px-3.5 py-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1B5E3C] animate-bounce" />
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#C25934] animate-bounce"
                    style={{ animationDelay: '120ms' }}
                  />
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#1B5E3C] animate-bounce"
                    style={{ animationDelay: '240ms' }}
                  />
                </div>
              </div>
            )}

            {/* Final Step: Requirement Summary + Two Action Buttons */}
            {step === 'done' && !botTyping && (
              <div className="space-y-2.5 pt-1">
                {saveError && (
                  <p role="alert" className="text-[11px] font-medium text-[#C25934] px-1">
                    {saveError}
                  </p>
                )}

                <div className="rounded-xl border border-[#DFD7C8] bg-[#F2ECE0]/85 px-3.5 py-2.5 text-[11px] text-[#3D4A43] space-y-0.5">
                  <p className="font-semibold text-[#141D18]">Summary ready for WhatsApp</p>
                  <p>
                    {userName} · {selectedOffering}
                  </p>
                  <p className="tabular-nums-mono text-[#526058]">
                    {phoneInput.trim()} · {emailInput.trim()}
                  </p>
                </div>

                {/* TWO FINAL BUTTONS: 1) Chat on WhatsApp Directly (auto-sends all requirements) 2) Continue on Website */}
                <div className="flex flex-col gap-2">
                  <a
                    href={whatsappDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-creative flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#1B5E3C] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm hover:bg-[#14492E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B5E3C]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Chat on WhatsApp Directly</span>
                  </a>

                  <button
                    type="button"
                    onClick={closeDiscoveryChat}
                    className="flex min-h-10 w-full items-center justify-center rounded-xl border border-[#141D18]/20 bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-[#141D18] transition-colors hover:bg-[#EFEAE0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B5E3C]"
                  >
                    Continue on Website
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Interactive Bottom Composer Area */}
          {step === 'ask-name' && (
            <form
              onSubmit={handleNameSubmit}
              className="border-t border-[#DFD7C8] bg-white p-3"
              noValidate
            >
              {inputError && (
                <p role="alert" className="mb-1.5 text-[11px] font-medium text-[#C25934]">
                  {inputError}
                </p>
              )}
              <div className="flex items-center gap-2">
                <input
                  ref={nameInputRef}
                  type="text"
                  aria-label="Type your name"
                  value={nameInput}
                  onChange={(e) => {
                    setNameInput(e.target.value);
                    if (inputError) setInputError('');
                  }}
                  placeholder="Type your name..."
                  maxLength={120}
                  disabled={botTyping}
                  className="min-h-10 flex-1 rounded-xl border border-[#DFD7C8] bg-[#FAF8F3] px-3.5 py-2 text-sm text-[#18221D] placeholder:text-[#8C968F] focus:border-[#1B5E3C] focus:bg-white focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={botTyping}
                  aria-label="Send name"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1B5E3C] text-white transition-colors hover:bg-[#14492E] disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B5E3C]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          )}

          {step === 'ask-automation' && (
            <form
              onSubmit={handleCustomAutomationSubmit}
              className="border-t border-[#DFD7C8] bg-white p-3"
              noValidate
            >
              {inputError && (
                <p role="alert" className="mb-1.5 text-[11px] font-medium text-[#C25934]">
                  {inputError}
                </p>
              )}
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  aria-label="Or type your custom automation requirement"
                  value={customRequirementInput}
                  onChange={(e) => {
                    setCustomRequirementInput(e.target.value);
                    if (inputError) setInputError('');
                  }}
                  placeholder="Or type your custom workflow..."
                  maxLength={300}
                  disabled={botTyping}
                  className="min-h-10 flex-1 rounded-xl border border-[#DFD7C8] bg-[#FAF8F3] px-3.5 py-2 text-xs sm:text-sm text-[#18221D] placeholder:text-[#8C968F] focus:border-[#1B5E3C] focus:bg-white focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={botTyping}
                  aria-label="Send custom automation requirement"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#141D18] text-white transition-colors hover:bg-[#1B5E3C] disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B5E3C]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          )}

          {step === 'ask-contact' && (
            <form
              onSubmit={handleContactSubmit}
              className="border-t border-[#DFD7C8] bg-white p-3 space-y-2"
              noValidate
            >
              {inputError && (
                <p role="alert" className="text-[11px] font-medium text-[#C25934]">
                  {inputError}
                </p>
              )}
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <input
                  ref={phoneInputRef}
                  type="tel"
                  aria-label="Your phone number"
                  value={phoneInput}
                  onChange={(e) => {
                    setPhoneInput(e.target.value);
                    if (inputError) setInputError('');
                  }}
                  placeholder="Phone number"
                  maxLength={40}
                  className="min-h-10 w-full rounded-xl border border-[#DFD7C8] bg-[#FAF8F3] px-3 py-2 text-xs sm:text-sm text-[#18221D] placeholder:text-[#8C968F] focus:border-[#1B5E3C] focus:bg-white focus:outline-none"
                />
                <input
                  type="email"
                  aria-label="Your email ID"
                  value={emailInput}
                  onChange={(e) => {
                    setEmailInput(e.target.value);
                    if (inputError) setInputError('');
                  }}
                  placeholder="Email ID"
                  maxLength={160}
                  className="min-h-10 w-full rounded-xl border border-[#DFD7C8] bg-[#FAF8F3] px-3 py-2 text-xs sm:text-sm text-[#18221D] placeholder:text-[#8C968F] focus:border-[#1B5E3C] focus:bg-white focus:outline-none"
                />
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  aria-label="Optional workflow details"
                  value={notesInput}
                  onChange={(e) => setNotesInput(e.target.value)}
                  placeholder="Any quick note? (optional)"
                  maxLength={400}
                  className="min-h-10 flex-1 rounded-xl border border-[#DFD7C8] bg-[#FAF8F3] px-3 py-2 text-xs text-[#18221D] placeholder:text-[#8C968F] focus:border-[#1B5E3C] focus:bg-white focus:outline-none"
                />
                <button
                  type="submit"
                  className="btn-creative inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-xl bg-[#1B5E3C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#14492E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B5E3C]"
                >
                  <span>Send</span>
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </form>
          )}
        </section>
      )}

      {/* Minimized Floating Prompt Row (Voice Button + Speech Bubble) */}
      {!isOpen && (
        <div className="mb-2 flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleVoiceToggle}
            aria-label={voiceMuted ? 'Unmute cute bot voice' : 'Play cute bot voice greeting'}
            title={voiceMuted ? 'Unmute cute voice' : 'Hear cute greeting'}
            className={`inline-flex h-8 w-8 items-center justify-center rounded-full border shadow-md transition-all duration-200 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B5E3C] ${
              isSpeaking
                ? 'border-[#C25934] bg-[#C25934] text-white'
                : voiceMuted
                  ? 'border-[#DFD7C8] bg-[#EFEAE0] text-[#6B766F]'
                  : 'border-[#DFD7C8] bg-white text-[#1B5E3C] hover:border-[#1B5E3C]'
            }`}
          >
            {voiceMuted ? (
              <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => openDiscoveryChat()}
            aria-label="Hii! Click me to open Nhurdel Discovery Chatbot"
            onMouseEnter={handleBotHover}
            onMouseLeave={() => setHovered(false)}
            className={`animate-bubble-bob relative rounded-2xl border px-3.5 py-2 text-left shadow-lg transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B5E3C] ${
              hovered || isSpeaking
                ? 'border-[#1B5E3C] bg-[#18221D] text-white -translate-y-1 scale-[1.03]'
                : 'border-[#DFD7C8] bg-white text-[#18221D]'
            }`}
          >
            <p className="flex items-center gap-2 text-xs font-bold tracking-tight whitespace-nowrap">
              <span>{hovered ? 'Start Discovery Chat →' : 'Hii! Click me'}</span>
              {isSpeaking && (
                <span aria-hidden="true" className="inline-flex h-3 items-end gap-[2px]">
                  <span className="animate-voice-bar-1 h-3 w-[2.5px] rounded-full bg-[#FDE68A]" />
                  <span className="animate-voice-bar-2 h-3 w-[2.5px] rounded-full bg-[#6EE7B7]" />
                  <span className="animate-voice-bar-3 h-3 w-[2.5px] rounded-full bg-[#FDE68A]" />
                </span>
              )}
            </p>
            <p
              className={`tabular-nums-mono text-[10px] leading-tight transition-colors ${
                hovered || isSpeaking ? 'text-[#B8D4C5]' : 'text-[#526058]'
              }`}
            >
              {hovered ? 'Book Discovery · WhatsApp' : 'Chat · Fast reply'}
            </p>
            <span
              aria-hidden="true"
              className={`absolute -bottom-1.5 right-6 h-3 w-3 rotate-45 border-r border-b transition-colors duration-300 ${
                hovered || isSpeaking
                  ? 'border-[#1B5E3C] bg-[#18221D]'
                  : 'border-[#DFD7C8] bg-white'
              }`}
            />
          </button>
        </div>
      )}

      {/* Cute Floating SVG Chatbot Mascot Toggle Button */}
      <button
        type="button"
        onClick={() => (isOpen ? closeDiscoveryChat() : openDiscoveryChat())}
        aria-label={isOpen ? 'Close Nhurdel Discovery Chatbot' : 'Open Nhurdel Discovery Chatbot'}
        aria-expanded={isOpen}
        onMouseEnter={handleBotHover}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        className={`group rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B5E3C] ${
          isOpen ? 'hidden sm:block' : 'block'
        }`}
      >
        <div
          className={`animate-bot-float relative flex h-[62px] w-[62px] sm:h-[78px] sm:w-[78px] items-center justify-center rounded-full border-2 shadow-xl transition-all duration-300 ${
            hovered || isSpeaking || isOpen
              ? 'border-[#C25934] bg-[#E8F1EC] scale-105 shadow-[#1B5E3C]/25'
              : 'border-[#1B5E3C] bg-[#FFFFFF] shadow-[#18221D]/15'
          }`}
        >
          <CuteRobotSvg hovered={hovered || isOpen} isSpeaking={isSpeaking} />
        </div>
      </button>
    </div>
  );
}
