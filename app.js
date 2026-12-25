/* Pavan Hub Brands — clothing e-commerce demo
   Demo database = localStorage. For production, replace the DB layer
   below with API calls to your backend (Postgres/Supabase) and connect
   Razorpay for payments. See README.md. */
'use strict';

const DB_KEY = 'pavan_hub_brands_db_v1';
const FALLBACK_IMG = 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=700&q=80&auto=format&fit=crop';
const img = id => `https://images.unsplash.com/${id}?w=700&q=80&auto=format&fit=crop`;

function seedProducts() {
  return [
    {id:1, name:'Men Cotton Crew-Neck T-Shirt', brand:'Pavan Hub Basics', category:'Men', price:499, mrp:999, rating:4.3, stock:42, sizes:['S','M','L','XL','XXL'], colors:['White','Black','Navy'], image:img('photo-1521572163474-6864f9cf17ab'), desc:'Soft breathable cotton, regular fit. Perfect for daily wear.'},
    {id:2, name:'Men Slim-Fit Casual Shirt', brand:'UrbanThread', category:'Men', price:899, mrp:1799, rating:4.4, stock:28, sizes:['S','M','L','XL'], colors:['Sky Blue','White'], image:img('photo-1596755094514-f87e34085b2c'), desc:'Wrinkle-resistant cotton shirt with a sharp slim fit.'},
    {id:3, name:'Men Graphic Print T-Shirt', brand:'StreetMode', category:'Men', price:599, mrp:1299, rating:4.1, stock:35, sizes:['S','M','L','XL'], colors:['Mustard','Olive'], image:img('photo-1576566588028-4147f3842f27'), desc:'Bold graphic print on premium bio-washed cotton.'},
    {id:4, name:'Men Stretchable Slim Jeans', brand:'DenimCo', category:'Men', price:1299, mrp:2599, rating:4.5, stock:20, sizes:['M','L','XL','XXL'], colors:['Indigo','Black'], image:img('photo-1542272604-787c3835535d'), desc:'Stretch denim with a modern tapered leg. All-day comfort.'},
    {id:5, name:'Men Faux-Leather Biker Jacket', brand:'RoadsterX', category:'Men', price:2499, mrp:4999, rating:4.6, stock:8, sizes:['M','L','XL'], colors:['Brown','Black'], image:img('photo-1551028719-00167b16eac5'), desc:'Premium faux-leather jacket with quilted lining and zip pockets.'},
    {id:6, name:'Men Hooded Winter Jacket', brand:'NorthPeak', category:'Men', price:1999, mrp:3999, rating:4.4, stock:14, sizes:['M','L','XL','XXL'], colors:['Olive','Grey'], image:img('photo-1591047139829-d91aecb6caea'), desc:'Water-resistant hooded jacket for cold, windy days.'},
    {id:7, name:'Men Polo T-Shirt — Pack of 1', brand:'Pavan Hub Basics', category:'Men', price:699, mrp:1399, rating:4.2, stock:50, sizes:['S','M','L','XL','XXL'], colors:['White','Maroon','Teal'], image:img('photo-1562157873-818bc0726f68'), desc:'Classic pique polo with ribbed collar. Smart-casual staple.'},
    {id:8, name:'Women Floral Maxi Dress', brand:'Aurelia', category:'Women', price:1499, mrp:2999, rating:4.6, stock:18, sizes:['S','M','L','XL'], colors:['Red','Pink'], image:img('photo-1572804013309-59a88b7e92f1'), desc:'Flowy floral maxi with smocked bodice. Party-ready.'},
    {id:9, name:'Women A-Line Midi Dress', brand:'Aurelia', category:'Women', price:1199, mrp:2399, rating:4.4, stock:22, sizes:['S','M','L'], colors:['Cream','Peach'], image:img('photo-1595777457583-95e059d581b8'), desc:'Elegant A-line silhouette in breathable rayon.'},
    {id:10, name:'Women Casual Co-ord Set', brand:'ModeMuse', category:'Women', price:1699, mrp:3399, rating:4.3, stock:4, sizes:['S','M','L','XL'], colors:['Beige','Mint'], image:img('photo-1581044777550-4cfa60707c03'), desc:'Matching top and trouser co-ord. Effortless chic.'},
    {id:11, name:'Women High-Rise Skinny Jeans', brand:'DenimCo', category:'Women', price:1099, mrp:2199, rating:4.2, stock:26, sizes:['S','M','L','XL'], colors:['Light Blue','Black'], image:img('photo-1541099649105-f69ad21f3246'), desc:'High-rise stretch jeans that move with you.'},
    {id:12, name:'Women Pleated Skirt', brand:'ModeMuse', category:'Women', price:799, mrp:1599, rating:4.1, stock:16, sizes:['S','M','L'], colors:['Blush','Navy'], image:img('photo-1594633312681-425c7b97ccd1'), desc:'Twirl-friendly pleated skirt with elastic waistband.'},
    {id:13, name:'Women Everyday Cotton Kurti', brand:'EthnicRoots', category:'Women', price:899, mrp:1899, rating:4.5, stock:30, sizes:['S','M','L','XL','XXL'], colors:['Yellow','Green','Pink'], image:img('photo-1445205170230-053b83016050'), desc:'Straight-cut cotton kurti, soft on skin, festive-ready prints.'},
    {id:14, name:'Kids Cotton T-Shirt Combo', brand:'TinyTots', category:'Kids', price:599, mrp:1199, rating:4.4, stock:40, sizes:['S','M','L'], colors:['Multi'], image:img('photo-1519238263530-99bdd11df2ea'), desc:'Soft cotton tees for playtime. Gentle on kids skin.'},
    {id:15, name:'Kids Party Frock', brand:'TinyTots', category:'Kids', price:999, mrp:1999, rating:4.7, stock:12, sizes:['S','M','L'], colors:['Pink','Lavender'], image:img('photo-1476234251651-f353703a034d'), desc:'Twirly party frock with comfortable cotton lining.'},
    {id:16, name:'Kids Denim Dungaree Set', brand:'JuniorStyle', category:'Kids', price:1099, mrp:2199, rating:4.3, stock:9, sizes:['S','M','L'], colors:['Denim Blue'], image:img('photo-1503919545889-aef636e10ad4'), desc:'Cute and sturdy dungaree set for active kids.'},
    {id:17, name:'Unisex Oversized Hoodie', brand:'StreetMode', category:'Men', price:1199, mrp:2499, rating:4.5, stock:24, sizes:['S','M','L','XL'], colors:['Charcoal','Cream'], image:img('photo-1556821840-3a63f95609a7'), desc:'Heavyweight fleece hoodie with kangaroo pocket.'},
    {id:18, name:'Women Printed Saree with Blouse', brand:'EthnicRoots', category:'Women', price:1799, mrp:3999, rating:4.6, stock:3, sizes:['M','L'], colors:['Maroon','Teal','Mustard'], image:img('photo-1610030469983-98e550d6193c'), desc:'Graceful printed saree with matching blouse piece.'},
    {id:19, name:'Kids Winter Sweatshirt', brand:'JuniorStyle', category:'Kids', price:699, mrp:1399, rating:4.2, stock:19, sizes:['S','M','L','XL'], colors:['Red','Blue'], image:img('photo-1620799140408-edc6dcb6d633'), desc:'Cozy brushed-fleece sweatshirt for chilly days.'},
    {id:20, name:'Men Checked Flannel Shirt', brand:'UrbanThread', category:'Men', price:999, mrp:1999, rating:4.3, stock:21, sizes:['S','M','L','XL'], colors:['Red Check','Green Check'], image:img('photo-1598033129183-c4f50c736f10'), desc:'Brushed flannel checks — layer it or wear it solo.'}
  ];
}

let db;
function loadDB() {
  try { db = JSON.parse(localStorage.getItem(DB_KEY)); } catch (e) { db = null; }
  if (!db || !Array.isArray(db.products)) {
    db = { products: seedProducts(), orders: [], cart: [], wishlist: [] };
    saveDB();
  }
}
function saveDB() { localStorage.setItem(DB_KEY, JSON.stringify(db)); }
loadDB();

/* ---------- helpers ---------- */
const $ = id => document.getElementById(id);
const fmt = n => '₹' + Number(n).toLocaleString('en-IN');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const discount = p => p.mrp > p.price ? Math.round((1 - p.price / p.mrp) * 100) : 0;
const productById = id => db.products.find(p => p.id === id);
function imgFallback(el) { if (!el.dataset.fbk) { el.dataset.fbk = 1; el.src = FALLBACK_IMG; } }
let toastTimer;
function toast(msg) {
  const t = $('toast'); t.textContent = msg; t.classList.remove('hidden');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.add('hidden'), 2400);
}

/* ---------- views ---------- */
let currentCategory = 'All';
let searchQuery = '';
let wishlistOnly = false;

function showView(name) {
  ['home','orders','checkout','success','admin'].forEach(v =>
    $('view-' + v).classList.toggle('hidden', v !== (name === 'shop' ? 'home' : name)));
  if (name === 'shop') $('shopSection').scrollIntoView({behavior:'smooth'});
  else window.scrollTo({top:0, behavior:'smooth'});
  if (name === 'orders') renderOrders();
  if (name === 'admin') renderAdmin();
  if (name === 'checkout') renderCheckoutSummary();
}
function setCategory(cat) {
  currentCategory = cat; wishlistOnly = false;
  $('filterCategory').value = cat;
  document.querySelectorAll('.cat-link').forEach(b => b.classList.toggle('active', b.dataset.cat === cat));
  showView('home'); renderProducts();
  $('shopSection').scrollIntoView({behavior:'smooth'});
}
function onSearch(q) { searchQuery = q.trim().toLowerCase(); wishlistOnly = false; showView('home'); renderProducts(); }
function showWishlist() { wishlistOnly = true; showView('home'); renderProducts(); $('shopSection').scrollIntoView({behavior:'smooth'}); }
function clearFilters() {
  searchQuery = ''; $('searchInput').value = ''; $('filterSize').value = '';
  $('filterPrice').value = 5000; $('priceLabel').textContent = fmt(5000);
  $('sortBy').value = 'popular'; setCategory('All');
}

/* ---------- product grid ---------- */
function filteredProducts() {
  let list = db.products.slice();
  if (wishlistOnly) list = list.filter(p => db.wishlist.includes(p.id));
  else if (currentCategory === 'Sale') list = list.filter(p => discount(p) >= 50);
  else if (currentCategory !== 'All') list = list.filter(p => p.category === currentCategory);
  if (searchQuery) list = list.filter(p =>
    (p.name + ' ' + p.brand + ' ' + p.category).toLowerCase().includes(searchQuery));
  const size = $('filterSize').value;
  if (size) list = list.filter(p => (p.sizes || []).includes(size));
  const maxPrice = Number($('filterPrice').value);
  list = list.filter(p => p.price <= maxPrice);
  const sort = $('sortBy').value;
  if (sort === 'price-low') list.sort((a,b) => a.price - b.price);
  else if (sort === 'price-high') list.sort((a,b) => b.price - a.price);
  else if (sort === 'rating') list.sort((a,b) => b.rating - a.rating);
  else if (sort === 'discount') list.sort((a,b) => discount(b) - discount(a));
  else list.sort((a,b) => b.rating * Math.log(b.stock + 2) - a.rating * Math.log(a.stock + 2));
  return list;
}

function renderProducts() {
  const list = filteredProducts();
  $('gridTitle').textContent = wishlistOnly ? '❤️ My Wishlist'
    : currentCategory === 'Sale' ? '🔥 Sale — 50% off & more'
    : currentCategory === 'All' ? 'Trending Now' : currentCategory + ' Fashion';
  $('gridCount').textContent = list.length + ' product' + (list.length === 1 ? '' : 's');
  $('noProducts').classList.toggle('hidden', list.length > 0);
  $('productGrid').innerHTML = list.map(p => `
    <article class="card" onclick="openProduct(${p.id})">
      ${discount(p) ? `<span class="discount-badge">${discount(p)}% OFF</span>` : ''}
      <button class="wish-btn" aria-label="Toggle wishlist" title="Wishlist" onclick="event.stopPropagation();toggleWishlist(${p.id})">${db.wishlist.includes(p.id) ? '❤️' : '🤍'}</button>
      <img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy" decoding="async" onerror="imgFallback(this)">
      <div class="card-body">
        <div class="brand">${esc(p.brand)}</div>
        <div class="pname">${esc(p.name)}</div>
        <span class="rating">${Number(p.rating).toFixed(1)} ★</span>
        <div class="price-row"><span class="price">${fmt(p.price)}</span>
          ${p.mrp > p.price ? `<span class="mrp">${fmt(p.mrp)}</span><span class="off">${discount(p)}% off</span>` : ''}</div>
        ${p.stock === 0 ? '<div class="stock-note low">Out of stock</div>'
          : p.stock <= 5 ? `<div class="stock-note low">Only ${p.stock} left!</div>`
          : '<div class="stock-note muted">In stock</div>'}
      </div>
    </article>`).join('');
  updateBadges();
}

function toggleWishlist(id) {
  const i = db.wishlist.indexOf(id);
  if (i >= 0) { db.wishlist.splice(i, 1); toast('Removed from wishlist'); }
  else { db.wishlist.push(id); toast('Added to wishlist ❤️'); }
  saveDB(); renderProducts();
  if (!$('productModal').classList.contains('hidden')) openProduct(id, true);
}
function updateBadges() {
  $('cartCount').textContent = db.cart.reduce((s, i) => s + i.qty, 0);
  $('wishlistCount').textContent = db.wishlist.length;
}

/* ---------- product detail ---------- */
let detailId = null, detailSize = null, detailQty = 1;
function openProduct(id, keepSelection) {
  const p = productById(id); if (!p) return;
  if (!keepSelection) { detailSize = (p.sizes || [])[0] || null; detailQty = 1; }
  detailId = id;
  $('productDetail').innerHTML = `
    <div class="detail">
      <img src="${esc(p.image)}" alt="${esc(p.name)}" onerror="imgFallback(this)">
      <div>
        <div class="brand">${esc(p.brand)}</div>
        <h2>${esc(p.name)}</h2>
        <span class="rating">${Number(p.rating).toFixed(1)} ★</span>
        <span class="muted small"> · ${esc(p.category)}</span>
        <div class="price-row" style="margin:10px 0">
          <span class="price" style="font-size:26px">${fmt(p.price)}</span>
          ${p.mrp > p.price ? `<span class="mrp">${fmt(p.mrp)}</span><span class="off">${discount(p)}% off</span>` : ''}
        </div>
        <p class="muted">${esc(p.desc || '')}</p>
        <p style="margin-top:10px"><strong>Colors:</strong> ${esc((p.colors || []).join(', ') || '—')}</p>
        <p style="margin-top:14px"><strong>Select size</strong></p>
        <div class="size-row">${(p.sizes || []).map(s =>
          `<button class="size-btn ${s === detailSize ? 'selected' : ''}" onclick="detailSize='${esc(s)}';openProduct(${p.id},true)">${esc(s)}</button>`).join('')}</div>
        <p><strong>Quantity</strong></p>
        <div class="qty">
          <button onclick="detailQty=Math.max(1,detailQty-1);openProduct(${p.id},true)">−</button>
          <span>${detailQty}</span>
          <button onclick="detailQty=Math.min(${p.stock},detailQty+1);openProduct(${p.id},true)">+</button>
        </div>
        <p class="stock-note ${p.stock <= 5 ? 'low' : 'muted'}" style="margin-top:12px">
          ${p.stock === 0 ? 'Out of stock' : p.stock <= 5 ? 'Hurry — only ' + p.stock + ' left in stock!' : 'In stock, ready to ship'}</p>
        <div class="detail-actions">
          <button class="btn btn-primary" ${p.stock === 0 ? 'disabled' : ''} onclick="addToCart(${p.id},detailSize,detailQty)">🛒 Add to Cart</button>
          <button class="btn btn-pink" ${p.stock === 0 ? 'disabled' : ''} onclick="buyNow(${p.id})">⚡ Buy Now</button>
          <button class="btn btn-outline" onclick="toggleWishlist(${p.id})">${db.wishlist.includes(p.id) ? '❤️' : '🤍'}</button>
        </div>
        <p class="muted small" style="margin-top:14px">🚚 Free delivery above ₹999 · ↩️ 7-day easy returns (demo store)</p>
      </div>
    </div>`;
  const wasHidden = $('productModal').classList.contains('hidden');
  $('overlay').classList.remove('hidden');
  $('productModal').classList.remove('hidden');
  if (wasHidden) document.querySelector('.modal-close').focus();
}
function closeAll() {
  $('overlay').classList.add('hidden');
  $('cartDrawer').classList.add('hidden');
  $('productModal').classList.add('hidden');
}

/* ---------- cart ---------- */
function addToCart(id, size, qty) {
  const p = productById(id); if (!p || p.stock === 0) return;
  size = size || (p.sizes || [])[0] || 'M'; qty = qty || 1;
  const line = db.cart.find(i => i.productId === id && i.size === size);
  const inCart = line ? line.qty : 0;
  if (inCart + qty > p.stock) { toast('Only ' + p.stock + ' in stock'); qty = p.stock - inCart; if (qty <= 0) return; }
  if (line) line.qty += qty; else db.cart.push({productId: id, size, qty});
  saveDB(); updateBadges(); toast('Added to cart 🛒'); openCart();
}
function buyNow(id) { addToCartSilent(id, detailSize, detailQty); closeAll(); goCheckout(); }
function addToCartSilent(id, size, qty) {
  const p = productById(id); if (!p) return;
  const line = db.cart.find(i => i.productId === id && i.size === size);
  if (line) line.qty = Math.min(p.stock, line.qty + qty);
  else db.cart.push({productId: id, size, qty: Math.min(p.stock, qty)});
  saveDB(); updateBadges();
}
function cartTotals() {
  let mrpTotal = 0, subtotal = 0;
  db.cart.forEach(i => { const p = productById(i.productId); if (!p) return;
    mrpTotal += p.mrp * i.qty; subtotal += p.price * i.qty; });
  const delivery = subtotal === 0 || subtotal >= 999 ? 0 : 79;
  return { mrpTotal, subtotal, discountAmt: mrpTotal - subtotal, delivery, total: subtotal + delivery };
}
function openCart() {
  $('overlay').classList.remove('hidden');
  $('cartDrawer').classList.remove('hidden');
  $('productModal').classList.add('hidden');
  renderCart();
  document.querySelector('#cartDrawer .close').focus();
}
function renderCart() {
  db.cart = db.cart.filter(i => productById(i.productId));
  if (!db.cart.length) {
    $('cartItems').innerHTML = '<p class="empty">Your cart is empty.<br><br><button class="btn btn-primary" onclick="closeAll();showView(\'home\')">Shop now</button></p>';
    $('cartSummary').innerHTML = ''; return;
  }
  $('cartItems').innerHTML = db.cart.map((i, idx) => { const p = productById(i.productId); return `
    <div class="cart-item">
      <img src="${esc(p.image)}" alt="" onerror="imgFallback(this)">
      <div style="flex:1">
        <div class="brand">${esc(p.brand)}</div>
        <div class="pname">${esc(p.name)}</div>
        <div class="muted small">Size: ${esc(i.size)}</div>
        <div class="price-row"><span class="price">${fmt(p.price * i.qty)}</span>
          ${p.mrp > p.price ? `<span class="mrp">${fmt(p.mrp * i.qty)}</span>` : ''}</div>
        <span class="qty">
          <button onclick="changeQty(${idx},-1)">−</button><span>${i.qty}</span>
          <button onclick="changeQty(${idx},1)">+</button>
        </span>
        <button class="remove" onclick="removeFromCart(${idx})">Remove</button>
      </div>
    </div>`; }).join('');
  const t = cartTotals();
  $('cartSummary').innerHTML = `
    <div style="margin-top:16px">
      <div class="sum-row"><span>Price (MRP)</span><span>${fmt(t.mrpTotal)}</span></div>
      <div class="sum-row"><span>Discount</span><span style="color:var(--green)">− ${fmt(t.discountAmt)}</span></div>
      <div class="sum-row"><span>Delivery</span><span>${t.delivery === 0 ? '<b style="color:var(--green)">FREE</b>' : fmt(t.delivery)}</span></div>
      <div class="sum-row total"><span>Total amount</span><span>${fmt(t.total)}</span></div>
      <button class="btn btn-primary btn-big" onclick="goCheckout()">Proceed to Checkout →</button>
    </div>`;
  updateBadges();
}
function changeQty(idx, delta) {
  const i = db.cart[idx], p = productById(i.productId);
  i.qty += delta;
  if (i.qty <= 0) db.cart.splice(idx, 1);
  else if (p && i.qty > p.stock) { i.qty = p.stock; toast('Only ' + p.stock + ' in stock'); }
  saveDB(); renderCart();
}
function removeFromCart(idx) { db.cart.splice(idx, 1); saveDB(); renderCart(); toast('Removed from cart'); }

/* ---------- checkout & orders ---------- */
function goCheckout() {
  if (!db.cart.length) { toast('Your cart is empty'); return; }
  closeAll(); showView('checkout');
}
function renderCheckoutSummary() {
  const t = cartTotals();
  $('checkoutSummary').innerHTML =
    db.cart.map(i => { const p = productById(i.productId); return p ?
      `<div class="sum-row"><span>${esc(p.name)} (${esc(i.size)}) × ${i.qty}</span><span>${fmt(p.price * i.qty)}</span></div>` : ''; }).join('') +
    `<div class="sum-row"><span>Discount on MRP</span><span style="color:var(--green)">− ${fmt(t.discountAmt)}</span></div>
     <div class="sum-row"><span>Delivery</span><span>${t.delivery === 0 ? 'FREE' : fmt(t.delivery)}</span></div>
     <div class="sum-row total"><span>Total payable</span><span>${fmt(t.total)}</span></div>`;
}
function onPayChange() {
  const v = document.querySelector('input[name=pay]:checked').value;
  $('upiField').classList.toggle('hidden', v !== 'UPI');
  $('cardField').classList.toggle('hidden', v !== 'Card');
}
function placeOrder(e) {
  e.preventDefault();
  if (!db.cart.length) { toast('Your cart is empty'); return; }
  if (!/^[6-9][0-9]{9}$/.test($('coPhone').value.trim())) { toast('Please enter a valid 10-digit mobile number'); $('coPhone').focus(); return; }
  if (!/^[1-9][0-9]{5}$/.test($('coPincode').value.trim())) { toast('Please enter a valid 6-digit pincode'); $('coPincode').focus(); return; }
  for (const i of db.cart) {
    const p = productById(i.productId);
    if (!p || i.qty > p.stock) { toast('Sorry, "' + (p ? p.name : 'an item') + '" no longer has enough stock.'); return; }
  }
  const t = cartTotals();
  const payment = document.querySelector('input[name=pay]:checked').value;
  const order = {
    id: 'PHB' + Date.now().toString(36).toUpperCase(),
    date: new Date().toISOString(),
    customer: { name: $('coName').value.trim(), phone: $('coPhone').value.trim(),
      address: $('coAddress').value.trim(), pincode: $('coPincode').value.trim() },
    payment, status: 'Placed',
    items: db.cart.map(i => { const p = productById(i.productId);
      return { productId: p.id, name: p.name, brand: p.brand, image: p.image, size: i.size, qty: i.qty, price: p.price }; }),
    subtotal: t.subtotal, delivery: t.delivery, total: t.total
  };
  order.items.forEach(i => { productById(i.productId).stock -= i.qty; });
  db.orders.unshift(order);
  db.cart = [];
  saveDB(); updateBadges(); renderProducts();
  $('successText').innerHTML =
    'Order ID: <strong>' + esc(order.id) + '</strong> · ' + fmt(order.total) +
    ' via ' + esc(payment) + (payment === 'COD' ? ' (pay when it arrives)' : ' (demo payment)') +
    '<br>Delivery to ' + esc(order.customer.name) + ', ' + esc(order.customer.pincode) + ' in 3–5 days (demo).';
  e.target.reset(); onPayChange();
  showView('success');
}
function renderOrders() {
  $('noOrders').classList.toggle('hidden', db.orders.length > 0);
  $('ordersList').innerHTML = db.orders.map(o => `
    <div class="order-card">
      <div class="order-head">
        <span><strong>${esc(o.id)}</strong> · ${new Date(o.date).toLocaleString('en-IN')}</span>
        <span class="status ${esc(o.status)}">${esc(o.status)}</span>
      </div>
      ${o.items.map(i => `
        <div class="order-item">
          <img src="${esc(i.image)}" alt="" onerror="imgFallback(this)">
          <div style="flex:1"><strong>${esc(i.brand)}</strong><div class="muted small">${esc(i.name)} · Size ${esc(i.size)} × ${i.qty}</div></div>
          <strong>${fmt(i.price * i.qty)}</strong>
        </div>`).join('')}
      <div class="sum-row total"><span>Total (${esc(o.payment)})</span><span>${fmt(o.total)}</span></div>
      <p class="muted small">Deliver to: ${esc(o.customer.name)}, ${esc(o.customer.address)} — ${esc(o.customer.pincode)} · ${esc(o.customer.phone)}</p>
    </div>`).join('');
}

/* ---------- admin ---------- */
const isAdmin = () => sessionStorage.getItem('phb_admin') === '1';
function adminLogin(e) {
  e.preventDefault();
  if ($('adminUser').value.trim() === 'admin' && $('adminPass').value === 'admin123') {
    sessionStorage.setItem('phb_admin', '1'); $('loginError').classList.add('hidden');
    toast('Welcome, Admin 👋'); renderAdmin();
  } else $('loginError').classList.remove('hidden');
}
function adminLogout() { sessionStorage.removeItem('phb_admin'); renderAdmin(); toast('Logged out'); }

function renderAdmin() {
  $('adminLogin').classList.toggle('hidden', isAdmin());
  $('adminPanel').classList.toggle('hidden', !isAdmin());
  if (!isAdmin()) return;
  const revenue = db.orders.filter(o => o.status !== 'Cancelled').reduce((s, o) => s + o.total, 0);
  const low = db.products.filter(p => p.stock <= 5);
  $('adminStats').innerHTML = `
    <div class="stat"><b>${db.products.length}</b><span>Total products</span></div>
    <div class="stat"><b>${db.orders.length}</b><span>Total orders</span></div>
    <div class="stat"><b>${fmt(revenue)}</b><span>Revenue (excl. cancelled)</span></div>
    <div class="stat"><b>${low.length}</b><span>Low-stock products (≤ 5)</span></div>`;
  $('lowStockAlert').innerHTML = low.length
    ? `<div class="alert">⚠️ Low stock: ${low.map(p => esc(p.name) + ' (' + p.stock + ')').join(', ')} — restock soon!</div>` : '';

  $('adminOrders').innerHTML =
    '<tr><th>Order</th><th>Customer</th><th>Items</th><th>Payment</th><th>Total</th><th>Status</th></tr>' +
    (db.orders.length ? db.orders.map(o => `<tr>
      <td><strong>${esc(o.id)}</strong><br><span class="muted small">${new Date(o.date).toLocaleDateString('en-IN')}</span></td>
      <td>${esc(o.customer.name)}<br><span class="muted small">${esc(o.customer.phone)} · ${esc(o.customer.pincode)}</span></td>
      <td>${o.items.map(i => esc(i.name) + ' (' + esc(i.size) + ') ×' + i.qty).join('<br>')}</td>
      <td>${esc(o.payment)}</td><td><strong>${fmt(o.total)}</strong></td>
      <td><select onchange="setOrderStatus('${esc(o.id)}',this.value)" style="width:auto;padding:7px">
        ${['Placed','Shipped','Delivered','Cancelled'].map(s =>
          `<option ${s === o.status ? 'selected' : ''}>${s}</option>`).join('')}
      </select></td></tr>`).join('')
    : '<tr><td colspan="6" class="muted">No orders yet.</td></tr>');

  $('adminProducts').innerHTML =
    '<tr><th></th><th>Product</th><th>Category</th><th>Price / MRP</th><th>Stock</th><th>Actions</th></tr>' +
    db.products.map(p => `<tr class="${p.stock <= 5 ? 'low-stock' : ''}">
      <td><img src="${esc(p.image)}" alt="" onerror="imgFallback(this)"></td>
      <td><strong>${esc(p.brand)}</strong><br>${esc(p.name)}<br><span class="muted small">${Number(p.rating).toFixed(1)} ★ · ${esc((p.sizes || []).join('/'))}</span></td>
      <td>${esc(p.category)}</td>
      <td>${fmt(p.price)}<br><span class="muted small"><s>${fmt(p.mrp)}</s> (${discount(p)}% off)</span></td>
      <td>
        <button class="mini-btn" onclick="changeStock(${p.id},-1)">−</button>
        <strong style="${p.stock <= 5 ? 'color:#c62828' : ''}">${p.stock}</strong>
        <button class="mini-btn" onclick="changeStock(${p.id},1)">+</button>
        <button class="mini-btn" onclick="changeStock(${p.id},10)">+10</button>
        ${p.stock === 0 ? '<br><span class="small" style="color:#c62828;font-weight:700">OUT OF STOCK</span>'
          : p.stock <= 5 ? '<br><span class="small" style="color:#e65100;font-weight:700">LOW STOCK</span>' : ''}
      </td>
      <td>
        <button class="mini-btn" onclick="editProduct(${p.id})">✏️ Edit</button>
        <button class="mini-btn danger" onclick="deleteProduct(${p.id})">🗑 Delete</button>
      </td></tr>`).join('');
}
function setOrderStatus(id, status) {
  const o = db.orders.find(x => x.id === id); if (!o) return;
  if (status === 'Cancelled' && o.status !== 'Cancelled') {
    o.items.forEach(i => { const p = productById(i.productId); if (p) p.stock += i.qty; });
    toast('Order cancelled — stock restored');
  } else toast('Order ' + id + ' → ' + status);
  o.status = status; saveDB(); renderAdmin(); renderProducts();
}
function changeStock(id, delta) {
  const p = productById(id); if (!p) return;
  p.stock = Math.max(0, p.stock + delta);
  saveDB(); renderAdmin(); renderProducts();
}
function editProduct(id) {
  const p = productById(id); if (!p) return;
  $('pfId').value = p.id; $('pfName').value = p.name; $('pfBrand').value = p.brand;
  $('pfCategory').value = p.category; $('pfPrice').value = p.price; $('pfMrp').value = p.mrp;
  $('pfStock').value = p.stock; $('pfRating').value = p.rating;
  $('pfSizes').value = (p.sizes || []).join(','); $('pfColors').value = (p.colors || []).join(',');
  $('pfImage').value = p.image; $('pfDesc').value = p.desc || '';
  $('productFormTitle').textContent = '✏️ Edit product — ' + p.name;
  $('productForm').scrollIntoView({behavior:'smooth'});
}
function clearProductForm() {
  $('productForm').reset(); $('pfId').value = '';
  $('productFormTitle').textContent = '➕ Add product';
}
function saveProduct(e) {
  e.preventDefault();
  const data = {
    name: $('pfName').value.trim(), brand: $('pfBrand').value.trim(),
    category: $('pfCategory').value,
    price: Number($('pfPrice').value), mrp: Number($('pfMrp').value),
    stock: Number($('pfStock').value),
    rating: Math.min(5, Math.max(0, Number($('pfRating').value) || 4.0)),
    sizes: $('pfSizes').value.split(',').map(s => s.trim()).filter(Boolean),
    colors: $('pfColors').value.split(',').map(s => s.trim()).filter(Boolean),
    image: $('pfImage').value.trim() || FALLBACK_IMG,
    desc: $('pfDesc').value.trim()
  };
  if (!data.sizes.length) data.sizes = ['S','M','L','XL'];
  if (data.mrp < data.price) data.mrp = data.price;
  const id = Number($('pfId').value);
  if (id) { Object.assign(productById(id), data); toast('Product updated ✅'); }
  else {
    data.id = db.products.reduce((m, p) => Math.max(m, p.id), 0) + 1;
    db.products.unshift(data); toast('Product added ✅');
  }
  saveDB(); clearProductForm(); renderAdmin(); renderProducts();
}
function deleteProduct(id) {
  const p = productById(id); if (!p) return;
  if (!confirm('Delete "' + p.name + '"?')) return;
  db.products = db.products.filter(x => x.id !== id);
  db.cart = db.cart.filter(i => i.productId !== id);
  db.wishlist = db.wishlist.filter(x => x !== id);
  saveDB(); renderAdmin(); renderProducts(); toast('Product deleted');
}
function resetDemo() {
  if (!confirm('Reset all demo data? Products, orders, cart and wishlist will go back to the original seed.')) return;
  db = { products: seedProducts(), orders: [], cart: [], wishlist: [] };
  saveDB(); clearProductForm(); renderAdmin(); renderProducts(); toast('Demo data reset ↺');
}

/* ---------- init ---------- */
renderProducts();
updateBadges();

/* ---------- policies, keyboard, misc polish ---------- */
const POLICIES = {
  shipping: ['Shipping & Delivery', '<p>Orders are dispatched within 1–2 business days and typically delivered in 3–5 business days across India.</p><ul><li>Free delivery on orders above ₹999; otherwise a ₹79 delivery fee applies.</li><li>Cash on Delivery (COD) is available on all serviceable pincodes.</li><li>You can track your order status anytime under <strong>My Orders</strong>.</li></ul>'],
  returns: ['Returns & Refunds', '<p>Not happy with your purchase? Return it within <strong>7 days</strong> of delivery.</p><ul><li>Items must be unused, unwashed, with original tags.</li><li>Refunds go back to the original payment method within 5–7 business days; COD refunds are made via UPI/bank transfer.</li><li>Size exchanges are free, subject to stock.</li></ul>'],
  size: ['Size Guide', '<p>Our sizes follow standard Indian sizing. If you are between sizes, we recommend sizing up for a relaxed fit.</p><ul><li><strong>S</strong> — Chest 38" · <strong>M</strong> — 40" · <strong>L</strong> — 42" · <strong>XL</strong> — 44" · <strong>XXL</strong> — 46"</li><li>Kids sizes are by age group; check the product description for details.</li></ul>'],
  privacy: ['Privacy Policy', '<p>Pavan Hub Brands collects only the details needed to fulfil your order (name, phone, delivery address). We never sell your personal data.</p><p>In this demo version, all data stays in your own browser (localStorage) and no real payment information is collected. The production store will process payments securely via Razorpay.</p>'],
  terms: ['Terms of Use', '<p>By shopping at Pavan Hub Brands you agree to our shipping, returns and pricing policies. Prices are in INR and include GST where applicable.</p><p>Product colours may vary slightly from photos due to screen settings. In case of a pricing error, we will contact you before dispatch.</p>']
};
function showPolicy(key) {
  const pol = POLICIES[key]; if (!pol) return;
  $('productDetail').innerHTML = '<div class="policy-body"><h2>' + pol[0] + '</h2>' + pol[1] + '</div>';
  const wasHidden = $('productModal').classList.contains('hidden');
  $('overlay').classList.remove('hidden');
  $('productModal').classList.remove('hidden');
  if (wasHidden) document.querySelector('.modal-close').focus();
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });
$('year').textContent = new Date().getFullYear();
