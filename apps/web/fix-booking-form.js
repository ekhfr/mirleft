const fs = require('fs');

const content = `'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { translations } from '../../../../data/translations';

const API_URL = 'https://api-production-83809537.up.railway.app';

interface Props {
  room: any;
  locale: string;
  from: string;
  to: string;
  adults: number;
  children: number;
}

export default function BookingForm({ room, locale, from, to, adults: initAdults, children: initChildren }: Props) {
  const router = useRouter();
  const t = translations.t;
  const f = translations.form;

  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestNationality, setGuestNationality] = useState('FR');
  const [adults, setAdults] = useState(initAdults);
  const [children, setChildren] = useState(initChildren);
  const [specialRequests, setSpecialRequests] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const nights = from && to
    ? Math.round((new Date(to).getTime() - new Date(from).getTime()) / 86400000)
    : 0;
  const total = nights * Number(room.basePrice);
  const deposit = Math.round(total * 0.3);
  const balance = total - deposit;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!guestName || !guestEmail || !guestPhone) {
      setError(t(f.requiredFields, locale));
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(API_URL + '/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          checkIn: from,
          checkOut: to,
          guestName,
          guestEmail,
          guestPhone,
          guestNationality,
          adults,
          children,
          specialRequests: specialRequests || undefined,
          items: [{ roomId: room.id }],
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || t(f.bookingError, locale));
        setSubmitting(false);
        return;
      }

      router.push('/' + locale + '/booking/confirm/' + data.reference);
    } catch (err: any) {
      setError(t(f.serverError, locale));
      setSubmitting(false);
    }
  };

  const inputStyle = { width: '100%', padding: '10px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px', marginTop: '4px' };
  const labelStyle = { display: 'block', fontSize: '14px', fontWeight: 500, color: '#374151' };

  return (
    <div style={{ maxWidth: '700px', margin: '0 auto', padding: '24px' }}>
      <h1 style={{ fontSize: '28px', fontWeight: 700, marginBottom: '8px' }}>{t(f.finalizingBooking, locale)}</h1>
      <p style={{ color: '#6b7280', marginBottom: '24px' }}>
        {room.name?.[locale] || room.name?.fr} — {nights} {t(f.nights, locale)}
      </p>

      <div style={{ backgroundColor: '#f3f4f6', borderRadius: '8px', padding: '16px', marginBottom: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
          <span style={{ color: '#6b7280' }}>{t(f.checkIn, locale)}</span>
          <strong>{from}</strong>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
          <span style={{ color: '#6b7280' }}>{t(f.checkOut, locale)}</span>
          <strong>{to}</strong>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
          <span style={{ color: '#6b7280' }}>{nights} {t(f.nights, locale)} × {Number(room.basePrice)} MAD</span>
          <strong>{total} MAD</strong>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: '#6b7280' }}>
          <span>{t(f.deposit, locale)}</span>
          <span>{deposit} MAD</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: '#6b7280' }}>
          <span>{t(f.balance, locale)}</span>
          <span>{balance} MAD</span>
        </div>
      </div>

      {error && (
        <div style={{ backgroundColor: '#fecaca', color: '#b91c1c', padding: '12px', borderRadius: '6px', marginBottom: '16px', fontSize: '14px' }}>
          ⚠️ {error}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div>
          <label style={labelStyle}>{t(f.name, locale)} *</label>
          <input style={inputStyle} value={guestName} onChange={(e) => setGuestName(e.target.value)} placeholder={t(f.namePlaceholder, locale)} required />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <div>
            <label style={labelStyle}>{t(f.email, locale)} *</label>
            <input style={inputStyle} type="email" value={guestEmail} onChange={(e) => setGuestEmail(e.target.value)} placeholder={t(f.emailPlaceholder, locale)} required />
          </div>
          <div>
            <label style={labelStyle}>{t(f.phone, locale)} *</label>
            <input style={inputStyle} type="tel" value={guestPhone} onChange={(e) => setGuestPhone(e.target.value)} placeholder="+212 6 00 00 00 00" required />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
          <div>
            <label style={labelStyle}>{t(f.nationality, locale)}</label>
            <input style={inputStyle} value={guestNationality} onChange={(e) => setGuestNationality(e.target.value)} />
          </div>
          <div>
            <label style={labelStyle}>{t(f.adults, locale)}</label>
            <input style={inputStyle} type="number" min="1" max={room.maxCapacity} value={adults} onChange={(e) => setAdults(Number(e.target.value))} />
          </div>
          <div>
            <label style={labelStyle}>{t(f.children, locale)}</label>
            <input style={inputStyle} type="number" min="0" value={children} onChange={(e) => setChildren(Number(e.target.value))} />
          </div>
        </div>

        <div>
          <label style={labelStyle}>{t(f.specialRequests, locale)}</label>
          <textarea style={{ ...inputStyle, minHeight: '80px', fontFamily: 'inherit' }} value={specialRequests} onChange={(e) => setSpecialRequests(e.target.value)} placeholder={t(f.specialRequestsPlaceholder, locale)} />
        </div>

        <button type="submit" disabled={submitting} style={{ padding: '14px', borderRadius: '8px', fontWeight: 600, fontSize: '16px', color: 'white', border: 'none', cursor: submitting ? 'not-allowed' : 'pointer', backgroundColor: submitting ? '#9ca3af' : '#16a34a' }}>
          {submitting ? t(f.sending, locale) : t(f.confirmBooking, locale) + ' — ' + t(f.deposit, locale) + ' ' + deposit + ' MAD'}
        </button>
      </form>

      <button onClick={() => router.back()} style={{ marginTop: '16px', padding: '10px', background: 'none', border: 'none', color: '#6b7280', cursor: 'pointer', textDecoration: 'underline' }}>
        ← {t(f.backToRoom, locale)}
      </button>
    </div>
  );
}
`;

fs.writeFileSync('app/[locale]/rooms/[slug]/book/BookingForm.tsx', content);
console.log('✅ BookingForm.tsx traduit (' + content.length + ' chars)');