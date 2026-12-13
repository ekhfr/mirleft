const fs = require('fs');

const content = `import Link from 'next/link';
import { translations } from '../../../data/translations';

const API_URL = 'https://api-production-83809537.up.railway.app';
const t = translations.t;

async function getRooms() {
  try {
    const res = await fetch(API_URL + '/rooms', { cache: 'no-store' });
    if (!res.ok) return [];
    const rooms = await res.json();
    return rooms.filter((r: any) => r.isActive);
  } catch {
    return [];
  }
}

export default async function RoomsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const rooms = await getRooms();

  return (
    <div style={{ backgroundColor: '#faf5eb', minHeight: '100vh' }}>
      <div style={{ backgroundColor: '#164e63', color: 'white', padding: '60px 32px', textAlign: 'center' }}>
        <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: '48px', marginBottom: '16px' }}>
          {t(translations.home.roomsTitle, locale)}
        </h1>
        <p style={{ fontSize: '18px', opacity: 0.9 }}>{rooms.length} {t(translations.buttons.perNight, locale)}</p>
      </div>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '60px 32px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
          {rooms.map((room: any) => {
            const name = room.name?.[locale] || room.name?.fr || room.slug;
            const desc = room.description?.[locale] || room.description?.fr || '';
            return (
              <Link key={room.id} href={'/' + locale + '/rooms/' + room.slug} style={{ textDecoration: 'none', color: 'inherit' }}>
                <div style={{ backgroundColor: 'white', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 4px 12px rgba(22,78,99,0.08)', height: '100%', display: 'flex', flexDirection: 'column', border: '1px solid #e5e7eb' }}>
                  <div style={{ height: '220px', background: 'linear-gradient(135deg, #164e63 0%, #0e7490 50%, #d4a574 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '48px' }}>🏡</div>
                  <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <span style={{ display: 'inline-block', padding: '4px 12px', backgroundColor: '#faf5eb', color: '#b45309', borderRadius: '20px', fontSize: '12px', fontWeight: 600, marginBottom: '12px', alignSelf: 'flex-start' }}>{room.type}</span>
                    <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '24px', marginBottom: '12px', color: '#164e63' }}>{name}</h3>
                    <p style={{ fontSize: '14px', color: '#6b7280', flex: 1, marginBottom: '16px', lineHeight: 1.6 }}>{desc}</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '16px', borderTop: '1px solid #e5e7eb' }}>
                      <div>
                        <div style={{ fontSize: '24px', fontWeight: 700, color: '#b45309' }}>{Number(room.basePrice)} MAD</div>
                        <div style={{ fontSize: '12px', color: '#6b7280' }}>{t(translations.buttons.perNight, locale)}</div>
                      </div>
                      <span style={{ color: '#164e63', fontWeight: 600, fontSize: '14px' }}>{t(translations.buttons.seeMore, locale)} →</span>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
`;

fs.writeFileSync('app/[locale]/rooms/page.tsx', content);
console.log('✅ rooms/page.tsx écrit (' + content.length + ' chars)');