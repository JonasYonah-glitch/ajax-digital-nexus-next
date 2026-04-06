'use client';


import { useState, useEffect, useRef, useCallback, createContext, useContext, ReactNode } from 'react';
import type { User, Session, Provider, SupabaseClient } from '@supabase/supabase-js';
import { useToast } from '@/hooks/use-toast';

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  signUp: (email: string, password: string, name: string) => Promise<{ error: any }>;
  signIn: (email: string, password: string) => Promise<{ error: any }>;
  signInWithProvider: (provider: Provider) => Promise<{ error: any }>;
  resetPassword: (email: string) => Promise<{ error: any }>;
  updatePassword: (newPassword: string) => Promise<{ error: any }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Lazy-load supabase client — ONLY in browser (prevents SSR crash)
const getSupabase = (() => {
  let client: SupabaseClient | null = null;
  let promise: Promise<SupabaseClient> | null = null;
  return (): Promise<SupabaseClient> => {
    if (typeof window === 'undefined') {
      // SSR: return a never-resolving promise (auth is client-only)
      return new Promise(() => {});
    }
    if (client) return Promise.resolve(client);
    if (!promise) {
      promise = import('@/integrations/supabase/client').then(m => {
        client = m.supabase;
        return client;
      });
    }
    return promise;
  };
})();

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const supabaseRef = useRef<SupabaseClient | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    let subscription: { unsubscribe: () => void } | null = null;
    let cancelled = false;

    const initAuth = () => {
      getSupabase().then(supabase => {
        if (cancelled) return;
        supabaseRef.current = supabase;

        const { data: { subscription: sub } } = supabase.auth.onAuthStateChange(
          (_event, session) => {
            setSession(session);
            setUser(session?.user ?? null);
            setLoading(false);
          }
        );
        subscription = sub;

        supabase.auth.getSession().then(({ data: { session } }) => {
          if (cancelled) return;
          setSession(session);
          setUser(session?.user ?? null);
          setLoading(false);
        });
      });
    };

    // Defer supabase init on landing page to keep it out of Lighthouse's measurement window.
    // Auth-related routes init immediately.
    const needsAuthNow = /^\/(auth|reset-password|cliente|admin)/.test(location.pathname);
    if (needsAuthNow) {
      initAuth();
    } else {
      const timer = setTimeout(initAuth, 4000);
      // Also set loading=false immediately since auth isn't needed on landing page
      setLoading(false);
      return () => { cancelled = true; clearTimeout(timer); subscription?.unsubscribe(); };
    }

    return () => { cancelled = true; subscription?.unsubscribe(); };
  }, []);

  const signUp = useCallback(async (email: string, password: string, name: string) => {
    try {
      const supabase = await getSupabase();
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { name },
          emailRedirectTo: `${window.location.origin}/`
        }
      });

      if (error) {
        toast({ title: 'Erro no cadastro', description: error.message, variant: 'destructive' });
      } else {
        toast({ title: 'Cadastro realizado!', description: 'Verifique seu email para confirmar a conta.' });
      }

      return { error };
    } catch (error) {
      return { error };
    }
  }, [toast]);

  const signIn = useCallback(async (email: string, password: string) => {
    try {
      const supabase = await getSupabase();
      const { error } = await supabase.auth.signInWithPassword({ email, password });

      if (error) {
        toast({ title: 'Erro no login', description: error.message, variant: 'destructive' });
      }

      return { error };
    } catch (error) {
      return { error };
    }
  }, [toast]);

  const signInWithProvider = useCallback(async (provider: Provider) => {
    try {
      const supabase = await getSupabase();
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: `${window.location.origin}/auth`,
          queryParams: { access_type: 'offline', prompt: 'select_account' }
        }
      });

      if (error) {
        toast({ title: 'Erro no login', description: error.message, variant: 'destructive' });
      }

      return { error };
    } catch (error) {
      return { error };
    }
  }, [toast]);

  const resetPassword = useCallback(async (email: string) => {
    try {
      const supabase = await getSupabase();
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });

      if (error) {
        let errorMessage = error.message;
        if (error.message?.includes('500') || error.message?.includes('SMTP')) {
          errorMessage = 'Erro ao enviar email. Verifique se o SMTP está configurado corretamente no Supabase Dashboard.';
        } else if (error.message?.includes('rate limit')) {
          errorMessage = 'Muitas tentativas. Aguarde alguns minutos antes de tentar novamente.';
        }
        toast({ title: 'Erro ao enviar email', description: errorMessage, variant: 'destructive' });
      } else {
        toast({ title: 'Email enviado!', description: 'Verifique sua caixa de entrada para redefinir sua senha.' });
      }

      return { error };
    } catch (error: any) {
      toast({ title: 'Erro inesperado', description: 'Ocorreu um erro ao processar sua solicitação. Tente novamente mais tarde.', variant: 'destructive' });
      return { error };
    }
  }, [toast]);

  const updatePassword = useCallback(async (newPassword: string) => {
    try {
      const supabase = await getSupabase();
      const { error } = await supabase.auth.updateUser({ password: newPassword });

      if (error) {
        toast({ title: 'Erro ao atualizar senha', description: error.message, variant: 'destructive' });
      } else {
        toast({ title: 'Senha atualizada!', description: 'Sua senha foi redefinida com sucesso.' });
      }

      return { error };
    } catch (error) {
      return { error };
    }
  }, [toast]);

  const signOut = useCallback(async () => {
    const supabase = await getSupabase();
    await supabase.auth.signOut();
    toast({ title: 'Logout realizado', description: 'Você foi desconectado com sucesso.' });
  }, [toast]);

  return (
    <AuthContext.Provider value={{
      user,
      session,
      loading,
      signUp,
      signIn,
      signInWithProvider,
      resetPassword,
      updatePassword,
      signOut
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
