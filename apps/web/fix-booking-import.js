const fs = require('fs');

const file = 'app/[locale]/rooms/[slug]/book/BookingForm.tsx';
let content = fs.readFileSync(file, 'utf8');

// Remplace TOUTE ligne d'import translations par le bon chemin (5 niveaux)
const before = content;
content = content.replace(
  /import\s*\{\s*translations\s*\}\s*from\s*['"][^'"]*data\/translations['"];?/,
  "import { translations } from '../../../../../data/translations';"
);

if (content === before) {
  console.log('⚠️ Aucune ligne import translations trouvée. Vérifie le fichier.');
} else {
  fs.writeFileSync(file, content);
  console.log('✅ BookingForm.tsx : import translations forcé à 5 niveaux');
}

// Vérification : afficher la ligne 4 pour contrôle
const lines = content.split('\n');
console.log('Ligne 4 =', lines[3]);