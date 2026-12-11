'use client';

import { useState } from 'react';

export default function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  // Note: params is a promise in Next 15+, but for client component we might need to handle it differently or pass locale from parent.
  // For simplicity in this client component, we'll default to 'fr' or detect from URL if needed. 
  // Actually, let's make it a Server Component wrapper to be safe, or just use 'fr' for the form labels for now.
  
  return <ContactForm />;
}

function ContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Ouvre le client mail avec les infos pré-remplies
    const subject = encodeURIComponent(`Demande de réservation - ${formData.name}`);
    const body = encodeURIComponent(`Nom: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
    window.location.href = `mailto:contact@mirleft.com?subject=${subject}&body=${body}`;
  };

  const inputStyle = {
    width: '100%',
    padding: '12px',
    border: '1px solid #d1d5db',
    borderRadius: '8px',
    fontSize: '16px',
    fontFamily: 'inherit',
    marginBottom: '16px',
  };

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
          Contactez-nous
        </h1>
        <p style={{ fontSize: '18px', opacity: 0.9 }}>
          Une question ? Une demande de réservation de groupe ? Écrivez-nous.
        </p>
      </div>

      {/* Content */}
      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '60px 32px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '60px' }}>
        
        {/* Info Column */}
        <div>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '28px', color: '#164e63', marginBottom: '24px' }}>
            Informations
          </h2>
          
          <div style={{ marginBottom: '30px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#b45309', marginBottom: '8px', textTransform: 'uppercase' }}>Adresse</h3>
            <p style={{ color: '#4b5563', lineHeight: 1.6 }}>Maison d'Hôtes Mirleft<br />Route de Legzira, 85350<br />Mirleft, Maroc</p>
          </div>

          <div style={{ marginBottom: '30px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#b45309', marginBottom: '8px', textTransform: 'uppercase' }}>Téléphone & WhatsApp</h3>
            <p style={{ color: '#4b5563', lineHeight: 1.6 }}>+212 6 00 00 00 00</p>
          </div>

          <div style={{ marginBottom: '30px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#b45309', marginBottom: '8px', textTransform: 'uppercase' }}>Email</h3>
            <p style={{ color: '#4b5563', lineHeight: 1.6 }}>contact@mirleft.com</p>
          </div>

          <div>
            <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#b45309', marginBottom: '8px', textTransform: 'uppercase' }}>Arrivée & Départ</h3>
            <p style={{ color: '#4b5563', lineHeight: 1.6 }}>Check-in : 14h00<br />Check-out : 11h00</p>
          </div>
        </div>

        {/* Form Column */}
        <div style={{ backgroundColor: 'white', padding: '32px', borderRadius: '16px', boxShadow: '0 4px 12px rgba(22,78,99,0.08)' }}>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '28px', color: '#164e63', marginBottom: '24px' }}>
            Envoyer un message
          </h2>
          <form onSubmit={handleSubmit}>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, color: '#374151', marginBottom: '4px' }}>Nom complet</label>
            <input 
              type="text" 
              required 
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              style={inputStyle} 
              placeholder="Votre nom"
            />
            
            <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, color: '#374151', marginBottom: '4px' }}>Email</label>
            <input 
              type="email" 
              required 
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              style={inputStyle} 
              placeholder="votre@email.com"
            />
            
            <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, color: '#374151', marginBottom: '4px' }}>Message</label>
            <textarea 
              required 
              rows={5}
              value={formData.message}
              onChange={(e) => setFormData({...formData, message: e.target.value})}
              style={{...inputStyle, resize: 'vertical'}} 
              placeholder="Votre message ou demande de réservation..."
            />
            
            <button 
              type="submit" 
              style={{
                width: '100%',
                padding: '14px',
                backgroundColor: '#b45309',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'background 0.2s'
              }}
            >
              Envoyer le message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
