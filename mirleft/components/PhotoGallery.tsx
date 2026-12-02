'use client';

import { useState, useCallback, useEffect } from 'react';
import Image from 'next/image';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

// 1. Définition du type pour vos photos
export type Photo = {
  id: string;
  src: string;
  alt: string;
  width: number; // Important pour l'optimisation Next.js (évite le layout shift)
  height: number;
  category?: string; // Ex: 'Paysage', 'Festival', 'Plage'
};

// 2. Données fictives (à remplacer par vos données réelles ou un appel CMS)
const samplePhotos: Photo[] = [
  { id: '1', src: '/images/mirleft-plage-1.jpg', alt: 'Plage de Mirleft au coucher du soleil', width: 800, height: 600, category: 'Paysage' },
  { id: '2', src: '/images/mirleft-festival-1.jpg', alt: 'Festival du Cinéma et de la Mer', width: 800, height: 1000, category: 'Festival' },
  { id: '3', src: '/images/mirleft-falaise-1.jpg', alt: 'Falaises de la région de Mirleft', width: 800, height: 600, category: 'Paysage' },
  // ... ajoutez vos nombreuses photos ici
];

export default function PhotoGallery({ photos = samplePhotos }: { photos?: Photo[] }) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  // Navigation clavier (flèches gauche/droite et Echap)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === 'ArrowRight') goToNext();
      if (e.key === 'ArrowLeft') goToPrev();
      if (e.key === 'Escape') closeLightbox();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  const openLightbox = (index: number) => setSelectedIndex(index);
  const closeLightbox = () => setSelectedIndex(null);
  
  const goToNext = useCallback(() => {
    setSelectedIndex((prev) => (prev !== null ? (prev + 1) % photos.length : null));
  }, [photos.length]);

  const goToPrev = useCallback(() => {
    setSelectedIndex((prev) => (prev !== null ? (prev - 1 + photos.length) % photos.length : null));
  }, [photos.length]);

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Galerie Photos</h2>
        <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
          Découvrez la beauté de Mirleft à travers nos clichés.
        </p>
      </div>

      {/* --- Grille Responsive --- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {photos.map((photo, index) => (
          <div 
            key={photo.id} 
            className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-gray-100 cursor-pointer shadow-sm hover:shadow-md transition-shadow"
            onClick={() => openLightbox(index)}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-500"
              loading="lazy" // Chargement différé pour les photos hors écran
            />
            
            {/* Overlay au survol (desktop) ou toujours visible (mobile si souhaité) */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
              <Maximize2 className="text-white w-8 h-8 drop-shadow-md" />
            </div>
            
            {/* Badge catégorie */}
            {photo.category && (
              <span className="absolute top-2 left-2 bg-black/50 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-md">
                {photo.category}
              </span>
            )}
          </div>
        ))}
      </div>

      {/* --- Lightbox (Modal) --- */}
      {selectedIndex !== null && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm p-4"
          onClick={closeLightbox} // Fermer en cliquant en dehors
        >
          {/* Bouton Fermer */}
          <button 
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-white/80 hover:text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition z-50"
            aria-label="Fermer la galerie"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Image en grand format */}
          <div 
            className="relative w-full max-w-5xl max-h-[85vh] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()} // Empêcher la fermeture en cliquant sur l'image
          >
            <Image
              src={photos[selectedIndex].src}
              alt={photos[selectedIndex].alt}
              width={photos[selectedIndex].width}
              height={photos[selectedIndex].height}
              className="object-contain max-w-full max-h-[85vh] rounded-lg"
              priority // Chargement prioritaire pour l'image active
            />
            
            {/* Légende */}
            <p className="absolute -bottom-10 left-0 right-0 text-center text-white/90 text-sm sm:text-base">
              {photos[selectedIndex].alt} ({selectedIndex + 1} / {photos.length})
            </p>
          </div>

          {/* Boutons de Navigation (Précédent / Suivant) */}
          <button 
            onClick={(e) => { e.stopPropagation(); goToPrev(); }}
            className="absolute left-2 sm:left-8 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-3 rounded-full bg-white/10 hover:bg-white/20 transition"
            aria-label="Photo précédente"
          >
            <ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8" />
          </button>
          
          <button 
            onClick={(e) => { e.stopPropagation(); goToNext(); }}
            className="absolute right-2 sm:right-8 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-3 rounded-full bg-white/10 hover:bg-white/20 transition"
            aria-label="Photo suivante"
          >
            <ChevronRight className="w-6 h-6 sm:w-8 sm:h-8" />
          </button>
        </div>
      )}
    </section>
  );
}