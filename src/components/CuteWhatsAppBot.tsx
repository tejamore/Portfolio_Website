import { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

const WHATSAPP_NUMBER = '917558641371';
const WHATSAPP_MESSAGE = encodeURIComponent(
  'Hii! I visited Nhurdel and would love to discuss automation, ERP wrapper, or web & cloud hosting.'
);
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

function playCuteChime() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const notes = [
      { freq: 880, start: 0, dur: 0.11 }, // A5
      { freq: 1174.66, start: 0.09, dur: 0.16 }, // D6
    ];

    notes.forEach(({ freq, start, dur }) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + start);

      gain.gain.setValueAtTime(0.0001, now + start);
      gain.gain.exponentialRampToValueAtTime(0.09, now + start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + start + dur);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + start);
      osc.stop(now + start + dur + 0.02);
    });

    window.setTimeout(() => {
      ctx.close().catch(() => {});
    }, 500);
  } catch {
    // Ignore audio context restrictions gracefully
  }
}

export function CuteWhatsAppBot() {
  const [hovered, setHovered] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voiceMuted, setVoiceMuted] = useState(false);
  const lastSpokenRef = useRef<number>(0);
  const fallbackTimerRef = useRef<number | null>(null);

  const speakCuteGreeting = useCallback(
    (force = false) => {
      if (voiceMuted && !force) return;

      const now = Date.now();
      if (!force && now - lastSpokenRef.current < 4500) return;
      lastSpokenRef.current = now;

      playCuteChime();
      setIsSpeaking(true);

      if (fallbackTimerRef.current) {
        window.clearTimeout(fallbackTimerRef.current);
      }

      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        try {
          window.speechSynthesis.cancel();
          const utterance = new SpeechSynthesisUtterance('Hii! Click me!');
          utterance.pitch = 1.55;
          utterance.rate = 1.06;
          utterance.volume = 0.9;

          const voices = window.speechSynthesis.getVoices();
          const preferredVoice =
            voices.find(
              (v) =>
                /en/i.test(v.lang) &&
                /(samantha|zira|google uk english female|google us english|victoria|karen|tessa|female)/i.test(
                  v.name
                )
            ) || voices.find((v) => /en/i.test(v.lang));

          if (preferredVoice) {
            utterance.voice = preferredVoice;
          }

          utterance.onend = () => setIsSpeaking(false);
          utterance.onerror = () => setIsSpeaking(false);

          window.speechSynthesis.speak(utterance);
        } catch {
          // Fallback timer clears speaking state cleanly
        }
      }

      fallbackTimerRef.current = window.setTimeout(() => {
        setIsSpeaking(false);
      }, 1700);
    },
    [voiceMuted]
  );

  // Preload available speech voices & cancel cleanly on unmount
  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
    }
    return () => {
      if (fallbackTimerRef.current) {
        window.clearTimeout(fallbackTimerRef.current);
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleBotHover = () => {
    setHovered(true);
    speakCuteGreeting(false);
  };

  const handleVoiceButtonClick = () => {
    if (voiceMuted) {
      setVoiceMuted(false);
      speakCuteGreeting(true);
    } else if (isSpeaking) {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setIsSpeaking(false);
      setVoiceMuted(true);
    } else {
      speakCuteGreeting(true);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-50 flex flex-col items-end">
      {/* Row: Cute Voice Button + Floating Speech Bubble */}
      <div className="mb-2 flex items-center gap-1.5">
        <button
          type="button"
          onClick={handleVoiceButtonClick}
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

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Hii! Click me to chat on WhatsApp 7558641371"
          onMouseEnter={handleBotHover}
          onMouseLeave={() => setHovered(false)}
          className={`animate-bubble-bob relative rounded-2xl border px-3.5 py-2 shadow-lg transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B5E3C] ${
            hovered || isSpeaking
              ? 'border-[#1B5E3C] bg-[#18221D] text-white -translate-y-1 scale-[1.03]'
              : 'border-[#DFD7C8] bg-white text-[#18221D]'
          }`}
        >
          <p className="flex items-center gap-2 text-xs font-bold tracking-tight whitespace-nowrap">
            <span>{hovered ? 'Chat on WhatsApp →' : 'Hii! Click me'}</span>
            {isSpeaking && (
              <span
                aria-hidden="true"
                className="inline-flex h-3 items-end gap-[2px]"
              >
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
            {hovered ? '+91 7558641371' : 'WhatsApp · Fast reply'}
          </p>
          {/* Speech bubble tail */}
          <span
            aria-hidden="true"
            className={`absolute -bottom-1.5 right-6 h-3 w-3 rotate-45 border-r border-b transition-colors duration-300 ${
              hovered || isSpeaking
                ? 'border-[#1B5E3C] bg-[#18221D]'
                : 'border-[#DFD7C8] bg-white'
            }`}
          />
        </a>
      </div>

      {/* Cute Floating SVG Chatbot Mascot Link -> WhatsApp */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open WhatsApp chat with 7558641371"
        onMouseEnter={handleBotHover}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        className="group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B5E3C] rounded-full"
      >
        <div
          className={`animate-bot-float relative flex h-[74px] w-[74px] sm:h-[82px] sm:w-[82px] items-center justify-center rounded-full border-2 shadow-xl transition-all duration-300 ${
            hovered || isSpeaking
              ? 'border-[#C25934] bg-[#E8F1EC] scale-110 shadow-[#1B5E3C]/25'
              : 'border-[#1B5E3C] bg-[#FFFFFF] shadow-[#18221D]/15'
          }`}
        >
          <svg
            viewBox="0 0 96 96"
            fill="none"
            aria-hidden="true"
            className="h-[68px] w-[68px] sm:h-[74px] sm:w-[74px] overflow-visible"
          >
            {/* Soft ground shadow */}
            <ellipse cx="48" cy="86" rx="20" ry="4" fill="#18221D" fillOpacity="0.12" />

            {/* Glowing Antenna */}
            <line
              x1="48"
              y1="22"
              x2="48"
              y2="12"
              stroke="#1B5E3C"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle
              cx="48"
              cy="9"
              r={isSpeaking ? 6.5 : 5.5}
              fill={hovered || isSpeaking ? '#C25934' : '#D97706'}
              stroke="#FFFFFF"
              strokeWidth="1.8"
            />

            {/* Cute Ear Pods */}
            <rect x="14" y="40" width="8" height="16" rx="4" fill="#C25934" />
            <rect x="74" y="40" width="8" height="16" rx="4" fill="#C25934" />

            {/* Left Little Arm */}
            <path
              d="M23 64 C16 66, 15 73, 21 75"
              stroke="#1B5E3C"
              strokeWidth="5"
              strokeLinecap="round"
            />

            {/* Right Waving Cute Hand */}
            <g className="animate-bot-wave">
              <path
                d="M73 62 C82 56, 86 48, 82 42"
                stroke="#1B5E3C"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <circle cx="82" cy="40" r="4" fill="#D97706" />
            </g>

            {/* Rounded Friendly Body */}
            <rect
              x="28"
              y="62"
              width="40"
              height="20"
              rx="10"
              fill="#1B5E3C"
              stroke="#14492E"
              strokeWidth="1.8"
            />
            {/* Tiny WhatsApp green badge on tummy */}
            <circle cx="48" cy="72" r="5" fill="#25D366" stroke="#FFFFFF" strokeWidth="1.4" />
            <path
              d="M46 72 L47.5 73.5 L50.5 70.5"
              stroke="#FFFFFF"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Cute Rounded Robot Head */}
            <rect
              x="20"
              y="22"
              width="56"
              height="44"
              rx="20"
              fill="#1B5E3C"
              stroke="#14492E"
              strokeWidth="2"
            />

            {/* Cream Face Visor */}
            <rect x="26" y="29" width="44" height="30" rx="13" fill="#FAF8F3" />

            {/* Rosy Terracotta Cheeks */}
            <ellipse cx="33" cy="50" rx="4.2" ry="2.4" fill="#C25934" fillOpacity="0.42" />
            <ellipse cx="63" cy="50" rx="4.2" ry="2.4" fill="#C25934" fillOpacity="0.42" />

            {/* Expressive Eyes: Happy arcs on hover/speaking, blinking eyes normally */}
            {hovered || isSpeaking ? (
              <g>
                <path
                  d="M34 45 Q38 39 42 45"
                  stroke="#18221D"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M54 45 Q58 39 62 45"
                  stroke="#18221D"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  fill="none"
                />
              </g>
            ) : (
              <g className="animate-bot-blink">
                <circle cx="38" cy="43" r="4.2" fill="#18221D" />
                <circle cx="39.4" cy="41.4" r="1.4" fill="#FFFFFF" />
                <circle cx="58" cy="43" r="4.2" fill="#18221D" />
                <circle cx="59.4" cy="41.4" r="1.4" fill="#FFFFFF" />
              </g>
            )}

            {/* Cute Mouth: Playful open cheer while speaking, gentle smile otherwise */}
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
        </div>
      </a>
    </div>
  );
}
