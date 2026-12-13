const fs = require('fs');

// 1. translations.ts COMPLET avec section home
const translations = `export type Locale = 'fr' | 'en' | 'es' | 'de';

export const translations = {
  nav: {
    home: { fr: 'Accueil', en: 'Home', es: 'Inicio', de: 'Startseite' },
    rooms: { fr: 'Chambres', en: 'Rooms', es: 'Habitaciones', de: 'Zimmer' },
    activities: { fr: 'Activites', en: 'Activities', es: 'Actividades', de: 'Aktivitaeten' },
    about: { fr: 'La Maison', en: 'Our House', es: 'La Casa', de: 'Unser Haus' },
    contact: { fr: 'Contact', en: 'Contact', es: 'Contacto', de: 'Kontakt' },
    book: { fr: 'Reserver', en: 'Book Now', es: 'Reservar', de: 'Buchen' },
  },
  buttons: {
    bookNow: { fr: 'Reserver maintenant', en: 'Book Now', es: 'Reservar ahora', de: 'Jetzt buchen' },
    send: { fr: 'Envoyer', en: 'Send', es: 'Enviar', de: 'Senden' },
    discoverRooms: { fr: 'Decouvrir nos chambres', en: 'Discover our rooms', es: 'Descubre nuestras habitaciones', de: 'Entdecken Sie unsere Zimmer' },
    seeAllRooms: { fr: 'Voir toutes les chambres', en: 'See all rooms', es: 'Ver todas las habitaciones', de: 'Alle Zimmer ansehen' },
    seeMore: { fr: 'Voir', en: 'See', es: 'Ver', de: 'Sehen' },
    perNight: { fr: 'par nuit', en: 'per night', es: 'por noche', de: 'pro Nacht' },
  },
  home: {
    tagline: { fr: 'Ecotourisme · Sud Marocain', en: 'Ecotourism · Southern Morocco', es: 'Ecoturismo · Sur de Marruecos', de: 'Oekotourismus · Suedmarokko' },
    title: { fr: 'Maison d Hotes Mirleft', en: 'Mirleft Guesthouse', es: 'Casa de Huespedes Mirleft', de: 'Gaestehaus Mirleft' },
    subtitle: {
      fr: 'Entre ocean et falaises ocre, un sejour authentique au coeur de Legzira',
      en: 'Between ocean and ochre cliffs, an authentic stay in the heart of Legzira',
      es: 'Entre oceano y acantilados ocre, una estancia autentica en el corazon de Legzira',
      de: 'Zwischen Ozean und ockerfarbenen Klippen, ein authentischer Aufenthalt im Herzen von Legzira',
    },
    introTitle: { fr: 'Une maison au bord de l ocean', en: 'A house by the ocean', es: 'Una casa junto al oceano', de: 'Ein Haus am Ozean' },
    introText: {
      fr: 'Nichée sur les falaises ocre de Mirleft, face aux arches de Legzira, notre maison d hotes vous accueille dans un cadre authentique et respectueux de l environnement.',
      en: 'Nestled on the ochre cliffs of Mirleft, facing the Legzira arches, our guesthouse welcomes you in an authentic and eco-friendly setting.',
      es: 'Ubicada en los acantilados ocre de Mirleft, frente a los arcos de Legzira, nuestra casa de huespedes le recibe en un entorno autentico y respetuoso con el medio ambiente.',
      de: 'Eingebettet in die ockerfarbenen Klippen von Mirleft, mit Blick auf die Legzira-Boegen, heisst unser Gaestehaus Sie in einer authentischen und umweltfreundlichen Umgebung willkommen.',
    },
    eco: {
      solar: { fr: 'Energie solaire', en: 'Solar energy', es: 'Energia solar', de: 'Solarenergie' },
      solarDesc: { fr: 'Panneaux & pompe solaire', en: 'Solar panels & pump', es: 'Paneles y bomba solar', de: 'Solarmodule & Pumpe' },
      garden: { fr: 'Jardin bio', en: 'Organic garden', es: 'Jardin organico', de: 'Biologischer Garten' },
      gardenDesc: { fr: 'Legumes frais du jardin', en: 'Fresh vegetables from the garden', es: 'Verduras frescas del jardin', de: 'Frisches Gemuese aus dem Garten' },
      water: { fr: 'Eau de pluie', en: 'Rainwater', es: 'Agua de lluvia', de: 'Regenwasser' },
      waterDesc: { fr: 'Recuperation & reutilisation', en: 'Harvesting & reuse', es: 'Recoleccion y reutilizacion', de: 'Sammeln & Wiederverwenden' },
      waste: { fr: 'Zero dechet', en: 'Zero waste', es: 'Cero residuos', de: 'Null Abfall' },
      wasteDesc: { fr: 'Tri et compostage', en: 'Sorting & composting', es: 'Clasificacion y compostaje', de: 'Sortierung & Kompostierung' },
    },
    roomsTitle: { fr: 'Nos Chambres & Suites', en: 'Our Rooms & Suites', es: 'Nuestras Habitaciones y Suites', de: 'Unsere Zimmer & Suiten' },
    activitiesTitle: { fr: 'Activites & Excursions', en: 'Activities & Excursions', es: 'Actividades y Excursiones', de: 'Aktivitaeten & Ausfluege' },
    activitiesSubtitle: {
      fr: 'Decouvrez les merveilles de la region : plages sauvages, falaises ocre et traditions berberes',
      en: 'Discover the wonders of the region: wild beaches, ochre cliffs and Berber traditions',
      es: 'Descubre las maravillas de la region: playas salvajes, acantilados ocre y tradiciones bereberes',
      de: 'Entdecken Sie die Wunder der Region: wilde Straende, ockerfarbene Klippen und Berber-Traditionen',
    },
    activities: {
      surf: { fr: 'Surf a Mirleft', en: 'Surfing in Mirleft', es: 'Surf en Mirleft', de: 'Surfen in Mirleft' },
      surfDesc: { fr: 'Vagues parfaites pour tous niveaux', en: 'Perfect waves for all levels', es: 'Olas perfectas para todos los niveles', de: 'Perfekte Wellen fuer alle Niveaus' },
      legzira: { fr: 'Plage de Legzira', en: 'Legzira Beach', es: 'Playa de Legzira', de: 'Legzira-Strand' },
      legziraDesc: { fr: 'Arches naturelles emblématiques', en: 'Iconic natural arches', es: 'Arcos naturales emblematicos', de: 'Ikonische natuerliche Boegen' },
      hiking: { fr: 'Randonnee Atlas', en: 'Atlas Hiking', es: 'Senderismo Atlas', de: 'Atlas-Wandern' },
      hikingDesc: { fr: 'Sentiers berberes authentiques', en: 'Authentic Berber trails', es: 'Senderos bereberes autenticos', de: 'Authentische Berberpfade' },
      kayak: { fr: 'Kayak Souss', en: 'Souss Kayak', es: 'Kayak Souss', de: 'Souss-Kajak' },
      kayakDesc: { fr: 'Descente de riviere guidee', en: 'Guided river descent', es: 'Descenso de rio guiado', de: 'Gefuehrte Flussabfahrt' },
    },
  },
  pages: {
    activities: {
      title: { fr: 'Activites & Decouvertes', en: 'Activities & Discoveries', es: 'Actividades y Descubrimientos', de: 'Aktivitaeten und Entdeckungen' },
      subtitle: {
        fr: 'Explorez les merveilles naturelles et culturelles de la region de Mirleft.',
        en: 'Explore the natural and cultural wonders of the Mirleft region.',
        es: 'Explora las maravillas naturales y culturales de la region de Mirleft.',
        de: 'Entdecken Sie die natuerlichen und kulturellen Wunder der Region Mirleft.',
      },
    },
    about: {
      title: { fr: 'Notre Histoire', en: 'Our Story', es: 'Nuestra Historia', de: 'Unsere Geschichte' },
      subtitle: {
        fr: 'Une maison nee de la passion pour la nature et l accueil.',
        en: 'A house born from a passion for nature and hospitality.',
        es: 'Una casa nacida de la pasion por la naturaleza y la hospitalidad.',
        de: 'Ein Haus geboren aus der Leidenschaft fuer Natur und Gastfreundschaft.',
      },
    },
    contact: {
      title: { fr: 'Contactez-nous', en: 'Contact Us', es: 'Contactenos', de: 'Kontaktieren Sie uns' },
      subtitle: {
        fr: 'Une question ? Une demande de reservation de groupe ? Ecrivez-nous.',
        en: 'A question? A group booking request? Write to us.',
        es: 'Una pregunta? Una solicitud de reserva de grupo? Escribenos.',
        de: 'Eine Frage? Eine Gruppenbuchungsanfrage? Schreiben Sie uns.',
      },
      info: { fr: 'Informations', en: 'Information', es: 'Informacion', de: 'Informationen' },
      address: { fr: 'Adresse', en: 'Address', es: 'Direccion', de: 'Adresse' },
      phone: { fr: 'Telephone & WhatsApp', en: 'Phone & WhatsApp', es: 'Telefono y WhatsApp', de: 'Telefon & WhatsApp' },
      email: { fr: 'Email', en: 'Email', es: 'Correo electronico', de: 'E-Mail' },
      checkin: { fr: 'Arrivee & Depart', en: 'Check-in & Check-out', es: 'Llegada y Salida', de: 'Anreise & Abreise' },
      checkinTime: { fr: 'Check-in : 14h00', en: 'Check-in: 2:00 PM', es: 'Check-in: 14:00', de: 'Check-in: 14:00 Uhr' },
      checkoutTime: { fr: 'Check-out : 11h00', en: 'Check-out: 11:00 AM', es: 'Check-out: 11:00', de: 'Check-out: 11:00 Uhr' },
      sendMessage: { fr: 'Envoyer un message', en: 'Send a message', es: 'Enviar un mensaje', de: 'Nachricht senden' },
    },
  },
  footer: {
    title: { fr: 'Maison Mirleft', en: 'Mirleft House', es: 'Casa Mirleft', de: 'Haus Mirleft' },
    description: {
      fr: 'Maison d hotes eco-responsable a Mirleft, Maroc. Energie solaire, jardin bio, vue sur l ocean.',
      en: 'Eco-friendly guesthouse in Mirleft, Morocco. Solar energy, organic garden, ocean view.',
      es: 'Casa de huespedes ecologica en Mirleft, Marruecos. Energia solar, jardin organico, vista al oceano.',
      de: 'Umweltfreundliches Gaestehaus in Mirleft, Marokko. Solarenergie, biologischer Garten, Meerblick.',
    },
    contact: { fr: 'Contact', en: 'Contact', es: 'Contacto', de: 'Kontakt' },
    ecotourism: { fr: 'Ecotourisme', en: 'Ecotourism', es: 'Ecoturismo', de: 'Oekotourismus' },
    solarEnergy: { fr: 'Energie solaire', en: 'Solar energy', es: 'Energia solar', de: 'Solarenergie' },
    organicGarden: { fr: 'Jardin biologique', en: 'Organic garden', es: 'Jardin organico', de: 'Biologischer Garten' },
    solarPump: { fr: 'Pompe solaire', en: 'Solar pump', es: 'Bomba solar', de: 'Solarpumpe' },
    zeroWaste: { fr: 'Zero dechet', en: 'Zero waste', es: 'Cero residuos', de: 'Null Abfall' },
    rights: { fr: 'Tous droits reserves', en: 'All rights reserved', es: 'Todos los derechos reservados', de: 'Alle Rechte vorbehalten' },
  },
  t: (obj: Record<string, string>, locale: string) => obj[locale] ?? obj.fr ?? Object.values(obj)[0],
} as const;
`;

fs.writeFileSync('data/translations.ts', translations);
console.log('✅ translations.ts écrit (' + translations.length + ' chars)');

// 2. page.tsx (accueil) traduit
const homePage = `import Link from 'next/link';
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

fs.writeFileSync('app/[locale]/page.tsx', homePage);
console.log('✅ page.tsx écrit (' + homePage.length + ' chars)');

// 3. Navbar.tsx traduit
const navbar = `'use client';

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

fs.writeFileSync('components/Navbar.tsx', navbar);
console.log('✅ Navbar.tsx écrit (' + navbar.length + ' chars)');

console.log('\\n🎉 Tous les fichiers sont écrits. Relance avec:');
console.log('   rm -rf .next && taskkill //IM node.exe //F && pnpm dev');