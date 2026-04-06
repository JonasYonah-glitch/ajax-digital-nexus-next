'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/hooks/useAuth';
import { useLanguage } from '@/contexts/LanguageContext';
import { SolarIcon } from '@/components/ui/Icon';
import { supabase } from '@/integrations/supabase/client';

export default function ResetPassword() {
  const { updatePassword } = useAuth();
  const { t } = useLanguage();
  const router = useRouter();
  const [searchParams] = useSearchParams();
  const [isLoading, setIsLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [passwordData, setPasswordData] = useState({
    password: '',
    confirmPassword: ''
  });

  useEffect(() => {
    const checkRecoverySession = async () => {
      const tokenHash = searchParams.get('token_hash');
      const type = searchParams.get('type');

      if (tokenHash && type === 'recovery') {
        const { error } = await supabase.auth.verifyOtp({
          token_hash: tokenHash,
          type: 'recovery'
        });

        if (error) {
          setError(t('resetPassword.invalidLink', 'Link de recuperação inválido ou expirado. Você será redirecionado...'));
          setTimeout(() => {
            router.push('/auth');
          }, 3000);
        }
      } else {
        const { data: { session } } = await supabase.auth.getSession();
        if (!session) {
          router.push('/auth');
        }
      }

      setIsLoading(false);
    };

    checkRecoverySession();
  }, [searchParams, navigate]);

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (passwordData.password !== passwordData.confirmPassword) {
      setError(t('resetPassword.passwordMismatch', 'As senhas não coincidem'));
      return;
    }

    if (passwordData.password.length < 6) {
      setError(t('resetPassword.passwordTooShort', 'A senha deve ter pelo menos 6 caracteres'));
      return;
    }

    setIsUpdating(true);
    const { error: updateError } = await updatePassword(passwordData.password);
    setIsUpdating(false);

    if (updateError) {
      setError(t('resetPassword.updateError', 'Erro ao atualizar senha. Tente novamente.'));
    } else {
      setIsSuccess(true);
      setTimeout(() => {
        router.push('/auth');
      }, 2000);
    }
  };

  // Loading State
  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col custom-scrollbar">
        <Header />
        <main className="flex-1 flex items-center justify-center px-4 py-20 sm:py-24 md:py-28 bg-ajax-white dark:bg-ajax-black">
          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-ajax-black/15 dark:border-ajax-purple/40 animate-pulse" />
              <SolarIcon name="loader-2" className="h-8 w-8 animate-spin text-ajax-purple absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
            </div>
            <p className="text-ajax-black/60 dark:text-ajax-white/60 text-sm">{t('resetPassword.verifyingSession', 'Verificando sessão...')}</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // Success State
  if (isSuccess) {
    return (
      <div className="min-h-screen flex flex-col custom-scrollbar">
        <Header />
        <main className="flex-1 flex items-center justify-center px-4 py-20 sm:py-24 md:py-28 bg-ajax-white dark:bg-ajax-black">
          <Card className="w-full max-w-md mx-auto border-2 border-ajax-purple/20 dark:border-ajax-purple/30 bg-ajax-surface dark:bg-ajax-depth">
            <CardHeader className="text-center pb-2">
              <div className="flex items-center justify-center mb-4">
                <div className="w-20 h-20 bg-ajax-purple/10 dark:bg-ajax-purple/20 flex items-center justify-center">
                  <SolarIcon name="check-circle-2" className="h-12 w-12 text-ajax-purple" />
                </div>
              </div>
              <CardTitle className="text-2xl sm:text-3xl font-bold text-ajax-purple dark:text-ajax-purple/80">
                {t('resetPassword.successTitle', 'Senha Redefinida!')}
              </CardTitle>
              <CardDescription className="text-base mt-2 text-ajax-black/60 dark:text-ajax-white/60">
                {t('resetPassword.successDescription', 'Sua senha foi redefinida com sucesso. Você será redirecionado para a página de login.')}
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="flex justify-center">
                <SolarIcon name="loader-2" className="h-5 w-5 animate-spin text-ajax-purple" />
              </div>
            </CardContent>
          </Card>
        </main>
        <Footer />
      </div>
    );
  }

  // Error State (token inválido)
  if (error && error.includes('redirecionado')) {
    return (
      <div className="min-h-screen flex flex-col custom-scrollbar">
        <Header />
        <main className="flex-1 flex items-center justify-center px-4 py-20 sm:py-24 md:py-28 bg-ajax-white dark:bg-ajax-black">
          <Card className="w-full max-w-md mx-auto border-2 border-red-600/20 dark:border-red-600/30 bg-ajax-surface dark:bg-ajax-depth">
            <CardHeader className="text-center pb-2">
              <div className="flex items-center justify-center mb-4">
                <div className="w-20 h-20 bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                  <SolarIcon name="lock" className="h-12 w-12 text-red-500" />
                </div>
              </div>
              <CardTitle className="text-2xl sm:text-3xl font-bold text-red-600 dark:text-red-400">
                {t('resetPassword.invalidLinkTitle', 'Link Inválido')}
              </CardTitle>
              <CardDescription className="text-base mt-2 text-ajax-black/60 dark:text-ajax-white/60">
                {error}
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="flex justify-center">
                <SolarIcon name="loader-2" className="h-5 w-5 animate-spin text-red-500" />
              </div>
            </CardContent>
          </Card>
        </main>
        <Footer />
      </div>
    );
  }

  // Main Form
  return (
    <div className="min-h-screen flex flex-col custom-scrollbar">
      <Header />
      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 py-20 sm:py-24 md:py-28 bg-ajax-white dark:bg-ajax-black relative overflow-hidden">

        <div className="w-full max-w-md mx-auto relative z-10">
          {/* Header */}
          <div className="text-center mb-6 sm:mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-ajax-surface dark:bg-ajax-purple/20 mb-4">
              <SolarIcon name="lock" className="h-8 w-8 sm:h-10 sm:w-10 text-ajax-purple" />
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold gradient-text mb-2">
              {t('resetPassword.title', 'Redefinir Senha')}
            </h1>
            <p className="text-sm sm:text-base text-ajax-black/60 dark:text-ajax-white/60">
              {t('resetPassword.subtitle', 'Digite sua nova senha abaixo')}
            </p>
          </div>

          {/* Card */}
          <Card className="border-2 border-ajax-black/10 dark:border-white/10 bg-ajax-surface dark:bg-ajax-depth">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg sm:text-xl text-ajax-black dark:text-ajax-white">{t('resetPassword.newPassword', 'Nova Senha')}</CardTitle>
              <CardDescription className="text-sm text-ajax-black/60 dark:text-ajax-white/60">
                {t('resetPassword.chooseSecurePassword', 'Escolha uma senha segura para sua conta')}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleUpdatePassword} className="space-y-4 sm:space-y-5">
                {/* Error Message */}
                {error && !error.includes('redirecionado') && (
                  <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
                    <p className="text-sm text-red-600 dark:text-red-400 text-center">{error}</p>
                  </div>
                )}

                {/* Password Field */}
                <div className="space-y-2">
                  <Label htmlFor="new-password" className="text-sm font-medium text-ajax-black/70 dark:text-ajax-white/70">
                    {t('resetPassword.newPassword', 'Nova Senha')}
                  </Label>
                  <div className="relative">
                    <Input
                      id="new-password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder={t('resetPassword.minCharacters', 'Mínimo 6 caracteres')}
                      value={passwordData.password}
                      onChange={(e) => setPasswordData(prev => ({ ...prev, password: e.target.value }))}
                      required
                      minLength={6}
                      className="pr-10 h-11 sm:h-12 text-sm sm:text-base bg-ajax-surface dark:bg-ajax-depth border-ajax-black/15 dark:border-white/15 text-ajax-black dark:text-ajax-white"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-ajax-black/50 hover:text-ajax-black/70 dark:text-ajax-white/50 dark:hover:text-ajax-white/80 transition-colors"
                    >
                      {showPassword ? (
                        <SolarIcon name="eye-off" className="h-4 w-4 sm:h-5 sm:w-5" />
                      ) : (
                        <SolarIcon name="eye" className="h-4 w-4 sm:h-5 sm:w-5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Confirm Password Field */}
                <div className="space-y-2">
                  <Label htmlFor="confirm-new-password" className="text-sm font-medium text-ajax-black/70 dark:text-ajax-white/70">
                    {t('resetPassword.confirmNewPassword', 'Confirmar Nova Senha')}
                  </Label>
                  <div className="relative">
                    <Input
                      id="confirm-new-password"
                      type={showConfirmPassword ? 'text' : 'password'}
                      placeholder={t('resetPassword.typePasswordAgain', 'Digite a senha novamente')}
                      value={passwordData.confirmPassword}
                      onChange={(e) => setPasswordData(prev => ({ ...prev, confirmPassword: e.target.value }))}
                      required
                      minLength={6}
                      className="pr-10 h-11 sm:h-12 text-sm sm:text-base bg-ajax-surface dark:bg-ajax-depth border-ajax-black/15 dark:border-white/15 text-ajax-black dark:text-ajax-white"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-ajax-black/50 hover:text-ajax-black/70 dark:text-ajax-white/50 dark:hover:text-ajax-white/80 transition-colors"
                    >
                      {showConfirmPassword ? (
                        <SolarIcon name="eye-off" className="h-4 w-4 sm:h-5 sm:w-5" />
                      ) : (
                        <SolarIcon name="eye" className="h-4 w-4 sm:h-5 sm:w-5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Password Match Indicator */}
                {passwordData.confirmPassword && (
                  <div className={`flex items-center gap-2 text-sm ${
                    passwordData.password === passwordData.confirmPassword
                      ? 'text-green-600 dark:text-green-400'
                      : 'text-red-600 dark:text-red-400'
                  }`}>
                    {passwordData.password === passwordData.confirmPassword ? (
                      <>
                        <SolarIcon name="check-circle-2" className="h-4 w-4" />
                        <span>{t('resetPassword.passwordsMatch', 'Senhas coincidem')}</span>
                      </>
                    ) : (
                      <>
                        <SolarIcon name="lock" className="h-4 w-4" />
                        <span>{t('resetPassword.passwordsDontMatch', 'Senhas não coincidem')}</span>
                      </>
                    )}
                  </div>
                )}

                {/* Submit Button */}
                <Button
                  type="submit"
                  className="w-full h-11 sm:h-12 text-sm sm:text-base font-semibold bg-ajax-purple hover:bg-ajax-purple/90 shadow-lg shadow-purple-500/25 transition-all duration-300"
                  disabled={isUpdating || passwordData.password !== passwordData.confirmPassword}
                >
                  {isUpdating ? (
                    <>
                      <SolarIcon name="loader-2" className="mr-2 h-4 w-4 sm:h-5 sm:w-5 animate-spin" />
                      {t('resetPassword.resetting', 'Redefinindo...')}
                    </>
                  ) : (
                    t('resetPassword.resetButton', 'Redefinir Senha')
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Help Text */}
          <p className="text-center text-xs sm:text-sm text-ajax-black/55 dark:text-ajax-white/55 mt-6">
            {t('resetPassword.rememberPassword', 'Lembrou sua senha?')}{' '}
            <button
              onClick={() => router.push('/auth')}
              className="text-ajax-purple dark:text-ajax-purple/80 hover:underline font-medium"
            >
              {t('resetPassword.backToLogin', 'Voltar ao login')}
            </button>
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
