// prisma/seed.ts
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Début du seed pour Mirleft...');

  // ============================================
  // 1. DORTOIR - Salon avec 10 lits
  // ============================================
  const dortoir = await prisma.room.create({
    data: {
      slug: 'salon-dortoir',
      type: 'DORTOIR',
      name: {
        fr: 'Salon Dortoir',
        en: 'Dormitory Lounge',
        de: 'Schlafsaal Lounge',
        es: 'Salón Dormitorio',
      },
      description: {
        fr: 'Grand salon convivial avec 10 lits individuels, idéal pour les groupes et backpackers. Énergie solaire, légumes bio du jardin.',
        en: 'Large friendly lounge with 10 single beds, perfect for groups and backpackers. Solar energy, organic vegetables from the garden.',
        de: 'Große gemütliche Lounge mit 10 Einzelbetten, ideal für Gruppen und Backpacker. Solarenergie, Bio-Gemüse aus dem Garten.',
        es: 'Gran salón acogedor con 10 camas individuales, ideal para grupos y mochileros. Energía solar, verduras orgánicas del jardín.',
      },
      maxCapacity: 10,
      basePrice: 150,
      ecoFeatures: ['énergie_solaire', 'jardin_bio', 'pompe_solaire'],
      beds: {
        create: Array.from({ length: 10 }, (_, i) => ({ bedNumber: i + 1 })),
      },
    },
  });
  console.log(`✅ Dortoir créé avec 10 lits (ID: ${dortoir.id})`);

  // ============================================
  // 2. SUITES (5 suites)
  // ============================================
  const suites = [
    {
      slug: 'suite-legzira',
      name: {
        fr: 'Suite Legzira',
        en: 'Legzira Suite',
        de: 'Legzira Suite',
        es: 'Suite Legzira',
      },
      description: {
        fr: 'Magnifique suite avec vue sur les arches de Legzira. Terrasse privée, lit king-size.',
        en: 'Beautiful suite with view on Legzira arches. Private terrace, king-size bed.',
        de: 'Wunderschöne Suite mit Blick auf die Legzira-Bögen. Private Terrasse, Kingsize-Bett.',
        es: 'Hermosa suite con vista a los arcos de Legzira. Terraza privada, cama king-size.',
      },
      price: 800,
    },
    {
      slug: 'suite-imin-torga',
      name: {
        fr: 'Suite Imin Torga',
        en: 'Imin Torga Suite',
        de: 'Imin Torga Suite',
        es: 'Suite Imin Torga',
      },
      description: {
        fr: 'Suite spacieuse avec vue sur la vallée d\'Imin Torga. Décoration berbère authentique.',
        en: 'Spacious suite with view on Imin Torga valley. Authentic Berber decoration.',
        de: 'Geräumige Suite mit Blick auf das Imin Torga Tal. Authentische Berber-Dekoration.',
        es: 'Amplia suite con vista al valle de Imin Torga. Decoración bereber auténtica.',
      },
      price: 750,
    },
    {
      slug: 'suite-aglou',
      name: {
        fr: 'Suite Aglou',
        en: 'Aglou Suite',
        de: 'Aglou Suite',
        es: 'Suite Aglou',
      },
      description: {
        fr: 'Suite élégante inspirée de la plage d\'Aglou. Bain privatif, produits bio.',
        en: 'Elegant suite inspired by Aglou beach. Private bath, organic products.',
        de: 'Elegante Suite inspiriert vom Aglou-Strand. Privates Bad, Bio-Produkte.',
        es: 'Suite elegante inspirada en la playa de Aglou. Baño privado, productos orgánicos.',
      },
      price: 700,
    },
    {
      slug: 'suite-sidi-ifni',
      name: {
        fr: 'Suite Sidi Ifni',
        en: 'Sidi Ifni Suite',
        de: 'Sidi Ifni Suite',
        es: 'Suite Sidi Ifni',
      },
      description: {
        fr: 'Suite avec vue sur l\'océan Atlantique. Style art déco inspiré de Sidi Ifni.',
        en: 'Suite with Atlantic Ocean view. Art deco style inspired by Sidi Ifni.',
        de: 'Suite mit Blick auf den Atlantik. Art-Déco-Stil inspiriert von Sidi Ifni.',
        es: 'Suite con vista al Océano Atlántico. Estilo art déco inspirado en Sidi Ifni.',
      },
      price: 850,
    },
    {
      slug: 'suite-tiznit',
      name: {
        fr: 'Suite Tiznit',
        en: 'Tiznit Suite',
        de: 'Tiznit Suite',
        es: 'Suite Tiznit',
      },
      description: {
        fr: 'Suite traditionnelle avec bijoux berbères et artisanat de Tiznit.',
        en: 'Traditional suite with Berber jewelry and Tiznit crafts.',
        de: 'Traditionelle Suite mit Berberschmuck und Tiznit-Handwerk.',
        es: 'Suite tradicional con joyas bereberes y artesanía de Tiznit.',
      },
      price: 650,
    },
  ];

  for (const suite of suites) {
    const room = await prisma.room.create({
      data: {
        slug: suite.slug,
        type: 'SUITE',
        name: suite.name,
        description: suite.description,
        maxCapacity: 2,
        basePrice: suite.price,
        ecoFeatures: ['énergie_solaire', 'eau_chaude_solaire'],
      },
    });
    console.log(`✅ Suite créée: ${suite.slug} (ID: ${room.id})`);
  }

  // ============================================
  // 3. CHAMBRES (4 chambres)
  // ============================================
  const chambres = [
    {
      slug: 'chambre-aglou',
      name: {
        fr: 'Chambre Aglou',
        en: 'Aglou Room',
        de: 'Aglou Zimmer',
        es: 'Habitación Aglou',
      },
      description: {
        fr: 'Chambre confortable avec vue sur le jardin bio. Lit double.',
        en: 'Comfortable room with view on organic garden. Double bed.',
        de: 'Gemütliches Zimmer mit Blick auf den Bio-Garten. Doppelbett.',
        es: 'Habitación cómoda con vista al jardín orgánico. Cama doble.',
      },
      price: 400,
    },
    {
      slug: 'chambre-aftissa',
      name: {
        fr: 'Chambre Aftissa',
        en: 'Aftissa Room',
        de: 'Aftissa Zimmer',
        es: 'Habitación Aftissa',
      },
      description: {
        fr: 'Chambre lumineuse avec balcon privé. Petit-déjeuner bio inclus.',
        en: 'Bright room with private balcony. Organic breakfast included.',
        de: 'Helles Zimmer mit privatem Balkon. Bio-Frühstück inklusive.',
        es: 'Habitación luminosa con balcón privado. Desayuno orgánico incluido.',
      },
      price: 350,
    },
    {
      slug: 'chambre-mirleft',
      name: {
        fr: 'Chambre Mirleft',
        en: 'Mirleft Room',
        de: 'Mirleft Zimmer',
        es: 'Habitación Mirleft',
      },
      description: {
        fr: 'Chambre cosy avec décoration locale. Vue sur les montagnes.',
        en: 'Cozy room with local decoration. Mountain view.',
        de: 'Gemütliches Zimmer mit lokaler Dekoration. Bergblick.',
        es: 'Habitación acogedora con decoración local. Vista a las montañas.',
      },
      price: 380,
    },
    {
      slug: 'chambre-ocean',
      name: {
        fr: 'Chambre Océan',
        en: 'Ocean Room',
        de: 'Ozean Zimmer',
        es: 'Habitación Océano',
      },
      description: {
        fr: 'Chambre avec vue directe sur l\'océan. Son des vagues garanti.',
        en: 'Room with direct ocean view. Sound of waves guaranteed.',
        de: 'Zimmer mit direktem Ozeanblick. Wellengeräusch garantiert.',
        es: 'Habitación con vista directa al océano. Sonido de las olas garantizado.',
      },
      price: 450,
    },
  ];

  for (const chambre of chambres) {
    const room = await prisma.room.create({
      data: {
        slug: chambre.slug,
        type: 'CHAMBRE',
        name: chambre.name,
        description: chambre.description,
        maxCapacity: 2,
        basePrice: chambre.price,
        ecoFeatures: ['énergie_solaire', 'jardin_bio'],
      },
    });
    console.log(`✅ Chambre créée: ${chambre.slug} (ID: ${room.id})`);
  }

  // ============================================
  // 4. ACTIVITÉS
  // ============================================
  const activities = [
    {
      slug: 'surf',
      name: {
        fr: 'Cours de Surf',
        en: 'Surf Lessons',
        de: 'Surfkurse',
        es: 'Clases de Surf',
      },
      description: {
        fr: 'Cours de surf pour tous niveaux à la plage de Legzira. Matériel inclus.',
        en: 'Surf lessons for all levels at Legzira beach. Equipment included.',
        de: 'Surfkurse für alle Niveaus am Legzira-Strand. Ausrüstung inklusive.',
        es: 'Clases de surf para todos los niveles en la playa de Legzira. Equipo incluido.',
      },
      duration: 120,
      price: 300,
      isEco: true,
    },
    {
      slug: 'yoga',
      name: {
        fr: 'Yoga au Lever du Soleil',
        en: 'Sunrise Yoga',
        de: 'Sonnenuntergang Yoga',
        es: 'Yoga al Amanecer',
      },
      description: {
        fr: 'Session de yoga sur la terrasse avec vue sur l\'océan. Tous niveaux.',
        en: 'Yoga session on the terrace with ocean view. All levels.',
        de: 'Yoga-Sitzung auf der Terrasse mit Meerblick. Alle Niveaus.',
        es: 'Sesión de yoga en la terraza con vista al océano. Todos los niveles.',
      },
      duration: 60,
      price: 150,
      isEco: true,
    },
    {
      slug: 'trekking',
      name: {
        fr: 'Trekking dans l\'Anti-Atlas',
        en: 'Anti-Atlas Trekking',
        de: 'Anti-Atlas Trekking',
        es: 'Trekking en el Anti-Atlas',
      },
      description: {
        fr: 'Randonnée guidée dans les montagnes de l\'Anti-Atlas. Déjeuner bio inclus.',
        en: 'Guided hike in the Anti-Atlas mountains. Organic lunch included.',
        de: 'Geführte Wanderung im Anti-Atlas-Gebirge. Bio-Mittagessen inklusive.',
        es: 'Caminata guiada en las montañas del Anti-Atlas. Almuerzo orgánico incluido.',
      },
      duration: 480,
      price: 500,
      isEco: true,
    },
    {
      slug: 'peche',
      name: {
        fr: 'Pêche Traditionnelle',
        en: 'Traditional Fishing',
        de: 'Traditionelles Fischen',
        es: 'Pesca Tradicional',
      },
      description: {
        fr: 'Sortie pêche avec les pêcheurs locaux. Découverte des techniques ancestrales.',
        en: 'Fishing trip with local fishermen. Discovery of ancestral techniques.',
        de: 'Angeltour mit lokalen Fischern. Entdeckung ancestraler Techniken.',
        es: 'Salida de pesca con pescadores locales. Descubrimiento de técnicas ancestrales.',
      },
      duration: 180,
      price: 250,
      isEco: true,
    },
  ];

  for (const activity of activities) {
    const act = await prisma.activity.create({
      data: {
        slug: activity.slug,
        name: activity.name,
        description: activity.description,
        durationMin: activity.duration,
        price: activity.price,
        isEco: activity.isEco,
      },
    });
    console.log(`✅ Activité créée: ${activity.slug} (ID: ${act.id})`);
  }

  console.log('🎉 Seed terminé avec succès !');
  console.log('📊 Résumé:');
  console.log('  - 1 Dortoir avec 10 lits');
  console.log('  - 5 Suites');
  console.log('  - 4 Chambres');
  console.log('  - 4 Activités');
}

main()
  .catch((e) => {
    console.error('❌ Erreur lors du seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });