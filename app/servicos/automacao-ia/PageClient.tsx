'use client';
import dynamic from 'next/dynamic';
import { RelatedBlogPosts } from '@/components/services/RelatedBlogPosts';

const View = dynamic(() => import('@/views/services/AutomationAI'), { ssr: false });

export default function PageClient() {
  return (
    <>
      <View />
      <RelatedBlogPosts category="ia" />
    </>
  );
}
