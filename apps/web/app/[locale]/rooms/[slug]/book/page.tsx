import { notFound } from 'next/navigation';
import BookingForm from './BookingForm';

const API_URL = 'https://api-production-83809537.up.railway.app';

async function getRoom(slug: string) {
  try {
    const res = await fetch(API_URL + '/rooms', { cache: 'no-store' });
    if (!res.ok) return null;
    const rooms = await res.json();
    return rooms.find((r: any) => r.slug === slug) || null;
  } catch {
    return null;
  }
}

export default async function BookPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; slug: string }>;
  searchParams: Promise<{ from?: string; to?: string; adults?: string; children?: string }>;
}) {
  const { locale, slug } = await params;
  const sp = await searchParams;
  const room = await getRoom(slug);
  if (!room) notFound();
  return (
    <BookingForm
      room={room}
      locale={locale}
      from={sp.from || ''}
      to={sp.to || ''}
      adults={Number(sp.adults) || 2}
      children={Number(sp.children) || 0}
    />
  );
}
