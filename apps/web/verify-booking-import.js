const fs = require('fs');
const file = 'app/[locale]/rooms/[slug]/book/BookingForm.tsx';
let c = fs.readFileSync(file, 'utf8');
const ok = c.includes("../../../../../data/translations");
if (!ok) {
  c = c.replace(/import\s*\{\s*translations\s*\}\s*from\s*['"][^'"]*data\/translations['"];/,
    "import { translations } from '../../../../../data/translations';");
  fs.writeFileSync(file, c);
  console.log('✅ import translations forcé à 5 niveaux');
} else {
  console.log('✅ import déjà correct (5 niveaux)');
}
console.log('Ligne 4 =', c.split('\n')[3]);