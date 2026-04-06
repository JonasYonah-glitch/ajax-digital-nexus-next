'use client';

import React, { useMemo, memo, useCallback } from 'react';
import { SolarIcon } from '@/components/ui/Icon';

interface ChatAction {
  type: 'button';
  text: string;
  action: string;
  context?: string;
}

interface Message {
  id: string;
  type: 'text' | 'image' | 'audio';
  content: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  isError?: boolean;
  fileName?: string;
  actions?: ChatAction[];
}

interface ChatMessageProps {
  message: Message;
  logoUrl: string;
  onActionClick?: (action: ChatAction) => void;
}

// Simple markdown parser for chat messages
function parseMarkdown(text: string): string {
  if (!text) return '';

  let html = text
    // Escape HTML first
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    // Bold: **text** or __text__
    .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold">$1</strong>')
    .replace(/__(.*?)__/g, '<strong class="font-semibold">$1</strong>')
    // Italic: *text* or _text_
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/_([^_]+)_/g, '<em>$1</em>')
    // Code inline: `code`
    .replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 bg-ajax-black/10 dark:bg-ajax-depth text-sm font-mono">$1</code>')
    // Links: [text](url)
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-ajax-purple dark:text-[#7B3FFF] underline hover:text-ajax-purple/80 dark:hover:text-[#7B3FFF]/80">$1</a>')
    // Line breaks
    .replace(/\n/g, '<br />');

  return html;
}

// Render parsed markdown safely
function MarkdownContent({ content, className = '' }: { content: string; className?: string }) {
  const html = useMemo(() => parseMarkdown(content), [content]);

  return (
    <div
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

// Action button component
function ActionButton({ action, onClick }: { action: ChatAction; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="group flex items-center gap-2 px-4 py-2.5 bg-ajax-purple hover:bg-ajax-purple/90 text-white text-sm font-medium shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
    >
      {action.action === 'start_booking' && <SolarIcon name="calendar" className="w-4 h-4" />}
      <span>{action.text}</span>
      <SolarIcon name="arrow-right" className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
    </button>
  );
}

function ChatMessageComponent({ message, logoUrl, onActionClick }: ChatMessageProps) {
  const isUser = message.sender === 'user';

  const handleActionClick = useCallback((action: ChatAction) => {
    onActionClick?.(action);
  }, [onActionClick]);

  const messageContent = useMemo(() => {
    switch (message.type) {
      case 'text':
        return (
          <MarkdownContent
            content={message.content}
            className={`text-sm leading-relaxed ${message.isError ? 'text-red-500 dark:text-red-400' : ''}`}
          />
        );
      case 'image':
        return (
          <img
            src={message.content}
            alt={message.fileName || 'Imagem enviada'}
            className="max-w-[280px] sm:max-w-xs max-h-64 object-contain cursor-pointer transition-transform hover:scale-105"
            width="280"
            height="256"
            onClick={() => window.open(message.content, '_blank')}
          />
        );
      case 'audio':
        return (
          <div className="w-full max-w-[280px] sm:max-w-xs p-1.5 bg-black/5 dark:bg-white/5">
            <audio controls src={message.content} className="w-full h-10" />
          </div>
        );
      default:
        return null;
    }
  }, [message.type, message.content, message.isError, message.fileName]);

  const formattedTime = useMemo(() => {
    return message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }, [message.timestamp]);

  return (
    <div className={`flex gap-2 sm:gap-3 ${isUser ? 'justify-end' : 'justify-start'} animate-fade-in`}>
      <div className={`flex gap-2 sm:gap-3 max-w-[88%] sm:max-w-[82%] ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
        {/* Avatar */}
        <div className={`relative w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center text-white text-sm font-medium flex-shrink-0 ${
          isUser
            ? 'bg-ajax-purple shadow-lg shadow-purple-500/30'
            : 'bg-ajax-surface dark:bg-ajax-depth border-2 border-purple-400/30 dark:border-purple-500/30 shadow-lg shadow-purple-500/10'
        }`}>
          {isUser ? (
            <SolarIcon name="user" className="h-4.5 w-4.5" />
          ) : (
            <>
              <div className="absolute inset-0 bg-ajax-purple/10 animate-pulse" />
              <img src={logoUrl} alt="AI Avatar" className="w-full h-full object-cover p-1.5 relative z-10" width="40" height="40" />
            </>
          )}
        </div>

        {/* Message Content */}
        <div className="flex flex-col gap-2">
          {/* Message Bubble */}
          <div className={`px-4 py-3 transition-all duration-200 ${
            isUser
              ? 'bg-ajax-purple text-white shadow-lg shadow-purple-500/20'
              : 'bg-ajax-white dark:bg-ajax-depth/80 text-ajax-black/80 dark:text-ajax-white/80 shadow-md border border-ajax-black/10 dark:border-white/15'
          }`}>
            {messageContent}

            {/* Timestamp */}
            <div className={`text-[10px] mt-2 flex items-center gap-1 ${
              isUser ? 'text-purple-200' : 'text-ajax-black/50 dark:text-ajax-white/55'
            }`}>
              <SolarIcon name="clock" className="h-3 w-3" />
              {formattedTime}
            </div>
          </div>

          {/* Action Buttons (only for AI messages) */}
          {!isUser && message.actions && message.actions.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-1 ml-1">
              {message.actions.map((action, index) => (
                <ActionButton
                  key={index}
                  action={action}
                  onClick={() => handleActionClick(action)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Memoized ChatMessage to prevent unnecessary re-renders
export const ChatMessage = memo(ChatMessageComponent, (prevProps, nextProps) => {
  return (
    prevProps.message.id === nextProps.message.id &&
    prevProps.message.content === nextProps.message.content &&
    prevProps.logoUrl === nextProps.logoUrl
  );
});
