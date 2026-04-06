'use client';

import dynamic from 'next/dynamic';

const Auth = dynamic(() => import('@/views/Auth'));

export default function AuthClient() {
  return <Auth />;
}
