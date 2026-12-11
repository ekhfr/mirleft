import { commonPhotos } from '../../../data/photos';

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;

  const ecoValues = [
    { icon: '☀️', title: { fr: 'Énergie Solaire', en: 'Solar Energy' }, desc: { fr: '100% de notre électricité et eau chaude vient du soleil.', en: '100% of our electricity and hot water comes from the sun.' } },
    { icon: '🌱', title: { fr: 'Jardin Biologique', en: 'Organic Garden' }, desc: { fr: 'Nous cultivons nos légumes sans pesticides pour vos petits-déjeuners.', en: 'We grow our vegetables without pesticides for your breakfasts.' } },
    { icon: '💧', title: { fr: 'Gestion de l\'Eau', en: 'Water Management' }, desc: { fr: 'Récupération des eaux de pluie et pompe solaire.', en: 'Rainwater harvesting and solar pump.' } },
    { icon: '🤝', title: { fr: 'Commerce Local', en: 'Local Trade' }, desc: { fr: 'Nous travaillons avec les artisans et producteurs de Mirleft.', en: 'We work with local artisans and producers from Mirleft.' } },
  ];

  const facadeImg = commonPhotos[0] || '';
  const gardenImg = commonPhotos[1] || '';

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
          {locale === 'fr' ? 'Notre Histoire' : 'Our Story'}
        </h1>
        <p style={{ fontSize: '18px', maxWidth: '600px', margin: '0 auto', opacity: 0.9 }}>
          {locale === 'fr' 
            ? 'Une maison née de la passion pour la nature et l\'accueil.' 
            : 'A house born from a passion for nature and hospitality.'}
        </p>
      </div>

      {/* Section 1: Intro */}
      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '60px 32px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '32px', color: '#164e63', marginBottom: '20px' }}>
            {locale === 'fr' ? 'Entre Terre et Mer' : 'Between Land and Sea'}
          </h2>
          <p style={{ color: '#4b5563', lineHeight: 1.8, fontSize: '16px', marginBottom: '16px' }}>
            {locale === 'fr' 
              ? 'Nichée sur les falaises ocre surplombant l\'Atlantique, notre maison d\'hôtes est un refuge de paix. Nous avons construit cet espace pour partager la beauté sauvage de Mirleft tout en respectant son écosystème fragile.' 
              : 'Nestled on the ochre cliffs overlooking the Atlantic, our guesthouse is a peaceful retreat. We built this space to share the wild beauty of Mirleft while respecting its fragile ecosystem.'}
          </p>
          <p style={{ color: '#4b5563', lineHeight: 1.8, fontSize: '16px' }}>
            {locale === 'fr' 
              ? 'Ici, le temps s\'arrête. Le bruit des vagues remplace celui de la ville, et le ciel étoilé prend la place des écrans.' 
              : 'Here, time stands still. The sound of waves replaces the city noise, and the starry sky takes the place of screens.'}
          </p>
        </div>
        <div style={{ borderRadius: '16px', overflow: 'hidden', height: '300px', boxShadow: '0 10px 20px rgba(0,0,0,0.1)' }}>
          <img src={facadeImg} alt="Facade" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
      </div>

      {/* Section 2: Eco Values */}
      <div style={{ backgroundColor: 'white', padding: '60px 32px' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '32px', color: '#164e63', textAlign: 'center', marginBottom: '40px' }}>
            {locale === 'fr' ? 'Nos Engagements Écologiques' : 'Our Eco Commitments'}
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '30px' }}>
            {ecoValues.map((val, i) => (
              <div key={i} style={{ textAlign: 'center', padding: '20px' }}>
                <div style={{ fontSize: '40px', marginBottom: '16px' }}>{val.icon}</div>
                <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#b45309', marginBottom: '12px' }}>
                  {val.title[locale] || val.title.fr}
                </h3>
                <p style={{ color: '#6b7280', fontSize: '14px', lineHeight: 1.6 }}>
                  {val.desc[locale] || val.desc.fr}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Section 3: Garden */}
      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '60px 32px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px', alignItems: 'center' }}>
        <div style={{ borderRadius: '16px', overflow: 'hidden', height: '300px', boxShadow: '0 10px 20px rgba(0,0,0,0.1)', order: locale === 'fr' ? 0 : 1 }}>
          <img src={gardenImg} alt="Jardin" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        <div style={{ order: locale === 'fr' ? 1 : 0 }}>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '32px', color: '#164e63', marginBottom: '20px' }}>
            {locale === 'fr' ? 'Du Jardin à l\'Assiette' : 'From Garden to Plate'}
          </h2>
          <p style={{ color: '#4b5563', lineHeight: 1.8, fontSize: '16px' }}>
            {locale === 'fr' 
              ? 'Notre jardin biologique produit tomates, courgettes, herbes aromatiques et fruits de saison. Chaque matin, nous récoltons ce qui composera votre petit-déjeuner frais et local.' 
              : 'Our organic garden produces tomatoes, zucchini, aromatic herbs, and seasonal fruits. Every morning, we harvest what will make up your fresh and local breakfast.'}
          </p>
        </div>
      </div>
    </div>
  );
}
