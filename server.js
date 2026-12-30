// Serves the Rainy Day Shop on http://localhost:4173
// Switch on a deliberate fault to see whether your tests notice, for example: BUG=total npx playwright test
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { shopApi, SHOP_CSS } = require('./shop.js');

const bug = process.env.BUG || null;
const port = process.env.PORT || 4173;
const page = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<title>Rainy Day Shop</title><style>body{margin:0}${SHOP_CSS}</style></head>
<body><div id="root"></div><script src="/shop.js"></script><script>
const shop = mountShop(document.getElementById('root'), {
  bug: ${JSON.stringify(bug)},
  path: () => location.pathname,
  push: p => history.pushState({}, '', p),
  title: t => { document.title = t; },
  load: () => JSON.parse(localStorage.getItem('cart')),
  save: c => localStorage.setItem('cart', JSON.stringify(c)),
  confirm: m => window.confirm(m),
  fetch: u => fetch(u),
});
addEventListener('popstate', () => shop.render());
</script></body></html>`;

http.createServer((req, res) => {
  const url = req.url.split('?')[0];
  const send = (status, type, body) => { res.writeHead(status, { 'content-type': type + '; charset=utf-8' }); res.end(body); };
  if (url === '/shop.js') return send(200, 'text/javascript', fs.readFileSync(path.join(__dirname, 'shop.js')));
  if (url.startsWith('/api/')) {
    const r = shopApi(url, bug);
    return setTimeout(() => send(r.status, 'application/json', JSON.stringify(r.json)), r.delay);
  }
  if (url === '/favicon.ico') return send(204, 'image/x-icon', '');
  send(200, 'text/html', page);
}).listen(port, () => console.log('Rainy Day Shop is open at http://localhost:' + port + (bug ? ' with fault: ' + bug : '')));
