'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { translations } from '../../../../data/translations';

interface BookingSelectorProps {
  room: any;
  selectedFrom: string | null;
  selectedTo: string | null;
  availability: any[];
  locale: string;
}

export default function BookingSelector({ room, selectedFrom, selectedTo, locale }: BookingSelectorProps) {
  const router = useRouter();
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const t = translations.t;
  const f = translations.form;
  const b = translations.buttons;

  const calculatePrice = () => {
    if (!selectedFrom || !selectedTo) return null;
    const start = new Date(selectedFrom);
    const end = new Date(selectedTo);
    const nights = Math.round((end.getTime() - start.getTime()) / 86400000);
    const total = nights * Number(room.basePrice);
    const deposit = Math.round(total * 0.3);
    const balance = total - deposit;
    return { nights, total, deposit, balance };
  };

  const pricing = calculatePrice();

  const handleBook = () => {
    if (!selectedFrom || !selectedTo) return;
    const params = new URLSearchParams({
      from: selectedFrom,
      to: selectedTo,
      adults: String(adults),
      children: String(children),
    });
    router.push('/' + locale + '/rooms/' + room.slug + '/book?' + params.toString());
  };

  return (
    <div style={{ backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', padding: '24px', position: 'sticky', top: '16px' }}>
      <h3 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '8px' }}>
        {Number(room.basePrice)} MAD <span style={{ fontSize: '14px', fontWeight: 400, color: '#6b7280' }}>/ {t(b.perNight, locale)}</span>
      </h3>
      <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div>
          <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, color: '#374151', marginBottom: '4px' }}>{t(f.checkIn, locale)}</label>
          <div style={{ padding: '8px', border: '1px solid #e5e7eb', borderRadius: '4px', backgroundColor: '#f9fafb' }}>
            {selectedFrom || '—'}
          </div>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, color: '#374151', marginBottom: '4px' }}>{t(f.checkOut, locale)}</label>
          <div style={{ padding: '8px', border: '1px solid #e5e7eb', borderRadius: '4px', backgroundColor: '#f9fafb' }}>
            {selectedTo || '—'}
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, color: '#374151', marginBottom: '4px' }}>{t(f.adults, locale)}</label>
            <input type="number" min="1" max={room.maxCapacity} value={adults} onChange={(e) => setAdults(Number(e.target.value))} style={{ width: '100%', padding: '8px', border: '1px solid #e5e7eb', borderRadius: '4px', marginTop: '4px' }} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, color: '#374151', marginBottom: '4px' }}>{t(f.children, locale)}</label>
            <input type="number" min="0" max={room.maxCapacity - adults} value={children} onChange={(e) => setChildren(Number(e.target.value))} style={{ width: '100%', padding: '8px', border: '1px solid #e5e7eb', borderRadius: '4px', marginTop: '4px' }} />
          </div>
        </div>
        {pricing && (
          <div style={{ borderTop: '1px solid #e5e7eb', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>{pricing.nights} {t(f.nights, locale)} × {Number(room.basePrice)} MAD</span>
              <span>{pricing.total} MAD</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', color: '#6b7280' }}>
              <span>{t(f.deposit, locale)}</span>
              <span>{pricing.deposit} MAD</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', color: '#6b7280' }}>
              <span>{t(f.balance, locale)}</span>
              <span>{pricing.balance} MAD</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '18px', borderTop: '1px solid #e5e7eb', paddingTop: '8px' }}>
              <span>{t(f.total, locale)}</span>
              <span>{pricing.total} MAD</span>
            </div>
          </div>
        )}
        <button
          onClick={handleBook}
          disabled={!selectedFrom || !selectedTo}
          style={{
            width: '100%',
            padding: '12px',
            borderRadius: '8px',
            fontWeight: 600,
            color: 'white',
            border: 'none',
            cursor: selectedFrom && selectedTo ? 'pointer' : 'not-allowed',
            backgroundColor: selectedFrom && selectedTo ? '#16a34a' : '#d1d5db',
          }}
        >
          {selectedFrom && selectedTo ? t(b.bookNow, locale) : t(b.selectDates, locale)}
        </button>
      </div>
    </div>
  );
}
