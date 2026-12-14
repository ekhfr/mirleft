const fs = require('fs');
const { execSync } = require('child_process');

console.log('🔧 Force modification package.json + push...\n');

// 1) Lire le package.json
const pkgPath = 'package.json';
const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));

// 2) Forcer l'ajout de pnpm.onlyBuiltDependencies
pkg.pnpm = pkg.pnpm || {};
pkg.pnpm.onlyBuiltDependencies = ['@prisma/client', '@prisma/engines', 'prisma'];

// 3) Écrire avec un timestamp pour forcer la détection Git
pkg._lastModified = new Date().toISOString();
fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n');
console.log('✅ package.json modifié (timestamp: ' + pkg._lastModified + ')');

// 4) Supprimer les fichiers de fix (untracked)
const junkFiles = [
  'fix-package-json.js',
  'apps/web/fix-package-json.js',
  'fix-railway.js',
  'fix-final.js',
  'fix-prisma-universal.js',
  'fix-prisma-definitive.js',
  'fix-oom.js',
  'fix-prisma-service.js',
  'fix-booking-import.js',
  'fix-translations-complete.js',
  'verify-booking-import.js',
  'fix-all-final.js',
  'fix-everything.js',
  'fix-navbar.js',
  'fix-calendar.js',
  'fix-rooms.js',
  'fix-api-url.js',
  'fix-slug.js',
  'fix-booking-form.js',
  'add-booking-keys.js',
  'write-home.js',
  'fix.js',
  'prisma-built-deps.json',
];
for (const f of junkFiles) {
  if (fs.existsSync(f)) {
    fs.unlinkSync(f);
    console.log('🗑️  Supprimé : ' + f);
  }
}

// 5) Git add + commit + push
console.log('\n📦 Git add + commit + push...');
try {
  execSync('git add -A', { stdio: 'inherit' });
  execSync('git commit -m "fix: pnpm.onlyBuiltDependencies for Railway + cleanup"', { stdio: 'inherit' });
  execSync('git push origin main', { stdio: 'inherit' });
  console.log('\n🎉 Push réussi ! Railway va rebuild.');
} catch (e) {
  console.log('\n❌ Erreur Git:', e.message);
  process.exit(1);
}