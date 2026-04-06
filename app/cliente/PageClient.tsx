'use client';
import dynamic from 'next/dynamic';
const View = dynamic(() => import('@/views/Cliente'), { ssr: false });
export default function PageClient() { return <View />; }
