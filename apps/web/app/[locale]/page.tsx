import Link from 'next/link';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

async function getRooms() {
  const res = await fetch(`${API_URL}/rooms`, { cache: 'no-store' });
  if (!res.ok) return [];
  const rooms = await res.json();
  return rooms.filter((r: any) => r.isActive).slice(0, 4);
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const rooms = await getRooms();

  return (
    <div>
      {/* HERO — image Legzira */}
  <section style={{
  height: '85vh',
  backgroundImage: `
    linear-gradient(rgba(180, 83, 9, 0.15), rgba(212, 165, 116, 0.1)),
    url(/hero-mirleft.jpg)
  `,
  backgroundSize: 'cover',
  backgroundPosition: 'center 30%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: 'white',
  textAlign: 'center',
  padding: '32px',
  position: 'relative',
}}>
  {/* Filtre luminosité pour effet soleil */}
  <div style={{
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(135deg, rgba(255, 220, 150, 0.15) 0%, transparent 50%, rgba(22, 78, 99, 0.1) 100%)',
    pointerEvents: 'none',
  }} />

  <div style={{ maxWidth: '800px', position: 'relative', zIndex: 1 }}>
    <p style={{
      fontSize: '14px',
      letterSpacing: '3px',
      textTransform: 'uppercase',
      marginBottom: '16px',
      color: '#d4a574',
      fontWeight: 600,
      textShadow: '1px 1px 4px rgba(0,0,0,0.6)',
    }}>
      Écotourisme · Sud Marocain
    </p>
    <h1 style={{
      fontFamily: 'Playfair Display, serif',
      fontSize: '72px',
      fontWeight: 700,
      marginBottom: '16px',
      color: 'white',
      textShadow: '2px 2px 16px rgba(0,0,0,0.7)',
      lineHeight: 1.1,
    }}>
      Maison d'Hôtes Mirleft
    </h1>
    <p style={{
      fontSize: '20px',
      maxWidth: '600px',
      margin: '0 auto 32px',
      textShadow: '1px 1px 8px rgba(0,0,0,0.7)',
      lineHeight: 1.5,
    }}>
      Entre océan et falaises ocre, un séjour authentique au cœur de Legzira
    </p>
    <Link
      href={`/${locale}/rooms`}
      style={{
        display: 'inline-block',
        padding: '16px 36px',
        backgroundColor: '#b45309',
        color: 'white',
        borderRadius: '8px',
        textDecoration: 'none',
        fontWeight: 600,
        fontSize: '16px',
        transition: 'all 0.2s',
        boxShadow: '0 4px 16px rgba(180, 83, 9, 0.4)',
      }}
    >
      Découvrir nos chambres →
    </Link>
  </div>
</section>
      {/* PRÉSENTATION */}
      <section style={{
        padding: '80px 32px',
        maxWidth: '900px',
        margin: '0 auto',
        textAlign: 'center',
      }}>
        <h2 style={{
          fontFamily: 'Playfair Display, serif',
          fontSize: '40px',
          color: '#164e63',
          marginBottom: '24px',
        }}>
          Une maison au bord de l'océan
        </h2>
        <p style={{ fontSize: '18px', color: '#4b5563', lineHeight: 1.8 }}>
          Nichée sur les falaises ocre de Mirleft, face aux arches de Legzira,
          notre maison d'hôtes vous accueille dans un cadre authentique et
          respectueux de l'environnement.
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '24px',
          marginTop: '48px',
        }}>
          {[
            { icon: '☀️', title: 'Énergie solaire', desc: 'Panneaux & pompe solaire', color: '#b45309' },
            { icon: '🌱', title: 'Jardin bio', desc: 'Légumes frais du jardin', color: '#4d7c0f' },
            { icon: '💧', title: 'Eau de pluie', desc: 'Récupération & réutilisation', color: '#0e7490' },
            { icon: '♻️', title: 'Zéro déchet', desc: 'Tri et compostage', color: '#164e63' },
          ].map((item) => (
            <div key={item.title} style={{
              padding: '24px',
              backgroundColor: 'white',
              borderRadius: '12px',
              boxShadow: '0 2px 8px rgba(22,78,99,0.06)',
              borderTop: `3px solid ${item.color}`,
            }}>
              <div style={{ fontSize: '32px', marginBottom: '8px' }}>{item.icon}</div>
              <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '4px', color: item.color }}>{item.title}</h3>
              <p style={{ fontSize: '14px', color: '#6b7280' }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CHAMBRES */}
      <section style={{
        padding: '80px 32px',
        backgroundColor: 'white',
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: '40px',
            color: '#164e63',
            textAlign: 'center',
            marginBottom: '48px',
          }}>
            Nos Chambres & Suites
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '24px',
          }}>
            {rooms.map((room: any) => {
              const name = room.name?.[locale] || room.name?.fr || room.slug;
              const desc = room.description?.[locale] || room.description?.fr || '';
              return (
                <Link
                  key={room.id}
                  href={`/${locale}/rooms/${room.slug}`}
                  style={{ textDecoration: 'none', color: 'inherit' }}
                >
                  <div style={{
                    backgroundColor: 'white',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    boxShadow: '0 4px 12px rgba(22,78,99,0.08)',
                    transition: 'all 0.3s',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    border: '1px solid #e5e7eb',
                  }}>
                    <div style={{
                      height: '180px',
                      background: 'linear-gradient(135deg, #164e63 0%, #0e7490 50%, #d4a574 100%)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontSize: '48px',
                    }}>
                      🏡
                    </div>
                    <div style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                      <span style={{
                        display: 'inline-block',
                        padding: '4px 12px',
                        backgroundColor: '#faf5eb',
                        color: '#b45309',
                        borderRadius: '20px',
                        fontSize: '12px',
                        fontWeight: 600,
                        marginBottom: '12px',
                        alignSelf: 'flex-start',
                      }}>
                        {room.type}
                      </span>
                      <h3 style={{
                        fontFamily: 'Playfair Display, serif',
                        fontSize: '22px',
                        marginBottom: '8px',
                        color: '#164e63',
                      }}>
                        {name}
                      </h3>
                      <p style={{ fontSize: '14px', color: '#6b7280', flex: 1, marginBottom: '16px' }}>
                        {desc.slice(0, 100)}...
                      </p>
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        paddingTop: '16px',
                        borderTop: '1px solid #e5e7eb',
                      }}>
                        <div>
                          <div style={{ fontSize: '22px', fontWeight: 700, color: '#b45309' }}>
                            {Number(room.basePrice)} MAD
                          </div>
                          <div style={{ fontSize: '12px', color: '#6b7280' }}>par nuit</div>
                        </div>
                        <span style={{
                          color: '#164e63',
                          fontWeight: 600,
                          fontSize: '14px',
                        }}>
                          Voir →
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <Link
              href={`/${locale}/rooms`}
              style={{
                display: 'inline-block',
                padding: '14px 32px',
                backgroundColor: '#164e63',
                color: 'white',
                borderRadius: '8px',
                textDecoration: 'none',
                fontWeight: 600,
              }}
            >
              Voir toutes les chambres →
            </Link>
          </div>
        </div>
      </section>

      {/* ACTIVITÉS */}
      <section style={{
        padding: '80px 32px',
        maxWidth: '1200px',
        margin: '0 auto',
      }}>
        <h2 style={{
          fontFamily: 'Playfair Display, serif',
          fontSize: '40px',
          color: '#164e63',
          textAlign: 'center',
          marginBottom: '24px',
        }}>
          Activités & Excursions
        </h2>
        <p style={{
          textAlign: 'center',
          fontSize: '18px',
          color: '#4b5563',
          maxWidth: '600px',
          margin: '0 auto 48px',
        }}>
          Découvrez les merveilles de la région : plages sauvages, falaises ocre et traditions berbères
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '24px',
        }}>
          {[
            { icon: '🏄', title: 'Surf à Mirleft', desc: 'Vagues parfaites pour tous niveaux' },
            { icon: '🏞️', title: 'Plage de Legzira', desc: 'Arches naturelles emblématiques' },
            { icon: '🥾', title: 'Randonnée Atlas', desc: 'Sentiers berbères authentiques' },
            { icon: '🛶', title: 'Kayak Souss', desc: 'Descente de rivière guidée' },
          ].map((item) => (
            <div key={item.title} style={{
              padding: '32px',
              backgroundColor: 'white',
              borderRadius: '12px',
              boxShadow: '0 4px 12px rgba(22,78,99,0.08)',
              textAlign: 'center',
              border: '1px solid #e5e7eb',
            }}>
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