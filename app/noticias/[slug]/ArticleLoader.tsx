'use client';

import dynamic from 'next/dynamic';

const ArticleClient = dynamic(() => import('./ArticleClient'), { ssr: false });

interface ArticleLoaderProps {
  news: any;
  allNews: any[];
}

export default function ArticleLoader({ news, allNews }: ArticleLoaderProps) {
  return <ArticleClient news={news} allNews={allNews} />;
}
