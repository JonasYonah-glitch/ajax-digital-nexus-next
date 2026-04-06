import type { Metadata } from 'next';
import PageClient from './PageClient';

export const metadata: Metadata = {
  title: 'Perguntas Frequentes (FAQ) | Tire Suas Dúvidas',
  description: 'Encontre respostas para as dúvidas mais comuns sobre nossos serviços de desenvolvimento web, e-commerce, automação com IA e consultoria tecnológica.',
};

export default function Page() { return <PageClient />; }
