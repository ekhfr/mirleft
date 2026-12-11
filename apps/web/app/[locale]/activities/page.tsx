import { activityPhotos } from '../../../data/photos';

export default async function ActivitiesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;

  const activities = [
    {
      id: 'arches-legzira',
      title: { fr: 'Les Arches de Legzira', en: 'Legzira Arches' },
      desc: { 
        fr: 'Emblème du sud marocain, ces arches naturelles sculptées dans la falaise rouge offrent un spectacle unique, surtout au coucher du soleil.', 
        en: 'Emblem of southern Morocco, these natural arches carved into the red cliff offer a unique spectacle, especially at sunset.' 
      },
    },
    {
      id: 'surf-mirleft',
      title: { fr: 'Surf à Mirleft', en: 'Surfing in Mirleft' },
      desc: { 
        fr: 'Des vagues régulières et peu de monde. Mirleft est un spot idéal pour les surfeurs de tous niveaux, des débutants aux confirmés.', 
        en: 'Regular waves and few people. Mirleft is an ideal spot for surfers of all levels, from beginners to experts.' 
      },
    },
    {
      id: 'rando-atlas',
      title: { fr: 'Randonnée dans l\'Anti-Atlas', en: 'Hiking in the Anti-Atlas' },
      desc: { 
        fr: 'Des sentiers berbères authentiques entre montagnes ocre et vallées verdoyantes. Découvrez la flore et la faune locales avec nos guides.', 
        en: 'Authentic Berber trails between ochre mountains and green valleys. Discover local flora and fauna with our guides.' 
      },
    },
    {
      id: 'kayak-souss',
      title: { fr: 'Kayak sur le Souss', en: 'Kayaking on the Souss' },
      desc: { 
        fr: 'Une descente tranquille de la rivière Souss, bordée de eucalyptus et d\'oiseaux migrateurs. Une expérience nature inoubliable.', 
        en: 'A peaceful descent of the Souss river, lined with eucalyptus and migratory birds. An unforgettable nature experience.' 
      },
    },
  ];

  return (
    <div style={{ backgroundColor: '#faf5eb', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{
        backgroundColor: '#164e63',
        color: 'white',
        padding: '60px 32px',
        textAlign: 'center',
      }}>
        <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: '48px', marginBottom: '16px' }}>
          {locale === 'fr' ? 'Activités & Découvertes' : 'Activities & Discoveries'}
        </h1>
        <p style={{ fontSize: '18px', maxWidth: '600px', margin: '0 auto', opacity: 0.9 }}>
          {locale === 'fr' 
            ? 'Explorez les merveilles naturelles et culturelles de la région de Mirleft.' 
            : 'Explore the natural and cultural wonders of the Mirleft region.'}
        </p>
      </div>

      {/* Grid */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '60px 32px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
          {activities.map((act) => {
            const imgUrl = activityPhotos[act.id] || '';
            return (
              <div key={act.id} style={{
                backgroundColor: 'white',
                borderRadius: '16px',
                overflow: 'hidden',
                boxShadow: '0 4px 12px rgba(22,78,99,0.08)',
                transition: 'transform 0.3s',
              }}>
                <div style={{ height: '220px', overflow: 'hidden' }}>
                  <img 
                    src={imgUrl} 
                    alt={act.title.fr}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <div style={{ padding: '24px' }}>
                  <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '24px', color: '#164e63', marginBottom: '12px' }}>
                    {act.title[locale] || act.title.fr}
                  </h3>
                  <p style={{ color: '#4b5563', lineHeight: 1.6, fontSize: '15px' }}>
                    {act.desc[locale] || act.desc.fr}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
