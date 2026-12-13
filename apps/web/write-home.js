const fs = require('fs');
const path = 'app/[locale]/page.tsx';

const content = `import Link from 'next/link';
import { translations } from '../../data/translations';

const API_URL = 'https://api-production-83809537.up.railway.app';
const t = translations.t;

async function getRooms() {
  try {
    const res = await fetch(\`\${API_URL}/rooms\`, { cache: 'no-store' });
    if (!res.ok) return [];
    const rooms = await res.json();
    return rooms.filter((r: any) => r.isActive).slice(0, 4);
  } catch {
    return [];
  }
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const rooms = await getRooms();

  const ecoFeatures = [
    { icon: '☀️', title: t(translations.home.eco.solar, locale), desc: t(translations.home.eco.solarDesc, locale), color: '#b45309' },
    { icon: '🌱', title: t(translations.home.eco.garden, locale), desc: t(translations.home.eco.gardenDesc, locale), color: '#4d7c0f' },
    { icon: '💧', title: t(translations.home.eco.water, locale), desc: t(translations.home.eco.waterDesc, locale), color: '#0e7490' },
    { icon: '♻️', title: t(translations.home.eco.waste, locale), desc: t(translations.home.eco.wasteDesc, locale), color: '#164e63' },
  ];

  const activities = [
    { icon: '🏄', title: t(translations.home.activities.surf, locale), desc: t(translations.home.activities.surfDesc, locale) },
    { icon: '🏞️', title: t(translations.home.activities.legzira, locale), desc: t(translations.home.activities.legziraDesc, locale) },
    { icon: '🥾', title: t(translations.home.activities.hiking, locale), desc: t(translations.home.activities.hikingDesc, locale) },
    { icon: '🛶', title: t(translations.home.activities.kayak, locale), desc: t(translations.home.activities.kayakDesc, locale) },
  ];

  return (
    <div>
      <section style={{
        height: '85vh',
        backgroundImage: 'linear-gradient(rgba(180,83,9,0.15), rgba(212,165,116,0.1)), url(/hero-mirleft.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center 30%',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: 'white', textAlign: 'center', padding: '32px', position: 'relative',
      }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(255,220,150,0.15) 0%, transparent 50%, rgba(22,78,99,0.1) 100%)', pointerEvents: 'none' }} />
        <div style={{ maxWidth: '800px', position: 'relative', zIndex: 1 }}>
          <p style={{ fontSize: '14px', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '16px', color: '#d4a574', fontWeight: 600, textShadow: '1px 1px 4px rgba(0,0,0,0.6)' }}>
            {t(translations.home.tagline, locale)}
          </p>
          <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: '72px', fontWeight: 700, marginBottom: '16px', color: 'white', textShadow: '2px 2px 16px rgba(0,0,0,0.7)', lineHeight: 1.1 }}>
            {t(translations.home.title, locale)}
          </h1>
          <p style={{ fontSize: '20px', maxWidth: '600px', margin: '0 auto 32px', textShadow: '1px 1px 8px rgba(0,0,0,0.7)', lineHeight: 1.5 }}>
            {t(translations.home.subtitle, locale)}
          </p>
          <Link href={\`/\${locale}/rooms\`} style={{ display: 'inline-block', padding: '16px 36px', backgroundColor: '#b45309', color: 'white', borderRadius: '8px', textDecoration: 'none', fontWeight: 600, fontSize: '16px', boxShadow: '0 4px 16px rgba(180,83,9,0.4)' }}>
            {t(translations.buttons.discoverRooms, locale)} →
          </Link>
        </div>
      </section>

      <section style={{ padding: '80px 32px', maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '40px', color: '#164e63', marginBottom: '24px' }}>
          {t(translations.home.introTitle, locale)}
        </h2>
        <p style={{ fontSize: '18px', color: '#4b5563', lineHeight: 1.8 }}>
          {t(translations.home.introText, locale)}
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px', marginTop: '48px' }}>
          {ecoFeatures.map((item) => (
            <div key={item.title} style={{ padding: '24px', backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 2px 8px rgba(22,78,99,0.06)', borderTop: \`3px solid \${item.color}\` }}>
              <div style={{ fontSize: '32px', marginBottom: '8px' }}>{item.icon}</div>
              <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '4px', color: item.color }}>{item.title}</h3>
              <p style={{ fontSize: '14px', color: '#6b7280' }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ padding: '80px 32px', backgroundColor: 'white' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '40px', color: '#164e63', textAlign: 'center', marginBottom: '48px' }}>
            {t(translations.home.roomsTitle, locale)}
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            {rooms.map((room: any) => {
              const name = room.name?.[locale] || room.name?.fr || room.slug;
              const desc = room.description?.[locale] || room.description?.fr || '';
              return (
                <Link key={room.id} href={\`/\${locale}/rooms/\${room.slug}\`} style={{ textDecoration: 'none', color: 'inherit' }}>
                  <div style={{ backgroundColor: 'white', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 4px 12px rgba(22,78,99,0.08)', height: '100%', display: 'flex', flexDirection: 'column', border: '1px solid #e5e7eb' }}>
                    <div style={{ height: '180px', background: 'linear-gradient(135deg, #164e63 0%, #0e7490 50%, #d4a574 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '48px' }}>
                      🏡
                    </div>
                    <div style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                      <span style={{ display: 'inline-block', padding: '4px 12px', backgroundColor: '#faf5eb', color: '#b45309', borderRadius: '20px', fontSize: '12px', fontWeight: 600, marginBottom: '12px', alignSelf: 'flex-start' }}>
                        {room.type}
                      </span>
                      <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '22px', marginBottom: '8px', color: '#164e63' }}>{name}</h3>
                      <p style={{ fontSize: '14px', color: '#6b7280', flex: 1, marginBottom: '16px' }}>{desc.slice(0, 100)}...</p>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '16px', borderTop: '1px solid #e5e7eb' }}>
                        <div>
                          <div style={{ fontSize: '22px', fontWeight: 700, color: '#b45309' }}>{Number(room.basePrice)} MAD</div>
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
          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <Link href={\`/\${locale}/rooms\`} style={{ display: 'inline-block', padding: '14px 32px', backgroundColor: '#164e63', color: 'white', borderRadius: '8px', textDecoration: 'none', fontWeight: 600 }}>
              {t(translations.buttons.seeAllRooms, locale)} →
            </Link>
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 32px', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '40px', color: '#164e63', textAlign: 'center', marginBottom: '24px' }}>
          {t(translations.home.activitiesTitle, locale)}
        </h2>
        <p style={{ textAlign: 'center', fontSize: '18px', color: '#4b5563', maxWidth: '600px', margin: '0 auto 48px' }}>
          {t(translations.home.activitiesSubtitle, locale)}
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
          {activities.map((item) => (
            <div key={item.title} style={{ padding: '32px', backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 4px 12px rgba(22,78,99,0.08)', textAlign: 'center', border: '1px solid #e5e7eb' }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>{item.icon}</div>
              <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '8px', color: '#164e63' }}>{item.title}</h3>
              <p style={{ fontSize: '14px', color: '#6b7280' }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
`;

fs.writeFileSync(path, content);
console.log('✅ page.tsx écrit avec succès (' + content.length + ' caractères)');