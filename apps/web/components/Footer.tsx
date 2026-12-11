export default function Footer() {
  return (
    <footer style={{
      backgroundColor: '#164e63',
      color: 'white',
      padding: '48px 32px',
      marginTop: '64px',
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '32px',
      }}>
        <div>
          <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '20px', marginBottom: '16px', color: 'white' }}>
            🌊 Maison Mirleft
          </h3>
          <p style={{ fontSize: '14px', opacity: 0.85, lineHeight: 1.6 }}>
            Maison d'hôtes éco-responsable à Mirleft, Maroc.
            Énergie solaire, jardin bio, vue sur l'océan.
          </p>
        </div>

        <div>
          <h4 style={{ fontSize: '14px', fontWeight: 600, marginBottom: '12px', textTransform: 'uppercase', color: '#d4a574' }}>
            Contact
          </h4>
          <p style={{ fontSize: '14px', opacity: 0.85, lineHeight: 1.8 }}>
            📍 Mirleft, Maroc<br />
            📞 +212 6 00 00 00 00<br />
            ✉️ contact@mirleft.com
          </p>
        </div>

        <div>
          <h4 style={{ fontSize: '14px', fontWeight: 600, marginBottom: '12px', textTransform: 'uppercase', color: '#d4a574' }}>
            Écotourisme
          </h4>
          <ul style={{ fontSize: '14px', opacity: 0.85, lineHeight: 1.8, listStyle: 'none' }}>
            <li>☀️ Énergie solaire</li>
            <li>🌱 Jardin biologique</li>
            <li>💧 Pompe solaire</li>
            <li>♻️ Zéro déchet</li>
          </ul>
        </div>
      </div>

      <div style={{
        borderTop: '1px solid rgba(255,255,255,0.2)',
        marginTop: '32px',
        paddingTop: '24px',
        textAlign: 'center',
        fontSize: '13px',
        opacity: 0.6,
      }}>
        © 2026 Maison d'Hôtes Mirleft. Tous droits réservés.
      </div>
    </footer>
  );
}