// scripts.js - shared between pages

let PRODUCTS = JSON.parse(localStorage.getItem('products') || '[]');

if (PRODUCTS.length === 0) {
  PRODUCTS = [
    { id:1, title:'2m Extension Cable', price:5.99, category:'electrical', img:'https://cdn-icons-png.flaticon.com/512/1046/1046857.png' },
    { id:2, title:'LED Bulb 9W', price:3.5, category:'lighting', img:'https://cdn-icons-png.flaticon.com/512/6145/6145716.png' },
    { id:3, title:'Plastic Storage Box (Large)', price:12.0, category:'plastic', img:'https://cdn-icons-png.flaticon.com/512/2919/2919602.png' },
    { id:4, title:'Wall Switch (Single)', price:1.75, category:'electrical', img:'https://cdn-icons-png.flaticon.com/512/3337/3337458.png' },
    { id:5, title:'Panel Light 12W', price:8.5, category:'lighting', img:'https://cdn-icons-png.flaticon.com/512/1046/1046857.png' },
    { id:6, title:'PVC Pipe 1m', price:2.25, category:'plastic', img:'https://cdn-icons-png.flaticon.com/512/2919/2919602.png' },
    { id:7, title:'Power Strip 6-Outlet', price:15.99, category:'electrical', img:'https://cdn-icons-png.flaticon.com/512/1046/1046857.png' },
    { id:8, title:'Ceiling Fan Light', price:22.50, category:'lighting', img:'https://cdn-icons-png.flaticon.com/512/6145/6145716.png' },
    { id:9, title:'Plastic Bucket 10L', price:4.99, category:'plastic', img:'https://cdn-icons-png.flaticon.com/512/2919/2919602.png' },
    { id:10, title:'USB Charger Adapter', price:7.25, category:'electrical', img:'https://cdn-icons-png.flaticon.com/512/3337/3337458.png' }
  ];
  saveProducts();
}

function saveProducts() {
  localStorage.setItem('products', JSON.stringify(PRODUCTS));
}

// Authentication functions
function isAuthenticated() {
  const currentUser = localStorage.getItem('currentUser');
  return !!currentUser;
}

function isAdmin() {
  if (!isAuthenticated()) return false;
  const currentUser = JSON.parse(localStorage.getItem('currentUser'));
  return currentUser.role === 'admin';
}

function updateAuthUI() {
  const isAuth = isAuthenticated();
  const currentUser = isAuth ? JSON.parse(localStorage.getItem('currentUser')) : null;

  // Desktop elements
  const cartLink = document.getElementById('cartLink');
  const ordersLink = document.getElementById('ordersLink');
  const profileLink = document.getElementById('profileLink');
  const loginLink = document.getElementById('loginLink');
  const registerLink = document.getElementById('registerLink');
  const adminLink = document.getElementById('adminLink');
  const userWelcome = document.getElementById('userWelcome');
  const logoutBtn = document.getElementById('logoutBtn');

  if (cartLink) cartLink.style.display = isAuth ? 'inline' : 'none';
  if (ordersLink) ordersLink.style.display = isAuth ? 'inline' : 'none';
  if (profileLink) profileLink.style.display = isAuth ? 'inline' : 'none';
  if (loginLink) loginLink.style.display = isAuth ? 'none' : 'inline';
  if (registerLink) registerLink.style.display = isAuth ? 'none' : 'inline';
  if (adminLink) adminLink.style.display = isAuth && isAdmin() ? 'inline' : 'none';
  if (userWelcome) {
    userWelcome.style.display = isAuth ? 'inline' : 'none';
    userWelcome.textContent = isAuth ? `Welcome, ${currentUser.name || currentUser.email}!` : '';
  }
  if (logoutBtn) logoutBtn.style.display = isAuth ? 'inline' : 'none';

  // Mobile elements
  const mobileCart = document.getElementById('mobileCart');
  const mobileOrders = document.getElementById('mobileOrders');
  const mobileProfile = document.getElementById('mobileProfile');
  const mobileLogin = document.getElementById('mobileLogin');
  const mobileRegister = document.getElementById('mobileRegister');
  const mobileAdmin = document.getElementById('mobileAdmin');
  const mobileUser = document.getElementById('mobileUser');
  const mobileLogout = document.getElementById('mobileLogout');

  if (mobileCart) mobileCart.style.display = isAuth ? 'block' : 'none';
  if (mobileOrders) mobileOrders.style.display = isAuth ? 'block' : 'none';
  if (mobileProfile) mobileProfile.style.display = isAuth ? 'block' : 'none';
  if (mobileLogin) mobileLogin.style.display = isAuth ? 'none' : 'block';
  if (mobileRegister) mobileRegister.style.display = isAuth ? 'none' : 'block';
  if (mobileAdmin) mobileAdmin.style.display = isAuth && isAdmin() ? 'block' : 'none';
  if (mobileUser) {
    mobileUser.style.display = isAuth ? 'block' : 'none';
    mobileUser.textContent = isAuth ? `Welcome, ${currentUser.name || currentUser.email}!` : '';
  }
  if (mobileLogout) mobileLogout.style.display = isAuth ? 'block' : 'none';

  // Mobile menu toggle
  const menuBtn = document.getElementById('menuBtn');
  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      const menu = document.getElementById('mobileMenu');
      menu.classList.toggle('hidden');
    });
  }

  // Logout event (if element exists)
  const logoutElements = document.querySelectorAll('#logoutBtn, #mobileLogout');
  logoutElements.forEach(el => el.addEventListener('click', logout));
}

function logout() {
  localStorage.removeItem('currentUser');
  localStorage.removeItem('cart');
  alert('Logged out successfully.');
  window.location.href = 'index.html';
}

// Cart functions (shared)
function addToCart(productId) {
  if (!isAuthenticated()) {
    alert('Please login to add items to cart.');
    window.location.href = 'login.html';
    return;
  }
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  const product = PRODUCTS.find(p => p.id === productId);
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  // For products.html cartCount
  const cartEl = document.getElementById('cartCount');
  if (cartEl) {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartEl.textContent = count;
  }
  // For shop.html cartCountTop
  const cartTopEl = document.getElementById('cartCountTop');
  if (cartTopEl) {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartTopEl.textContent = count;
  }
}

// Mobile menu toggle (for index.html)
const menuBtn = document.getElementById('menuBtn');
if (menuBtn && !document.querySelector('#loginForm')) {
  menuBtn.addEventListener('click', () => {
    const menu = document.getElementById('mobileMenu');
    menu.classList.toggle('hidden');
  });
}