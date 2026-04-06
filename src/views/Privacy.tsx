import { SolarIcon } from '@/components/ui/Icon';
import { useLanguage } from '@/contexts/LanguageContext';
import { SEO } from '@/components/SEO';
import { PAGE_SEO } from '@/config/seo';
import { PageBreadcrumbs } from '@/components/PageBreadcrumbs';

export default function Privacy() {
  const { t } = useLanguage();

  return (
    <>
      <SEO
        title={PAGE_SEO.privacy.title}
        description={PAGE_SEO.privacy.description}
        keywords={PAGE_SEO.privacy.keywords}
        url={PAGE_SEO.privacy.path}
      />
      <div className="min-h-screen bg-ajax-white dark:bg-ajax-black">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-10 w-64 h-64 bg-ajax-purple/10 filter blur-[80px]" />
          <div className="absolute bottom-20 left-10 w-64 h-64 bg-ajax-purple/5 filter blur-[80px]" />
        </div>

        <main className="relative z-10 pt-8 pb-20 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-4xl">
            {/* Breadcrumbs */}
            <PageBreadcrumbs
              items={[
                { label: 'Política de Privacidade' },
              ]}
              className="mb-8"
            />

            {/* Header */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-ajax-purple/10 dark:bg-ajax-purple/20 px-4 py-2 text-ajax-purple dark:text-purple-300 text-sm font-medium mb-6">
                <SolarIcon name="shield" className="w-4 h-4" />
                LGPD Compliant
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-ajax-black dark:text-ajax-white">
                Política de{' '}
                <span className="text-ajax-purple">
                  Privacidade
                </span>
              </h1>
              <p className="text-lg text-ajax-black/60 dark:text-ajax-white/50">
                Última atualização: 08 de Fevereiro de 2026
              </p>
            </div>

            {/* Content Card */}
            <div className="p-4 sm:p-6 md:p-8 bg-ajax-white dark:bg-ajax-depth border border-ajax-surface dark:border-ajax-depth shadow-lg">
              <div className="prose prose-lg max-w-none space-y-8">
                <section>
                  <h2 className="text-2xl font-semibold text-ajax-purple mb-4">1. Introdução</h2>
                  <p className="text-ajax-black/60 dark:text-ajax-white/50 leading-relaxed">
                    A Ajax Hub ("nós", "nosso" ou "Ajax") está comprometida em proteger a privacidade dos visitantes do nosso site e clientes. Esta Política de Privacidade descreve como coletamos, usamos, armazenamos e protegemos suas informações pessoais em conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018).
                  </p>
                  <p className="text-ajax-black/60 dark:text-ajax-white/50 leading-relaxed mt-4">
                    Ao utilizar nossos serviços de desenvolvimento web, automação e inteligência artificial, você concorda com as práticas descritas nesta política.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-ajax-purple mb-4">2. Dados que Coletamos</h2>
                  <p className="text-ajax-black/60 dark:text-ajax-white/50 leading-relaxed mb-4">
                    Coletamos informações que você nos fornece diretamente e dados gerados automaticamente:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-ajax-black/60 dark:text-ajax-white/50">
                    <li><strong>Dados de identificação:</strong> nome, e-mail, telefone e empresa (quando fornecidos via formulário de contato ou agendamento)</li>
                    <li><strong>Dados de navegação:</strong> endereço IP, tipo de navegador, páginas visitadas e tempo de permanência</li>
                    <li><strong>Dados de comunicação:</strong> mensagens enviadas via chat, WhatsApp ou e-mail</li>
                    <li><strong>Dados de conta:</strong> informações de login para clientes com acesso ao painel</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-ajax-purple mb-4">3. Finalidade do Tratamento</h2>
                  <p className="text-ajax-black/60 dark:text-ajax-white/50 leading-relaxed mb-4">
                    Utilizamos seus dados pessoais para:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-ajax-black/60 dark:text-ajax-white/50">
                    <li>Responder às suas solicitações e fornecer suporte</li>
                    <li>Executar contratos de prestação de serviços</li>
                    <li>Enviar comunicações sobre nossos serviços (com seu consentimento)</li>
                    <li>Melhorar a experiência do usuário em nosso site</li>
                    <li>Cumprir obrigações legais e regulatórias</li>
                    <li>Prevenir fraudes e garantir a segurança dos sistemas</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-ajax-purple mb-4">4. Base Legal (LGPD)</h2>
                  <p className="text-ajax-black/60 dark:text-ajax-white/50 leading-relaxed">
                    O tratamento de dados pessoais pela Ajax Hub é fundamentado nas seguintes bases legais previstas na LGPD: consentimento do titular (Art. 7º, I); execução de contrato (Art. 7º, V); cumprimento de obrigação legal (Art. 7º, II); e legítimo interesse do controlador (Art. 7º, IX), sempre respeitando os direitos e liberdades fundamentais do titular.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-ajax-purple mb-4">5. Compartilhamento de Dados</h2>
                  <p className="text-ajax-black/60 dark:text-ajax-white/50 leading-relaxed mb-4">
                    Seus dados podem ser compartilhados com:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-ajax-black/60 dark:text-ajax-white/50">
                    <li><strong>Prestadores de serviços:</strong> empresas que nos auxiliam na operação (hospedagem, analytics, pagamentos)</li>
                    <li><strong>Autoridades:</strong> quando exigido por lei ou ordem judicial</li>
                  </ul>
                  <p className="text-ajax-black/60 dark:text-ajax-white/50 leading-relaxed mt-4">
                    Não vendemos, alugamos ou comercializamos seus dados pessoais a terceiros para fins de marketing.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-ajax-purple mb-4">6. Cookies e Tecnologias</h2>
                  <p className="text-ajax-black/60 dark:text-ajax-white/50 leading-relaxed mb-4">
                    Utilizamos cookies e tecnologias similares para:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-ajax-black/60 dark:text-ajax-white/50">
                    <li><strong>Cookies essenciais:</strong> necessários para o funcionamento do site</li>
                    <li><strong>Cookies de análise:</strong> Google Analytics para entender como você usa nosso site</li>
                    <li><strong>Cookies de marketing:</strong> Meta Pixel para mensurar campanhas publicitárias</li>
                  </ul>
                  <p className="text-ajax-black/60 dark:text-ajax-white/50 leading-relaxed mt-4">
                    Você pode gerenciar suas preferências de cookies através do banner de consentimento ou nas configurações do seu navegador.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-ajax-purple mb-4">7. Seus Direitos (LGPD)</h2>
                  <p className="text-ajax-black/60 dark:text-ajax-white/50 leading-relaxed mb-4">
                    Conforme a LGPD, você tem direito a:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-ajax-black/60 dark:text-ajax-white/50">
                    <li>Confirmar a existência de tratamento de seus dados</li>
                    <li>Acessar seus dados pessoais</li>
                    <li>Corrigir dados incompletos, inexatos ou desatualizados</li>
                    <li>Solicitar anonimização, bloqueio ou eliminação de dados desnecessários</li>
                    <li>Solicitar portabilidade dos dados</li>
                    <li>Revogar o consentimento a qualquer momento</li>
                    <li>Obter informações sobre compartilhamento de dados</li>
                  </ul>
                  <p className="text-ajax-black/60 dark:text-ajax-white/50 leading-relaxed mt-4">
                    Para exercer seus direitos, entre em contato pelo e-mail: <strong>contato@ajax.dev.br</strong>
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-ajax-purple mb-4">8. Segurança dos Dados</h2>
                  <p className="text-ajax-black/60 dark:text-ajax-white/50 leading-relaxed">
                    Implementamos medidas técnicas e organizacionais apropriadas para proteger seus dados pessoais contra acesso não autorizado, alteração, divulgação ou destruição. Isso inclui criptografia SSL/TLS, controles de acesso, monitoramento de segurança e backups regulares.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-ajax-purple mb-4">9. Retenção de Dados</h2>
                  <p className="text-ajax-black/60 dark:text-ajax-white/50 leading-relaxed">
                    Mantemos seus dados pessoais apenas pelo tempo necessário para cumprir as finalidades para as quais foram coletados, incluindo obrigações legais, contratuais, de prestação de contas ou requisição de autoridades competentes.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-ajax-purple mb-4">10. Alterações nesta Política</h2>
                  <p className="text-ajax-black/60 dark:text-ajax-white/50 leading-relaxed">
                    Podemos atualizar esta Política de Privacidade periodicamente. Quando fizermos alterações significativas, notificaremos você através do nosso site ou por e-mail. Recomendamos que revise esta política regularmente.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-ajax-purple mb-4">11. Contato</h2>
                  <p className="text-ajax-black/60 dark:text-ajax-white/50 leading-relaxed">
                    Se você tiver dúvidas sobre esta Política de Privacidade ou sobre como tratamos seus dados pessoais, entre em contato conosco:
                  </p>
                  <div className="mt-4 p-4 bg-ajax-purple/5 dark:bg-ajax-purple/10 text-ajax-black/60 dark:text-ajax-white/50">
                    <p><strong>Ajax Hub</strong></p>
                    <p>E-mail: contato@ajax.dev.br</p>
                    <p>WhatsApp: +55 (48) 9624-9916</p>
                    <p>Santa Catarina, Brasil</p>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
