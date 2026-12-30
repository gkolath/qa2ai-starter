// The practice shop. The same code runs inside the course page and in the local practice project.
// `bug` switches on one deliberate fault, so a learner can see whether their test catches it.
const SHOP_PRODUCTS = [
  { id: 'umbrella', name: 'Umbrella', price: 499, stock: 12 },
  { id: 'kids-umbrella', name: 'Kids umbrella', price: 349, stock: 8 },
  { id: 'raincoat', name: 'Raincoat', price: 1299, stock: 5 },
  { id: 'boots', name: 'Rain boots', price: 999, stock: 7 },
  { id: 'bottle', name: 'Water bottle', price: 299, stock: 20 },
  { id: 'lunchbox', name: 'Lunch box', price: 449, stock: 0 },
];

function shopApi(path, bug) {
  if (path === '/api/products') {
    const list = SHOP_PRODUCTS.map(({ id, name, price }) => ({ id, name, price }));
    if (bug === 'api') list[2].price = -1299;
    return { status: 200, delay: 60, json: list };
  }
  if (path === '/api/stock') {
    return { status: 200, delay: 600, json: Object.fromEntries(SHOP_PRODUCTS.map(p => [p.id, p.stock])) };
  }
  return { status: 404, delay: 20, json: { error: 'Not found' } };
}

const SHOP_ART = {
  umbrella: '<path d="M60 18v66a9 9 0 0 1-18 0" fill="none" stroke="#14233f" stroke-width="5" stroke-linecap="round"/><path d="M14 56a46 42 0 0 1 92 0q-12-9-23 0-11-9-23 0-12-9-23 0-11-9-23 0z" fill="#ffc928"/><path d="M37 56q2-28 23-42 21 14 23 42-11-9-23 0-12-9-23 0z" fill="#f2a900"/>',
  'kids-umbrella': '<path d="M60 26v54a8 8 0 0 1-16 0" fill="none" stroke="#14233f" stroke-width="5" stroke-linecap="round"/><path d="M24 58a36 34 0 0 1 72 0q-9-8-18 0-9-8-18 0-9-8-18 0-9-8-18 0z" fill="#ef5b7b"/><circle cx="46" cy="42" r="5" fill="#fff"/><circle cx="66" cy="36" r="5" fill="#fff"/><circle cx="80" cy="48" r="4" fill="#fff"/>',
  raincoat: '<path d="M44 20q16-14 32 0l24 18-9 20-9-5v43H38V53l-9 5-9-20z" fill="#ffc928"/><path d="M44 20q16 20 32 0-4 18-16 20-12-2-16-20z" fill="#f2a900"/><path d="M60 40v56" stroke="#14233f" stroke-width="3"/><circle cx="66" cy="54" r="3" fill="#14233f"/><circle cx="66" cy="72" r="3" fill="#14233f"/>',
  boots: '<path d="M24 18h24v48q14 2 14 20v8H24z" fill="#1f8a70"/><path d="M62 18h24v48q14 2 14 20v8H62z" fill="#27a586"/><path d="M24 18h24v9H24zM62 18h24v9H62z" fill="#14233f"/><path d="M22 90h41v8H22zM62 90h40v8H62z" fill="#14233f"/>',
  bottle: '<rect x="50" y="12" width="20" height="14" rx="3" fill="#14233f"/><path d="M46 26h28q6 8 6 18v46a8 8 0 0 1-8 8H48a8 8 0 0 1-8-8V44q0-10 6-18z" fill="#4f9bea"/><path d="M40 58h40v22H40z" fill="#fff"/><path d="M60 62q7 8 0 14-7-6 0-14z" fill="#4f9bea"/>',
  lunchbox: '<path d="M44 34v-8a6 6 0 0 1 6-6h20a6 6 0 0 1 6 6v8" fill="none" stroke="#14233f" stroke-width="6"/><rect x="16" y="34" width="88" height="58" rx="9" fill="#ef7d4f"/><path d="M16 58h88v7H16z" fill="#c95a30"/><rect x="51" y="52" width="18" height="18" rx="3" fill="#14233f"/>',
};

const SHOP_CSS = `
.shop{color-scheme:light;--ink:#14233f;background:#fff;color:var(--ink);font:15px/1.45 "Archivo","Helvetica Neue",Arial,sans-serif;min-height:100%;container-type:inline-size}
.shop *{box-sizing:border-box}.shop h1,.shop h2,.shop p,.shop ul,.shop dl,.shop dd{margin:0;padding:0}.shop ul{list-style:none}
.shop header{background:#2b6cb8;color:#fff;display:flex;flex-wrap:wrap;gap:4px 18px;align-items:center;padding:12px 20px}
.shop header a{color:#fff;font-weight:600;text-decoration:none;padding:6px 0}.shop header a:hover{text-decoration:underline}
.shop header>a{font-size:19px;font-weight:800;margin-inline-end:auto}
.shop nav{display:flex;gap:18px}
.shop main{padding:20px;display:grid;gap:16px}
.shop h1{font-size:28px;line-height:1.1}.shop h2{font-size:16px;line-height:1.2}
.shop label{font-weight:600;display:grid;gap:4px}.shop label.tick{display:flex;gap:10px;align-items:center;font-weight:400}.shop .tick input{width:20px;height:20px}
.shop input:not([type=checkbox]),.shop select{font:inherit;min-height:42px;padding:6px 10px;border:1.5px solid #7688a6;border-radius:4px;background:#fff;color:inherit;width:100%}
.shop button,.shop .btn{font:inherit;font-weight:700;min-height:40px;padding:8px 14px;border:0;border-radius:4px;background:#ffc928;color:var(--ink);cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;justify-content:center}
.shop button:disabled{background:#e3e7ee;color:#56647d;cursor:default}.shop button.plain{background:none;text-decoration:underline;padding-inline:0}
.shop :focus-visible{outline:3px solid #2b6cb8;outline-offset:2px}
.shop .grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px 14px}
.shop .grid li{display:grid;gap:5px;align-content:start}.shop .grid svg{width:100%;aspect-ratio:12/10;background:#dcebfa;border-radius:4px}
.shop .grid p{display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap}.shop .stock{color:#45536c}
.shop table{border-collapse:collapse;width:100%}.shop th,.shop td{text-align:start;padding:8px 6px;border-bottom:1px solid #cfd8e6}.shop td input{width:68px!important}
.shop form{display:grid;gap:12px;max-width:420px}.shop .line{display:flex;gap:8px;align-items:end}.shop .line label{flex:1}
.shop dl div{display:flex;justify-content:space-between;max-width:280px;padding:3px 0}.shop .total{font-weight:800;font-size:18px}
.shop [role=alert]:not(:empty){background:#ffe3dc;color:#7a1d08;padding:10px 12px;border-radius:4px;font-weight:600}
.shop [role=status].toast:not(:empty){background:#d8f3e8;color:#0c4a39;padding:10px 12px;border-radius:4px;font-weight:600}
@container (max-width:430px){.shop .grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
`;

function mountShop(root, env) {
  const bug = env.bug;
  const money = n => '₹' + n.toLocaleString('en-IN');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  let dead = false, turn = 0, products = [];
  root.innerHTML = `<div class="shop"><header><a href="/">Rainy Day Shop</a><nav aria-label="Main"><a href="/">Products</a><a href="/login">Sign in</a><a href="/cart">Cart (0)</a></nav></header><main></main></div>`;
  const $ = s => root.querySelector(s);
  const main = $('main');
  const read = () => env.load() || { items: {}, coupon: '' };
  const count = () => Object.values(read().items).reduce((a, b) => a + b, 0);
  const badge = () => { if (bug !== 'count') $('nav a[href="/cart"]').textContent = 'Cart (' + count() + ')'; };
  const go = path => { env.push(path); render(); };

  async function catalogue(id) {
    main.innerHTML = `<h1>${bug === 'title' ? 'Page title goes here' : 'Gear for rainy days'}</h1>
      <label>Search products<input type="search" placeholder="Try umbrella" id="q"></label>
      <p role="status" id="found">Loading products</p><p role="status" class="toast" id="toast"></p><div id="list"></div>`;
    let stock = null;
    const draw = () => {
      const q = $('#q').value.trim().toLowerCase();
      const shown = bug === 'search' ? products : products.filter(p => p.name.toLowerCase().includes(q));
      $('#found').textContent = shown.length + (shown.length === 1 ? ' product' : ' products');
      $('#list').innerHTML = shown.length ? '<ul class="grid" aria-label="Products">' + shown.map(p => {
        const left = stock && stock[p.id];
        return `<li data-testid="product-card"><svg viewBox="0 0 120 108" aria-hidden="true">${SHOP_ART[p.id] || ''}</svg><h2>${esc(p.name)}</h2><p><span>${money(p.price)}</span> <span class="stock">${!stock ? 'Checking stock' : left ? 'In stock' : 'Sold out'}</span></p><button type="button" data-id="${esc(p.id)}"${left ? '' : ' disabled'}>Add to cart</button></li>`;
      }).join('') + '</ul>' : '<p>No products to show.</p>';
    };
    $('#q').addEventListener('input', draw);
    $('#list').addEventListener('click', e => {
      const b = e.target.closest('button[data-id]');
      if (!b) return;
      let i = products.findIndex(p => p.id === b.dataset.id);
      if (bug === 'wrongitem') i = (i + 1) % products.length;
      const c = read();
      c.items[products[i].id] = (c.items[products[i].id] || 0) + 1;
      env.save(c); badge();
      $('#toast').textContent = products[i].name + ' added to cart';
    });
    try {
      const r = await env.fetch('/api/products');
      if (!r.ok) throw 0;
      const list = await r.json();
      if (dead || id !== turn) return;
      products = list; draw();
    } catch (e) {
      if (dead || id !== turn) return;
      $('#found').textContent = '';
      if (bug !== 'error') $('#list').innerHTML = '<p role="alert">We could not load the products. Please try again.</p>';
      return;
    }
    if (bug === 'stock') return;
    try {
      const s = await (await env.fetch('/api/stock')).json();
      if (dead || id !== turn) return;
      stock = s; draw();
    } catch (e) { /* the page keeps saying "Checking stock" */ }
  }

  const sums = (extra = 0) => {
    const c = read(), sub = Object.entries(c.items).reduce((a, [id, n]) => a + SHOP_PRODUCTS.find(p => p.id === id).price * (bug === 'total' ? 1 : n), 0);
    const off = c.coupon ? Math.round(sub / 10) : 0;
    return { sub, off, total: sub - off + extra };
  };

  function cart(note = '', bad = false) {
    const c = read(), ids = Object.keys(c.items), s = sums();
    main.innerHTML = '<h1>Your cart</h1>' + (!ids.length ? '<p>Your cart is empty.</p><p><a class="btn" href="/">Browse products</a></p>' :
      `<table><thead><tr><th>Item</th><th>Quantity</th><th>Price</th><th>Change</th></tr></thead><tbody>${ids.map(id => {
        const p = SHOP_PRODUCTS.find(x => x.id === id);
        return `<tr><td>${p.name}</td><td><input type="number" min="1" max="9" value="${c.items[id]}" aria-label="Quantity for ${p.name}" data-id="${id}"></td><td>${money(p.price * c.items[id])}</td><td><button type="button" class="plain" aria-label="Remove ${p.name}" data-drop="${id}">Remove</button></td></tr>`;
      }).join('')}</tbody></table>
      <form id="coupon"><div class="line"><label>Coupon code<input name="code" autocomplete="off"></label><button>Apply</button></div></form>
      <p role="${bad ? 'alert' : 'status'}" class="toast" id="note">${note}</p>
      <dl><div><dt>Subtotal</dt><dd>${money(s.sub)}</dd></div><div><dt>Discount</dt><dd>${money(s.off)}</dd></div><div class="total"><dt>Total</dt><dd data-testid="total">${money(s.total)}</dd></div></dl>
      <p class="line"><a class="btn" href="/checkout">Go to checkout</a> <button type="button" class="plain" id="empty">Empty cart</button></p>`);
    if (!ids.length) return;
    main.querySelectorAll('input[data-id]').forEach(i => i.addEventListener('change', () => {
      const c = read(); c.items[i.dataset.id] = Math.max(1, Math.min(9, +i.value || 1)); env.save(c); badge(); cart();
    }));
    main.querySelectorAll('[data-drop]').forEach(b => b.addEventListener('click', () => {
      const c = read(); delete c.items[b.dataset.drop]; env.save(c); badge(); cart();
    }));
    $('#coupon').addEventListener('submit', e => {
      e.preventDefault();
      const code = e.target.elements.code.value.trim().toUpperCase(), c = read();
      const ok = code === 'RAIN10' || (bug === 'coupon' && code === 'MONSOON25');
      c.coupon = ok ? code : ''; env.save(c);
      cart(ok ? '10% off applied' : code === 'MONSOON25' ? 'This coupon has expired' : 'Coupon not recognised', !ok);
    });
    $('#empty').addEventListener('click', async () => {
      if (!await env.confirm('Remove everything from your cart?') || dead) return;
      if (bug === 'empty') return;
      env.save({ items: {}, coupon: '' }); badge(); cart();
    });
  }

  function checkout() {
    main.innerHTML = `<h1>Checkout</h1><form novalidate>
      <label>Full name<input name="name" autocomplete="off"></label><label>Email<input name="email" type="email" autocomplete="off"></label>
      <label>Delivery<select name="delivery"><option value="standard">Standard, free</option><option value="express">Express, ₹150</option></select></label>
      <label class="tick"><input type="checkbox" name="gift">Gift wrap for ₹50</label>
      <label class="tick"><input type="checkbox" name="terms">I agree to the terms</label>
      <dl><div class="total"><dt>Total</dt><dd data-testid="total"></dd></div></dl><p role="alert"></p><button>Place order</button></form>`;
    const f = $('form');
    const total = () => sums((f.delivery.value === 'express' && bug !== 'express' ? 150 : 0) + (f.gift.checked && bug !== 'gift' ? 50 : 0)).total;
    const show = () => { $('[data-testid=total]').textContent = money(total()); };
    f.addEventListener('change', show); show();
    f.addEventListener('submit', e => {
      e.preventDefault();
      const name = f.elements.name.value.trim();
      const wrong = !count() ? 'Your cart is empty' : !name ? 'Enter your full name' : !/^\S+@\S+\.\S+$/.test(f.email.value) ? 'Enter a valid email' : !f.terms.checked && bug !== 'terms' ? 'Agree to the terms to continue' : '';
      if (wrong) { $('[role=alert]').textContent = wrong; return; }
      last = { name, total: total() };
      env.save({ items: {}, coupon: '' }); badge(); go('/order');
    });
  }
  let last = null;
  function order() {
    main.innerHTML = last ? `<h1>Thank you, ${bug === 'thanks' ? 'undefined' : esc(last.name)}</h1><p>Your order is confirmed. You paid <strong data-testid="paid">${money(last.total)}</strong>.</p><p><a class="btn" href="/">Keep shopping</a></p>` : '<h1>No recent order</h1>';
  }

  function login() {
    main.innerHTML = `<h1>Sign in</h1><form novalidate><label>Email<input name="email" type="email" autocomplete="off"></label><label>Password<input name="password" type="password" autocomplete="off"></label><p role="alert"></p><button>Sign in</button></form>`;
    $('form').addEventListener('submit', e => {
      e.preventDefault();
      const f = e.target;
      if (f.email.value === 'asha@example.com' && (f.password.value === 'monsoon' || bug === 'login')) main.innerHTML = '<h1>Welcome back, Asha</h1><p>You are signed in.</p>';
      else $('[role=alert]').textContent = 'Email or password is wrong';
    });
  }

  function render() {
    if (dead) return;
    turn++;
    const path = env.path().split(/[?#]/)[0];
    const pages = { '/': [catalogue, 'Products'], '/cart': [cart, 'Cart'], '/checkout': [checkout, 'Checkout'], '/order': [order, 'Order confirmed'], '/login': [login, 'Sign in'] };
    const [draw, title] = pages[path] || [() => { main.innerHTML = '<h1>Page not found</h1>'; }, 'Not found'];
    env.title(title + ' | Rainy Day Shop');
    badge();
    draw === catalogue ? catalogue(turn) : draw();
  }

  const onClick = e => {
    const a = e.target.closest && e.target.closest('a[href^="/"]');
    if (!a || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    const to = a.getAttribute('href');
    go((bug === 'nav' && to === '/login') || (bug === 'cartnav' && to === '/cart') ? '/' : to);
  };
  root.addEventListener('click', onClick);
  render();
  return { render, destroy() { dead = true; root.removeEventListener('click', onClick); } };
}

if (typeof module !== 'undefined') module.exports = { shopApi, mountShop, SHOP_CSS };
