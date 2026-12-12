import { activityPhotos } from '../../../data/photos';

const t = (obj: Record<string, string>, loc: string) => obj[loc] ?? obj.fr ?? Object.values(obj)[0];

export default async function ActivitiesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;

  const activities = [
    {
      id: 'arches-legzira',
      title: { fr: 'Les Arches de Legzira', en: 'Legzira Arches' },
      desc: {
        fr: 'Emblème du sud marocain, ces arches naturelles sculptées dans la falaise rouge offrent un spectacle unique, surtout au coucher du soleil.',
        en: 'Emblem of southern Morocco, these natural arches carved into the red cliff offer a unique spectacle, especially at sunset.',
      },
    },
    {
      id: 'surf-mirleft',
      title: { fr: 'Surf à Mirleft', en: 'Surfing in Mirleft' },
      desc: {
        fr: 'Des vagues régulières et peu de monde. Mirleft est un spot idéal pour les surfeurs de tous niveaux.',
        en: 'Regular waves and few people. Mirleft is an ideal spot for surfers of all levels.',
      },
    },
    {
      id: 'rando-atlas',
      title: { fr: "Randonnée dans l'Anti-Atlas", en: 'Hiking in the Anti-Atlas' },
      desc: {
        fr: 'Des sentiers berbères authentiques entre montagnes ocre et vallées verdoyantes.',
        en: 'Authentic Berber trails between ochre mountains and green valleys.',
      },
    },
    {
      id: 'kayak-souss',
      title: { fr: 'Kayak sur le Souss', en: 'Kayaking on the Souss' },
      desc: {
        fr: "Une descente tranquille de la rivière Souss, bordée de eucalyptus et d'oiseaux migrateurs.",
        en: 'A peaceful descent of the Souss river, lined with eucalyptus and migratory birds.',
      },
    },
  ];

  return (
    <div style={{ backgroundColor: '#faf5eb', minHeight: '100vh' }}>
      <div style={{ backgroundColor: '#164e63', color: 'white', padding: '60px 32px', textAlign: 'center' }}>
        <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: '48px', marginBottom: '16px' }}>
          {locale === 'fr' ? 'Activités & Découvertes' : 'Activities & Discoveries'}
        </h1>
        <p style={{ fontSize: '18px', maxWidth: '600px', margin: '0 auto', opacity: 0.9 }}>
          {locale === 'fr' ? 'Explorez les merveilles naturelles et culturelles de la région de Mirleft.' : 'Explore the natural and cultural wonders of the Mirleft region.'}
        </p>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '60px 32px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
          {activities.map((act) => (
            <div key={act.id} style={{ backgroundColor: 'white', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 4px 12px rgba(22,78,99,0.08)' }}>
              <div style={{ height: '220px', overflow: 'hidden' }}>
                <img src={activityPhotos[act.id] || ''} alt={act.title.fr} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ padding: '24px' }}>
                <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '24px', color: '#164e63', marginBottom: '12px' }}>{t(act.title, locale)}</h3>
                <p style={{ color: '#4b5563', lineHeight: 1.6, fontSize: '15px' }}>{t(act.desc, locale)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
