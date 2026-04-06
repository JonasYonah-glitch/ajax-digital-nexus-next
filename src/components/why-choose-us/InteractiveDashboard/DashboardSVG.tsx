'use client';

import { useMemo } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

const CHART_BARS = [
  { x: 120, height: 45, opacity: 0.4, label: 'Jan' },
  { x: 150, height: 65, opacity: 0.6, label: 'Feb' },
  { x: 180, height: 52, opacity: 0.4, label: 'Mar' },
  { x: 210, height: 75, opacity: 0.8, label: 'Apr' },
  { x: 240, height: 58, opacity: 0.4, label: 'May' },
  { x: 270, height: 68, opacity: 0.6, label: 'Jun' },
  { x: 300, height: 85, opacity: 1, label: 'Jul' },
  { x: 330, height: 72, opacity: 0.6, label: 'Aug' },
] as const;

const SIDEBAR_ICONS = [
  { y: 90, d: "M40 85 L50 95 L40 95 L50 85" },
  { y: 115, d: "M42 112 h6 M42 117 h6 M42 122 h6" },
  { y: 140, d: "M45 135 L40 145 L50 145 Z" },
  { y: 165, d: "M42 162 h6 v6 h-6 Z" },
  { y: 190, d: "M45 185 m-5 0 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0" },
] as const;

interface DashboardSVGProps {
  activeBar: number | null;
  activeCard: number | null;
  onBarHover: (index: number | null) => void;
  onCardHover: (index: number | null) => void;
}

export function DashboardSVG({ activeBar, activeCard, onBarHover, onCardHover }: DashboardSVGProps) {
  const { t } = useLanguage();
  const gridLines = useMemo(() => [170, 190, 210, 230], []);

  return (
    <svg viewBox="0 0 400 300" className="w-full h-auto" style={{ contain: 'layout paint' }}>
      {/* Browser Frame */}
      <rect x="20" y="20" width="360" height="260" fill="none" stroke="#5E17EB" strokeWidth="1" opacity="0.3" />

      {/* Browser Header */}
      <rect x="20" y="20" width="360" height="40" fill="#5E17EB" opacity="0.15" />

      {/* Browser Dots — brand colors only */}
      <rect x="36" y="35" width="10" height="10" fill="#5E17EB" opacity="0.6" />
      <rect x="52" y="35" width="10" height="10" fill="#7B3FFF" opacity="0.6" />
      <rect x="68" y="35" width="10" height="10" fill="#5E17EB" opacity="0.3" />

      {/* URL Bar */}
      <rect x="110" y="32" width="200" height="16" fill="rgba(255,255,255,0.08)" />
      <rect x="118" y="38" width="4" height="4" fill="#5E17EB" />
      <text x="128" y="44" fontSize="9" fill="rgba(255,255,255,0.5)" fontFamily="monospace">ajax.dev.br</text>

      {/* Sidebar */}
      <rect x="30" y="70" width="60" height="200" fill="#5E17EB" />
      {SIDEBAR_ICONS.map((icon, i) => (
        <g key={i}>
          <rect x="35" y={icon.y - 8} width="20" height="20" fill="rgba(255,255,255,0.1)" />
          <path d={icon.d} fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      ))}

      {/* Stats Card 1 — Visitors */}
      <g
        onMouseEnter={() => onCardHover(0)}
        onMouseLeave={() => onCardHover(null)}
        className="cursor-pointer"
      >
        <rect
          x="100" y="80" width="120" height="60"
          fill={activeCard === 0 ? '#5E17EB' : 'rgba(255,255,255,0.06)'}
          stroke={activeCard === 0 ? '#7B3FFF' : 'rgba(255,255,255,0.1)'}
          strokeWidth="1"
        />
        <circle cx="130" cy="110" r="18" fill="none" stroke={activeCard === 0 ? '#ffffff60' : '#5E17EB'} strokeWidth="6" strokeDasharray="50 113" />
        <circle cx="130" cy="110" r="18" fill="none" stroke={activeCard === 0 ? '#ffffffB3' : '#7B3FFF'} strokeWidth="6" strokeDasharray="35 113" strokeDashoffset="-50" />
        <text x="160" y="98" fontSize="9" fill={activeCard === 0 ? '#ffffffCC' : 'rgba(255,255,255,0.5)'} fontWeight="500">{t('dashboard.visitors')}</text>
        <text x="160" y="114" fontSize="14" fill={activeCard === 0 ? '#ffffff' : '#7B3FFF'} fontWeight="bold">2,847</text>
        <text x="160" y="128" fontSize="9" fill={activeCard === 0 ? '#ffffff99' : '#5E17EB'} fontWeight="600">+12.5%</text>
      </g>

      {/* Stats Card 2 — Revenue */}
      <g
        onMouseEnter={() => onCardHover(1)}
        onMouseLeave={() => onCardHover(null)}
        className="cursor-pointer"
      >
        <rect
          x="230" y="80" width="140" height="60"
          fill={activeCard === 1 ? '#7B3FFF' : 'rgba(255,255,255,0.06)'}
          stroke={activeCard === 1 ? '#5E17EB' : 'rgba(255,255,255,0.1)'}
          strokeWidth="1"
        />
        <polyline
          points="310,120 322,110 334,115 346,100 358,105"
          fill="none"
          stroke={activeCard === 1 ? '#ffffffCC' : '#7B3FFF'}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="355" y="102" width="6" height="6" fill={activeCard === 1 ? '#ffffff' : '#5E17EB'} />
        <text x="245" y="98" fontSize="9" fill={activeCard === 1 ? '#ffffffCC' : 'rgba(255,255,255,0.5)'} fontWeight="500">{t('dashboard.revenue')}</text>
        <text x="245" y="114" fontSize="14" fill={activeCard === 1 ? '#ffffff' : '#7B3FFF'} fontWeight="bold">R$ 48,5k</text>
        <text x="245" y="128" fontSize="9" fill={activeCard === 1 ? '#ffffff99' : '#5E17EB'} fontWeight="600">+27.3%</text>
      </g>

      {/* Chart Background */}
      <rect x="100" y="150" width="270" height="115" fill="rgba(255,255,255,0.03)" />

      {/* Grid Lines */}
      {gridLines.map((y, i) => (
        <line key={i} x1="110" y1={y} x2="360" y2={y} stroke="rgba(255,255,255,0.06)" strokeWidth="1" strokeDasharray="4 4" />
      ))}

      {/* Chart Bars */}
      {CHART_BARS.map((bar, index) => {
        const isActive = activeBar === index;
        const height = isActive ? bar.height + 15 : bar.height;
        return (
          <g
            key={index}
            onMouseEnter={() => onBarHover(index)}
            onMouseLeave={() => onBarHover(null)}
            className="cursor-pointer"
          >
            <rect
              x={bar.x}
              y={250 - height}
              width="20"
              height={height}
              fill="#5E17EB"
              opacity={isActive ? 1 : bar.opacity}
            />
            <text x={bar.x + 10} y="262" fontSize="7" fill="rgba(255,255,255,0.35)" textAnchor="middle">{bar.label}</text>
            {isActive && (
              <g>
                <rect x={bar.x - 5} y={250 - height - 25} width="30" height="18" fill="#FAFAFA" />
                <text x={bar.x + 10} y={250 - height - 13} fontSize="9" fill="#131313" textAnchor="middle" fontWeight="bold">
                  {bar.height}%
                </text>
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}
