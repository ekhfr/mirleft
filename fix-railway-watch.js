const fs = require('fs');
const { execSync } = require('child_process');

console.log('🔧 Fix Railway watch + pnpm.onlyBuiltDependencies...\n');

// 1) package.json RACINE : pnpm.onlyBuiltDependencies
const rootPkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
rootPkg.pnpm = rootPkg.pnpm || {};
rootPkg.pnpm.onlyBuiltDependencies = ['@prisma/client', '@prisma/engines', 'prisma'];
fs.writeFileSync('package.json', JSON.stringify(rootPkg, null, 2) + '\n');
console.log('✅ package.json racine : pnpm.onlyBuiltDependencies ajouté');

// 2) apps/api/package.json : bump version + ajout script prebuild
const apiPkg = JSON.parse(fs.readFileSync('apps/api/package.json', 'utf8'));
apiPkg.version = '0.0.3'; // bump pour forcer rebuild Railway
apiPkg.scripts = apiPkg.scripts || {};
apiPkg.scripts.prebuild = 'prisma generate'; // force prisma generate AVANT nest build
fs.writeFileSync('apps/api/package.json', JSON.stringify(apiPkg, null, 2) + '\n');
console.log('✅ apps/api/package.json : version=0.0.3 + prebuild=prisma generate');

// 3) Git add + commit + push
console.log('\n📦 Git push...');
execSync('git add -A', { stdio: 'inherit' });
execSync('git commit -m "fix: pnpm.onlyBuiltDependencies + api prebuild=prisma generate"', { stdio: 'inherit' });
execSync('git push origin main', { stdio: 'inherit' });

console.log('\n🎉 Push réussi ! Railway va rebuild (apps/api/package.json modifié = déclencheur).');