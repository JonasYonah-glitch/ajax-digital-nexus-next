'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { SolarIcon } from '@/components/ui/Icon';
import { useState, useRef, useCallback, useEffect } from 'react';
import { GSAPStagger } from '@/components/motion/GSAPStagger';
import { GSAPReveal } from '@/components/motion/GSAPReveal';
import { useVideoPreload } from '@/hooks/useVideoPreload';
import { useIsMobile } from '@/hooks/use-mobile';

interface TeamMember {
  id: string;
  name: string;
  roleKey: string;
  video?: string;
  videoPosition?: string;
  linkedin?: string;
  instagram?: string;
}

// Cloudinary video URLs with optimization transforms:
// - q_auto: automatic quality selection
// - f_auto: automatic format (WebM for supported browsers)
// - vc_auto: automatic video codec
const teamMembers: TeamMember[] = [
  {
    id: 'jonas',
    name: 'Jonas Rodrigues',
    roleKey: 'team.jonas.role',
    video: 'https://res.cloudinary.com/dtef7wzbg/video/upload/q_auto,f_auto/v1770992203/0131-1_mynlpk.mp4',
    videoPosition: 'center 30%',
    linkedin: 'https://www.linkedin.com/in/jonasdigues/',
    instagram: 'https://www.instagram.com/jonas.digues/',
  },
  {
    id: 'adilson',
    name: 'Adilson Oliveira',
    roleKey: 'team.adilson.role',
    video: 'https://res.cloudinary.com/dtef7wzbg/video/upload/q_auto,f_auto/v1770992204/0131-2_c3fgnl.mp4',
    videoPosition: 'center 10%',
    instagram: 'https://www.instagram.com/oliveira.dev_/',
  },
];

export function Team() {
  const { t } = useLanguage();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [playingVideos, setPlayingVideos] = useState<Set<string>>(new Set());
  const [activeCards, setActiveCards] = useState<Set<string>>(new Set()); // Cards that are visible (mobile)
  const isMobile = useIsMobile();
  const [videosReady, setVideosReady] = useState<Set<string>>(new Set());
  const videoRefs = useRef<{ [key: string]: HTMLVideoElement | null }>({});
  const cardRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
  const observerRef = useRef<IntersectionObserver | null>(null);

  // Use video preload hook
  useVideoPreload();

  // Intersection Observer for mobile auto-play
  useEffect(() => {
    if (!isMobile) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const memberId = entry.target.getAttribute('data-member-id');
          if (!memberId) return;

          const video = videoRefs.current[memberId];

          if (entry.isIntersecting) {
            // Card entered view - activate and play
            setActiveCards(prev => new Set(prev).add(memberId));
            if (video) {
              video.currentTime = 0;
              video.play().catch(() => {});
              setPlayingVideos(prev => new Set(prev).add(memberId));
            }
          } else {
            // Card left view - deactivate and reset
            setActiveCards(prev => {
              const newSet = new Set(prev);
              newSet.delete(memberId);
              return newSet;
            });
            if (video) {
              video.pause();
              video.currentTime = 0;
            }
            setPlayingVideos(prev => {
              const newSet = new Set(prev);
              newSet.delete(memberId);
              return newSet;
            });
          }
        });
      },
      { threshold: 0.5 }
    );

    observerRef.current = observer;

    Object.values(cardRefs.current).forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => {
      observer.disconnect();
    };
  }, [isMobile]);

  // Video end handler - only update playing state, keep active state
  const handleVideoEnd = useCallback((memberId: string) => {
    setPlayingVideos(prev => {
      const newSet = new Set(prev);
      newSet.delete(memberId);
      return newSet;
    });
    // Don't remove from activeCards - keep colors while visible
  }, []);

  const handleMouseEnter = useCallback((index: number, memberId: string, hasVideo: boolean) => {
    setHoveredIndex(index);
    if (!isMobile && hasVideo) {
      const video = videoRefs.current[memberId];
      if (video) {
        video.currentTime = 0;
        video.play().catch(() => {});
        setPlayingVideos(prev => new Set(prev).add(memberId));
      }
    }
  }, [isMobile]);

  const handleMouseLeave = useCallback((memberId: string, hasVideo: boolean) => {
    setHoveredIndex(null);
    if (!isMobile && hasVideo) {
      const video = videoRefs.current[memberId];
      if (video) {
        video.pause();
        setPlayingVideos(prev => {
          const newSet = new Set(prev);
          newSet.delete(memberId);
          return newSet;
        });
      }
    }
  }, [isMobile]);

  return (
    <section id="team" className="py-20 sm:py-24 lg:py-32 relative overflow-hidden">

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <GSAPReveal className="text-left mb-12 sm:mb-16 lg:mb-20">
          <span
            className="inline-block px-4 py-1.5 text-xs font-extrabold tracking-wider uppercase bg-ajax-purple/10 dark:bg-ajax-purple/20 text-ajax-purple mb-6"
            style={{ clipPath: 'polygon(8% 0%, 100% 0%, 92% 100%, 0% 100%)' }}
          >
            {t('team.badge', 'Conheça')}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-6 text-ajax-black dark:text-ajax-white">
            {t('team.title', 'Nosso')} <span className="gradient-text">{t('team.titleHighlight', 'Time')}</span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-ajax-black/60 dark:text-ajax-white/60 max-w-2xl leading-relaxed">
            {t('team.description', 'Profissionais apaixonados por tecnologia e comprometidos em transformar sua visão em realidade digital.')}
          </p>
        </GSAPReveal>

        {/* Team Cards */}
        <GSAPStagger animation="clipWipe" className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 lg:gap-10 max-w-4xl mx-auto">
          {teamMembers.map((member, index) => {
            const isHovered = hoveredIndex === index;
            const hasVideo = !!member.video;
            const isVideoPlaying = playingVideos.has(member.id);
            const isActive = activeCards.has(member.id); // Mobile: card is visible
            const showColors = isMobile ? isActive : (isHovered || isVideoPlaying);

            return (
              <div
                key={member.id}
                ref={(el) => { cardRefs.current[member.id] = el as HTMLDivElement | null; }}
                data-member-id={member.id}
                className="group relative hover:-translate-y-0.5 hover:-translate-x-0.5 transition-transform duration-300"
                onMouseEnter={() => handleMouseEnter(index, member.id, hasVideo)}
                onMouseLeave={() => handleMouseLeave(member.id, hasVideo)}
              >
                {/* Card - square/rectangular, no rounded */}
                <div className={`relative overflow-hidden transition-all duration-500
                  bg-ajax-surface dark:bg-ajax-depth
                  border border-ajax-black/15 dark:border-white/15
                  ${showColors ? 'shadow-[4px_4px_0px_0px_rgba(94,23,235,0.3)] dark:border-ajax-purple/40' : ''}
                `}>
                  {/* Corner triangle detail */}
                  <div className={`absolute top-0 left-0 w-0 h-0 border-t-[32px] border-t-ajax-purple border-r-[32px] border-r-transparent z-30 transition-opacity duration-300 ${showColors ? 'opacity-100' : 'opacity-0'}`} />

                  {/* Media container - square */}
                  <div className="relative aspect-[3/4] overflow-hidden bg-ajax-black/10 dark:bg-ajax-depth">
                    {/* Accent bar */}
                    <div className={`absolute top-0 left-0 w-full h-1 bg-ajax-purple transform origin-left transition-transform duration-500 z-20 ${showColors ? 'scale-x-100' : 'scale-x-0'}`} />

                    {/* Video */}
                    {hasVideo && (
                      <video
                        ref={(el) => { videoRefs.current[member.id] = el; }}
                        src={member.video}
                        muted
                        playsInline
                        preload="auto"
                        crossOrigin="anonymous"
                        aria-hidden="true"
                        onCanPlayThrough={() => setVideosReady(prev => new Set(prev).add(member.id))}
                        onEnded={() => handleVideoEnd(member.id)}
                        className={`w-full h-full object-cover transition-all duration-500 ${showColors ? 'grayscale-0' : 'grayscale'} ${isHovered ? 'scale-105' : 'scale-100'}`}
                        style={{ objectPosition: member.videoPosition || 'center 30%' }}
                      />
                    )}

                    {/* Placeholder for members without video */}
                    {!hasVideo && (
                      <div className={`w-full h-full flex items-center justify-center bg-ajax-surface dark:bg-ajax-depth transition-all duration-500 ${isHovered ? 'scale-105' : 'scale-100'}`}>
                        <span className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-ajax-purple/50">
                          {member.name.charAt(0)}
                        </span>
                      </div>
                    )}

                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent pointer-events-none" />

                    {/* Social links - square buttons */}
                    <div className={`absolute top-4 right-4 flex gap-2 sm:gap-3 transition-all duration-300 z-10 ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-100 sm:opacity-0 translate-y-0 sm:-translate-y-4'}`}>
                      {member.linkedin ? (
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`LinkedIn de ${member.name}`}
                          className="w-11 h-11 sm:w-12 sm:h-12 bg-white/20 flex items-center justify-center text-white hover:bg-ajax-purple transition-all duration-200 hover:scale-110"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <SolarIcon name="linkedin" className="w-5 h-5 sm:w-6 sm:h-6" />
                        </a>
                      ) : (
                        <div
                          className="w-11 h-11 sm:w-12 sm:h-12 bg-ajax-black/20 dark:bg-ajax-white/20 flex items-center justify-center text-ajax-black/50 dark:text-ajax-white/50 cursor-not-allowed"
                          title="LinkedIn não disponível"
                        >
                          <SolarIcon name="linkedin" className="w-5 h-5 sm:w-6 sm:h-6 opacity-50" />
                        </div>
                      )}
                      {member.instagram && (
                        <a
                          href={member.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Instagram de ${member.name}`}
                          className="w-11 h-11 sm:w-12 sm:h-12 bg-white/20 flex items-center justify-center text-white hover:bg-ajax-purple transition-all duration-200 hover:scale-110"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <SolarIcon name="instagram" className="w-5 h-5 sm:w-6 sm:h-6" />
                        </a>
                      )}
                    </div>

                    {/* Name and role */}
                    <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 lg:p-8 z-10">
                      <h3 className="text-2xl lg:text-3xl font-extrabold text-white mb-1 sm:mb-2 drop-shadow-lg">
                        {member.name}
                      </h3>
                      <p className={`font-extrabold text-sm sm:text-base uppercase tracking-wider transition-colors duration-300 drop-shadow-md ${showColors ? 'text-ajax-purple' : 'text-ajax-white/90'}`}>
                        {t(member.roleKey, member.roleKey)}
                      </p>
                    </div>
                  </div>

                  {/* Bottom accent - hard edge */}
                  <div className={`h-1 bg-ajax-purple transform transition-transform duration-500 origin-left ${showColors ? 'scale-x-100' : 'scale-x-0'}`} />
                </div>

                {/* Corner decorations - square */}
                <div className={`absolute -top-2 -left-2 w-5 h-5 border-t-2 border-l-2 border-ajax-purple transition-all duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`} />
                <div className={`absolute -bottom-2 -right-2 w-5 h-5 border-b-2 border-r-2 border-ajax-purple transition-all duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`} />
              </div>
            );
          })}
        </GSAPStagger>

      </div>
    </section>
  );
}
