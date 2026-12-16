const fs = require('fs');
const { execSync } = require('child_process');

console.log('🔧 Fix CORS + lockfile...\n');

// 1) main.ts propre : lit CORS_ORIGIN, fallback robuste (guillemets corrects)
const MAIN = `import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const fallback = [
    'http://localhost:3000',
    'https://mirleft-jdud-bqnfk4bth-none-9889.vercel.app',
    'https://mirleft-jdud-b53n5xdd6-none-9889.vercel.app',
    'https://www.mirleft.com',
    'https://mirleft.com',
  ];
  const origins = process.env.CORS_ORIGIN
    ? process.env.CORS_ORIGIN.split(',').map((s) => s.trim())
    : fallback;

  app.enableCors({ origin: origins, methods: ['GET','POST','PATCH','DELETE'], credentials: true });

  const port = process.env.PORT || 3001;
  await app.listen(port);
  console.log('API on port ' + port + ' | CORS:', origins);
}
bootstrap();
`;
fs.writeFileSync('apps/api/src/main.ts', MAIN);
console.log('✅ main.ts réécrit (lit CORS_ORIGIN)');

// 2) package.json racine : onlyBuiltDependencies (Railway pnpm 9)
const root = JSON.parse(fs.readFileSync('package.json', 'utf8'));
root.pnpm = root.pnpm || {};
root.pnpm.onlyBuiltDependencies = ['@prisma/client', '@prisma/engines', 'prisma'];
fs.writeFileSync('package.json', JSON.stringify(root, null, 2) + '\n');
console.log('✅ package.json racine : onlyBuiltDependencies OK');

// 3) Bump version API (déclenche le watch Railway, qui ignore le package.json racine)
const api = JSON.parse(fs.readFileSync('apps/api/package.json', 'utf8'));
api.version = '0.0.4';
fs.writeFileSync('apps/api/package.json', JSON.stringify(api, null, 2) + '\n');
console.log('✅ apps/api version bump -> 0.0.4 (force rebuild)');

// 4) Régénérer le lockfile SANS installer (évite l'OOM Windows)
console.log('\n📦 pnpm install --lockfile-only...');
execSync('pnpm install --lockfile-only', { stdio: 'inherit' });
console.log('✅ pnpm-lock.yaml synchronisé avec package.json');

// 5) Push
console.log('\n📦 git push...');
execSync('git add -A', { stdio: 'inherit' });
execSync('git commit -m "fix: main.ts reads CORS_ORIGIN + lockfile synced + onlyBuiltDependencies"', { stdio: 'inherit' });
execSync('git push origin main', { stdio: 'inherit' });
console.log('\n🎉 Push OK. Railway va rebuild (fichier watché : apps/api/src/main.ts).');