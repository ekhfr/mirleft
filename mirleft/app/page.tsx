// app/page.tsx
import Link from 'next/link';
import { MapPin, Camera, Info, Calendar, Bed, Phone } from 'lucide-react';
import PhotoGallery from '@/components/PhotoGallery';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      {/* --- Navigation --- */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex-shrink-0 flex items-center">
              <span className="text-2xl font-bold text-teal-700">Mirleft</span>
              <span className="ml-1 text-sm text-gray-500 hidden sm:block">La perle du sud marocain</span>
            </div>
            
            <div className="hidden md:flex space-x-8">
              <Link href="#decouvrir" className="text-gray-700 hover:text-teal-600 transition">Découvrir</Link>
              <Link href="#galerie" className="text-gray-700 hover:text-teal-600 transition">Galerie</Link>
              <Link href="#festival" className="text-gray-700 hover:text-teal-600 transition">Festival</Link>
              <Link href="#hebergements" className="text-gray-700 hover:text-teal-600 transition">Hébergements</Link>
              <Link href="#contact" className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition">Contact</Link>
            </div>

            <div className="md:hidden flex items-center">
              <button className="text-gray-700 hover:text-teal-600">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* --- Hero Section --- */}
      <header className="relative bg-teal-900 text-white">
        <div className="absolute inset-0 overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&q=80&w=2000" 
            alt="Plage de Mirleft" 
            className="w-full h-full object-cover opacity-40"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 py-24 sm:py-32 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6">
            Bienvenue à <span className="text-teal-300">Mirleft</span>
          </h1>
          <p className="mt-4 text-xl text-gray-200 max-w-2xl mx-auto">
            Découvrez la perle du sud marocain. Entre océan Atlantique, falaises spectaculaires et hospitalité légendaire.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <Link href="#decouvrir" className="bg-teal-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-teal-400 transition shadow-lg">
              Explorer la région
            </Link>
            <Link href="#festival" className="bg-white text-teal-900 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition shadow-lg">
              Le Festival du Cinéma
            </Link>
          </div>
        </div>
      </header>

      {/* --- Section Découvrir --- */}
      <section id="decouvrir" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Ce qui rend Mirleft unique</h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">Une destination authentique loin du tourisme de masse.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition border border-gray-100">
            <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
              <MapPin className="h-6 w-6 text-teal-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Paysages & Plage</h3>
            <p className="text-gray-600">Des kilomètres de plages de sable fin, des falaises à perte de vue et des couchers de soleil inoubliables.</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition border border-gray-100">
            <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
              <Camera className="h-6 w-6 text-teal-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Festival du Cinéma</h3>
            <p className="text-gray-600">Le Festival International du Cinéma et de la Mer, un événement culturel majeur qui anime la ville chaque année.</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition border border-gray-100">
            <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
              <Info className="h-6 w-6 text-teal-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Infos Pratiques</h3>
            <p className="text-gray-600">Trouvez facilement les meilleurs hôtels, restaurants et conseils pour préparer votre séjour dans la région.</p>
          </div>
        </div>
      </section>

      {/* --- Section Galerie Photo --- */}
      <section id="galerie" className="bg-white py-16">
        <div className="max-w-7xl mx-auto">
          <PhotoGallery />
        </div>
      </section>

      {/* --- Section Festival --- */}
      <section id="festival" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-teal-600 to-teal-700 rounded-3xl p-8 sm:p-12 text-white shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Calendar className="w-6 h-6" />
                <span className="text-teal-200 font-semibold">Événement annuel</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Festival International du Cinéma et de la Mer
              </h2>
              <p className="text-teal-100 text-lg mb-6">
                Chaque année, Mirleft accueille cinéastes, artistes et amoureux du 7ème art pour un festival unique en son genre, mêlant projections en plein air, rencontres et célébrations face à l'océan.
              </p>
              <Link href="/festival" className="inline-block bg-white text-teal-700 px-6 py-3 rounded-full font-semibold hover:bg-teal-50 transition">
                En savoir plus
              </Link>
            </div>
            <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&q=80&w=1200" 
                alt="Festival du Cinéma" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* --- Section Hébergements --- */}
      <section id="hebergements" className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Où séjourner à Mirleft</h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">Des hébergements authentiques pour tous les goûts et tous les budgets.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: 'Hôtel Atlas', type: 'Hôtel 3 étoiles', price: 'À partir de 60€/nuit' },
              { name: 'Riad de la Plage', type: 'Riad traditionnel', price: 'À partir de 80€/nuit' },
              { name: 'Campement Sahara', type: 'Bungalows vue mer', price: 'À partir de 45€/nuit' },
            ].map((hotel, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md hover:shadow-lg transition overflow-hidden">
                <div className="h-48 bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center">
                  <Bed className="w-16 h-16 text-white/50" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{hotel.name}</h3>
                  <p className="text-gray-600 text-sm mb-3">{hotel.type}</p>
                  <p className="text-teal-600 font-semibold mb-4">{hotel.price}</p>
                  <Link href="/reservation" className="block text-center bg-teal-600 text-white py-2 rounded-lg hover:bg-teal-700 transition">
                    Réserver
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer id="contact" className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h4 className="text-white text-lg font-bold mb-4">Mirleft.com</h4>
            <p className="text-sm">La référence pour découvrir la perle du sud marocain. Site mis à jour pour les visiteurs du monde entier.</p>
          </div>
          <div>
            <h4 className="text-white text-lg font-bold mb-4">Liens utiles</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="hover:text-teal-400">Carte de la région</Link></li>
              <li><Link href="#hebergements" className="hover:text-teal-400">Hébergements</Link></li>
              <li><Link href="#" className="hover:text-teal-400">Presse & Partenaires</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white text-lg font-bold mb-4">Contact</h4>
            <p className="text-sm mb-2">Pour tout renseignement sur Mirleft :</p>
            <a href="mailto:contact@mirleft.com" className="block text-teal-400 hover:underline">contact@mirleft.com</a>
            <a href="tel:+212500000000" className="flex items-center gap-2 mt-2 text-teal-400 hover:underline">
              <Phone className="w-4 h-4" /> +212 5 00 00 00 00
            </a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-8 pt-8 border-t border-gray-800 text-center text-sm">
          © {new Date().getFullYear()} Mirleft.com. Tous droits réservés.
        </div>
      </footer>
    </div>
  );
}