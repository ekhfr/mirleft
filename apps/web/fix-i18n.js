const fs = require('fs');

// ---------- 1. translations.ts (COMPLET + propre) ----------
const T = `export type Locale = 'fr' | 'en' | 'es' | 'de';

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
    selectDates: { fr: 'Selectionnez vos dates', en: 'Select your dates', es: 'Selecciona tus fechas', de: 'Waehlen Sie Ihre Daten' },
  },
  form: {
    name: { fr: 'Nom complet', en: 'Full name', es: 'Nombre completo', de: 'Vollstaendiger Name' },
    email: { fr: 'Email', en: 'Email', es: 'Correo electronico', de: 'E-Mail' },
    phone: { fr: 'Telephone', en: 'Phone', es: 'Telefono', de: 'Telefon' },
    message: { fr: 'Message', en: 'Message', es: 'Mensaje', de: 'Nachricht' },
    adults: { fr: 'Adultes', en: 'Adults', es: 'Adultos', de: 'Erwachsene' },
    children: { fr: 'Enfants', en: 'Children', es: 'Ninos', de: 'Kinder' },
    checkIn: { fr: 'Arrivee', en: 'Check-in', es: 'Llegada', de: 'Anreise' },
    checkOut: { fr: 'Depart', en: 'Check-out', es: 'Salida', de: 'Abreise' },
    namePlaceholder: { fr: 'Votre nom', en: 'Your name', es: 'Tu nombre', de: 'Ihr Name' },
    emailPlaceholder: { fr: 'votre@email.com', en: 'your@email.com', es: 'tu@email.com', de: 'ihre@email.com' },
    messagePlaceholder: { fr: 'Votre message...', en: 'Your message...', es: 'Tu mensaje...', de: 'Ihre Nachricht...' },
    description: { fr: 'Description', en: 'Description', es: 'Descripcion', de: 'Beschreibung' },
    capacity: { fr: 'Capacite', en: 'Capacity', es: 'Capacidad', de: 'Kapazitaet' },
    pers: { fr: 'pers.', en: 'pers.', es: 'pers.', de: 'Pers.' },
    from: { fr: 'A partir de', en: 'From', es: 'A partir de', de: 'Ab' },
    eco: { fr: 'Eco', en: 'Eco', es: 'Eco', de: 'Oeko' },
    nights: { fr: 'nuit(s)', en: 'night(s)', es: 'noche(s)', de: 'Nacht(en)' },
    total: { fr: 'Total', en: 'Total', es: 'Total', de: 'Gesamt' },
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

// ---------- 2. Navbar.tsx (traduit) ----------
const N = `'use client';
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
            style={{ color: '#164e63', textDecoration: 'none', fontWeight: 500, fontSize: '15px', transition: 'color 0.2s' }}
          >
            {link.label}
          </Link>
        ))}

        <Link
          href={\`/\${currentLocale}/rooms\`}
          style={{ backgroundColor: '#b45309', color: 'white', padding: '10px 20px', borderRadius: '8px', textDecoration: 'none', fontWeight: 600, fontSize: '14px' }}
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

// ---------- 3. Calendar.tsx (traduit + prop locale) ----------
const C = `'use client';
import { useState, useMemo } from 'react';

interface DayStatus {
  date: string;
  status: 'free' | 'occupied' | 'blocked';
}

interface CalendarProps {
  roomId: string;
  availability: DayStatus[];
  onSelectRange: (from: string | null, to: string | null) => void;
  selectedFrom: string | null;
  selectedTo: string | null;
  locale?: string;
}

const DAY_LABELS: Record<string, string[]> = {
  fr: ['L', 'M', 'M', 'J', 'V', 'S', 'D'],
  en: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
  es: ['L', 'M', 'X', 'J', 'V', 'S', 'D'],
  de: ['M', 'D', 'M', 'D', 'F', 'S', 'S'],
};

const LEGEND: Record<string, { free: string; occupied: string; blocked: string }> = {
  fr: { free: 'Libre', occupied: 'Occupe', blocked: 'Bloque' },
  en: { free: 'Free', occupied: 'Occupied', blocked: 'Blocked' },
  es: { free: 'Libre', occupied: 'Ocupado', blocked: 'Bloqueado' },
  de: { free: 'Frei', occupied: 'Belegt', blocked: 'Gesperrt' },
};

function formatDateKey(d: Date): string {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return \`\${year}-\${month}-\${day}\`;
}

export default function Calendar({
  availability,
  onSelectRange,
  selectedFrom,
  selectedTo,
  locale = 'fr',
}: CalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(() => {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });

  const daysInMonth = useMemo(() => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const days: { date: Date; key: string }[] = [];
    for (let d = new Date(firstDay); d <= lastDay; d.setDate(d.getDate() + 1)) {
      days.push({ date: new Date(d), key: formatDateKey(d) });
    }
    return days;
  }, [currentMonth]);

  const statusMap = useMemo(() => {
    const map = new Map<string, DayStatus>();
    availability.forEach((d) => map.set(d.date, d));
    return map;
  }, [availability]);

  const firstDayOfWeek = (() => {
    const d = currentMonth.getDay();
    return d === 0 ? 6 : d - 1;
  })();

  const handleDayClick = (key: string) => {
    const status = statusMap.get(key)?.status;
    if (status !== 'free') return;
    if (!selectedFrom || (selectedFrom && selectedTo)) {
      onSelectRange(key, null);
    } else {
      if (key <= selectedFrom) {
        onSelectRange(key, null);
      } else {
        onSelectRange(selectedFrom, key);
      }
    }
  };

  const isInRange = (key: string) => {
    if (!selectedFrom || !selectedTo) return false;
    return key > selectedFrom && key < selectedTo;
  };

  const isSelected = (key: string) => key === selectedFrom || key === selectedTo;

  const getDayStyle = (key: string, status: string) => {
    if (isSelected(key)) return { backgroundColor: '#16a34a', color: 'white', border: 'none', fontWeight: 700 };
    if (isInRange(key)) return { backgroundColor: '#bbf7d0', color: '#14532d', border: 'none' };
    if (status === 'blocked') return { backgroundColor: '#d1d5db', color: '#6b7280', cursor: 'not-allowed' };
    if (status === 'occupied') return { backgroundColor: '#fecaca', color: '#b91c1c', cursor: 'not-allowed' };
    return { backgroundColor: 'white', border: '1px solid #e5e7eb', cursor: 'pointer' };
  };

  const localeCode = locale === 'fr' ? 'fr-FR' : locale === 'en' ? 'en-US' : locale === 'es' ? 'es-ES' : 'de-DE';
  const monthLabel = currentMonth.toLocaleDateString(localeCode, { month: 'long', year: 'numeric' });
  const dayLabels = DAY_LABELS[locale] || DAY_LABELS.fr;
  const legend = LEGEND[locale] || LEGEND.fr;

  return (
    <div style={{ backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', padding: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <button type="button" onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1))} style={{ padding: '4px 12px', backgroundColor: '#e5e7eb', borderRadius: '4px', border: 'none', cursor: 'pointer' }}>←</button>
        <h3 style={{ fontSize: '18px', fontWeight: 600, textTransform: 'capitalize', margin: 0 }}>{monthLabel}</h3>
        <button type="button" onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1))} style={{ padding: '4px 12px', backgroundColor: '#e5e7eb', borderRadius: '4px', border: 'none', cursor: 'pointer' }}>→</button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px', marginBottom: '8px' }}>
        {dayLabels.map((d, i) => (
          <div key={i} style={{ textAlign: 'center', fontSize: '12px', fontWeight: 600, color: '#6b7280', padding: '4px 0' }}>{d}</div>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px' }}>
        {Array.from({ length: firstDayOfWeek }).map((_, i) => (<div key={\`empty-\${i}\`} style={{ height: '40px' }} />))}
        {daysInMonth.map(({ date, key }) => {
          const status = statusMap.get(key)?.status || 'free';
          return (
            <button key={key} type="button" onClick={() => handleDayClick(key)} disabled={status !== 'free'} style={{ height: '40px', borderRadius: '4px', fontSize: '14px', fontWeight: 500, ...getDayStyle(key, status) }}>
              {date.getDate()}
            </button>
          );
        })}
      </div>
      <div style={{ display: 'flex', gap: '16px', marginTop: '16px', fontSize: '12px' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><div style={{ width: '12px', height: '12px', backgroundColor: '#bbf7d0', borderRadius: '2px' }}></div>{legend.free}</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><div style={{ width: '12px', height: '12px', backgroundColor: '#fecaca', borderRadius: '2px' }}></div>{legend.occupied}</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><div style={{ width: '12px', height: '12px', backgroundColor: '#d1d5db', borderRadius: '2px' }}></div>{legend.blocked}</span>
      </div>
    </div>
  );
}
`;

// ---------- 4. RoomDetailClient.tsx (labels traduits + locale au Calendar) ----------
const R = `'use client';
import { useState } from 'react';
import Calendar from './Calendar';
import BookingSelector from './BookingSelector';
import Gallery from '../../../../components/Gallery';
import { roomPhotos } from '../../../../data/photos';
import { translations } from '../../../../data/translations';

interface Props {
  room: any;
  availability: any[];
  locale: string;
}

export default function RoomDetailClient({ room, availability, locale }: Props) {
  const [selectedFrom, setSelectedFrom] = useState<string | null>(null);
  const [selectedTo, setSelectedTo] = useState<string | null>(null);
  const photos = roomPhotos[room.slug] || [];
  const name = room.name?.[locale] || room.name?.fr || room.slug;
  const description = room.description?.[locale] || room.description?.fr || '';
  const t = translations.t;
  const f = translations.form;
  const b = translations.buttons;

  return (
    <div style={{ maxWidth: '1152px', margin: '0 auto', padding: '32px 16px' }}>
      <h1 style={{ fontSize: '36px', fontWeight: 700, marginBottom: '16px', color: '#164e63' }}>{name}</h1>

      <Gallery photos={photos} alt={name} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
        <div>
          <div style={{ backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', padding: '24px', marginBottom: '24px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '12px', color: '#164e63' }}>{t(f.description, locale)}</h2>
            <p style={{ color: '#374151', lineHeight: 1.6 }}>{description}</p>
            <div style={{ marginTop: '16px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '14px' }}>
              <div>👥 {t(f.capacity, locale)} : {room.maxCapacity} {t(f.pers, locale)}</div>
              <div>💰 {t(f.from, locale)} {Number(room.basePrice)} MAD/{t(b.perNight, locale)}</div>
              {room.ecoFeatures && (
                <div style={{ gridColumn: 'span 2' }}>
                  🌱 {t(f.eco, locale)} : {(room.ecoFeatures as string[]).join(', ')}
                </div>
              )}
            </div>
          </div>
          <Calendar
            roomId={room.id}
            availability={availability}
            onSelectRange={(from, to) => {
              setSelectedFrom(from);
              setSelectedTo(to);
            }}
            selectedFrom={selectedFrom}
            selectedTo={selectedTo}
            locale={locale}
          />
        </div>
        <div>
          <BookingSelector
            room={room}
            selectedFrom={selectedFrom}
            selectedTo={selectedTo}
            availability={availability}
            locale={locale}
          />
        </div>
      </div>
    </div>
  );
}
`;

fs.writeFileSync('data/translations.ts', T);
fs.writeFileSync('components/Navbar.tsx', N);
fs.writeFileSync('app/[locale]/rooms/[slug]/Calendar.tsx', C);
fs.writeFileSync('app/[locale]/rooms/[slug]/RoomDetailClient.tsx', R);
console.log('✅ 4 fichiers écrits : translations, Navbar, Calendar, RoomDetailClient');