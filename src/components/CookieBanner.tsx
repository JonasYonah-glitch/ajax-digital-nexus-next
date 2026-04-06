'use client';

import { useState, useEffect } from 'react';
import { SolarIcon } from '@/components/ui/Icon';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { useLanguage } from '@/contexts/LanguageContext';

export function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const cookieConsent = localStorage.getItem('ajax-cookie-consent');
    if (!cookieConsent) {
      setIsVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('ajax-cookie-consent', 'accepted');
    setIsVisible(false);
  };

  const handleReject = () => {
    localStorage.setItem('ajax-cookie-consent', 'rejected');
    setIsVisible(false);
  };

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 flex justify-center p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
      <Card className="w-full max-w-4xl max-h-[80vh] overflow-hidden bg-card border shadow-2xl">
        <div className="p-6">
          <div className="flex items-start gap-4 mb-4">
            <div className="p-2 bg-primary/10">
              <SolarIcon name="cookie" className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1">
              <p className="text-xl font-bold text-foreground mb-2">
                Política de Privacidade e Cookies
              </p>
              <p className="text-sm text-muted-foreground mb-4">
                Utilizamos cookies para melhorar sua experiência e fornecer serviços personalizados.
              </p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsVisible(false)}
              aria-label="Fechar banner de cookies"
              className="text-muted-foreground hover:text-foreground"
            >
              <SolarIcon name="x" className="w-4 h-4" />
            </Button>
          </div>

          <div className={`transition-all duration-300 ${isExpanded ? 'max-h-96 overflow-y-auto' : 'max-h-0 overflow-hidden'}`}>
            <div className="prose prose-sm max-w-none text-muted-foreground space-y-4 mb-6 pr-2">
              <div>
                <p className="text-foreground font-semibold">Política de Privacidade</p>
                <p>A sua privacidade é importante para nós. É política do Ajax respeitar a sua privacidade em relação a qualquer informação sua que possamos coletar no site Ajax, e outros sites que possuímos e operamos.</p>
              </div>

              <p>Solicitamos informações pessoais apenas quando realmente precisamos delas para lhe fornecer um serviço. Fazemo-lo por meios justos e legais, com o seu conhecimento e consentimento. Também informamos por que estamos coletando e como será usado.</p>

              <p>Apenas retemos as informações coletadas pelo tempo necessário para fornecer o serviço solicitado. Quando armazenamos dados, protegemos dentro de meios comercialmente aceitáveis para evitar perdas e roubos, bem como acesso, divulgação, cópia, uso ou modificação não autorizados.</p>

              <p>Não compartilhamos informações de identificação pessoal publicamente ou com terceiros, exceto quando exigido por lei.</p>

              <p>O nosso site pode ter links para sites externos que não são operados por nós. Esteja ciente de que não temos controle sobre o conteúdo e práticas desses sites e não podemos aceitar responsabilidade por suas respectivas políticas de privacidade.</p>

              <p>Você é livre para recusar a nossa solicitação de informações pessoais, entendendo que talvez não possamos fornecer alguns dos serviços desejados.</p>

              <div>
                <p className="text-foreground font-medium text-sm">Google AdSense</p>
                <p>O serviço Google AdSense que usamos para veicular publicidade usa um cookie DoubleClick para veicular anúncios mais relevantes em toda a Web e limitar o número de vezes que um determinado anúncio é exibido para você.</p>
              </div>

              <p>Utilizamos anúncios para compensar os custos de funcionamento deste site e fornecer financiamento para futuros desenvolvimentos. Os cookies de publicidade comportamental usados por este site foram projetados para garantir que você forneça os anúncios mais relevantes sempre que possível.</p>

              <div>
                <p className="text-foreground font-medium text-sm">Compromisso do Usuário</p>
                <p>O usuário se compromete a fazer uso adequado dos conteúdos e da informação que o Ajax oferece no site:</p>
                <ul className="list-disc pl-4 space-y-1">
                  <li>Não se envolver em atividades ilegais ou contrárias à boa fé e à ordem pública</li>
                  <li>Não difundir propaganda ou conteúdo de natureza racista, xenofóbica, pornografia ilegal, apologia ao terrorismo ou contra os direitos humanos</li>
                  <li>Não causar danos aos sistemas físicos e lógicos do Ajax, de seus fornecedores ou terceiros</li>
                </ul>
              </div>

              <p className="text-xs border-t pt-4">Esta política é efetiva a partir de 17 de Agosto de 2025.</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              variant="outline"
              onClick={toggleExpanded}
              className="flex-1 text-sm"
            >
              {isExpanded ? 'Ocultar detalhes' : 'Ver política completa'}
            </Button>
            <Button
              variant="outline"
              onClick={handleReject}
              className="flex-1 text-sm"
            >
              Recusar
            </Button>
            <Button
              onClick={handleAccept}
              className="flex-1 text-sm bg-purple-700 hover:bg-purple-800 text-white dark:bg-purple-600 dark:hover:bg-purple-700"
            >
              Aceitar e continuar
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}