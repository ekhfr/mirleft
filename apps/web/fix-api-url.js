const fs = require('fs');
const path = require('path');
const RAILWAY = 'https://api-production-83809537.up.railway.app';

function walk(dir) {
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    const fp = path.join(dir, f.name);
    if (f.isDirectory()) {
      if (f.name !== 'node_modules' && f.name !== '.next') walk(fp);
    } else if (/\.(tsx|ts)$/.test(f.name)) {
      let s = fs.readFileSync(fp, 'utf8');
      const before = s;
      s = s.split('http://localhost:3001').join(RAILWAY);
      if (s !== before) {
        fs.writeFileSync(fp, s);
        console.log('fixed:', fp);
      }
    }
  }
}

walk('app');
walk('components');
console.log('✅ Terminé');