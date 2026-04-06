'use client';

import { useState, useEffect, useCallback } from 'react';
import { useAuth } from './useAuth';

const CACHE_EXPIRY_DAYS = 15;
const SESSION_ID_KEY = 'chat_session_id';
const LAST_ACTIVITY_KEY = 'chat_last_activity';
const USER_CONTEXT_KEY = 'chat_user_context';

interface ChatContext {
  previousMessages?: number;
  topics?: string[];
  preferences?: Record<string, any>;
  lastInteraction?: string;
}

export function useChatCache() {
  const { user } = useAuth();
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [userContext, setUserContext] = useState<ChatContext | null>(null);
  const [isExpired, setIsExpired] = useState(false);

  /**
   * Gera um novo sessionId único
   */
  const generateSessionId = useCallback((): string => {
    return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }, []);

  /**
   * Obtém ou cria um sessionId
   */
  const getOrCreateSessionId = useCallback((): string => {
    // Se o usuário estiver logado, usar o ID do usuário como parte do sessionId
    if (user?.id) {
      const userSessionId = `user_${user.id}`;
      const stored = localStorage.getItem(SESSION_ID_KEY);
      
      // Se já existe um sessionId e não é do usuário atual, limpar
      if (stored && !stored.startsWith(`user_${user.id}`)) {
        localStorage.removeItem(SESSION_ID_KEY);
        localStorage.removeItem(LAST_ACTIVITY_KEY);
        localStorage.removeItem(USER_CONTEXT_KEY);
      }
      
      // Se não existe ou é diferente, criar novo
      if (!stored || stored !== userSessionId) {
        localStorage.setItem(SESSION_ID_KEY, userSessionId);
        localStorage.setItem(LAST_ACTIVITY_KEY, new Date().toISOString());
        return userSessionId;
      }
      
      return stored;
    }
    
    // Para usuários não logados, usar sessionId do localStorage ou criar novo
    const stored = localStorage.getItem(SESSION_ID_KEY);
    if (stored && !stored.startsWith('user_')) {
      return stored;
    }
    
    const newSessionId = generateSessionId();
    localStorage.setItem(SESSION_ID_KEY, newSessionId);
    localStorage.setItem(LAST_ACTIVITY_KEY, new Date().toISOString());
    return newSessionId;
  }, [user, generateSessionId]);

  /**
   * Verifica se o cache expirou (15 dias sem atividade)
   */
  const checkCacheExpiry = useCallback((): boolean => {
    const lastActivity = localStorage.getItem(LAST_ACTIVITY_KEY);
    
    if (!lastActivity) {
      return true; // Sem atividade registrada, considerar expirado
    }
    
    const lastActivityDate = new Date(lastActivity);
    const now = new Date();
    const daysSinceLastActivity = (now.getTime() - lastActivityDate.getTime()) / (1000 * 60 * 60 * 24);
    
    return daysSinceLastActivity >= CACHE_EXPIRY_DAYS;
  }, []);

  /**
   * Atualiza a última atividade
   */
  const updateLastActivity = useCallback(() => {
    localStorage.setItem(LAST_ACTIVITY_KEY, new Date().toISOString());
    setIsExpired(false);
  }, []);

  /**
   * Reseta o cache (limpa tudo)
   */
  const resetCache = useCallback(() => {
    localStorage.removeItem(SESSION_ID_KEY);
    localStorage.removeItem(LAST_ACTIVITY_KEY);
    localStorage.removeItem(USER_CONTEXT_KEY);
    setSessionId(null);
    setUserContext(null);
    setIsExpired(false);
    
    // Criar novo sessionId
    const newSessionId = getOrCreateSessionId();
    setSessionId(newSessionId);
  }, [getOrCreateSessionId]);

  /**
   * Obtém o contexto do usuário do cache
   */
  const getContext = useCallback((): ChatContext | null => {
    const stored = localStorage.getItem(USER_CONTEXT_KEY);
    if (!stored) {
      return null;
    }
    
    try {
      return JSON.parse(stored);
    } catch {
      return null;
    }
  }, []);

  /**
   * Atualiza o contexto do usuário no cache
   */
  const updateContext = useCallback((context: Partial<ChatContext>) => {
    const currentContext = getContext() || {};
    const newContext: ChatContext = {
      ...currentContext,
      ...context,
      lastInteraction: new Date().toISOString(),
    };
    
    localStorage.setItem(USER_CONTEXT_KEY, JSON.stringify(newContext));
    setUserContext(newContext);
    updateLastActivity();
  }, [getContext, updateLastActivity]);

  /**
   * Inicializa o hook
   */
  useEffect(() => {
    const currentSessionId = getOrCreateSessionId();
    setSessionId(currentSessionId);
    
    const expired = checkCacheExpiry();
    setIsExpired(expired);
    
    if (expired) {
      // Se expirou, resetar o cache mas manter o sessionId
      localStorage.removeItem(USER_CONTEXT_KEY);
      setUserContext(null);
      updateLastActivity(); // Resetar a data de última atividade
    } else {
      // Carregar contexto existente
      const context = getContext();
      setUserContext(context);
    }
  }, [user, getOrCreateSessionId, checkCacheExpiry, getContext, updateLastActivity]);

  /**
   * Limpa o cache quando o usuário faz logout
   */
  useEffect(() => {
    if (!user) {
      // Se não há usuário logado, manter o sessionId mas resetar contexto de usuário
      const context = getContext();
      if (context && Object.keys(context).length > 0) {
        // Manter apenas informações genéricas, remover dados específicos do usuário
        const genericContext: ChatContext = {
          topics: context.topics,
        };
        localStorage.setItem(USER_CONTEXT_KEY, JSON.stringify(genericContext));
        setUserContext(genericContext);
      }
    }
  }, [user, getContext]);

  return {
    sessionId,
    userContext,
    isExpired,
    updateLastActivity,
    updateContext,
    resetCache,
    getContext,
  };
}


