'use client';

import { Suspense, useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import dynamic from 'next/dynamic';

const News = dynamic(() => import('@/views/News'), { ssr: false });

interface NewsListClientProps {
  initialNews: any[];
}

export default function NewsListClient({ initialNews }: NewsListClientProps) {
  const queryClient = useQueryClient();

  useEffect(() => {
    if (initialNews.length > 0) {
      queryClient.setQueryData(['publishedNews', 30, 0], initialNews);
    }
  }, [initialNews, queryClient]);

  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-2 border-ajax-purple border-t-transparent animate-spin" /></div>}>
      <News />
    </Suspense>
  );
}
