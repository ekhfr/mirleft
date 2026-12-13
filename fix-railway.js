const fs = require('fs');

console.log('🔧 Fix Railway pnpm 9...\n');

// 1) SUPPRIMER .npmrc (il interfère avec pnpm 9)
if (fs.existsSync('.npmrc')) {
  fs.unlinkSync('.npmrc');
  console.log('🗑️  .npmrc supprimé');
}

// 2) package.json RACINE : pnpm.onlyBuiltDependencies
const rootPkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
rootPkg.pnpm = rootPkg.pnpm || {};
rootPkg.pnpm.onlyBuiltDependencies = ['@prisma/client', '@prisma/engines', 'prisma'];
fs.writeFileSync('package.json', JSON.stringify(rootPkg, null, 2) + '\n');
console.log('✅ package.json : pnpm.onlyBuiltDependencies =', rootPkg.pnpm.onlyBuiltDependencies);

// 3) Vérifier que apps/api/package.json a @prisma/client en deps
const apiPkg = JSON.parse(fs.readFileSync('apps/api/package.json', 'utf8'));
apiPkg.dependencies = apiPkg.dependencies || {};
apiPkg.dependencies['@prisma/client'] = '^6.19.3';
apiPkg.dependencies['prisma'] = '^6.19.3';
apiPkg.scripts = apiPkg.scripts || {};
apiPkg.scripts.build = 'prisma generate && nest build';
fs.writeFileSync('apps/api/package.json', JSON.stringify(apiPkg, null, 2) + '\n');
console.log('✅ apps/api : @prisma/client ajouté + build = prisma generate && nest build');

console.log('\n🎉 Config prête. Pousse sur GitHub :');
console.log('   git add -A && git commit -m "fix: pnpm.onlyBuiltDependencies for Railway" && git push origin main');