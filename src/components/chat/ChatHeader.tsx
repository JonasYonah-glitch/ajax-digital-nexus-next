
import React from 'react';

const CardHeaderMock = ({ children, ...props }) => <div {...props}>{children}</div>;
const CardTitleMock = ({ children, ...props }) => <h3 {...props}>{children}</h3>;

interface ChatHeaderProps {
  logoUrl: string;
  title: string;
  logoAlt: string;
}

export function ChatHeader({ logoUrl, title, logoAlt }: ChatHeaderProps) {
  return (
    <CardHeaderMock className="bg-ajax-purple text-white py-3 sm:py-3.5 px-4 sm:px-5 flex-shrink-0">
      <CardTitleMock className="flex items-center gap-2.5 sm:gap-3 text-sm sm:text-md md:text-lg font-semibold">
        <div className="relative bg-white/95 dark:bg-ajax-white/95 flex items-center justify-center shadow-lg shadow-purple-900/30 border-2 border-white/60 p-1.5 sm:p-2 group hover:scale-105 transition-transform duration-300">
          {/* Glow ring */}
          <div className="absolute inset-[-2px] bg-ajax-purple/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <img
            src={logoUrl}
            alt={logoAlt}
            className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 relative z-10"
          />
        </div>
        <span className="drop-shadow-sm">{title}</span>
        {/* Online indicator */}
        <div className="flex items-center gap-1.5 ml-auto">
          <div className="w-2 h-2 bg-green-400 animate-pulse shadow-sm shadow-green-400/50" />
          <span className="text-xs text-white/80 hidden sm:inline">Online</span>
        </div>
      </CardTitleMock>
    </CardHeaderMock>
  );
}
