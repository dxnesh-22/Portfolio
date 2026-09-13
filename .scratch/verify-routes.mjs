import http from 'node:http';

const routes = [
  '/',
  '/professional',
  '/professional/about',
  '/professional/skills',
  '/professional/projects',
  '/professional/contact',
  '/freestyle',
  '/freestyle/about',
  '/freestyle/skills',
  '/freestyle/projects',
  '/freestyle/contact',
  '/404'
];

async function checkRoute(route) {
  return new Promise((resolve) => {
    http.get(`http://localhost:5174${route}`, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        const hasRoot = body.includes('id="root"');
        const hasTitle = body.includes('Dinesh N. | Developer Portfolio');
        resolve({
          route,
          statusCode: res.statusCode,
          ok: res.statusCode === 200 && hasRoot && hasTitle
        });
      });
    }).on('error', (err) => {
      resolve({
        route,
        statusCode: 0,
        ok: false,
        error: err.message
      });
    });
  });
}

async function run() {
  console.log('Testing dev server routes on http://localhost:5174 ...');
  let allOk = true;
  for (const r of routes) {
    const res = await checkRoute(r);
    if (res.ok) {
      console.log(`  [OK] ${r} -> HTTP ${res.statusCode}`);
    } else {
      console.error(`  [FAIL] ${r} -> Status ${res.statusCode} ${res.error || ''}`);
      allOk = false;
    }
  }
  
  if (allOk) {
    console.log('SUCCESS: All 12 routes tested and returned HTTP 200 with valid SPA HTML shell!');
  } else {
    process.exit(1);
  }
}

run();
