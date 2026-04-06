import { SolarIcon } from '@/components/ui/Icon';
import { useLanguage } from '@/contexts/LanguageContext';
import { SEO } from '@/components/SEO';
import { PAGE_SEO } from '@/config/seo';
import { PageBreadcrumbs } from '@/components/PageBreadcrumbs';

export default function Terms() {
  const { t } = useLanguage();

  return (
    <>
      <SEO
        title={PAGE_SEO.terms.title}
        description={PAGE_SEO.terms.description}
        keywords={PAGE_SEO.terms.keywords}
        url={PAGE_SEO.terms.path}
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
                { label: 'Termos de Serviço' },
              ]}
              className="mb-8"
            />

            {/* Header */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-ajax-purple/10 dark:bg-ajax-purple/20 px-4 py-2 text-ajax-purple dark:text-purple-300 text-sm font-medium mb-6">
                <SolarIcon name="file-text" className="w-4 h-4" />
                Termos Legais
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-ajax-black dark:text-ajax-white">
                Termos de{' '}
                <span className="text-ajax-purple">
                  Serviço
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
                  <h2 className="text-2xl font-semibold text-ajax-purple mb-4">1. Aceitação dos Termos</h2>
                  <p className="text-ajax-black/60 dark:text-ajax-white/50 leading-relaxed">
                    Ao acessar e utilizar os serviços da Ajax Hub ("nós", "nosso" ou "Ajax"), você concorda com estes Termos de Serviço. Caso não concorde com qualquer parte destes termos, solicitamos que não utilize nosso site ou serviços.
                  </p>
                  <p className="text-ajax-black/60 dark:text-ajax-white/50 leading-relaxed mt-4">
                    Estes termos se aplicam a todos os visitantes, usuários e clientes que acessam ou utilizam nossos serviços de desenvolvimento web, automação e inteligência artificial.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-ajax-purple mb-4">2. Descrição dos Serviços</h2>
                  <p className="text-ajax-black/60 dark:text-ajax-white/50 leading-relaxed mb-4">
                    A Ajax Hub oferece os seguintes serviços:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-ajax-black/60 dark:text-ajax-white/50">
                    <li>Desenvolvimento de sites e aplicações web personalizadas</li>
                    <li>Automação de processos empresariais com inteligência artificial</li>
                    <li>Criação e gestão de lojas virtuais (e-commerce)</li>
                    <li>Consultoria em transformação digital</li>
                    <li>Suporte técnico e manutenção de sistemas</li>
                  </ul>
                  <p className="text-ajax-black/60 dark:text-ajax-white/50 leading-relaxed mt-4">
                    Os detalhes específicos de cada projeto são definidos em contrato próprio entre as partes.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-ajax-purple mb-4">3. Contratação de Serviços</h2>
                  <p className="text-ajax-black/60 dark:text-ajax-white/50 leading-relaxed mb-4">
                    A contratação de nossos serviços segue o seguinte processo:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-ajax-black/60 dark:text-ajax-white/50">
                    <li>Consulta inicial gratuita para entendimento das necessidades</li>
                    <li>Elaboração e envio de proposta comercial detalhada</li>
                    <li>Aceite da proposta e assinatura do contrato</li>
                    <li>Pagamento conforme condições acordadas</li>
                    <li>Início do desenvolvimento com acompanhamento do cliente</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-ajax-purple mb-4">4. Obrigações do Cliente</h2>
                  <p className="text-ajax-black/60 dark:text-ajax-white/50 leading-relaxed mb-4">
                    Ao contratar nossos serviços, o cliente se compromete a:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-ajax-black/60 dark:text-ajax-white/50">
                    <li>Fornecer informações verdadeiras e atualizadas</li>
                    <li>Disponibilizar materiais necessários dentro dos prazos acordados</li>
                    <li>Realizar os pagamentos nas datas estipuladas</li>
                    <li>Participar das reuniões de alinhamento quando solicitado</li>
                    <li>Fornecer feedbacks claros e dentro do prazo para aprovações</li>
                    <li>Não utilizar nossos serviços para fins ilegais ou antiéticos</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-ajax-purple mb-4">5. Propriedade Intelectual</h2>
                  <p className="text-ajax-black/60 dark:text-ajax-white/50 leading-relaxed">
                    Após a conclusão do projeto e quitação total do pagamento, os direitos sobre o produto final desenvolvido especificamente para o cliente serão transferidos a ele, exceto quando acordado diferente em contrato.
                  </p>
                  <p className="text-ajax-black/60 dark:text-ajax-white/50 leading-relaxed mt-4">
                    A Ajax Hub mantém a propriedade sobre: códigos-fonte reutilizáveis, frameworks, bibliotecas proprietárias, metodologias e processos internos utilizados no desenvolvimento.
                  </p>
                  <p className="text-ajax-black/60 dark:text-ajax-white/50 leading-relaxed mt-4">
                    O conteúdo deste site, incluindo textos, imagens, logotipos e design, é propriedade da Ajax Hub e está protegido por leis de direitos autorais.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-ajax-purple mb-4">6. Pagamentos e Cancelamento</h2>
                  <p className="text-ajax-black/60 dark:text-ajax-white/50 leading-relaxed mb-4">
                    As condições de pagamento são definidas na proposta comercial e contrato. Em caso de cancelamento:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-ajax-black/60 dark:text-ajax-white/50">
                    <li>Trabalhos já realizados serão cobrados proporcionalmente</li>
                    <li>Materiais e arquivos produzidos até o cancelamento poderão ser entregues mediante quitação</li>
                    <li>Não há reembolso para serviços já executados e aprovados</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-ajax-purple mb-4">7. Prazo de Entrega</h2>
                  <p className="text-ajax-black/60 dark:text-ajax-white/50 leading-relaxed">
                    Os prazos de entrega são estimados e definidos em contrato. Atrasos causados por falta de materiais ou feedback do cliente, alterações de escopo ou força maior podem impactar o cronograma. Comunicaremos prontamente qualquer alteração nos prazos.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-ajax-purple mb-4">8. Garantia e Suporte</h2>
                  <p className="text-ajax-black/60 dark:text-ajax-white/50 leading-relaxed mb-4">
                    Oferecemos garantia conforme especificado em cada projeto:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-ajax-black/60 dark:text-ajax-white/50">
                    <li>Correção de bugs identificados após a entrega (período definido em contrato)</li>
                    <li>Suporte técnico via e-mail e WhatsApp em horário comercial</li>
                    <li>Manutenção preventiva quando contratada separadamente</li>
                  </ul>
                  <p className="text-ajax-black/60 dark:text-ajax-white/50 leading-relaxed mt-4">
                    A garantia não cobre alterações feitas por terceiros, mau uso ou integrações não previstas.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-ajax-purple mb-4">9. Limitação de Responsabilidade</h2>
                  <p className="text-ajax-black/60 dark:text-ajax-white/50 leading-relaxed">
                    A Ajax Hub não se responsabiliza por: danos indiretos, lucros cessantes ou perda de dados decorrentes do uso de nossos serviços; problemas causados por serviços de terceiros (hospedagem, domínios, APIs externas); uso indevido dos sistemas desenvolvidos; ou resultados comerciais específicos não garantidos expressamente.
                  </p>
                  <p className="text-ajax-black/60 dark:text-ajax-white/50 leading-relaxed mt-4">
                    Nossa responsabilidade está limitada ao valor total pago pelo cliente pelo serviço específico.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-ajax-purple mb-4">10. Confidencialidade</h2>
                  <p className="text-ajax-black/60 dark:text-ajax-white/50 leading-relaxed">
                    Comprometemo-nos a manter sigilo sobre todas as informações confidenciais do cliente obtidas durante a prestação dos serviços. Esta obrigação permanece válida mesmo após o término da relação contratual.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-ajax-purple mb-4">11. Uso do Site</h2>
                  <p className="text-ajax-black/60 dark:text-ajax-white/50 leading-relaxed mb-4">
                    Ao utilizar nosso site, você concorda em não:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-ajax-black/60 dark:text-ajax-white/50">
                    <li>Violar leis ou regulamentos aplicáveis</li>
                    <li>Coletar dados de outros usuários sem autorização</li>
                    <li>Interferir no funcionamento do site ou sistemas</li>
                    <li>Tentar acessar áreas restritas sem autorização</li>
                    <li>Reproduzir ou distribuir nosso conteúdo sem permissão</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-ajax-purple mb-4">12. Alterações nos Termos</h2>
                  <p className="text-ajax-black/60 dark:text-ajax-white/50 leading-relaxed">
                    Reservamo-nos o direito de modificar estes termos a qualquer momento. Alterações significativas serão comunicadas através do site ou por e-mail. O uso continuado dos serviços após as alterações constitui aceitação dos novos termos.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-ajax-purple mb-4">13. Lei Aplicável e Foro</h2>
                  <p className="text-ajax-black/60 dark:text-ajax-white/50 leading-relaxed">
                    Estes Termos de Serviço são regidos pelas leis da República Federativa do Brasil. Fica eleito o foro da Comarca de Florianópolis, Estado de Santa Catarina, para dirimir quaisquer controvérsias decorrentes destes termos, com exclusão de qualquer outro, por mais privilegiado que seja.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-ajax-purple mb-4">14. Contato</h2>
                  <p className="text-ajax-black/60 dark:text-ajax-white/50 leading-relaxed">
                    Para dúvidas sobre estes Termos de Serviço, entre em contato:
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
