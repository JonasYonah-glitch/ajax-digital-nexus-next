'use client';
import dynamic from 'next/dynamic';
const View = dynamic(() => import('@/views/admin/AdminNews'), { ssr: false });
export default function PageClient() { return <View />; }
