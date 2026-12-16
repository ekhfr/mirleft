import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://api-production-83809537.up.railway.app';

async function getBooking(reference: string) {
  const res = await fetch(`${API_URL}/bookings`, { cache: 'no-store' });
  if (!res.ok) return null;
  const bookings = await res.json();
  return bookings.find((b: any) => b.reference === reference) || null;
}

export default async function ConfirmPage({ params }: { params: Promise<{ locale: string; reference: string }> }) {
  const { reference, locale } = await params;
  const t = await getTranslations('Booking');
  const booking = await getBooking(reference);
  if (!booking) notFound();

  const roomName = (booking.items?.[0]?.room?.name as any)?.[locale] || (booking.items?.[0]?.room?.name as any)?.fr || '—';
  const dateLocale = locale === 'de' ? 'de-DE' : locale === 'es' ? 'es-ES' : locale === 'en' ? 'en-US' : 'fr-FR';

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '40px 24px', textAlign: 'center' }}>
      <div style={{ fontSize: '64px', marginBottom: '16px' }}>✅</div>
      <h1 style={{ fontSize: '32px', fontWeight: 700, marginBottom: '8px' }}>{t('title')}</h1>
      <p style={{ color: '#6b7280', marginBottom: '32px' }}>{t('subtitle')}</p>
      <div style={{ backgroundColor: '#f3f4f6', borderRadius: '12px', padding: '24px', textAlign: 'left', marginBottom: '24px' }}>
        <div style={{ fontSize: '14px', color: '#6b7280', marginBottom: '4px' }}>{t('reference')}</div>
        <div style={{ fontSize: '24px', fontWeight: 700, color: '#16a34a', marginBottom: '16px', fontFamily: 'monospace' }}>{booking.reference}</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', fontSize: '14px' }}>
          <div><strong>{t('room')} :</strong> {roomName}</div>
          <div><strong>{t('status')} :</strong> {t(`status_${(booking.status || 'pending').toLowerCase()}`)}</div>
          <div><strong>{t('arrival')} :</strong> {new Date(booking.checkIn).toLocaleDateString(dateLocale)}</div>
          <div><strong>{t('departure')} :</strong> {new Date(booking.checkOut).toLocaleDateString(dateLocale)}</div>
          <div><strong>{t('nights')} :</strong> {booking.nights}</div>
          <div><strong>{t('total')} :</strong> {Number(booking.subtotal)} MAD</div>
          <div><strong>{t('deposit')} :</strong> {Number(booking.depositAmount)} MAD</div>
        </div>
      </div>
      <div style={{ backgroundColor: '#fef3c7', borderRadius: '8px', padding: '16px', fontSize: '14px', color: '#92400e', marginBottom: '24px' }}>
        💳 {t('nextStep', { amount: Number(booking.depositAmount) })}
      </div>
      <a href={`/${locale}`} style={{ display: 'inline-block', padding: '12px 24px', backgroundColor: '#16a34a', color: 'white', borderRadius: '8px', textDecoration: 'none', fontWeight: 600 }}>← {t('backHome')}</a>
    </div>
  );
}