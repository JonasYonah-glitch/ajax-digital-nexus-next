import type { Metadata } from 'next';
import PageClient from './PageClient';

export const metadata: Metadata = {
  title: 'AutomationAI | Ajax Hub',
};

export default function Page() { return <PageClient />; }
