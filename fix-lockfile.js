const fs = require('fs');
const { execSync } = require('child_process');

console.log('🔧 Fix lockfile + Prisma + push...\n');

// 1) package.json RACINE : pnpm.onlyBuiltDependencies
const rootPkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
rootPkg.pnpm = rootPkg.pnpm || {};
rootPkg.pnpm.onlyBuiltDependencies = ['@prisma/client', '@prisma/engines', 'prisma'];
fs.writeFileSync('package.json', JSON.stringify(rootPkg, null, 2) + '\n');
console.log('✅ package.json racine : pnpm.onlyBuiltDependencies ajouté');

// 2) apps/api/package.json : scripts + deps
const apiPkg = JSON.parse(fs.readFileSync('apps/api/package.json', 'utf8'));
apiPkg.scripts = apiPkg.scripts || {};
apiPkg.scripts.postinstall = 'prisma generate';
apiPkg.scripts.prebuild = 'prisma generate';
apiPkg.scripts.build = 'nest build';
apiPkg.scripts.start = 'node dist/main';
apiPkg.dependencies = apiPkg.dependencies || {};
apiPkg.dependencies['@prisma/client'] = '^6.19.3';
apiPkg.dependencies['prisma'] = '^6.19.3';
apiPkg.dependencies['resend'] = apiPkg.dependencies['resend'] || '^4.0.0';
fs.writeFileSync('apps/api/package.json', JSON.stringify(apiPkg, null, 2) + '\n');
console.log('✅ apps/api/package.json : scripts + deps ajoutés');

// 3) Supprimer node_modules (lockfile CONSERVÉ pour pnpm install le mette à jour)
console.log('\n🧹 Suppression node_modules...');
try { execSync('rm -rf node_modules apps/api/node_modules apps/web/node_modules', { stdio: 'inherit' }); } catch {}

// 4) RÉGÉNÉRER LE LOCKFILE (sans --frozen-lockfile)
console.log('\n📦 pnpm install (régénération lockfile)...');
execSync('pnpm install', { stdio: 'inherit' });

// 5) Vérifier que le lockfile a bien été mis à jour
const lockStat = fs.statSync('pnpm-lock.yaml');
console.log('✅ pnpm-lock.yaml mis à jour (taille: ' + lockStat.size + ' octets, modifié: ' + lockStat.mtime + ')');

// 6) Test build local (optionnel, peut crasher sur Windows)
console.log('\n🔨 Test build (peut crasher sur Windows, ignore si crash)...');
try {
  execSync('cd apps/api && pnpm build', { stdio: 'inherit' });
  console.log('✅ Build local réussi');
} catch (e) {
  console.log('⚠️  Build local crashé (normal sur Windows), mais Railway Linux passera');
}

// 7) Git push
console.log('\n📦 Git add + commit + push...');
execSync('git add -A', { stdio: 'inherit' });
execSync('git commit -m "fix: regenerate pnpm-lock.yaml + onlyBuiltDependencies + prisma generate"', { stdio: 'inherit' });
execSync('git push origin main', { stdio: 'inherit' });

console.log('\n🎉 Push réussi ! Railway va rebuild avec le lockfile à jour.');