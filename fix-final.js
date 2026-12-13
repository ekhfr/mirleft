const fs = require('fs');
const { execSync } = require('child_process');

console.log('🔧 Fix final Prisma + Railway...\n');

// 1) package.json RACINE : ajouter pnpm.onlyBuiltDependencies
const rootPkgPath = 'package.json';
const rootPkg = JSON.parse(fs.readFileSync(rootPkgPath, 'utf8'));
rootPkg.pnpm = rootPkg.pnpm || {};
rootPkg.pnpm.onlyBuiltDependencies = ['@prisma/client', '@prisma/engines', 'prisma'];
fs.writeFileSync(rootPkgPath, JSON.stringify(rootPkg, null, 2) + '\n');
console.log('✅ package.json racine : pnpm.onlyBuiltDependencies ajouté');

// 2) Supprimer les fichiers de dev qui polluent Railway
const junkFiles = [
  'apps/api/fix-api.js',
  'fix-prisma-build.js',
  'fix-prisma-final.js',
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

// 3) Supprimer node_modules pour forcer la régénération Prisma
console.log('\n🧹 Suppression node_modules...');
try { execSync('rm -rf node_modules apps/api/node_modules apps/web/node_modules', { stdio: 'inherit' }); } catch {}

// 4) Install (maintenant onlyBuiltDependencies est présent → Prisma se génère)
console.log('\n📦 pnpm install...');
execSync('pnpm install', { stdio: 'inherit' });

// 5) Build API
console.log('\n🔨 pnpm build (apps/api)...');
try {
  execSync('cd apps/api && pnpm build', { stdio: 'inherit' });
  console.log('\n🎉 BUILD RÉUSSI !');
} catch (e) {
  console.log('\n❌ Build échoué. Envoie-moi les 5 premières lignes.');
  process.exit(1);
}