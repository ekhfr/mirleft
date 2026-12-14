const fs = require('fs');
const { execSync } = require('child_process');

console.log('🔧 Réparation apps/api/package.json...\n');

// 1) Lire le fichier actuel pour récupérer ce qu'on peut
let apiPkg = {};
try {
  const raw = fs.readFileSync('apps/api/package.json', 'utf8');
  apiPkg = JSON.parse(raw);
  console.log('✅ JSON valide, on garde les données existantes');
} catch (e) {
  console.log('⚠️ JSON invalide, on reconstruit à partir de zéro');
  apiPkg = {
    name: 'api',
    version: '0.0.3',
    private: true,
  };
}

// 2) Forcer les champs critiques
apiPkg.scripts = apiPkg.scripts || {};
apiPkg.scripts.postinstall = 'prisma generate';
apiPkg.scripts.prebuild = 'prisma generate';
apiPkg.scripts.build = 'nest build';
apiPkg.scripts.start = 'node dist/main';

apiPkg.dependencies = apiPkg.dependencies || {};
apiPkg.dependencies['@prisma/client'] = '^6.19.3';
apiPkg.dependencies['prisma'] = '^6.19.3';
apiPkg.dependencies['resend'] = apiPkg.dependencies['resend'] || '^4.0.0';

// 3) Écrire avec JSON.stringify (100% valide)
fs.writeFileSync('apps/api/package.json', JSON.stringify(apiPkg, null, 2) + '\n');
console.log('✅ apps/api/package.json réécrit proprement');

// 4) Valider en relisant
try {
  const check = JSON.parse(fs.readFileSync('apps/api/package.json', 'utf8'));
  console.log('✅ Validation : JSON valide, scripts =', Object.keys(check.scripts));
} catch (e) {
  console.error('❌ Validation échouée:', e.message);
  process.exit(1);
}

// 5) Git push
console.log('\n📦 Git push...');
execSync('git add -A', { stdio: 'inherit' });
execSync('git commit -m "fix: rebuild apps/api/package.json (JSON valide) + prisma generate"', { stdio: 'inherit' });
execSync('git push origin main', { stdio: 'inherit' });

console.log('\n🎉 Push réussi ! Railway va rebuild.');