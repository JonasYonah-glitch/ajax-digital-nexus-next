// Website Icon - Monitor with code brackets (Solar Bold Duotone)
export function WebsiteIcon({ isHovered }: { isHovered: boolean }) {
  return (
    <svg viewBox="0 0 64 64" className="w-full h-full transition-transform duration-300">
      {/* Monitor body */}
      <rect
        x="6" y="8" width="52" height="36" rx="4"
        fill="currentColor" opacity={0.15}
        stroke="currentColor" strokeWidth="2.5"
      />
      {/* Screen inner */}
      <rect
        x="10" y="12" width="44" height="28" rx="2"
        fill="#5E17EB" opacity={isHovered ? 0.12 : 0.06}
        className="transition-opacity duration-300"
      />
      {/* Stand */}
      <path
        d="M26 44 L26 50 L20 54 L44 54 L38 50 L38 44"
        fill="currentColor" opacity={0.15}
        stroke="currentColor" strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Code bracket left */}
      <path
        d="M22 22 L16 28 L22 34"
        fill="none" stroke="#5E17EB" strokeWidth="3"
        strokeLinecap="round" strokeLinejoin="round"
        className={`transition-transform duration-300 ${isHovered ? 'translate-x-[-2px]' : ''}`}
      />
      {/* Code bracket right */}
      <path
        d="M42 22 L48 28 L42 34"
        fill="none" stroke="#5E17EB" strokeWidth="3"
        strokeLinecap="round" strokeLinejoin="round"
        className={`transition-transform duration-300 ${isHovered ? 'translate-x-[2px]' : ''}`}
      />
      {/* Code slash */}
      <line
        x1="35" y1="20" x2="29" y2="36"
        stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
        opacity={isHovered ? 1 : 0.6}
        className="transition-opacity duration-300"
      />
      {/* Cursor blink on hover */}
      {isHovered && (
        <rect x="30" y="26" width="2" height="6" fill="#5E17EB">
          <animate attributeName="opacity" values="1;0;1" dur="0.8s" repeatCount="indefinite" />
        </rect>
      )}
    </svg>
  );
}

// Ecommerce Icon - Shopping bag with tag (Solar Bold Duotone)
export function EcommerceIcon({ isHovered }: { isHovered: boolean }) {
  return (
    <svg viewBox="0 0 64 64" className="w-full h-full transition-transform duration-300">
      {/* Bag body */}
      <path
        d="M12 22 L16 56 L48 56 L52 22 Z"
        fill="currentColor" opacity={0.15}
        stroke="currentColor" strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Bag handle */}
      <path
        d="M22 22 L22 16 C22 10 28 6 32 6 C36 6 42 10 42 16 L42 22"
        fill="none" stroke="currentColor" strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Price tag */}
      <rect
        x="26" y="30" width="12" height="16" rx="2"
        fill="#5E17EB" opacity={isHovered ? 0.9 : 0.7}
        className="transition-opacity duration-300"
      />
      <circle cx="32" cy="34" r="2" fill="white" opacity={0.9} />
      {/* Dollar sign on tag */}
      <text
        x="32" y="43" fontSize="8" fontWeight="bold"
        fill="white" textAnchor="middle" fontFamily="Arial"
      >$</text>
      {/* Sparkle on hover */}
      {isHovered && (
        <g>
          <path d="M48 12 L50 8 L52 12 L56 14 L52 16 L50 20 L48 16 L44 14 Z" fill="#5E17EB">
            <animate attributeName="opacity" values="0;1;0" dur="1s" repeatCount="indefinite" />
          </path>
          <path d="M10 14 L11 11 L12 14 L15 15 L12 16 L11 19 L10 16 L7 15 Z" fill="#5E17EB" opacity={0.6}>
            <animate attributeName="opacity" values="0;0.6;0" dur="1s" begin="0.4s" repeatCount="indefinite" />
          </path>
        </g>
      )}
    </svg>
  );
}

// FullStack Icon - Layered stack with connection nodes (Solar Bold Duotone)
export function FullStackIcon({ isHovered }: { isHovered: boolean }) {
  return (
    <svg viewBox="0 0 64 64" className="w-full h-full transition-transform duration-300">
      {/* Bottom layer */}
      <path
        d="M8 44 L32 54 L56 44 L32 34 Z"
        fill="currentColor" opacity={0.15}
        stroke="currentColor" strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Middle layer */}
      <path
        d="M8 32 L32 42 L56 32 L32 22 Z"
        fill="currentColor" opacity={0.15}
        stroke="currentColor" strokeWidth="2.5"
        strokeLinejoin="round"
        className={`transition-transform duration-300 ${isHovered ? 'translate-y-[-1px]' : ''}`}
      />
      {/* Top layer - accent */}
      <path
        d="M8 20 L32 30 L56 20 L32 10 Z"
        fill="#5E17EB" opacity={isHovered ? 0.3 : 0.2}
        stroke="#5E17EB" strokeWidth="2.5"
        strokeLinejoin="round"
        className={`transition-all duration-300 ${isHovered ? 'translate-y-[-2px]' : ''}`}
      />
      {/* Connection dots */}
      <circle cx="32" cy="20" r="3" fill="#5E17EB" />
      <circle cx="32" cy="32" r="3" fill="currentColor" opacity={0.6} />
      <circle cx="32" cy="44" r="3" fill="currentColor" opacity={0.4} />
      {/* Vertical connector */}
      <line
        x1="32" y1="23" x2="32" y2="41"
        stroke="currentColor" strokeWidth="2" strokeDasharray={isHovered ? "0" : "3 3"}
        opacity={0.5}
        className="transition-all duration-300"
      />
      {/* Hover pulse on top layer */}
      {isHovered && (
        <path
          d="M8 20 L32 30 L56 20 L32 10 Z"
          fill="none" stroke="#5E17EB" strokeWidth="1.5"
          opacity={0.4}
        >
          <animate attributeName="opacity" values="0.4;0;0.4" dur="1.2s" repeatCount="indefinite" />
          <animateTransform attributeName="transform" type="translate" values="0,0;0,-3;0,0" dur="1.2s" repeatCount="indefinite" />
        </path>
      )}
    </svg>
  );
}

// WhatsApp API Icon - Chat bubble with API brackets (Solar Bold Duotone)
export function WhatsAppAPIIcon({ isHovered }: { isHovered: boolean }) {
  return (
    <svg viewBox="0 0 64 64" className="w-full h-full transition-transform duration-300">
      {/* Main chat bubble */}
      <path
        d="M8 10 L56 10 Q60 10 60 14 L60 40 Q60 44 56 44 L36 44 L24 54 L24 44 L12 44 Q8 44 8 40 L8 14 Q8 10 12 10 Z"
        fill="currentColor" opacity={0.15}
        stroke="currentColor" strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* API bracket left */}
      <path
        d="M20 20 L14 27 L20 34"
        fill="none" stroke="#5E17EB" strokeWidth="3"
        strokeLinecap="round" strokeLinejoin="round"
      />
      {/* API bracket right */}
      <path
        d="M44 20 L50 27 L44 34"
        fill="none" stroke="#5E17EB" strokeWidth="3"
        strokeLinecap="round" strokeLinejoin="round"
      />
      {/* Connection dots inside */}
      <circle cx="27" cy="27" r="2.5" fill="#5E17EB" opacity={isHovered ? 1 : 0.6} className="transition-opacity duration-300" />
      <circle cx="32" cy="27" r="2.5" fill="#5E17EB" opacity={isHovered ? 1 : 0.6} className="transition-opacity duration-300">
        {isHovered && <animate attributeName="opacity" values="0.6;1;0.6" dur="0.6s" begin="0.1s" repeatCount="indefinite" />}
      </circle>
      <circle cx="37" cy="27" r="2.5" fill="#5E17EB" opacity={isHovered ? 1 : 0.6} className="transition-opacity duration-300">
        {isHovered && <animate attributeName="opacity" values="0.6;1;0.6" dur="0.6s" begin="0.2s" repeatCount="indefinite" />}
      </circle>
      {/* Notification badge */}
      {isHovered && (
        <g>
          <circle cx="56" cy="10" r="8" fill="#5E17EB">
            <animate attributeName="r" values="7;9;7" dur="0.8s" repeatCount="indefinite" />
          </circle>
          <text x="56" y="13" fontSize="9" fontWeight="bold" fill="white" textAnchor="middle" fontFamily="Arial">!</text>
        </g>
      )}
    </svg>
  );
}

// Automation Icon - Gear with lightning bolt (Solar Bold Duotone)
export function AutomationIcon({ isHovered }: { isHovered: boolean }) {
  return (
    <svg viewBox="0 0 64 64" className="w-full h-full transition-transform duration-300">
      {/* Gear outer shape */}
      <path
        d="M28 4 L36 4 L38 10 L44 12 L50 8 L56 14 L52 20 L54 26 L60 28 L60 36 L54 38 L52 44 L56 50 L50 56 L44 52 L38 54 L36 60 L28 60 L26 54 L20 52 L14 56 L8 50 L12 44 L10 38 L4 36 L4 28 L10 26 L12 20 L8 14 L14 8 L20 12 L26 10 Z"
        fill="currentColor" opacity={0.15}
        stroke="currentColor" strokeWidth="2.5"
        strokeLinejoin="round"
      >
        {isHovered && (
          <animateTransform
            attributeName="transform" type="rotate"
            values="0 32 32;360 32 32" dur="6s" repeatCount="indefinite"
          />
        )}
      </path>
      {/* Inner circle */}
      <circle
        cx="32" cy="32" r="12"
        fill="currentColor" opacity={0.1}
        stroke="currentColor" strokeWidth="2.5"
      >
        {isHovered && (
          <animateTransform
            attributeName="transform" type="rotate"
            values="0 32 32;360 32 32" dur="6s" repeatCount="indefinite"
          />
        )}
      </circle>
      {/* Lightning bolt - accent */}
      <path
        d="M35 22 L28 33 L33 33 L29 42 L38 31 L33 31 Z"
        fill="#5E17EB"
        opacity={isHovered ? 1 : 0.7}
        className="transition-opacity duration-300"
      />
      {/* Spark on hover */}
      {isHovered && (
        <g>
          <circle cx="46" cy="10" r="2" fill="#5E17EB">
            <animate attributeName="opacity" values="0;1;0" dur="0.6s" repeatCount="indefinite" />
          </circle>
          <circle cx="18" cy="54" r="2" fill="#5E17EB">
            <animate attributeName="opacity" values="0;1;0" dur="0.6s" begin="0.3s" repeatCount="indefinite" />
          </circle>
        </g>
      )}
    </svg>
  );
}

// CRM Icon - User card with chart (Solar Bold Duotone)
export function CRMIcon({ isHovered }: { isHovered: boolean }) {
  return (
    <svg viewBox="0 0 64 64" className="w-full h-full transition-transform duration-300">
      {/* Card background */}
      <rect
        x="4" y="8" width="56" height="48" rx="6"
        fill="currentColor" opacity={0.15}
        stroke="currentColor" strokeWidth="2.5"
      />
      {/* User avatar circle */}
      <circle cx="20" cy="24" r="8" fill="#5E17EB" opacity={0.25} stroke="#5E17EB" strokeWidth="2.5" />
      {/* User body arc */}
      <path
        d="M10 42 Q10 34 20 34 Q30 34 30 42"
        fill="#5E17EB" opacity={0.15}
        stroke="#5E17EB" strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Divider line */}
      <line x1="36" y1="14" x2="36" y2="50" stroke="currentColor" strokeWidth="1.5" opacity={0.2} />
      {/* Chart bars */}
      <rect
        x="40" y={isHovered ? "32" : "36"} width="5" height={isHovered ? "18" : "14"} rx="1.5"
        fill="#5E17EB" opacity={0.5}
        className="transition-all duration-300"
      />
      <rect
        x="48" y={isHovered ? "24" : "28"} width="5" height={isHovered ? "26" : "22"} rx="1.5"
        fill="#5E17EB" opacity={0.7}
        className="transition-all duration-300"
      />
      {/* Chart trend line */}
      <path
        d="M42 38 L50 28"
        fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
        opacity={isHovered ? 0.8 : 0.4}
        className="transition-opacity duration-300"
      />
      {/* Arrow up indicator on hover */}
      {isHovered && (
        <path d="M50 22 L53 18 L56 22" fill="none" stroke="#5E17EB" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <animate attributeName="opacity" values="0;1;0" dur="1s" repeatCount="indefinite" />
        </path>
      )}
    </svg>
  );
}

// Export array for easy mapping
export const serviceIcons = [WebsiteIcon, EcommerceIcon, FullStackIcon, WhatsAppAPIIcon, AutomationIcon, CRMIcon];
