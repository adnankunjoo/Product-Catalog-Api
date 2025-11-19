// public/script.js
// Handles fetch requests to the API and DOM rendering

const productsContainer = document.getElementById('products');
const info = document.getElementById('info');
const loadAllBtn = document.getElementById('loadAllBtn');
const loadInStockBtn = document.getElementById('loadInStockBtn');
const loadCategoriesBtn = document.getElementById('loadCategoriesBtn');

function showInfo(text) {
  info.textContent = text;
}

// Render product list as cards
function renderProducts(list) {
  productsContainer.innerHTML = '';
  if (!list || list.length === 0) {
    productsContainer.innerHTML = '<p class="small">No products to display.</p>';
    return;
  }

  list.forEach(p => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div><strong>${escapeHtml(p.name)}</strong></div>
      <div class="small">Category: ${escapeHtml(p.category)}</div>
      <div class="price">₹ ${formatNumber(p.price)}</div>
      <div class="${p.inStock ? 'stock-true' : 'stock-false'}">
        ${p.inStock ? 'In Stock' : 'Out of Stock'}
      </div>
    `;
    productsContainer.appendChild(card);
  });
}

// Render categories
function renderCategories(categories) {
  productsContainer.innerHTML = '';
  if (!categories || categories.length === 0) {
    productsContainer.innerHTML = '<p class="small">No categories found.</p>';
    return;
  }
  const pre = document.createElement('pre');
  pre.textContent = JSON.stringify({ categories }, null, 2);
  productsContainer.appendChild(pre);
}

// Fetch helpers
async function fetchAllProducts() {
  showInfo('Loading all products...');
  try {
    const res = await fetch('/products');
    if (!res.ok) throw new Error('Network response was not ok');
    const data = await res.json();
    renderProducts(data);
    showInfo(`Loaded ${data.length} products.`);
  } catch (err) {
    showInfo('Error loading products: ' + err.message);
  }
}

async function fetchInStockProducts() {
  showInfo('Loading in-stock products...');
  try {
    const res = await fetch('/products/instock');
    if (!res.ok) throw new Error('Network response was not ok');
    const data = await res.json();
    renderProducts(data);
    showInfo(`Loaded ${data.length} in-stock product(s).`);
  } catch (err) {
    showInfo('Error loading in-stock products: ' + err.message);
  }
}

async function fetchCategories() {
  showInfo('Loading categories...');
  try {
    const res = await fetch('/products/categories');
    if (!res.ok) throw new Error('Network response was not ok');
    const data = await res.json();
    renderCategories(data.categories);
    showInfo(`Loaded ${data.categories.length} categories.`);
  } catch (err) {
    showInfo('Error loading categories: ' + err.message);
  }
}

// Utilities
function formatNumber(n) {
  return n.toLocaleString('en-IN');
}
function escapeHtml(str) {
  if (!str) return '';
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

// Event listeners
loadAllBtn.addEventListener('click', fetchAllProducts);
loadInStockBtn.addEventListener('click', fetchInStockProducts);
loadCategoriesBtn.addEventListener('click', fetchCategories);

// Optionally load all products on page load
// fetchAllProducts();
