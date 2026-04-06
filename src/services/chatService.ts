import { supabase } from '@/integrations/supabase/client';

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp?: string;
  hasAudio?: boolean;
  hasImage?: boolean;
  imageDescription?: string;
}

export interface ChatSession {
  session_id: string;
  message: ChatMessage[];
  data_hora_ultima_msg?: string;
  etapa?: string;
  desejo_cliente?: string;
}

export interface ChatAction {
  type: 'button';
  text: string;
  action: string;
  context?: string;
}

export interface ChatResponse {
  response: string;
  responseParts?: string[];
  sessionId: string;
  userName?: string;
  remaining?: number;
  transcription?: string;
  imageAnalysis?: string;
  error?: string;
  actions?: ChatAction[];
}

export interface AudioData {
  data: string; // base64
  format: 'webm' | 'mp3' | 'wav' | 'ogg';
}

export interface ImageData {
  data: string; // base64
  type: 'image/jpeg' | 'image/png' | 'image/gif' | 'image/webp';
}

export const chatService = {
  /**
   * Envia uma mensagem para o chat e recebe resposta
   */
  async sendMessage(
    message: string,
    sessionId: string,
    userId?: string,
    context?: any,
    audio?: AudioData,
    image?: ImageData
  ): Promise<ChatResponse> {
    try {
      // Chamar Edge Function do Supabase
      const { data, error } = await supabase.functions.invoke('chat-ai', {
        body: {
          message,
          sessionId,
          userId,
          context,
          audio,
          image,
        },
      });

      if (error) {
        throw new Error('Erro ao processar mensagem');
      }

      // Verificar erros
      if (data?.error === 'rate_limit' || data?.error === 'blocked' || data?.error === 'spam_detected') {
        return {
          response: data.response || 'Acesso temporariamente restrito.',
          sessionId,
          error: data.error,
          remaining: 0,
        };
      }

      return {
        response: data?.response || data?.answer || 'Desculpe, não consegui processar sua mensagem.',
        responseParts: data?.responseParts,
        sessionId: data?.sessionId || sessionId,
        userName: data?.userName,
        remaining: data?.remaining,
        transcription: data?.transcription,
        imageAnalysis: data?.imageAnalysis,
        actions: data?.actions || [],
      };
    } catch (error) {
      throw error;
    }
  },

  /**
   * Envia áudio para transcrição e resposta
   */
  async sendAudio(
    audioBlob: Blob,
    sessionId: string,
    userId?: string
  ): Promise<ChatResponse> {
    const base64 = await this.blobToBase64(audioBlob);
    const format = this.getAudioFormat(audioBlob.type);

    return this.sendMessage('', sessionId, userId, undefined, {
      data: base64,
      format,
    });
  },

  /**
   * Envia imagem para análise e resposta
   */
  async sendImage(
    imageBlob: Blob,
    message: string,
    sessionId: string,
    userId?: string
  ): Promise<ChatResponse> {
    const base64 = await this.blobToBase64(imageBlob);
    const type = imageBlob.type as ImageData['type'];

    return this.sendMessage(message, sessionId, userId, undefined, undefined, {
      data: base64,
      type,
    });
  },

  /**
   * Converte Blob para base64
   */
  async blobToBase64(blob: Blob): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        // Remove o prefixo "data:...;base64,"
        const base64Data = base64.split(',')[1];
        resolve(base64Data);
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  },

  /**
   * Obtém o formato do áudio a partir do MIME type
   */
  getAudioFormat(mimeType: string): AudioData['format'] {
    if (mimeType.includes('webm')) return 'webm';
    if (mimeType.includes('mp3') || mimeType.includes('mpeg')) return 'mp3';
    if (mimeType.includes('wav')) return 'wav';
    if (mimeType.includes('ogg')) return 'ogg';
    return 'webm'; // default
  },

  /**
   * Busca o histórico de mensagens de uma sessão
   */
  async getChatHistory(sessionId: string): Promise<ChatMessage[]> {
    try {
      const { data, error } = await supabase
        .from('CHAT_AJAX')
        .select('message')
        .eq('session_id', sessionId)
        .order('data_hora_ultima_msg', { ascending: false })
        .limit(1)
        .maybeSingle();

      if (error) {
        // Se a tabela não existir ou não encontrar histórico, retornar array vazio
        return [];
      }

      // O campo message é JSONB, pode ser um array ou objeto
      if (Array.isArray(data.message)) {
        return data.message as unknown as ChatMessage[];
      } else if (typeof data.message === 'object' && data.message !== null) {
        // Se for um objeto único, converter para array
        const messageObj = data.message as unknown as ChatMessage;
        if (messageObj && 'role' in messageObj && 'content' in messageObj) {
          return [messageObj];
        }
      }

      return [];
    } catch (error) {
      return [];
    }
  },

  /**
   * Salva mensagens no histórico
   */
  async saveChatHistory(
    sessionId: string,
    messages: ChatMessage[],
    etapa?: string,
    desejoCliente?: string
  ): Promise<void> {
    try {
      // Verificar se já existe uma sessão
      const { data: existing } = await supabase
        .from('CHAT_AJAX')
        .select('id')
        .eq('session_id', sessionId)
        .limit(1)
        .single();

      const messageData = {
        session_id: sessionId,
        message: messages as any, // JSONB aceita qualquer objeto JSON
        data_hora_ultima_msg: new Date().toISOString(),
        etapa: etapa || null,
        desejo_cliente: desejoCliente || null,
      };

      if (existing) {
        // Atualizar sessão existente
        const { error } = await supabase
          .from('CHAT_AJAX')
          .update(messageData)
          .eq('session_id', sessionId);

        if (error) {
          throw new Error('Erro ao salvar histórico');
        }
      } else {
        // Criar nova sessão
        const { error } = await supabase
          .from('CHAT_AJAX')
          .insert(messageData);

        if (error) {
          throw new Error('Erro ao salvar histórico');
        }
      }
    } catch (error) {
      // Não lançar erro para não interromper o fluxo do chat
    }
  },

  /**
   * Busca o contexto do usuário (se logado)
   */
  async getUserContext(userId: string): Promise<any> {
    try {
      // Por enquanto, retornar null
      // Pode ser expandido para buscar de uma tabela específica de contexto
      return null;
    } catch (error) {
      return null;
    }
  },

  /**
   * Atualiza o contexto do usuário
   */
  async updateUserContext(userId: string, context: any): Promise<void> {
    try {
      // Por enquanto, não fazer nada
      // Pode ser expandido para salvar em uma tabela específica
    } catch (error) {
      // Silenciar erro
    }
  },

  /**
   * Verifica se o cache expirou baseado na última mensagem
   */
  async checkCacheExpiry(sessionId: string): Promise<boolean> {
    try {
      const { data, error } = await supabase
        .from('CHAT_AJAX')
        .select('data_hora_ultima_msg')
        .eq('session_id', sessionId)
        .single();

      if (error || !data || !data.data_hora_ultima_msg) {
        return true; // Sem histórico, considerar expirado
      }

      const lastMessageDate = new Date(data.data_hora_ultima_msg);
      const now = new Date();
      const daysSinceLastMessage = (now.getTime() - lastMessageDate.getTime()) / (1000 * 60 * 60 * 24);

      return daysSinceLastMessage >= 15; // 15 dias de expiração
    } catch (error) {
      return false; // Em caso de erro, não considerar expirado
    }
  },
};

