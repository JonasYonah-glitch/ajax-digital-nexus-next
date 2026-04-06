// Delivery Icon - Rocket with speed lines (Solar Bold Duotone)
export function DeliveryIcon({ isHovered }: { isHovered: boolean }) {
  return (
    <svg viewBox="0 0 64 64" className="w-full h-full transition-transform duration-300">
      {/* Rocket body */}
      <path
        d="M32 6 C32 6 44 14 44 32 L44 44 L38 50 L26 50 L20 44 L20 32 C20 14 32 6 32 6 Z"
        fill="currentColor" opacity={0.15}
        stroke="currentColor" strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Rocket window */}
      <circle
        cx="32" cy="26" r="5"
        fill="#5E17EB" opacity={isHovered ? 0.4 : 0.25}
        stroke="#5E17EB" strokeWidth="2.5"
        className="transition-opacity duration-300"
      />
      {/* Left fin */}
      <path
        d="M20 36 L12 46 L20 44"
        fill="#5E17EB" opacity={0.2}
        stroke="currentColor" strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Right fin */}
      <path
        d="M44 36 L52 46 L44 44"
        fill="#5E17EB" opacity={0.2}
        stroke="currentColor" strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Flame */}
      <path
        d="M26 50 L29 56 L32 52 L35 56 L38 50"
        fill="#5E17EB"
        stroke="#5E17EB" strokeWidth="1.5"
        strokeLinejoin="round"
        opacity={isHovered ? 1 : 0.5}
        className="transition-opacity duration-300"
      >
        {isHovered && (
          <animate attributeName="d" values="M26 50 L29 56 L32 52 L35 56 L38 50;M26 50 L29 60 L32 54 L35 60 L38 50;M26 50 L29 56 L32 52 L35 56 L38 50" dur="0.4s" repeatCount="indefinite" />
        )}
      </path>
      {/* Speed lines on hover */}
      {isHovered && (
        <g>
          <line x1="8" y1="32" x2="16" y2="32" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <animate attributeName="opacity" values="0;0.6;0" dur="0.6s" repeatCount="indefinite" />
          </line>
          <line x1="4" y1="38" x2="14" y2="38" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <animate attributeName="opacity" values="0;0.4;0" dur="0.6s" begin="0.15s" repeatCount="indefinite" />
          </line>
          <line x1="50" y1="30" x2="58" y2="30" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <animate attributeName="opacity" values="0;0.6;0" dur="0.6s" begin="0.1s" repeatCount="indefinite" />
          </line>
        </g>
      )}
    </svg>
  );
}

// Support Icon - Headset with mic (Solar Bold Duotone)
export function SupportIcon({ isHovered }: { isHovered: boolean }) {
  return (
    <svg viewBox="0 0 64 64" className="w-full h-full transition-transform duration-300">
      {/* Headband */}
      <path
        d="M14 34 C14 18 22 8 32 8 C42 8 50 18 50 34"
        fill="none" stroke="currentColor" strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Left ear cup */}
      <rect
        x="6" y="30" width="12" height="18" rx="4"
        fill="currentColor" opacity={0.15}
        stroke="currentColor" strokeWidth="2.5"
      />
      <rect
        x="9" y="33" width="6" height="12" rx="2"
        fill="#5E17EB" opacity={isHovered ? 0.35 : 0.2}
        className="transition-opacity duration-300"
      />
      {/* Right ear cup */}
      <rect
        x="46" y="30" width="12" height="18" rx="4"
        fill="currentColor" opacity={0.15}
        stroke="currentColor" strokeWidth="2.5"
      />
      <rect
        x="49" y="33" width="6" height="12" rx="2"
        fill="#5E17EB" opacity={isHovered ? 0.35 : 0.2}
        className="transition-opacity duration-300"
      />
      {/* Mic arm */}
      <path
        d="M46 44 L46 50 Q46 56 38 56"
        fill="none" stroke="currentColor" strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Mic circle */}
      <circle
        cx="34" cy="56" r="4"
        fill="#5E17EB" opacity={0.3}
        stroke="#5E17EB" strokeWidth="2.5"
      >
        {isHovered && <animate attributeName="r" values="4;5;4" dur="0.8s" repeatCount="indefinite" />}
      </circle>
      {/* Signal waves on hover */}
      {isHovered && (
        <g>
          <path d="M56 26 Q60 34 56 42" fill="none" stroke="#5E17EB" strokeWidth="2" strokeLinecap="round">
            <animate attributeName="opacity" values="0;0.7;0" dur="1s" repeatCount="indefinite" />
          </path>
          <path d="M60 22 Q66 34 60 46" fill="none" stroke="#5E17EB" strokeWidth="1.5" strokeLinecap="round">
            <animate attributeName="opacity" values="0;0.4;0" dur="1s" begin="0.2s" repeatCount="indefinite" />
          </path>
        </g>
      )}
    </svg>
  );
}

// No Ban Icon - Shield with checkmark (Solar Bold Duotone)
export function NoBanIcon({ isHovered }: { isHovered: boolean }) {
  return (
    <svg viewBox="0 0 64 64" className="w-full h-full transition-transform duration-300">
      {/* Shield body */}
      <path
        d="M32 4 L56 14 L56 32 Q56 50 32 60 Q8 50 8 32 L8 14 Z"
        fill="currentColor" opacity={0.15}
        stroke="currentColor" strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Inner shield glow */}
      <path
        d="M32 10 L50 18 L50 32 Q50 46 32 54 Q14 46 14 32 L14 18 Z"
        fill="#5E17EB"
        opacity={isHovered ? 0.15 : 0.08}
        className="transition-opacity duration-300"
      />
      {/* Checkmark */}
      <path
        d="M22 32 L28 38 L42 24"
        fill="none" stroke="#5E17EB" strokeWidth="3"
        strokeLinecap="round" strokeLinejoin="round"
      >
        {isHovered && (
          <animate attributeName="stroke-dasharray" values="0,40;40,0" dur="0.5s" fill="freeze" />
        )}
      </path>
      {/* Shield pulse on hover */}
      {isHovered && (
        <path
          d="M32 4 L56 14 L56 32 Q56 50 32 60 Q8 50 8 32 L8 14 Z"
          fill="none" stroke="#5E17EB" strokeWidth="1.5"
          strokeLinejoin="round"
        >
          <animate attributeName="opacity" values="0.5;0;0.5" dur="1.5s" repeatCount="indefinite" />
          <animateTransform attributeName="transform" type="scale" values="1;1.04;1" dur="1.5s" repeatCount="indefinite" additive="sum" />
        </path>
      )}
    </svg>
  );
}

// Training Icon - Graduation cap (Solar Bold Duotone)
export function TrainingIcon({ isHovered }: { isHovered: boolean }) {
  return (
    <svg viewBox="0 0 64 64" className="w-full h-full transition-transform duration-300">
      {/* Cap top - diamond shape */}
      <polygon
        points="32,8 60,22 32,36 4,22"
        fill="currentColor" opacity={0.15}
        stroke="currentColor" strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Cap top inner fill */}
      <polygon
        points="32,14 52,24 32,34 12,24"
        fill="#5E17EB" opacity={isHovered ? 0.25 : 0.15}
        className="transition-opacity duration-300"
      />
      {/* Left drape */}
      <path
        d="M16 24 L16 42 Q16 48 32 52 Q48 48 48 42 L48 24"
        fill="currentColor" opacity={0.1}
        stroke="currentColor" strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Tassel line */}
      <line
        x1="56" y1="22" x2="56" y2="38"
        stroke="#5E17EB" strokeWidth="2.5" strokeLinecap="round"
      />
      {/* Tassel ball */}
      <circle
        cx="56" cy="40" r="3"
        fill="#5E17EB"
      >
        {isHovered && (
          <animate attributeName="cy" values="40;44;40" dur="0.8s" repeatCount="indefinite" />
        )}
      </circle>
      {/* Book underneath */}
      <rect
        x="20" y="54" width="24" height="4" rx="1"
        fill="#5E17EB" opacity={0.3}
        stroke="#5E17EB" strokeWidth="1.5"
      />
      {/* Sparkle on hover */}
      {isHovered && (
        <g>
          <path d="M8 14 L10 10 L12 14 L16 16 L12 18 L10 22 L8 18 L4 16 Z" fill="#5E17EB" opacity={0.5}>
            <animate attributeName="opacity" values="0;0.5;0" dur="0.8s" repeatCount="indefinite" />
          </path>
        </g>
      )}
    </svg>
  );
}

// Open Code Icon - Code brackets with unlock (Solar Bold Duotone)
export function OpenCodeIcon({ isHovered }: { isHovered: boolean }) {
  return (
    <svg viewBox="0 0 64 64" className="w-full h-full transition-transform duration-300">
      {/* Background panel */}
      <rect
        x="4" y="8" width="56" height="48" rx="6"
        fill="currentColor" opacity={0.15}
        stroke="currentColor" strokeWidth="2.5"
      />
      {/* Left bracket */}
      <path
        d="M20 20 L10 32 L20 44"
        fill="none" stroke="#5E17EB" strokeWidth="3"
        strokeLinecap="round" strokeLinejoin="round"
      >
        {isHovered && <animate attributeName="stroke-width" values="3;4;3" dur="0.6s" />}
      </path>
      {/* Right bracket */}
      <path
        d="M44 20 L54 32 L44 44"
        fill="none" stroke="#5E17EB" strokeWidth="3"
        strokeLinecap="round" strokeLinejoin="round"
      >
        {isHovered && <animate attributeName="stroke-width" values="3;4;3" dur="0.6s" />}
      </path>
      {/* Slash */}
      <line
        x1="36" y1="18" x2="28" y2="46"
        stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
        opacity={0.5}
      />
      {/* Open padlock */}
      <rect
        x="44" y="4" width="14" height="12" rx="2"
        fill="#5E17EB" opacity={0.3}
        stroke="#5E17EB" strokeWidth="2.5"
      />
      <path
        d="M47 4 L47 0 Q47 -5 51 -5 Q55 -5 55 0 L55 2"
        fill="none" stroke="#5E17EB" strokeWidth="2.5" strokeLinecap="round"
        className={`transition-transform duration-300 origin-bottom ${isHovered ? 'rotate-[-15deg]' : ''}`}
      />
      {/* Code lines inside */}
      <line x1="22" y1="30" x2="30" y2="30" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity={0.3} />
      <line x1="24" y1="35" x2="34" y2="35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity={0.3} />
    </svg>
  );
}

// Direct Access Icon - Person with direct arrow (Solar Bold Duotone)
export function DirectAccessIcon({ isHovered }: { isHovered: boolean }) {
  return (
    <svg viewBox="0 0 64 64" className="w-full h-full transition-transform duration-300">
      {/* Person head */}
      <circle
        cx="20" cy="18" r="8"
        fill="currentColor" opacity={0.15}
        stroke="currentColor" strokeWidth="2.5"
      />
      {/* Person body */}
      <path
        d="M6 44 Q6 32 20 32 Q34 32 34 44"
        fill="currentColor" opacity={0.15}
        stroke="currentColor" strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Direct arrow line */}
      <line
        x1="30" y1="20" x2={isHovered ? "50" : "46"}
        y2="20"
        stroke="#5E17EB" strokeWidth="3" strokeLinecap="round"
        className="transition-all duration-300"
      />
      {/* Arrow head */}
      <path
        d={isHovered ? "M46 14 L54 20 L46 26" : "M42 14 L50 20 L42 26"}
        fill="none" stroke="#5E17EB" strokeWidth="3"
        strokeLinecap="round" strokeLinejoin="round"
        className="transition-all duration-300"
      />
      {/* Target/endpoint circle */}
      <circle
        cx="54" cy="20" r="6"
        fill="#5E17EB" opacity={isHovered ? 0.3 : 0.15}
        stroke="#5E17EB" strokeWidth="2.5"
        className="transition-opacity duration-300"
      />
      <circle cx="54" cy="20" r="2" fill="#5E17EB" />
      {/* Chat bubble */}
      <path
        d="M36 38 L58 38 Q62 38 62 42 L62 52 Q62 56 58 56 L44 56 L40 60 L40 56 L38 56 Q36 56 36 52 Z"
        fill="currentColor" opacity={0.15}
        stroke="currentColor" strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Chat dots */}
      <circle cx="44" cy="47" r="2" fill="#5E17EB" opacity={isHovered ? 1 : 0.5} className="transition-opacity duration-300">
        {isHovered && <animate attributeName="opacity" values="0.5;1;0.5" dur="0.8s" repeatCount="indefinite" />}
      </circle>
      <circle cx="49" cy="47" r="2" fill="#5E17EB" opacity={isHovered ? 1 : 0.5} className="transition-opacity duration-300">
        {isHovered && <animate attributeName="opacity" values="0.5;1;0.5" dur="0.8s" begin="0.15s" repeatCount="indefinite" />}
      </circle>
      <circle cx="54" cy="47" r="2" fill="#5E17EB" opacity={isHovered ? 1 : 0.5} className="transition-opacity duration-300">
        {isHovered && <animate attributeName="opacity" values="0.5;1;0.5" dur="0.8s" begin="0.3s" repeatCount="indefinite" />}
      </circle>
    </svg>
  );
}

// Export array for easy mapping
export const guaranteeIcons = [DeliveryIcon, SupportIcon, NoBanIcon, TrainingIcon, OpenCodeIcon, DirectAccessIcon];
