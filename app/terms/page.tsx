import type { Metadata } from 'next';
import PageClient from './PageClient';

export const metadata: Metadata = {
  title: 'Termos de Serviço',
  description: 'Leia os termos de serviço da Ajax Hub.',
};

export default function Page() { return <PageClient />; }
