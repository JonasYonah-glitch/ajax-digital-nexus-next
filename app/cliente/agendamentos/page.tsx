import type { Metadata } from 'next';
import PageClient from './PageClient';

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function ClienteAgendamentosPage() { return <PageClient />; }
