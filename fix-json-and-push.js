const fs = require('fs');
const { execSync } = require('child_process');

console.log('🔧 Fix JSON + Git push...\n');

// 1) Lire et valider package.json racine
let rootPkg;
try {
  rootPkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
  console.log('✅ package.json racine: JSON valide');
} catch (e) {
  console.error('❌ package.json racine: JSON invalide:', e.message);
  process.exit(1);
}

// 2) Ajouter pnpm.onlyBuiltDependencies
rootPkg.pnpm = rootPkg.pnpm || {};
rootPkg.pnpm.onlyBuiltDependencies = ['@prisma/client', '@prisma/engines', 'prisma'];

// 3) Écrire avec formatage propre
fs.writeFileSync('package.json', JSON.stringify(rootPkg, null, 2) + '\n');
console.log('✅ package.json racine: pnpm.onlyBuiltDependencies ajouté');

// 4) Lire et valider apps/api/package.json
let apiPkg;
try {
  apiPkg = JSON.parse(fs.readFileSync('apps/api/package.json', 'utf8'));
  console.log('✅ apps/api/package.json: JSON valide');
} catch (e) {
  console.error('❌ apps/api/package.json: JSON invalide:', e.message);
  process.exit(1);
}

// 5) Ajouter postinstall + prebuild
apiPkg.scripts = apiPkg.scripts || {};
apiPkg.scripts.postinstall = 'prisma generate';
apiPkg.scripts.prebuild = 'prisma generate';
apiPkg.scripts.build = 'nest build';

// 6) Écrire avec formatage propre
fs.writeFileSync('apps/api/package.json', JSON.stringify(apiPkg, null, 2) + '\n');
console.log('✅ apps/api/package.json: postinstall + prebuild ajoutés');

// 7) Forcer Git à détecter les changements
console.log('\n📦 Git add + commit + push...');
try {
  execSync('git add package.json apps/api/package.json', { stdio: 'inherit' });
  execSync('git diff --cached --stat', { stdio: 'inherit' });
  execSync('git commit -m "fix: pnpm.onlyBuiltDependencies + prisma generate in api scripts"', { stdio: 'inherit' });
  execSync('git push origin main', { stdio: 'inherit' });
  console.log('\n🎉 Push réussi ! Railway va rebuild.');
} catch (e) {
  console.error('\n❌ Erreur Git:', e.message);
  process.exit(1);
}