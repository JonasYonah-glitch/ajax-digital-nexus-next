'use client';
import dynamic from 'next/dynamic';
const View = dynamic(() => import('@/views/Booking'), { ssr: false });
export default function PageClient() { return <View />; }
