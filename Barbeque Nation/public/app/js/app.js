/* ===== Flame & Feast — Shared App Logic ===== */
const LS = {
  get:(k,d=null)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},
  set:(k,v)=>localStorage.setItem(k,JSON.stringify(v)),
  del:k=>localStorage.removeItem(k)
};

const Store = {
  users:()=>LS.get('ff_users',[]),
  saveUsers:u=>LS.set('ff_users',u),
  currentUser:()=>LS.get('ff_current_user',null),
  setCurrentUser:u=>u?LS.set('ff_current_user',u):LS.del('ff_current_user'),
  cart:()=>LS.get('ff_cart',[]),
  saveCart:c=>{LS.set('ff_cart',c);updateCartBadge()},
  bookings:()=>LS.get('ff_bookings',[]),
  saveBookings:b=>LS.set('ff_bookings',b),
  orders:()=>LS.get('ff_orders',[]),
  saveOrders:o=>LS.set('ff_orders',o)
};

/* ===== Loader ===== */
window.addEventListener('load',()=>{
  const ld=document.getElementById('loader');
  if(ld) setTimeout(()=>ld.classList.add('hide'),400);
});

/* ===== Toast ===== */
function toast(msg,type=''){
  let t=document.getElementById('toast');
  if(!t){t=document.createElement('div');t.id='toast';t.className='toast';document.body.appendChild(t)}
  t.textContent=msg;t.className='toast '+type+' show';
  clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('show'),2600);
}

/* ===== Navbar render ===== */
function renderNav(active=''){
  const user = Store.currentUser();
  const links = [
    ['index.html','Home'],['menu.html','Menu'],['booking.html','Book Table'],
    ['cart.html','Cart'],['dashboard.html','Dashboard'],['admin.html','Admin']
  ];
  const navHtml = `
    <nav class="nav">
      <div class="container nav-inner">
        <a class="logo" href="index.html"><span class="flame">🔥</span><span class="brand">Flame &amp; Feast</span></a>
        <ul class="nav-links" id="navLinks">
          ${links.map(([h,l])=>`<li><a href="${h}" class="${active===h?'gold':''}">${l}</a></li>`).join('')}
        </ul>
        <div class="nav-actions">
          <a href="cart.html" class="cart-badge" title="Cart">🛒<span class="count" id="cartCount">0</span></a>
          ${user
            ? `<a href="dashboard.html" class="btn btn-ghost btn-sm">${user.name.split(' ')[0]}</a><button class="btn btn-primary btn-sm" onclick="logout()">Logout</button>`
            : `<a href="login.html" class="btn btn-ghost btn-sm">Login</a><a href="register.html" class="btn btn-primary btn-sm">Sign up</a>`}
          <button class="burger" onclick="document.getElementById('navLinks').classList.toggle('open')">☰</button>
        </div>
      </div>
    </nav>`;
  const slot=document.getElementById('nav');if(slot) slot.outerHTML=navHtml;
  updateCartBadge();
}

function updateCartBadge(){
  const el=document.getElementById('cartCount');if(!el) return;
  const c=Store.cart().reduce((s,i)=>s+i.qty,0);el.textContent=c;
}

/* ===== Footer ===== */
function renderFooter(){
  const html = `
  <footer>
    <div class="container">
      <div class="foot-grid">
        <div>
          <div class="logo" style="margin-bottom:14px"><span class="flame">🔥</span><span class="brand">Flame &amp; Feast</span></div>
          <p>Premium barbeque dining experience. Slow-smoked perfection, served with passion since 2010.</p>
          <div class="socials">
            <a href="#" aria-label="Facebook">f</a>
            <a href="#" aria-label="Instagram">◉</a>
            <a href="#" aria-label="Twitter">𝕏</a>
            <a href="#" aria-label="YouTube">▶</a>
          </div>
        </div>
        <div>
          <h4>Quick Links</h4>
          <a href="menu.html">Menu</a><a href="booking.html">Book Table</a><a href="cart.html">Cart</a><a href="dashboard.html">Dashboard</a>
        </div>
        <div>
          <h4>Contact</h4>
          <p>📞 +91 80000 12345</p><p>✉ hello@flamefeast.com</p><p>📍 Across 7 cities, India</p>
        </div>
        <div>
          <h4>Hours</h4>
          <p>Lunch: 12 PM – 3 PM</p><p>Dinner: 7 PM – 11 PM</p><p>Open all 7 days</p>
        </div>
      </div>
      <div class="copy">© ${new Date().getFullYear()} Flame &amp; Feast. All rights reserved. · Crafted with 🔥</div>
    </div>
  </footer>`;
  const slot=document.getElementById('footer');if(slot) slot.outerHTML=html;
}

/* ===== Auth ===== */
function logout(){Store.setCurrentUser(null);toast('Logged out');setTimeout(()=>location.href='index.html',600)}
function requireAuth(){
  if(!Store.currentUser()){toast('Please login first');setTimeout(()=>location.href='login.html',800);return false}
  return true;
}

/* ===== Cart ===== */
function addToCart(id){
  if(!Store.currentUser()){toast('Login to add items');setTimeout(()=>location.href='login.html',800);return}
  const item = MENU.find(m=>m.id===id);if(!item) return;
  const cart = Store.cart();
  const existing = cart.find(c=>c.id===id);
  if(existing) existing.qty++; else cart.push({id:item.id,name:item.name,price:item.price,img:item.img,qty:1});
  Store.saveCart(cart);
  toast(`${item.name} added to cart`,'success');
}

/* ===== Page boot helper ===== */
function boot(active){renderNav(active);renderFooter()}

/* expose globals */
window.Store=Store;window.toast=toast;window.boot=boot;window.addToCart=addToCart;window.logout=logout;window.requireAuth=requireAuth;
