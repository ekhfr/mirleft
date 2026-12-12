'use client';
import { useState } from 'react';
import { translations } from '../../../data/translations';

export default function ContactForm({ locale }: { locale: string }) {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const t = translations.t;
  const c = translations.pages.contact;
  const f = translations.form;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent('Reservation - ' + formData.name);
    const body = encodeURIComponent('Nom: ' + formData.name + '\nEmail: ' + formData.email + '\n\nMessage:\n' + formData.message);
    window.location.href = 'mailto:contact@mirleft.com?subject=' + subject + '&body=' + body;
  };

  const inputStyle = { width: '100%', padding: '12px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '16px', fontFamily: 'inherit', marginBottom: '16px' };
  const labelStyle = { display: 'block', fontSize: '14px', fontWeight: 600, color: '#374151', marginBottom: '4px' };
  const h3Style = { fontSize: '16px', fontWeight: 700, color: '#b45309', marginBottom: '8px', textTransform: 'uppercase' as const };

  return (
    <div style={{ backgroundColor: '#faf5eb', minHeight: '100vh' }}>
      <div style={{ backgroundColor: '#164e63', color: 'white', padding: '60px 32px', textAlign: 'center' }}>
        <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: '48px', marginBottom: '16px' }}>{t(c.title, locale)}</h1>
        <p style={{ fontSize: '18px', opacity: 0.9 }}>{t(c.subtitle, locale)}</p>
      </div>
      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '60px 32px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '60px' }}>
        <div>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '28px', color: '#164e63', marginBottom: '24px' }}>{t(c.info, locale)}</h2>
          <div style={{ marginBottom: '30px' }}><h3 style={h3Style}>{t(c.address, locale)}</h3><p style={{ color: '#4b5563', lineHeight: 1.6 }}>Maison d'Hotes Mirleft<br />Route de Legzira, 85350<br />Mirleft, Maroc</p></div>
          <div style={{ marginBottom: '30px' }}><h3 style={h3Style}>{t(c.phone, locale)}</h3><p style={{ color: '#4b5563', lineHeight: 1.6 }}>+212 6 00 00 00 00</p></div>
          <div style={{ marginBottom: '30px' }}><h3 style={h3Style}>{t(c.email, locale)}</h3><p style={{ color: '#4b5563', lineHeight: 1.6 }}>contact@mirleft.com</p></div>
          <div><h3 style={h3Style}>{t(c.checkin, locale)}</h3><p style={{ color: '#4b5563', lineHeight: 1.6 }}>{t(c.checkinTime, locale)}<br />{t(c.checkoutTime, locale)}</p></div>
        </div>
        <div style={{ backgroundColor: 'white', padding: '32px', borderRadius: '16px', boxShadow: '0 4px 12px rgba(22,78,99,0.08)' }}>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '28px', color: '#164e63', marginBottom: '24px' }}>{t(c.sendMessage, locale)}</h2>
          <form onSubmit={handleSubmit}>
            <label style={labelStyle}>{t(f.name, locale)}</label>
            <input type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} style={inputStyle} placeholder={t(f.namePlaceholder, locale)} />
            <label style={labelStyle}>{t(f.email, locale)}</label>
            <input type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} style={inputStyle} placeholder={t(f.emailPlaceholder, locale)} />
            <label style={labelStyle}>{t(f.message, locale)}</label>
            <textarea required rows={5} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} style={{ ...inputStyle, resize: 'vertical' }} placeholder={t(f.messagePlaceholder, locale)} />
            <button type="submit" style={{ width: '100%', padding: '14px', backgroundColor: '#b45309', color: 'white', border: 'none', borderRadius: '8px', fontSize: '16px', fontWeight: 600, cursor: 'pointer' }}>{t(translations.buttons.send, locale)}</button>
          </form>
        </div>
      </div>
    </div>
  );
}
