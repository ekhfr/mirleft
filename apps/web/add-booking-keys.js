const fs = require('fs');

// Lire le fichier actuel
let content = fs.readFileSync('data/translations.ts', 'utf8');

// Ajouter les clés manquantes dans la section form
const newKeys = `
    nationality: { fr: 'Nationalite', en: 'Nationality', es: 'Nacionalidad', de: 'Nationalitaet' },
    specialRequests: { fr: 'Demandes speciales', en: 'Special requests', es: 'Peticiones especiales', de: 'Sonderwuensche' },
    specialRequestsPlaceholder: { fr: 'Allergies, heure d arrivee...', en: 'Allergies, arrival time...', es: 'Alergias, hora de llegada...', de: 'Allergien, Ankunftszeit...' },
    finalizingBooking: { fr: 'Finaliser la reservation', en: 'Finalize booking', es: 'Finalizar reserva', de: 'Buchung abschliessen' },
    requiredFields: { fr: 'Veuillez remplir tous les champs obligatoires', en: 'Please fill in all required fields', es: 'Por favor complete todos los campos obligatorios', de: 'Bitte fuellen Sie alle Pflichtfelder aus' },
    bookingError: { fr: 'Erreur lors de la reservation', en: 'Booking error', es: 'Error de reserva', de: 'Buchungsfehler' },
    serverError: { fr: 'Impossible de contacter le serveur.', en: 'Unable to contact the server.', es: 'No se puede contactar con el servidor.', de: 'Server nicht erreichbar.' },
    sending: { fr: 'Envoi en cours...', en: 'Sending...', es: 'Enviando...', de: 'Senden...' },
    confirmBooking: { fr: 'Confirmer', en: 'Confirm', es: 'Confirmar', de: 'Bestaetigen' },
    backToRoom: { fr: 'Retour a la chambre', en: 'Back to room', es: 'Volver a la habitacion', de: 'Zurueck zum Zimmer' },
`;

// Insérer avant la ligne "t: (obj:"
content = content.replace('  t: (obj:', newKeys + '  t: (obj:');

fs.writeFileSync('data/translations.ts', content);
console.log('✅ Clés booking ajoutées à translations.ts');