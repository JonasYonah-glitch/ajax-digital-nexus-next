'use client';

import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { SolarIcon } from '@/components/ui/Icon';

const NotFound = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1 relative overflow-hidden bg-ajax-black">
        <div className="absolute inset-0 geometric-grid" />
        <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-160px)] px-4 py-20">
          <div className="mb-6">
            <span className="inline-block bg-ajax-purple/10 border border-ajax-purple/20 px-4 py-2 text-ajax-purple text-sm font-medium uppercase tracking-wider">
              {t('notfound.badge') || 'Erro 404'}
            </span>
          </div>
          <div className="mb-8">
            <h1 className="text-[8rem] sm:text-[10rem] md:text-[12rem] font-extrabold leading-none gradient-text select-none">
              404
            </h1>
          </div>
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-ajax-white mb-4 uppercase tracking-wider">
              {t('notfound.subtitle') || 'Pagina nao encontrada'}
            </h2>
            <p className="text-base sm:text-lg text-ajax-white/50 max-w-lg mx-auto leading-relaxed">
              {t('notfound.description') || 'A pagina que voce esta procurando pode ter sido movida, excluida ou nunca existiu.'}
            </p>
          </div>
          <div className="mb-10">
            <div className="flex items-center gap-2 px-4 py-2 bg-ajax-depth border border-ajax-purple/20">
              <SolarIcon name="search" className="w-4 h-4 text-ajax-purple" />
              <code className="text-sm text-ajax-white/50 font-mono">{pathname}</code>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/">
              <Button className="bg-ajax-purple hover:bg-ajax-purple/90 text-white px-8 py-6 text-base font-semibold uppercase tracking-wider rounded-none shadow-[4px_4px_0px_#5E17EB]">
                <SolarIcon name="home" className="w-5 h-5 mr-2" />
                {t('notfound.home') || 'Voltar ao Inicio'}
              </Button>
            </Link>
            <Button
              onClick={() => router.back()}
              variant="outline"
              className="border-2 border-ajax-purple/40 text-ajax-white/70 hover:bg-ajax-purple/10 hover:text-white px-8 py-6 text-base font-semibold uppercase tracking-wider rounded-none"
            >
              <SolarIcon name="arrow-left" className="w-5 h-5 mr-2" />
              {t('notfound.back') || 'Voltar'}
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default NotFound;
