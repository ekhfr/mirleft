import { notFound } from 'next/navigation';
import RoomDetailClient from './RoomDetailClient';

const API_URL = 'https://api-production-83809537.up.railway.app';

async function getRoom(slug: string) {
  try {
    const res = await fetch(`${API_URL}/rooms`, { cache: 'no-store' });
    console.log(`[slug] slug=${slug} status=${res.status}`);
    if (!res.ok) return null;
    const rooms = await res.json();
    return rooms.find((r: any) => r.slug === slug) || null;
  } catch (e) {
    console.error('[slug] EXC', e);
    return null;
  }
}

async function getAvailability(roomId: string, from: string, to: string) {
  try {
    const res = await fetch(`${API_URL}/bookings/availability?roomId=${roomId}&from=${from}&to=${to}`, { cache: 'no-store' });
    if (!res.ok) return [];
    const data = await res.json();
    return data.days || [];
  } catch {
    return [];
  }
}

export default async function RoomPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const room = await getRoom(slug);
  if (!room) notFound();

  const today = new Date();
  const from = today.toISOString().slice(0, 10);
  const endDate = new Date(today);
  endDate.setMonth(endDate.getMonth() + 3);
  const to = endDate.toISOString().slice(0, 10);
  const availability = await getAvailability(room.id, from, to);

  return <RoomDetailClient room={room} availability={availability} locale={locale} />;
}
