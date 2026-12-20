import { commonPhotos } from '../../../data/photos';
import { translations } from '../../../data/translations';

const t = translations.t;

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;

  const ecoValues = [
    { 
      icon: '☀️', 
      title: { fr: 'Énergie Solaire', en: 'Solar Energy', es: 'Energía Solar', de: 'Solarenergie' }, 
      desc: { 
        fr: "100% de notre électricité et eau chaude vient du soleil.", 
        en: '100% of our electricity and hot water comes from the sun.',
        es: '100% de nuestra electricidad y agua caliente proviene del sol.',
        de: '100% unseres Stroms und Warmwassers kommt von der Sonne.'
      } 
    },
    { 
      icon: '🌱', 
      title: { fr: 'Jardin Biologique', en: 'Organic Garden', es: 'Jardín Orgánico', de: 'Biologischer Garten' }, 
      desc: { 
        fr: 'Nous cultivons nos légumes sans pesticides pour vos petits-déjeuners.', 
        en: 'We grow our vegetables without pesticides for your breakfasts.',
        es: 'Cultivamos nuestras verduras sin pesticidas para sus desayunos.',
        de: 'Wir bauen unser Gemüse ohne Pestizide für Ihre Frühstücke an.'
      } 
    },
    { 
      icon: '💧', 
      title: { fr: "Gestion de l'Eau", en: 'Water Management', es: 'Gestión del Agua', de: 'Wassermanagement' }, 
      desc: { 
        fr: 'Récupération des eaux de pluie et pompe solaire.', 
        en: 'Rainwater harvesting and solar pump.',
        es: 'Recolección de agua de lluvia y bomba solar.',
        de: 'Regenwassersammlung und Solarpumpe.'
      } 
    },
    { 
      icon: '🤝', 
      title: { fr: 'Commerce Local', en: 'Local Trade', es: 'Comercio Local', de: 'Lokaler Handel' }, 
      desc: { 
        fr: 'Nous travaillons avec les artisans et producteurs de Mirleft.', 
        en: 'We work with local artisans and producers from Mirleft.',
        es: 'Trabajamos con artesanos y productores locales de Mirleft.',
        de: 'Wir arbeiten mit lokalen Handwerkern und Produzenten aus Mirleft.'
      } 
    },
  ];

  // Galerie panoramique : toutes les photos communes
  const galleryPhotos = [
    { src: commonPhotos[0] || '', alt: { fr: 'Façade de la maison', en: 'House facade', es: 'Fachada de la casa', de: 'Hausfassade' } },
    { src: commonPhotos[1] || '', alt: { fr: 'Notre jardin biologique', en: 'Our organic garden', es: 'Nuestro jardín orgánico', de: 'Unser biologischer Garten' } },
    { src: commonPhotos[2] || '', alt: { fr: 'La terrasse', en: 'The terrace', es: 'La terraza', de: 'Die Terrasse' } },
    { src: commonPhotos[3] || '', alt: { fr: 'Vue sur l\'océan', en: 'Ocean view', es: 'Vista al océano', de: 'Blick auf den Ozean' } },
    { src: commonPhotos[4] || '', alt: { fr: 'Salle de petit-déjeuner', en: 'Breakfast room', es: 'Sala de desayuno', de: 'Frühstücksraum' } },
  ];

  const galleryTitle = {
    fr: 'Découvrez Notre Maison',
    en: 'Discover Our House',
    es: 'Descubre Nuestra Casa',
    de: 'Entdecken Sie Unser Haus',
  };

  return (
    <div style={{ backgroundColor: '#faf5eb', minHeight: '100vh' }}>
      {/* Hero */}
      <div style={{ backgroundColor: '#164e63', color: 'white', padding: '60px 32px', textAlign: 'center' }}>
        <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: '48px', marginBottom: '16px' }}>
          {t(translations.pages.about.title, locale)}
        </h1>
        <p style={{ fontSize: '18px', maxWidth: '600px', margin: '0 auto', opacity: 0.9 }}>
          {t(translations.pages.about.subtitle, locale)}
        </p>
      </div>

      {/* Section Entre Terre et Mer */}
      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '60px 32px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '32px', color: '#164e63', marginBottom: '20px' }}>
            {locale === 'fr' ? 'Entre Terre et Mer' : locale === 'es' ? 'Entre Tierra y Mar' : locale === 'de' ? 'Zwischen Land und Meer' : 'Between Land and Sea'}
          </h2>
          <p style={{ color: '#4b5563', lineHeight: 1.8, fontSize: '16px', marginBottom: '16px' }}>
            {locale === 'fr' 
              ? "Nichée sur les falaises ocre surplombant l'Atlantique, notre maison d'hôtes est un refuge de paix." 
              : locale === 'es'
              ? 'Nuestra casa de huéspedes, enclavada en los acantilados ocre con vistas al Atlántico, es un refugio de paz.'
              : locale === 'de'
              ? 'Unser Gästehaus, eingebettet in die ockerfarbenen Klippen mit Blick auf den Atlantik, ist ein Zufluchtsort des Friedens.'
              : 'Nestled on the ochre cliffs overlooking the Atlantic, our guesthouse is a peaceful retreat.'}
          </p>
        </div>
        <div style={{ borderRadius: '16px', overflow: 'hidden', height: '300px', boxShadow: '0 10px 20px rgba(0,0,0,0.1)' }}>
          <img src={commonPhotos[0] || ''} alt="Facade" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
      </div>

      {/* 🆕 GALERIE PANORAMIQUE - Toutes les photos de la maison */}
      <div style={{ backgroundColor: 'white', padding: '60px 32px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '32px', color: '#164e63', textAlign: 'center', marginBottom: '40px' }}>
            {t(galleryTitle, locale)}
          </h2>
          
          {/* Photo principale (facade) en pleine largeur */}
          <div style={{ borderRadius: '16px', overflow: 'hidden', height: '400px', marginBottom: '24px', boxShadow: '0 10px 30px rgba(0,0,0,0.15)' }}>
            <img 
              src={galleryPhotos[0].src} 
              alt={t(galleryPhotos[0].alt, locale)} 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
            />
          </div>

          {/* Grille 2x2 pour les 4 autres photos */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            {galleryPhotos.slice(1).map((photo, i) => (
              <div key={i} style={{ borderRadius: '12px', overflow: 'hidden', height: '250px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', position: 'relative' }}>
                <img 
                  src={photo.src} 
                  alt={t(photo.alt, locale)} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s ease' }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                />
                {/* Caption au survol */}
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(transparent, rgba(0,0,0,0.7))', padding: '16px', color: 'white' }}>
                  <p style={{ margin: 0, fontSize: '14px', fontWeight: 500 }}>{t(photo.alt, locale)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Engagements Écologiques */}
      <div style={{ backgroundColor: '#faf5eb', padding: '60px 32px' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '32px', color: '#164e63', textAlign: 'center', marginBottom: '40px' }}>
            {locale === 'fr' ? 'Nos Engagements Écologiques' : locale === 'es' ? 'Nuestros Compromisos Ecológicos' : locale === 'de' ? 'Unsere ökologischen Verpflichtungen' : 'Our Eco Commitments'}
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '30px' }}>
            {ecoValues.map((val, i) => (
              <div key={i} style={{ textAlign: 'center', padding: '20px', backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
                <div style={{ fontSize: '40px', marginBottom: '16px' }}>{val.icon}</div>
                <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#b45309', marginBottom: '12px' }}>{t(val.title, locale)}</h3>
                <p style={{ color: '#6b7280', fontSize: '14px', lineHeight: 1.6 }}>{t(val.desc, locale)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}