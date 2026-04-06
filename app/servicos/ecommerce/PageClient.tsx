'use client';
import dynamic from 'next/dynamic';
import { RelatedBlogPosts } from '@/components/services/RelatedBlogPosts';

const View = dynamic(() => import('@/views/services/Ecommerce'), { ssr: false });

export default function PageClient() {
  return (
    <>
      <View />
      <RelatedBlogPosts category="negocios" />
    </>
  );
}
