import type { Metadata } from 'next';
import PageClient from './PageClient';

export const metadata: Metadata = {
  title: 'Contato | Fale Conosco em Florianópolis',
  description: 'Entre em contato com a Ajax Hub. Transforme suas ideias em realidade digital. Atendimento especializado em Florianópolis e todo Brasil.',
};

export default function Page() { return <PageClient />; }
