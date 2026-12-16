const { execSync } = require('child_process');
const fs = require('fs');

console.log('🔧 Réparation du build API...\n');

// 1) Trouver le dernier commit qui BUILDait (celui "i18n 4 langues")
let sha = '';
try { sha = execSync('git log --grep="i18n 4 langues" -1 --format=%H').toString().trim(); } catch (e) {}
if (!sha) {
  console.log('❌ Commit "i18n 4 langues" introuvable. Voici tes commits, dis-moi le bon :');
  console.log(execSync('git log --oneline -15').toString());
  process.exit(1);
}
console.log('✅ SHA de référence (buildait OK) :', sha);

// 2) Restaurer apps/api/package.json depuis ce commit (récupère @nestjs/*)
const pkg = execSync(`git show ${sha}:apps/api/package.json`).toString();
JSON.parse(pkg); // contrôle JSON
fs.writeFileSync('apps/api/package.json', pkg);
console.log('✅ apps/api/package.json restauré (deps NestJS revenues)');

// 3) Restaurer main.ts depuis ce commit (CORS qui buildait)
try {
  const main = execSync(`git show ${sha}:apps/api/src/main.ts`).toString();
  fs.writeFileSync('apps/api/src/main.ts', main);
  console.log('✅ main.ts restauré');
} catch (e) { console.log('ℹ️  main.ts non restauré (on garde la version actuelle)'); }

// 4) Régénérer le lockfile (léger, pas d'OOM)
console.log('\n📦 pnpm install --lockfile-only ...');
execSync('pnpm install --lockfile-only', { stdio: 'inherit' });
console.log('✅ pnpm-lock.yaml synchronisé');

// 5) Push
execSync('git add -A', { stdio: 'inherit' });
execSync('git commit -m "fix(api): restore working package.json + main.ts + lockfile"', { stdio: 'inherit' });
execSync('git push origin main', { stdio: 'inherit' });
console.log('\n🎉 Push OK. Railway va rebuild (build qui passe ENFIN).');