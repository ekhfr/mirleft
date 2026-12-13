const fs = require('fs');
const content = `'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { translations } from '../data/translations';

const LANGUAGES = [
  { code: 'fr', label: 'FR' },
  { code: 'en', label: 'EN' },
  { code: 'es', label: 'ES' },
  { code: 'de', label: 'DE' },
];

export default function Navbar() {
  const pathname = usePathname();
  const currentLocale = pathname?.split('/')[1] || 'fr';
  const rest = pathname?.substring(currentLocale.length + 1) || '';
  const t = translations.t;

  const navLinks = [
    { href: '/rooms', label: t(translations.nav.rooms, currentLocale) },
    { href: '/activities', label: t(translations.nav.activities, currentLocale) },
    { href: '/about', label: t(translations.nav.about, currentLocale) },
    { href: '/contact', label: t(translations.nav.contact, currentLocale) },
  ];

  return (
    <nav style={{
      backgroundColor: 'rgba(255,255,255,0.95)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid #e5e7eb',
      padding: '16px 32px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      <Link href={\`/\${currentLocale}\`} style={{
        fontFamily: 'Playfair Display, serif',
        fontSize: '24px',
        fontWeight: 700,
        color: '#164e63',
        textDecoration: 'none',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
      }}>
        🌊 Mirleft
      </Link>

      <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={\`/\${currentLocale}\${link.href}\`}
            style={{
              color: '#164e63',
              textDecoration: 'none',
              fontWeight: 500,
              fontSize: '15px',
              transition: 'color 0.2s',
            }}
          >
            {link.label}
          </Link>
        ))}

        <Link
          href={\`/\${currentLocale}/rooms\`}
          style={{
            backgroundColor: '#b45309',
            color: 'white',
            padding: '10px 20px',
            borderRadius: '8px',
            textDecoration: 'none',
            fontWeight: 600,
            fontSize: '14px',
            transition: 'background 0.2s',
          }}
        >
          {t(translations.nav.book, currentLocale)}
        </Link>

        <div style={{ display: 'flex', gap: '6px', marginLeft: '16px' }}>
          {LANGUAGES.map((lang) => (
            <Link
              key={lang.code}
              href={\`/\${lang.code}\${rest}\`}
              style={{
                padding: '6px 10px',
                borderRadius: '4px',
                fontSize: '12px',
                fontWeight: 600,
                textDecoration: 'none',
                backgroundColor: lang.code === currentLocale ? '#164e63' : '#f3f4f6',
                color: lang.code === currentLocale ? 'white' : '#164e63',
              }}
            >
              {lang.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
`;
fs.writeFileSync('components/Navbar.tsx', content);
console.log('✅ Navbar.tsx écrit');