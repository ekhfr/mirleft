const fs = require('fs');

// 1) Créer le fichier JSON listant les packages autorisés
const depsFile = 'prisma-built-deps.json';
const deps = ['@prisma/client', '@prisma/engines', 'prisma'];
fs.writeFileSync(depsFile, JSON.stringify(deps, null, 2) + '\n');
console.log('✅ ' + depsFile + ' créé');

// 2) Modifier package.json racine pour utiliser onlyBuiltDependenciesFile
const pkgPath = 'package.json';
const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));

// Supprimer l'ancienne config (ignorée par pnpm 12)
if (pkg.pnpm && pkg.pnpm.onlyBuiltDependencies) {
  delete pkg.pnpm.onlyBuiltDependencies;
}

// Ajouter la nouvelle config
pkg.pnpm = pkg.pnpm || {};
pkg.pnpm.onlyBuiltDependenciesFile = './' + depsFile;

fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n');
console.log('✅ package.json : onlyBuiltDependenciesFile = ' + pkg.pnpm.onlyBuiltDependenciesFile);

// 3) Supprimer node_modules et lock pour forcer une réinstall propre
console.log('\n⚠️  Maintenant exécute :');
console.log('   rm -rf node_modules apps/api/node_modules apps/web/node_modules pnpm-lock.yaml');
console.log('   pnpm install');
console.log('   cd apps/api && pnpm build');