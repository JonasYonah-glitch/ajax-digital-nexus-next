'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { useAuth } from '@/hooks/useAuth';
import { useLanguage } from '@/contexts/LanguageContext';
import { SolarIcon } from '@/components/ui/Icon';

// SVG Icons for social providers
const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
  </svg>
);

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
  </svg>
);

interface AuthStepProps {
  onAuthenticated: () => void;
  onSkip: () => void;
}

export function AuthStep({ onAuthenticated, onSkip }: AuthStepProps) {
  const { t } = useLanguage();
  const { signIn, signUp, signInWithProvider, loading } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleProviderLogin = async (provider: 'google' | 'github') => {
    setIsSubmitting(true);
    await signInWithProvider(provider);
    setIsSubmitting(false);
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.email.trim()) {
      newErrors.email = t('auth.emailRequired', 'Email é obrigatório');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = t('auth.emailInvalid', 'Email inválido');
    }

    if (!formData.password) {
      newErrors.password = t('auth.passwordRequired', 'Senha é obrigatória');
    } else if (formData.password.length < 6) {
      newErrors.password = t('auth.passwordMinLength', 'Senha deve ter pelo menos 6 caracteres');
    }

    if (!isLogin) {
      if (!formData.name.trim()) {
        newErrors.name = t('auth.nameRequired', 'Nome é obrigatório');
      }
      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = t('auth.passwordMismatch', 'Senhas não conferem');
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    if (isLogin) {
      const { error } = await signIn(formData.email, formData.password);
      if (!error) {
        onAuthenticated();
      }
    } else {
      const { error } = await signUp(formData.email, formData.password, formData.name);
      if (!error) {
        onAuthenticated();
      }
    }

    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 sm:px-6">
      <div className="bg-card dark:bg-slate-800/60 shadow-xl p-6 sm:p-8 border border-border/60">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-2">
            {isLogin
              ? t('auth.loginTitle', 'Entrar na sua conta')
              : t('auth.registerTitle', 'Criar conta')
            }
          </h2>
          <p className="text-muted-foreground text-sm">
            {t('auth.subtitle', 'Acesse para agendar sua reunião e acompanhar seus agendamentos')}
          </p>
        </div>

        {/* Social Login Buttons */}
        <div className="space-y-3 mb-6">
          <Button
            type="button"
            variant="outline"
            className="w-full h-12 text-base font-medium gap-3 hover:bg-accent"
            onClick={() => handleProviderLogin('google')}
            disabled={isSubmitting || loading}
          >
            <GoogleIcon />
            {t('auth.continueWithGoogle', 'Continuar com Google')}
          </Button>

          <Button
            type="button"
            variant="outline"
            className="w-full h-12 text-base font-medium gap-3 hover:bg-accent"
            onClick={() => handleProviderLogin('github')}
            disabled={isSubmitting || loading}
          >
            <GitHubIcon />
            {t('auth.continueWithGitHub', 'Continuar com GitHub')}
          </Button>
        </div>

        <div className="relative my-6">
          <Separator />
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-card dark:bg-slate-800 px-3 text-xs text-muted-foreground uppercase">
            {t('auth.or', 'ou')}
          </span>
        </div>

        {/* Email/Password Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div className="space-y-2">
              <Label htmlFor="name" className="text-sm font-medium">
                {t('auth.name', 'Nome completo')}
              </Label>
              <div className="relative">
                <SolarIcon name="user" className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={t('auth.namePlaceholder', 'Seu nome')}
                  className={`pl-10 h-11 ${errors.name ? 'border-red-500' : ''}`}
                />
              </div>
              {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-medium">
              {t('auth.email', 'Email')}
            </Label>
            <div className="relative">
              <SolarIcon name="mail" className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder={t('auth.emailPlaceholder', 'seu@email.com')}
                className={`pl-10 h-11 ${errors.email ? 'border-red-500' : ''}`}
              />
            </div>
            {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-sm font-medium">
              {t('auth.password', 'Senha')}
            </Label>
            <div className="relative">
              <SolarIcon name="lock" className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                className={`pl-10 h-11 ${errors.password ? 'border-red-500' : ''}`}
              />
            </div>
            {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}
          </div>

          {!isLogin && (
            <div className="space-y-2">
              <Label htmlFor="confirmPassword" className="text-sm font-medium">
                {t('auth.confirmPassword', 'Confirmar senha')}
              </Label>
              <div className="relative">
                <SolarIcon name="lock" className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className={`pl-10 h-11 ${errors.confirmPassword ? 'border-red-500' : ''}`}
                />
              </div>
              {errors.confirmPassword && <p className="text-red-500 text-sm">{errors.confirmPassword}</p>}
            </div>
          )}

          <Button
            type="submit"
            className="w-full h-12 text-base font-medium mt-6"
            disabled={isSubmitting || loading}
          >
            {(isSubmitting || loading) ? (
              <SolarIcon name="loader-2" className="w-5 h-5 animate-spin" />
            ) : (
              <>
                {isLogin ? t('auth.loginButton', 'Entrar') : t('auth.registerButton', 'Criar conta')}
                <SolarIcon name="arrow-right" className="w-4 h-4 ml-2" />
              </>
            )}
          </Button>
        </form>

        {/* Toggle Login/Register */}
        <div className="mt-6 text-center">
          <p className="text-sm text-muted-foreground">
            {isLogin
              ? t('auth.noAccount', 'Não tem uma conta?')
              : t('auth.hasAccount', 'Já tem uma conta?')
            }{' '}
            <button
              type="button"
              onClick={() => {
                setIsLogin(!isLogin);
                setErrors({});
              }}
              className="text-primary hover:underline font-medium"
            >
              {isLogin
                ? t('auth.register', 'Cadastre-se')
                : t('auth.login', 'Faça login')
              }
            </button>
          </p>
        </div>

        {/* Skip Option */}
        <div className="mt-4 text-center">
          <Button
            type="button"
            variant="ghost"
            onClick={onSkip}
            className="text-muted-foreground hover:text-foreground text-sm"
          >
            {t('auth.continueWithoutAccount', 'Continuar sem conta')}
          </Button>
        </div>
      </div>
    </div>
  );
}
