'use client';

import React, { useRef } from 'react';
import { SolarIcon } from '@/components/ui/Icon';

interface ChatInputProps {
  textInput: string;
  setTextInput: (value: string) => void;
  isLoadingAIResponse: boolean;
  onSendMessage: () => void;
  onResetInputs: () => void;
  t: (key: string, fallback: string) => string;
  // Audio props
  isRecording?: boolean;
  recordingTime?: number;
  onStartRecording?: () => void;
  onStopRecording?: () => void;
  onCancelRecording?: () => void;
  recordedAudioBlob?: Blob | null;
  onSendAudio?: () => void;
  // Image props
  selectedImage?: File | null;
  onImageSelect?: (file: File) => void;
  onImageRemove?: () => void;
  imagePreview?: string | null;
}

export function ChatInput({
  textInput,
  setTextInput,
  isLoadingAIResponse,
  onSendMessage,
  onResetInputs,
  t,
  // Audio
  isRecording = false,
  recordingTime = 0,
  onStartRecording,
  onStopRecording,
  onCancelRecording,
  recordedAudioBlob,
  onSendAudio,
  // Image
  selectedImage,
  onImageSelect,
  onImageRemove,
  imagePreview,
}: ChatInputProps) {
  const imageInputRef = useRef<HTMLInputElement>(null);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && onImageSelect) {
      // Validar tipo de imagem
      if (!file.type.startsWith('image/')) {
        return;
      }
      // Validar tamanho (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        return;
      }
      onImageSelect(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (recordedAudioBlob && onSendAudio) {
      onSendAudio();
    } else {
      onSendMessage();
    }
  };

  // Recording mode UI
  if (isRecording) {
    return (
      <div className="p-2 sm:p-2.5 md:p-3 border-t border-border bg-background dark:bg-ajax-depth flex-shrink-0">
        <div className="flex items-center justify-between gap-2 bg-red-50 dark:bg-red-900/20 p-3">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-red-500 animate-pulse" />
            <span className="text-sm font-medium text-red-600 dark:text-red-400">
              {t('chat.recording', 'Gravando...')} {formatTime(recordingTime)}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onCancelRecording}
              className="h-10 w-10 bg-ajax-black/10 dark:bg-ajax-depth text-ajax-black/60 dark:text-ajax-white/70 hover:bg-ajax-black/20 dark:hover:bg-ajax-depth/80 flex items-center justify-center transition-colors"
              title={t('chat.cancelRecording', 'Cancelar')}
            >
              <SolarIcon name="x" className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={onStopRecording}
              className="h-10 w-10 bg-red-600 text-white hover:bg-red-700 flex items-center justify-center transition-colors"
              title={t('chat.stopRecording', 'Parar gravação')}
            >
              <SolarIcon name="mic-off" className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Audio ready to send UI
  if (recordedAudioBlob) {
    return (
      <div className="p-2 sm:p-2.5 md:p-3 border-t border-border bg-background dark:bg-ajax-depth flex-shrink-0">
        <div className="flex items-center justify-between gap-2 bg-purple-50 dark:bg-purple-900/20 p-3">
          <div className="flex items-center gap-3">
            <SolarIcon name="mic" className="h-5 w-5 text-purple-600 dark:text-purple-400" />
            <span className="text-sm font-medium text-purple-600 dark:text-purple-400">
              {t('chat.audioReady', 'Áudio pronto para enviar')}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onCancelRecording}
              className="h-10 w-10 bg-ajax-black/10 dark:bg-ajax-depth text-ajax-black/60 dark:text-ajax-white/70 hover:bg-ajax-black/20 dark:hover:bg-ajax-depth/80 flex items-center justify-center transition-colors"
              title={t('chat.discardAudio', 'Descartar')}
            >
              <SolarIcon name="x" className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={onSendAudio}
              disabled={isLoadingAIResponse}
              className="h-10 w-10 bg-ajax-purple text-white hover:bg-ajax-purple/90 flex items-center justify-center disabled:bg-ajax-black/20 dark:disabled:bg-ajax-white/20 disabled:cursor-not-allowed transition-colors"
              title={t('chat.sendAudio', 'Enviar áudio')}
            >
              {isLoadingAIResponse ? (
                <SolarIcon name="loader-2" className="h-5 w-5 animate-spin" />
              ) : (
                <SolarIcon name="send" className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-2 sm:p-2.5 md:p-3 border-t border-border bg-background dark:bg-ajax-depth flex-shrink-0">
      {/* Image Preview */}
      {imagePreview && selectedImage && (
        <div className="mb-2 relative inline-block">
          <img
            src={imagePreview}
            alt="Preview"
            className="h-20 w-auto border border-ajax-black/15 dark:border-white/15"
          />
          <button
            type="button"
            onClick={onImageRemove}
            className="absolute -top-2 -right-2 h-6 w-6 bg-red-500 text-white flex items-center justify-center hover:bg-red-600 transition-colors"
          >
            <SolarIcon name="x" className="h-4 w-4" />
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex items-center gap-1.5 sm:gap-2">
        {/* Image upload button */}
        {onImageSelect && (
          <>
            <input
              ref={imageInputRef}
              type="file"
              accept="image/jpeg,image/png,image/gif,image/webp"
              onChange={handleImageChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => imageInputRef.current?.click()}
              disabled={isLoadingAIResponse}
              className="h-10 w-10 sm:h-11 sm:w-11 bg-ajax-surface dark:bg-ajax-depth text-ajax-black/60 dark:text-ajax-white/70 hover:bg-ajax-black/10 dark:hover:bg-ajax-depth/80 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex-shrink-0"
              title={t('chat.attachImage', 'Anexar imagem')}
            >
              <SolarIcon name="image" className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>
          </>
        )}

        {/* Audio recording button */}
        {onStartRecording && (
          <button
            type="button"
            onClick={onStartRecording}
            disabled={isLoadingAIResponse}
            className="h-10 w-10 sm:h-11 sm:w-11 bg-ajax-surface dark:bg-ajax-depth text-ajax-black/60 dark:text-ajax-white/70 hover:bg-ajax-black/10 dark:hover:bg-ajax-depth/80 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex-shrink-0"
            title={t('chat.recordAudio', 'Gravar áudio')}
          >
            <SolarIcon name="mic" className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>
        )}

        <textarea
          value={textInput}
          onChange={e => setTextInput(e.target.value)}
          placeholder={selectedImage
            ? t('chat.imagePlaceholder', 'Descreva ou pergunte sobre a imagem...')
            : t('chat.inputPlaceholder', 'Digite sua mensagem...')}
          className="flex-1 min-w-0 h-10 sm:h-11 max-h-[120px] text-[16px] resize-none focus-visible:ring-1 focus-visible:ring-ring ring-offset-background disabled:opacity-60 disabled:cursor-not-allowed bg-ajax-surface dark:bg-ajax-depth border-transparent px-3 sm:px-4 py-2 sm:py-[11px] placeholder:text-ajax-black/55 dark:placeholder:text-ajax-white/55"
          rows={1}
          onKeyDown={e => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              onSendMessage();
            }
          }}
          disabled={isLoadingAIResponse}
        />

        <button
          type="submit"
          disabled={(!textInput.trim() && !selectedImage) || isLoadingAIResponse}
          aria-label="Enviar mensagem"
          className="h-10 w-10 sm:h-11 sm:w-11 bg-ajax-purple text-white hover:bg-ajax-purple/90 flex items-center justify-center disabled:bg-ajax-black/20 dark:disabled:bg-ajax-white/20 disabled:cursor-not-allowed transition-transform active:scale-90 flex-shrink-0"
        >
          {isLoadingAIResponse ? (
            <SolarIcon name="loader-2" className="h-4 w-4 sm:h-5 sm:w-5 animate-spin" />
          ) : (
            <SolarIcon name="send" className="h-4 w-4 sm:h-5 sm:w-5" />
          )}
        </button>
      </form>
    </div>
  );
}
