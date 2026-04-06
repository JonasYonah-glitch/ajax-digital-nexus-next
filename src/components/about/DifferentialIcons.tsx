// Award Icon - Trophy with star (Solar Bold Duotone)
export function AwardIcon({ isHovered }: { isHovered: boolean }) {
  return (
    <svg viewBox="0 0 64 64" className="w-full h-full transition-transform duration-300">
      {/* Trophy cup */}
      <path
        d="M18 8 L46 8 L44 32 C44 40 38 46 32 46 C26 46 20 40 20 32 Z"
        fill="currentColor" opacity={0.15}
        stroke="currentColor" strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Left handle */}
      <path
        d="M18 14 C10 14 6 20 8 28 C10 34 16 32 18 28"
        fill="none" stroke="currentColor" strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Right handle */}
      <path
        d="M46 14 C54 14 58 20 56 28 C54 34 48 32 46 28"
        fill="none" stroke="currentColor" strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Stem */}
      <line x1="32" y1="46" x2="32" y2="52" stroke="currentColor" strokeWidth="2.5" />
      {/* Base */}
      <path
        d="M22 52 L42 52 L44 58 L20 58 Z"
        fill="#5E17EB" opacity={0.25}
        stroke="#5E17EB" strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Star in center */}
      <path
        d="M32 16 L34 22 L40 22 L35 26 L37 32 L32 28 L27 32 L29 26 L24 22 L30 22 Z"
        fill="#5E17EB"
        opacity={isHovered ? 0.9 : 0.6}
        className="transition-opacity duration-300"
      />
      {/* Sparkles on hover */}
      {isHovered && (
        <g>
          <path d="M50 6 L52 2 L54 6 L58 8 L54 10 L52 14 L50 10 L46 8 Z" fill="#5E17EB" opacity={0.6}>
            <animate attributeName="opacity" values="0;0.6;0" dur="0.8s" repeatCount="indefinite" />
          </path>
          <path d="M8 6 L9 3 L10 6 L13 7 L10 8 L9 11 L8 8 L5 7 Z" fill="#5E17EB" opacity={0.4}>
            <animate attributeName="opacity" values="0;0.4;0" dur="0.8s" begin="0.3s" repeatCount="indefinite" />
          </path>
        </g>
      )}
    </svg>
  );
}

// Zap Icon - Lightning bolt with energy ring (Solar Bold Duotone)
export function ZapIcon({ isHovered }: { isHovered: boolean }) {
  return (
    <svg viewBox="0 0 64 64" className="w-full h-full transition-transform duration-300">
      {/* Energy circle background */}
      <circle
        cx="32" cy="32" r="26"
        fill="currentColor" opacity={0.1}
        stroke="currentColor" strokeWidth="2.5"
      />
      {/* Inner ring */}
      <circle
        cx="32" cy="32" r="18"
        fill="#5E17EB" opacity={isHovered ? 0.12 : 0.06}
        stroke="#5E17EB" strokeWidth="1.5"
        strokeDasharray={isHovered ? "0" : "4 4"}
        className="transition-all duration-300"
      />
      {/* Lightning bolt - main */}
      <path
        d="M36 6 L20 34 L30 34 L28 58 L44 28 L34 28 Z"
        fill="currentColor" opacity={0.15}
        stroke="currentColor" strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Lightning bolt - accent fill */}
      <path
        d="M35 12 L24 34 L31 34 L29 52 L42 28 L35 28 Z"
        fill="#5E17EB"
        opacity={isHovered ? 0.5 : 0.3}
        className="transition-opacity duration-300"
      />
      {/* Energy sparks on hover */}
      {isHovered && (
        <g>
          <line x1="8" y1="24" x2="14" y2="24" stroke="#5E17EB" strokeWidth="2.5" strokeLinecap="round">
            <animate attributeName="opacity" values="0;0.7;0" dur="0.5s" repeatCount="indefinite" />
          </line>
          <line x1="50" y1="40" x2="56" y2="40" stroke="#5E17EB" strokeWidth="2.5" strokeLinecap="round">
            <animate attributeName="opacity" values="0;0.7;0" dur="0.5s" begin="0.2s" repeatCount="indefinite" />
          </line>
          <line x1="10" y1="44" x2="16" y2="44" stroke="#5E17EB" strokeWidth="2" strokeLinecap="round">
            <animate attributeName="opacity" values="0;0.5;0" dur="0.5s" begin="0.35s" repeatCount="indefinite" />
          </line>
        </g>
      )}
    </svg>
  );
}

// Heart Icon - Heart with pulse line (Solar Bold Duotone)
export function HeartIcon({ isHovered }: { isHovered: boolean }) {
  return (
    <svg viewBox="0 0 64 64" className="w-full h-full transition-transform duration-300">
      {/* Heart shape */}
      <path
        d="M32 56 C22 48 4 36 4 20 C4 12 10 6 20 6 C26 6 30 9 32 14 C34 9 38 6 44 6 C54 6 60 12 60 20 C60 36 42 48 32 56 Z"
        fill="currentColor" opacity={0.15}
        stroke="currentColor" strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Inner heart fill */}
      <path
        d="M32 50 C24 44 10 34 10 22 C10 16 14 12 22 12 C27 12 30 14 32 18 C34 14 37 12 42 12 C50 12 54 16 54 22 C54 34 40 44 32 50 Z"
        fill="#5E17EB"
        opacity={isHovered ? 0.2 : 0.1}
        className="transition-opacity duration-300"
      >
        {isHovered && (
          <animate attributeName="opacity" values="0.1;0.25;0.1" dur="0.8s" repeatCount="indefinite" />
        )}
      </path>
      {/* Heartbeat / pulse line */}
      <path
        d="M6 34 L14 34 L18 26 L24 42 L28 34 L34 34"
        fill="none" stroke="#5E17EB" strokeWidth="2.5"
        strokeLinecap="round" strokeLinejoin="round"
        opacity={isHovered ? 0.8 : 0.4}
        className="transition-opacity duration-300"
      >
        {isHovered && (
          <animate attributeName="stroke-dasharray" values="0,100;60,0" dur="0.8s" repeatCount="indefinite" />
        )}
      </path>
      {/* Shine highlight */}
      <path
        d="M20 12 C14 12 10 17 10 22"
        fill="none" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" opacity={0.3}
      />
    </svg>
  );
}

// Headphones Icon - Headset with sound bars (Solar Bold Duotone)
export function HeadphonesIcon({ isHovered }: { isHovered: boolean }) {
  return (
    <svg viewBox="0 0 64 64" className="w-full h-full transition-transform duration-300">
      {/* Headband */}
      <path
        d="M10 36 C10 18 18 6 32 6 C46 6 54 18 54 36"
        fill="none" stroke="currentColor" strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Left ear cup */}
      <rect
        x="4" y="32" width="12" height="20" rx="4"
        fill="currentColor" opacity={0.15}
        stroke="currentColor" strokeWidth="2.5"
      />
      <rect
        x="7" y="36" width="6" height="12" rx="2"
        fill="#5E17EB" opacity={isHovered ? 0.35 : 0.2}
        className="transition-opacity duration-300"
      />
      {/* Right ear cup */}
      <rect
        x="48" y="32" width="12" height="20" rx="4"
        fill="currentColor" opacity={0.15}
        stroke="currentColor" strokeWidth="2.5"
      />
      <rect
        x="51" y="36" width="6" height="12" rx="2"
        fill="#5E17EB" opacity={isHovered ? 0.35 : 0.2}
        className="transition-opacity duration-300"
      />
      {/* Mic arm and circle */}
      <path
        d="M48 48 L48 54 Q48 60 40 60"
        fill="none" stroke="currentColor" strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle
        cx="36" cy="60" r="4"
        fill="#5E17EB" opacity={0.3}
        stroke="#5E17EB" strokeWidth="2.5"
      >
        {isHovered && <animate attributeName="r" values="4;5;4" dur="0.6s" repeatCount="indefinite" />}
      </circle>
      {/* Sound bars on hover */}
      {isHovered && (
        <g>
          <rect x="22" y="28" width="3" height="8" rx="1" fill="#5E17EB" opacity={0.5}>
            <animate attributeName="height" values="8;14;8" dur="0.4s" repeatCount="indefinite" />
            <animate attributeName="y" values="28;25;28" dur="0.4s" repeatCount="indefinite" />
          </rect>
          <rect x="27" y="24" width="3" height="16" rx="1" fill="#5E17EB" opacity={0.6}>
            <animate attributeName="height" values="16;10;16" dur="0.4s" begin="0.1s" repeatCount="indefinite" />
            <animate attributeName="y" values="24;27;24" dur="0.4s" begin="0.1s" repeatCount="indefinite" />
          </rect>
          <rect x="32" y="26" width="3" height="12" rx="1" fill="#5E17EB" opacity={0.5}>
            <animate attributeName="height" values="12;18;12" dur="0.4s" begin="0.2s" repeatCount="indefinite" />
            <animate attributeName="y" values="26;23;26" dur="0.4s" begin="0.2s" repeatCount="indefinite" />
          </rect>
          <rect x="37" y="28" width="3" height="8" rx="1" fill="#5E17EB" opacity={0.4}>
            <animate attributeName="height" values="8;14;8" dur="0.4s" begin="0.15s" repeatCount="indefinite" />
            <animate attributeName="y" values="28;25;28" dur="0.4s" begin="0.15s" repeatCount="indefinite" />
          </rect>
        </g>
      )}
    </svg>
  );
}

// Check icon for feature list (Solar Bold Duotone)
export function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-full h-full group-hover:scale-110 transition-transform duration-300">
      <circle
        cx="12" cy="12" r="10"
        fill="#5E17EB" opacity={0.15}
        stroke="currentColor" strokeWidth="2"
      >
        <animate attributeName="stroke-dasharray" values="0,100;63,0" dur="0.8s" fill="freeze" />
      </circle>
      <path
        d="M7 12 L10 15 L17 8"
        fill="none" stroke="#5E17EB" strokeWidth="2.5"
        strokeLinecap="round" strokeLinejoin="round"
      >
        <animate attributeName="stroke-dasharray" values="0,100;20,0" dur="0.5s" begin="0.3s" fill="freeze" />
      </path>
    </svg>
  );
}

// Export array for easy mapping
export const differentialIcons = [AwardIcon, ZapIcon, HeartIcon, HeadphonesIcon];
