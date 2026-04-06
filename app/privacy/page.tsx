import type { Metadata } from 'next';
import PageClient from './PageClient';

export const metadata: Metadata = {
  title: 'Política de Privacidade | LGPD',
  description: 'Política de privacidade da Ajax Hub conforme LGPD.',
};

export default function Page() { return <PageClient />; }
