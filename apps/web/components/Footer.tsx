'use client';

import { usePathname } from 'next/navigation';
import { translations } from '../data/translations';

export default function Footer() {
  const pathname = usePathname();
  const currentLocale = pathname?.split('/')[1] || 'fr';
  const t = translations.t;

  const ecoFeatures = [
    { icon: '☀️', label: t(translations.footer.solarEnergy, currentLocale) },
    { icon: '🌱', label: t(translations.footer.organicGarden, currentLocale) },
    { icon: '💧', label: t(translations.footer.solarPump, currentLocale) },
    { icon: '♻️', label: t(translations.footer.zeroWaste, currentLocale) },
  ];

  return (
    <footer style={{
      backgroundColor: '#164e63',
      color: 'white',
      padding: '48px 32px',
      marginTop: '64px',
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '32px',
      }}>
        <div>
          <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '20px', marginBottom: '16px', color: 'white' }}>
            {t(translations.footer.title, currentLocale)}
          </h3>
          <p style={{ fontSize: '14px', opacity: 0.85, lineHeight: 1.6 }}>
            {t(translations.footer.description, currentLocale)}
          </p>
        </div>

        <div>
          <h4 style={{ fontSize: '14px', fontWeight: 600, marginBottom: '12px', textTransform: 'uppercase', color: '#d4a574' }}>
            {t(translations.footer.contact, currentLocale)}
          </h4>
          <p style={{ fontSize: '14px', opacity: 0.85, lineHeight: 1.8 }}>
            📍 Mirleft, Maroc<br />
            📞 +212 6 00 00 00 00<br />
            ✉️ contact@mirleft.com
          </p>
        </div>

        <div>
          <h4 style={{ fontSize: '14px', fontWeight: 600, marginBottom: '12px', textTransform: 'uppercase', color: '#d4a574' }}>
            {t(translations.footer.ecotourism, currentLocale)}
          </h4>
          <ul style={{ fontSize: '14px', opacity: 0.85, lineHeight: 1.8, listStyle: 'none' }}>
            {ecoFeatures.map((feature, i) => (
              <li key={i}>{feature.icon} {feature.label}</li>
            ))}
          </ul>
        </div>
      </div>

      <div style={{
        borderTop: '1px solid rgba(255,255,255,0.2)',
        marginTop: '32px',
        paddingTop: '24px',
        textAlign: 'center',
        fontSize: '13px',
        opacity: 0.6,
      }}>
        © 2026 Maison d'Hôtes Mirleft. {t(translations.footer.rights, currentLocale)}
      </div>
    </footer>
  );
}
