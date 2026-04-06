'use client';

import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent } from '@/components/ui/card';
import { ChatHeader } from './chat/ChatHeader';
import { ChatMessage } from './chat/ChatMessage';
import { ChatInput } from './chat/ChatInput';
import { SolarIcon } from '@/components/ui/Icon';
import { chatService, ChatMessage as ChatServiceMessage, ChatResponse, ChatAction } from '@/services/chatService';
import { useChatCache } from '@/hooks/useChatCache';
import { useAuth } from '@/hooks/useAuth';
import { useAudioRecording } from '@/hooks/useAudioRecording';
import { findFAQAnswer } from '@/data/faqData';
import { useToast } from '@/hooks/use-toast';
import { analytics } from '@/hooks/useAnalytics';
import { GSAPReveal } from '@/components/motion/GSAPReveal';

const AJAX_HUB_LOGO_URL = '/img/ROXO.svg';

interface Message {
  id: string;
  type: 'text';
  content: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  isError?: boolean;
  hasAudio?: boolean;
  hasImage?: boolean;
  actions?: ChatAction[];
}

export function AIChatSection() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const { toast } = useToast();
  const { sessionId, userContext, updateLastActivity, updateContext } = useChatCache();
  const [textInput, setTextInput] = useState('');

  // Image state
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  // Audio recording
  const {
    isRecording,
    recordingTime,
    recordedAudioBlob,
    startRecording,
    stopRecording,
    cancelRecording,
    resetRecording,
  } = useAudioRecording();

  // Rate limit state
  const [remainingMessages, setRemainingMessages] = useState<number | null>(null);

  const initialMessage = useMemo<Message>(() => ({
    id: 'initial-ai-message',
    type: 'text' as const,
    content: t('chat.welcomeMessage', 'Oi! Sou a Ajax, assistente virtual da Ajax Hub. Posso te ajudar a conhecer nossos servicos ou agendar uma consultoria gratuita.'),
    sender: 'ai' as const,
    timestamp: new Date(),
    actions: [
      { type: 'button', text: t('chat.actionServices', 'Conhecer servicos'), action: 'services', context: 'Quero conhecer os servicos' },
      { type: 'button', text: t('chat.actionBooking', 'Agendar consultoria'), action: 'start_booking', context: 'Quero agendar uma consultoria' },
    ]
  }), [t]);

  const [messages, setMessages] = useState<Message[]>([initialMessage]);
  const [isLoadingAIResponse, setIsLoadingAIResponse] = useState(false);
  const [isLoadingHistory, setIsLoadingHistory] = useState(true);

  const messagesContainerRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback(() => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(scrollToBottom, 100);
    return () => clearTimeout(timer);
  }, [messages, scrollToBottom]);

  // Handle image selection
  const handleImageSelect = (file: File) => {
    setSelectedImage(file);
    const url = URL.createObjectURL(file);
    setImagePreview(url);
  };

  const handleImageRemove = () => {
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }
    setSelectedImage(null);
    setImagePreview(null);
  };

  // Carregar histórico quando a sessão for inicializada
  useEffect(() => {
    const loadChatHistory = async () => {
      if (!sessionId) return;

      try {
        setIsLoadingHistory(true);
        const history = await chatService.getChatHistory(sessionId);

        if (history && history.length > 0) {
          // Converter histórico para formato de Message
          const historyMessages: Message[] = history
            .filter((msg: ChatServiceMessage) => msg.role === 'user' || msg.role === 'assistant')
            .map((msg: ChatServiceMessage & { actions?: ChatAction[] }, index: number) => ({
              id: `history-${index}-${Date.now()}`,
              type: 'text' as const,
              content: msg.content,
              sender: msg.role === 'user' ? 'user' : 'ai',
              timestamp: msg.timestamp ? new Date(msg.timestamp) : new Date(),
              hasAudio: msg.hasAudio,
              hasImage: msg.hasImage,
              actions: msg.actions,
            }));

          if (historyMessages.length > 0) {
            setMessages([initialMessage, ...historyMessages]);
          }
        }
      } catch (error) {
        // Silenciar erro - não crítico
      } finally {
        setIsLoadingHistory(false);
      }
    };

    loadChatHistory();
  }, [sessionId]);

  const resetAllInputModes = () => {
    setTextInput('');
    handleImageRemove();
    resetRecording();
  };

  const handleResponse = (response: ChatResponse, userMessage: Message) => {
    // Check rate limit
    if (response.error === 'rate_limit') {
      toast({
        title: t('chat.rateLimitTitle', 'Limite atingido'),
        description: response.response,
        variant: 'destructive',
      });
      return;
    }

    // Check if user is blocked
    if (response.error === 'blocked') {
      toast({
        title: t('chat.blockedTitle', 'Acesso bloqueado'),
        description: response.response || t('chat.blockedMessage', 'Você foi temporariamente bloqueado. Tente novamente mais tarde.'),
        variant: 'destructive',
      });
      return;
    }

    // Check spam detection
    if (response.error === 'spam_detected') {
      toast({
        title: t('chat.spamTitle', 'Spam detectado'),
        description: response.response || t('chat.spamMessage', 'Mensagens repetitivas detectadas. Por favor, evite enviar mensagens duplicadas.'),
        variant: 'destructive',
      });
      return;
    }

    // Update remaining messages
    if (response.remaining !== undefined) {
      setRemainingMessages(response.remaining);
    }

    const aiResponse: Message = {
      id: `${Date.now()}-ai`,
      type: 'text',
      content: response.response,
      sender: 'ai',
      timestamp: new Date(),
      actions: response.actions,
    };

    setMessages(prev => [...prev, aiResponse]);

    // Atualizar contexto
    updateContext({
      previousMessages: messages.length + 2,
      lastInteraction: new Date().toISOString(),
    } as any);
  };

  // Handle action button click - sends the action context as a message
  const handleActionClick = async (action: ChatAction) => {
    if (!sessionId || isLoadingAIResponse) return;

    // The context or a default message based on action type
    const messageText = action.context || action.text;

    const userMessage: Message = {
      id: `${Date.now()}-user`,
      type: 'text',
      content: messageText,
      sender: 'user',
      timestamp: new Date(),
    };

    // Add user message
    setMessages(prev => [...prev, userMessage]);
    setIsLoadingAIResponse(true);
    updateLastActivity();

    try {
      const response = await chatService.sendMessage(
        messageText,
        sessionId,
        user?.id,
        userContext
      );

      handleResponse(response, userMessage);
    } catch (error) {
      const errorResponse: Message = {
        id: `${Date.now()}-error`,
        type: 'text',
        content: 'Ops! Algo deu errado. Pode tentar de novo?',
        sender: 'ai',
        timestamp: new Date(),
        isError: true,
      };
      setMessages(prev => [...prev, errorResponse]);
    } finally {
      setIsLoadingAIResponse(false);
    }
  };

  const handleTextMessageSend = async () => {
    if ((!textInput.trim() && !selectedImage) || !sessionId) return;

    const userMessageText = textInput.trim();
    const hasImage = !!selectedImage;

    const userMessage: Message = {
      id: `${Date.now()}-user`,
      type: 'text',
      content: userMessageText || (hasImage ? '[Imagem enviada]' : ''),
      sender: 'user',
      timestamp: new Date(),
      hasImage,
    };

    // Adicionar mensagem do usuário imediatamente
    setMessages(prev => [...prev, userMessage]);
    setIsLoadingAIResponse(true);
    updateLastActivity();

    try {
      // Verificar FAQ primeiro (só se não tiver imagem)
      if (!hasImage) {
        const faqAnswer = findFAQAnswer(userMessageText);

        if (faqAnswer) {
          const aiResponse: Message = {
            id: `${Date.now()}-ai`,
            type: 'text',
            content: faqAnswer.answer,
            sender: 'ai',
            timestamp: new Date(),
          };
          setMessages(prev => [...prev, aiResponse]);
          updateContext({
            topics: [...(userContext?.topics || []), faqAnswer.category],
          });
          return;
        }
      }

      // Preparar imagem se selecionada
      let imageData = undefined;
      if (selectedImage) {
        const base64 = await chatService.blobToBase64(selectedImage);
        imageData = {
          data: base64,
          type: selectedImage.type as 'image/jpeg' | 'image/png' | 'image/gif' | 'image/webp',
        };
      }

      // Chamar Edge Function do Supabase
      const response = await chatService.sendMessage(
        userMessageText,
        sessionId,
        user?.id,
        userContext,
        undefined,
        imageData
      );

      handleResponse(response, userMessage);

    } catch (error) {
      const errorResponse: Message = {
        id: `${Date.now()}-error`,
        type: 'text',
        content: 'Ops! Algo deu errado. Pode tentar de novo?',
        sender: 'ai',
        timestamp: new Date(),
        isError: true,
      };
      setMessages(prev => [...prev, errorResponse]);
    } finally {
      setIsLoadingAIResponse(false);
      resetAllInputModes();
    }
  };

  const handleAudioSend = async () => {
    if (!recordedAudioBlob || !sessionId) return;

    const userMessage: Message = {
      id: `${Date.now()}-user`,
      type: 'text',
      content: '[Mensagem de áudio]',
      sender: 'user',
      timestamp: new Date(),
      hasAudio: true,
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoadingAIResponse(true);
    updateLastActivity();

    try {
      const response = await chatService.sendAudio(
        recordedAudioBlob,
        sessionId,
        user?.id
      );

      // Update user message with transcription
      if (response.transcription) {
        setMessages(prev => prev.map(msg =>
          msg.id === userMessage.id
            ? { ...msg, content: response.transcription || '[Áudio]' }
            : msg
        ));
      }

      handleResponse(response, userMessage);

    } catch (error) {
      const errorResponse: Message = {
        id: `${Date.now()}-error`,
        type: 'text',
        content: 'Não consegui processar o áudio. Pode tentar de novo?',
        sender: 'ai',
        timestamp: new Date(),
        isError: true,
      };
      setMessages(prev => [...prev, errorResponse]);
    } finally {
      setIsLoadingAIResponse(false);
      resetRecording();
    }
  };

  const handleStartRecording = () => {
    startRecording(toast, t);
  };

  const handleSendMessage = () => {
    if (textInput.trim() || selectedImage) {
      analytics.chatMessage(true);
      handleTextMessageSend();
    }
  };

  if (isLoadingHistory) {
    return (
      <section id="ai-chat" className="py-24 lg:py-32 relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex items-center justify-center min-h-[400px]">
            <SolarIcon name="loader-2" className="h-8 w-8 animate-spin text-ajax-purple" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="ai-chat" className="py-24 lg:py-32 relative overflow-hidden">

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <GSAPReveal className="text-left mb-12 lg:mb-16">
          <span
            className="inline-block px-4 py-1.5 text-xs font-extrabold tracking-wider uppercase bg-ajax-purple/10 dark:bg-ajax-purple/20 border border-ajax-purple/20 dark:border-ajax-purple/30 text-ajax-purple mb-6"
            style={{ clipPath: 'polygon(5% 0%, 100% 0%, 95% 100%, 0% 100%)' }}
          >
            {t('chat.badge', 'Assistente Virtual')}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-6 text-ajax-black dark:text-ajax-white">
            {t('chat.titlePart1', 'Nossa')} <span className="gradient-text">{t('chat.titlePart2', 'Ajax')}</span>
          </h2>
          <p className="text-lg sm:text-xl text-ajax-black/60 dark:text-ajax-white/60 max-w-2xl leading-relaxed">
            {t('chat.description.simplified', 'Nossa assistente virtual esta pronta para te ajudar!')}
          </p>
        </GSAPReveal>

        {/* Chat Card */}
        <GSAPReveal delay={0.15} className="max-w-xl sm:max-w-2xl lg:max-w-3xl xl:max-w-4xl mx-auto">
          {/* Card with hard-edge shadow */}
          <div className="relative">
            <div className="absolute -inset-1 bg-ajax-purple/10 dark:bg-ajax-purple/15" />

            <Card className="relative bg-ajax-white dark:bg-ajax-depth border border-ajax-black/15 dark:border-white/15 shadow-2xl flex flex-col h-[55vh] sm:h-[65vh] lg:h-[75vh] max-h-[400px] sm:max-h-[550px] lg:max-h-[700px] overflow-hidden">
              {/* Top accent bar */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-ajax-purple" />

              <ChatHeader
                logoUrl={AJAX_HUB_LOGO_URL}
                title={t('chat.cardTitle', 'Chat IA Ajax Hub')}
                logoAlt={t('chat.logoAlt', "Ajax Hub Logo")}
              />
              <CardContent className="flex-1 flex flex-col p-0 overflow-hidden bg-ajax-white dark:bg-ajax-depth">
                <div ref={messagesContainerRef} className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 custom-chat-scrollbar" style={{ scrollBehavior: 'smooth' }}>
                  {messages.map((message) => (
                    <ChatMessage
                      key={message.id}
                      message={message}
                      logoUrl={AJAX_HUB_LOGO_URL}
                      onActionClick={handleActionClick}
                    />
                  ))}
                  {isLoadingAIResponse && (
                    <div className="flex gap-3 justify-start animate-fade-in">
                      <div className="flex gap-3 max-w-[85%] sm:max-w-[80%]">
                        <div className="relative w-9 h-9 sm:w-10 sm:h-10 flex-shrink-0 bg-ajax-surface dark:bg-ajax-black border-2 border-ajax-purple/50 shadow-lg p-1.5">
                          <img src={AJAX_HUB_LOGO_URL} alt="Ajax - Assistente Virtual Ajax Hub" className="w-full h-full object-cover relative z-10" width="40" height="40" loading="lazy" />
                        </div>
                        <div className="px-4 py-3 bg-ajax-surface dark:bg-ajax-black border border-ajax-black/15 dark:border-white/15">
                          <div className="flex items-center gap-2">
                            <div className="flex gap-1">
                              <span className="w-2 h-2 bg-ajax-purple animate-bounce" style={{ animationDelay: '0ms' }} />
                              <span className="w-2 h-2 bg-ajax-purple animate-bounce" style={{ animationDelay: '150ms' }} />
                              <span className="w-2 h-2 bg-ajax-purple animate-bounce" style={{ animationDelay: '300ms' }} />
                            </div>
                            <span className="text-sm text-ajax-black/55 dark:text-ajax-white/55">{t('chat.aiTyping', 'Digitando...')}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <ChatInput
                  textInput={textInput}
                  setTextInput={setTextInput}
                  isLoadingAIResponse={isLoadingAIResponse}
                  onSendMessage={handleSendMessage}
                  onResetInputs={resetAllInputModes}
                  t={t}
                  // Audio props
                  isRecording={isRecording}
                  recordingTime={recordingTime}
                  onStartRecording={handleStartRecording}
                  onStopRecording={stopRecording}
                  onCancelRecording={cancelRecording}
                  recordedAudioBlob={recordedAudioBlob}
                  onSendAudio={handleAudioSend}
                  // Image props
                  selectedImage={selectedImage}
                  onImageSelect={handleImageSelect}
                  onImageRemove={handleImageRemove}
                  imagePreview={imagePreview}
                />
              </CardContent>
            </Card>
          </div>

          {/* Rate limit indicator */}
          {remainingMessages !== null && remainingMessages < 10 && (
            <div className="mt-3 text-center text-sm text-ajax-black/55 dark:text-ajax-white/55">
              {t('chat.remainingMessages', 'Mensagens restantes')}: {remainingMessages}
            </div>
          )}
        </GSAPReveal>

      </div>
    </section>
  );
}
