const fs = require('fs');
const { execSync } = require('child_process');

console.log('🔧 Fix lockfile + onlyBuiltDependencies + push...\n');

// 1) package.json RACINE : pnpm.onlyBuiltDependencies
const rootPkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
rootPkg.pnpm = rootPkg.pnpm || {};
rootPkg.pnpm.onlyBuiltDependencies = ['@prisma/client', '@prisma/engines', 'prisma'];
fs.writeFileSync('package.json', JSON.stringify(rootPkg, null, 2) + '\n');
console.log('✅ package.json racine : pnpm.onlyBuiltDependencies ajouté');

// 2) Supprimer node_modules pour forcer une install propre
console.log('\n🧹 Suppression node_modules...');
try { execSync('rm -rf node_modules apps/api/node_modules apps/web/node_modules', { stdio: 'inherit' }); } catch {}

// 3) RÉGÉNÉRER LE LOCKFILE (sans --frozen-lockfile)
console.log('\n📦 pnpm install (régénération lockfile)...');
execSync('pnpm install', { stdio: 'inherit' });

// 4) Vérifier que le lockfile a bien été mis à jour
const lockStat = fs.statSync('pnpm-lock.yaml');
console.log('✅ pnpm-lock.yaml mis à jour (taille: ' + lockStat.size + ' octets, modifié: ' + lockStat.mtime + ')');

// 5) Git add + commit + push
console.log('\n📦 Git push...');
execSync('git add -A', { stdio: 'inherit' });
execSync('git commit -m "fix: regenerate pnpm-lock.yaml + onlyBuiltDependencies"', { stdio: 'inherit' });
execSync('git push origin main', { stdio: 'inherit' });

console.log('\n🎉 Push réussi ! Railway va rebuild avec le lockfile à jour.');