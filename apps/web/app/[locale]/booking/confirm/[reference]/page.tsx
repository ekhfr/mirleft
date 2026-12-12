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
  const booking = await getBooking(reference);
  if (!booking) notFound();

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '40px 24px', textAlign: 'center' }}>
      <div style={{ fontSize: '64px', marginBottom: '16px' }}>✅</div>
      <h1 style={{ fontSize: '32px', fontWeight: 700, marginBottom: '8px' }}>Réservation enregistrée !</h1>
      <p style={{ color: '#6b7280', marginBottom: '32px' }}>Votre demande a été créée. Elle expire dans 24h si l'acompte n'est pas payé.</p>
      <div style={{ backgroundColor: '#f3f4f6', borderRadius: '12px', padding: '24px', textAlign: 'left', marginBottom: '24px' }}>
        <div style={{ fontSize: '14px', color: '#6b7280', marginBottom: '4px' }}>Votre référence</div>
        <div style={{ fontSize: '24px', fontWeight: 700, color: '#16a34a', marginBottom: '16px', fontFamily: 'monospace' }}>{booking.reference}</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', fontSize: '14px' }}>
          <div><strong>Chambre :</strong> {booking.items?.[0]?.room?.name?.fr}</div>
          <div><strong>Statut :</strong> {booking.status}</div>
          <div><strong>Arrivée :</strong> {new Date(booking.checkIn).toLocaleDateString('fr-FR')}</div>
          <div><strong>Départ :</strong> {new Date(booking.checkOut).toLocaleDateString('fr-FR')}</div>
          <div><strong>Nuits :</strong> {booking.nights}</div>
          <div><strong>Total :</strong> {Number(booking.subtotal)} MAD</div>
          <div><strong>Acompte :</strong> {Number(booking.depositAmount)} MAD</div>
        </div>
      </div>
      <div style={{ backgroundColor: '#fef3c7', borderRadius: '8px', padding: '16px', fontSize: '14px', color: '#92400e', marginBottom: '24px' }}>
        💳 <strong>Prochaine étape :</strong> Payez l'acompte de {Number(booking.depositAmount)} MAD pour confirmer définitivement votre séjour.
      </div>
      <a href={`/${locale}`} style={{ display: 'inline-block', padding: '12px 24px', backgroundColor: '#16a34a', color: 'white', borderRadius: '8px', textDecoration: 'none', fontWeight: 600 }}>← Retour à l'accueil</a>
    </div>
  );
}
