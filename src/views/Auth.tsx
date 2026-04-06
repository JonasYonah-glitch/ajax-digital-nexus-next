'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useGSAP } from '@gsap/react';
import { gsap } from '@/lib/gsap-setup';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useAuth } from '@/hooks/useAuth';
import { useLanguage } from '@/contexts/LanguageContext';
import { SolarIcon } from '@/components/ui/Icon';
import { Separator } from '@/components/ui/separator';
import { SEO } from '@/components/SEO';
import { PAGE_SEO } from '@/config/seo';

export default function Auth() {
  const {
    user,
    signIn,
    signUp,
    signInWithProvider,
    resetPassword,
    loading
  } = useAuth();
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState(false);

  useGSAP(() => {
    gsap.fromTo(
      containerRef.current,
      { opacity: 0, y: 32 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
    );
  }, { scope: containerRef });
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [isSendingReset, setIsSendingReset] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    confirmPassword: ''
  });

  // Redirect if already authenticated
  if (user) {
    return <Navigate href="/cliente" replace />;
  }

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    await signIn(formData.email, formData.password);
    setIsLoading(false);
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert(t('auth.passwordMismatch', 'As senhas não coincidem'));
      return;
    }
    setIsLoading(true);
    await signUp(formData.email, formData.password, formData.name);
    setIsLoading(false);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-ajax-white dark:bg-ajax-black">
        <div className="flex flex-col items-center gap-4">
          <div className="relative">
            <SolarIcon name="loader-2" className="h-12 w-12 animate-spin text-ajax-purple" />
            <div className="absolute inset-0 h-12 w-12 bg-ajax-purple/20 animate-ping" />
          </div>
          <p className="text-ajax-purple dark:text-ajax-purple/70 animate-pulse">{t('auth.loading', 'Carregando...')}</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <SEO
        title={PAGE_SEO.auth.title}
        description={PAGE_SEO.auth.description}
        keywords={PAGE_SEO.auth.keywords}
        url={PAGE_SEO.auth.path}
        noindex={true}
      />
      <div className="min-h-screen flex flex-col custom-scrollbar">
        <Header />

      {/* Main Content with animated background */}
      <main className="flex-1 relative overflow-hidden bg-ajax-white dark:bg-ajax-black">

        <div
          ref={containerRef}
          className="container mx-auto max-w-md relative z-10 pt-24 pb-16 px-4"
        >
          {/* Header with icon */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-ajax-purple mb-4 shadow-lg shadow-ajax-purple/30">
              <SolarIcon name="shield" className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-ajax-black dark:text-ajax-white mb-3">
              {t('auth.title', 'Área do')} <span className="gradient-text">{t('auth.titleHighlight', 'Cliente')}</span>
            </h1>
            <p className="text-ajax-black/60 dark:text-ajax-white/60 text-sm sm:text-base">
              {t('auth.subtitle', 'Acesse sua conta para gerenciar seus serviços')}
            </p>
          </div>

          {/* Auth Card */}
          <Card className="border-2 border-ajax-black/10 dark:border-white/10 bg-ajax-surface dark:bg-ajax-depth">
            <Tabs defaultValue="signin" className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-ajax-surface dark:bg-ajax-depth p-1 m-4 mb-0" style={{ width: 'calc(100% - 2rem)' }}>
                <TabsTrigger
                  value="signin"
                  className="data-[state=active]:bg-ajax-purple data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300"
                >
                  {t('auth.signIn', 'Entrar')}
                </TabsTrigger>
                <TabsTrigger
                  value="signup"
                  className="data-[state=active]:bg-ajax-purple data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300"
                >
                  {t('auth.signUp', 'Cadastrar')}
                </TabsTrigger>
              </TabsList>

              <TabsContent value="signin">
                <CardHeader className="pb-4">
                  <CardTitle className="text-ajax-black dark:text-ajax-white flex items-center gap-2">
                    <SolarIcon name="sparkles" className="h-5 w-5 text-ajax-purple dark:text-ajax-purple/80" />
                    {t('auth.loginTitle', 'Fazer Login')}
                  </CardTitle>
                  <CardDescription className="text-ajax-black/60 dark:text-ajax-white/60">
                    {t('auth.loginDescription', 'Entre com suas credenciais para acessar sua conta')}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSignIn} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="signin-email" className="text-ajax-black/70 dark:text-ajax-white/70">{t('auth.email', 'Email')}</Label>
                      <div className="relative">
                        <SolarIcon name="mail" className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ajax-black/40 dark:text-ajax-white/40" />
                        <Input
                          id="signin-email"
                          type="email"
                          placeholder={t('auth.emailPlaceholder', 'seu@email.com')}
                          value={formData.email}
                          onChange={e => handleInputChange('email', e.target.value)}
                          required
                          className="pl-10 bg-ajax-surface dark:bg-ajax-depth border-ajax-black/15 dark:border-white/15 text-ajax-black dark:text-ajax-white placeholder:text-ajax-black/40 dark:placeholder:text-ajax-white/40 focus:border-ajax-purple focus:ring-ajax-purple/20 transition-all"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="signin-password" className="text-ajax-black/70 dark:text-ajax-white/70">{t('auth.password', 'Senha')}</Label>
                        <button
                          type="button"
                          onClick={() => setShowForgotPassword(true)}
                          className="text-sm text-ajax-purple dark:text-ajax-purple/80 hover:text-ajax-purple dark:hover:text-ajax-purple/70 hover:underline transition-colors"
                        >
                          {t('auth.forgotPassword', 'Esqueci minha senha')}
                        </button>
                      </div>
                      <div className="relative">
                        <SolarIcon name="lock" className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ajax-black/40 dark:text-ajax-white/40" />
                        <Input
                          id="signin-password"
                          type={showPassword ? "text" : "password"}
                          value={formData.password}
                          onChange={e => handleInputChange('password', e.target.value)}
                          required
                          className="pl-10 pr-10 bg-ajax-surface dark:bg-ajax-depth border-ajax-black/15 dark:border-white/15 text-ajax-black dark:text-ajax-white placeholder:text-ajax-black/40 dark:placeholder:text-ajax-white/40 focus:border-ajax-purple focus:ring-ajax-purple/20 transition-all"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-ajax-black/40 dark:text-ajax-white/40 hover:text-ajax-black/70 dark:hover:text-ajax-white/70 transition-colors"
                        >
                          {showPassword ? <SolarIcon name="eye-off" className="h-4 w-4" /> : <SolarIcon name="eye" className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>
                    <Button
                      type="submit"
                      className="w-full bg-ajax-purple hover:bg-ajax-purple/90 text-white shadow-lg shadow-ajax-purple/25 transition-all duration-300 hover:shadow-ajax-purple/40 hover:scale-[1.02]"
                      disabled={isLoading}
                    >
                      {isLoading && <SolarIcon name="loader-2" className="mr-2 h-4 w-4 animate-spin" />}
                      {t('auth.signInButton', 'Entrar')}
                    </Button>
                  </form>

                  <div className="mt-6">
                    <div className="relative">
                      <div className="absolute inset-0 flex items-center">
                        <Separator className="bg-ajax-black/10 dark:bg-white/10" />
                      </div>
                      <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-ajax-white dark:bg-ajax-depth px-2 text-ajax-black/55 dark:text-ajax-white/55">
                          {t('auth.orContinueWith', 'Ou continue com')}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-3">
                      <Button
                        type="button"
                        variant="outline"
                        className="w-full bg-ajax-surface dark:bg-ajax-depth border-ajax-black/15 dark:border-white/15 text-ajax-black dark:text-ajax-white hover:bg-ajax-surface/80 dark:hover:bg-ajax-depth/80 hover:border-ajax-purple/50 transition-all"
                        onClick={() => signInWithProvider('github')}
                        disabled={isLoading}
                      >
                        <svg className="mr-2 h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                        </svg>
                        GitHub
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        className="w-full bg-ajax-surface dark:bg-ajax-depth border-ajax-black/15 dark:border-white/15 text-ajax-black dark:text-ajax-white hover:bg-ajax-surface/80 dark:hover:bg-ajax-depth/80 hover:border-ajax-purple/50 transition-all"
                        onClick={() => signInWithProvider('google')}
                        disabled={isLoading}
                      >
                        <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
                          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                        </svg>
                        Google
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </TabsContent>

              <TabsContent value="signup">
                <CardHeader className="pb-4">
                  <CardTitle className="text-ajax-black dark:text-ajax-white flex items-center gap-2">
                    <SolarIcon name="user" className="h-5 w-5 text-ajax-purple dark:text-ajax-purple/80" />
                    {t('auth.createAccountTitle', 'Criar Conta')}
                  </CardTitle>
                  <CardDescription className="text-ajax-black/60 dark:text-ajax-white/60">
                    {t('auth.createAccountDescription', 'Cadastre-se para acessar nossos serviços')}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSignUp} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="signup-name" className="text-ajax-black/70 dark:text-ajax-white/70">{t('auth.name', 'Nome')}</Label>
                      <div className="relative">
                        <SolarIcon name="user" className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ajax-black/40 dark:text-ajax-white/40" />
                        <Input
                          id="signup-name"
                          type="text"
                          placeholder={t('auth.namePlaceholder', 'Seu nome completo')}
                          value={formData.name}
                          onChange={e => handleInputChange('name', e.target.value)}
                          required
                          className="pl-10 bg-ajax-surface dark:bg-ajax-depth border-ajax-black/15 dark:border-white/15 text-ajax-black dark:text-ajax-white placeholder:text-ajax-black/40 dark:placeholder:text-ajax-white/40 focus:border-ajax-purple focus:ring-ajax-purple/20 transition-all"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="signup-email" className="text-ajax-black/70 dark:text-ajax-white/70">{t('auth.email', 'Email')}</Label>
                      <div className="relative">
                        <SolarIcon name="mail" className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ajax-black/40 dark:text-ajax-white/40" />
                        <Input
                          id="signup-email"
                          type="email"
                          placeholder={t('auth.emailPlaceholder', 'seu@email.com')}
                          value={formData.email}
                          onChange={e => handleInputChange('email', e.target.value)}
                          required
                          className="pl-10 bg-ajax-surface dark:bg-ajax-depth border-ajax-black/15 dark:border-white/15 text-ajax-black dark:text-ajax-white placeholder:text-ajax-black/40 dark:placeholder:text-ajax-white/40 focus:border-ajax-purple focus:ring-ajax-purple/20 transition-all"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="signup-password" className="text-ajax-black/70 dark:text-ajax-white/70">{t('auth.password', 'Senha')}</Label>
                      <div className="relative">
                        <SolarIcon name="lock" className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ajax-black/40 dark:text-ajax-white/40" />
                        <Input
                          id="signup-password"
                          type={showPassword ? "text" : "password"}
                          value={formData.password}
                          onChange={e => handleInputChange('password', e.target.value)}
                          required
                          className="pl-10 pr-10 bg-ajax-surface dark:bg-ajax-depth border-ajax-black/15 dark:border-white/15 text-ajax-black dark:text-ajax-white placeholder:text-ajax-black/40 dark:placeholder:text-ajax-white/40 focus:border-ajax-purple focus:ring-ajax-purple/20 transition-all"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-ajax-black/40 dark:text-ajax-white/40 hover:text-ajax-black/70 dark:hover:text-ajax-white/70 transition-colors"
                        >
                          {showPassword ? <SolarIcon name="eye-off" className="h-4 w-4" /> : <SolarIcon name="eye" className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="confirm-password" className="text-ajax-black/70 dark:text-ajax-white/70">{t('auth.confirmPassword', 'Confirmar Senha')}</Label>
                      <div className="relative">
                        <SolarIcon name="lock" className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ajax-black/40 dark:text-ajax-white/40" />
                        <Input
                          id="confirm-password"
                          type={showConfirmPassword ? "text" : "password"}
                          value={formData.confirmPassword}
                          onChange={e => handleInputChange('confirmPassword', e.target.value)}
                          required
                          className="pl-10 pr-10 bg-ajax-surface dark:bg-ajax-depth border-ajax-black/15 dark:border-white/15 text-ajax-black dark:text-ajax-white placeholder:text-ajax-black/40 dark:placeholder:text-ajax-white/40 focus:border-ajax-purple focus:ring-ajax-purple/20 transition-all"
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-ajax-black/40 dark:text-ajax-white/40 hover:text-ajax-black/70 dark:hover:text-ajax-white/70 transition-colors"
                        >
                          {showConfirmPassword ? <SolarIcon name="eye-off" className="h-4 w-4" /> : <SolarIcon name="eye" className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>
                    <Button
                      type="submit"
                      className="w-full bg-ajax-purple hover:bg-ajax-purple/90 text-white shadow-lg shadow-ajax-purple/25 transition-all duration-300 hover:shadow-ajax-purple/40 hover:scale-[1.02]"
                      disabled={isLoading}
                    >
                      {isLoading && <SolarIcon name="loader-2" className="mr-2 h-4 w-4 animate-spin" />}
                      {t('auth.createAccountButton', 'Criar Conta')}
                    </Button>
                  </form>

                  <div className="mt-6">
                    <div className="relative">
                      <div className="absolute inset-0 flex items-center">
                        <Separator className="bg-ajax-black/10 dark:bg-white/10" />
                      </div>
                      <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-ajax-white dark:bg-ajax-depth px-2 text-ajax-black/55 dark:text-ajax-white/55">
                          {t('auth.orContinueWith', 'Ou continue com')}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-3">
                      <Button
                        type="button"
                        variant="outline"
                        className="w-full bg-ajax-surface dark:bg-ajax-depth border-ajax-black/15 dark:border-white/15 text-ajax-black dark:text-ajax-white hover:bg-ajax-surface/80 dark:hover:bg-ajax-depth/80 hover:border-ajax-purple/50 transition-all"
                        onClick={() => signInWithProvider('github')}
                        disabled={isLoading}
                      >
                        <svg className="mr-2 h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                        </svg>
                        GitHub
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        className="w-full bg-ajax-surface dark:bg-ajax-depth border-ajax-black/15 dark:border-white/15 text-ajax-black dark:text-ajax-white hover:bg-ajax-surface/80 dark:hover:bg-ajax-depth/80 hover:border-ajax-purple/50 transition-all"
                        onClick={() => signInWithProvider('google')}
                        disabled={isLoading}
                      >
                        <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
                          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                        </svg>
                        Google
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </TabsContent>
            </Tabs>
          </Card>

          {/* Security note */}
          <div className="mt-6 text-center">
            <p className="text-ajax-black/55 dark:text-ajax-white/55 text-xs flex items-center justify-center gap-2">
              <SolarIcon name="lock" className="h-3 w-3" />
              {t('auth.secureConnection', 'Conexão segura protegida por SSL')}
            </p>
          </div>
        </div>
      </main>

      <Footer />

      {/* Dialog Esqueci Minha Senha */}
      <Dialog open={showForgotPassword} onOpenChange={setShowForgotPassword}>
        <DialogContent className="sm:max-w-md bg-ajax-white dark:bg-ajax-depth border-ajax-black/15 dark:border-white/15">
          <DialogHeader>
            <DialogTitle className="text-ajax-black dark:text-ajax-white flex items-center gap-2">
              <SolarIcon name="mail" className="h-5 w-5 text-ajax-purple dark:text-ajax-purple/80" />
              {t('auth.recoverPassword', 'Recuperar Senha')}
            </DialogTitle>
            <DialogDescription className="text-ajax-black/60 dark:text-ajax-white/60">
              {t('auth.recoverPasswordDescription', 'Digite seu email e enviaremos um link para redefinir sua senha.')}
            </DialogDescription>
          </DialogHeader>
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (!resetEmail) return;

              setIsSendingReset(true);
              await resetPassword(resetEmail);
              setIsSendingReset(false);
              setShowForgotPassword(false);
              setResetEmail('');
            }}
            className="space-y-4"
          >
            <div className="space-y-2">
              <Label htmlFor="reset-email" className="text-ajax-black/70 dark:text-ajax-white/70">{t('auth.email', 'Email')}</Label>
              <div className="relative">
                <SolarIcon name="mail" className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ajax-black/40 dark:text-ajax-white/40" />
                <Input
                  id="reset-email"
                  type="email"
                  placeholder={t('auth.emailPlaceholder', 'seu@email.com')}
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  required
                  className="pl-10 bg-ajax-surface dark:bg-ajax-depth border-ajax-black/15 dark:border-white/15 text-ajax-black dark:text-ajax-white placeholder:text-ajax-black/40 dark:placeholder:text-ajax-white/40 focus:border-ajax-purple focus:ring-ajax-purple/20"
                />
              </div>
            </div>
            <div className="flex gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setShowForgotPassword(false);
                  setResetEmail('');
                }}
                className="flex-1 bg-ajax-surface dark:bg-ajax-depth border-ajax-black/15 dark:border-white/15 text-ajax-black dark:text-ajax-white hover:bg-ajax-surface/80 dark:hover:bg-ajax-depth/80"
                disabled={isSendingReset}
              >
                {t('auth.cancel', 'Cancelar')}
              </Button>
              <Button
                type="submit"
                className="flex-1 bg-ajax-purple hover:bg-ajax-purple/90"
                disabled={isSendingReset}
              >
                {isSendingReset && <SolarIcon name="loader-2" className="mr-2 h-4 w-4 animate-spin" />}
                {t('auth.send', 'Enviar')}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
      </div>
    </>
  );
}
