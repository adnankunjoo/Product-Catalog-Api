// server.js
// Simple Product Display API using Node.js + Express
// Serves static files from /public and exposes three GET endpoints.
// Server runs on port 3000.

const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// In-memory product data: at least 5 products, at least 3 categories, both inStock true/false
const products = [
  { id: 1, name: "Laptop",       category: "Electronics", price: 45000, inStock: true },
  { id: 2, name: "Headphones",   category: "Accessories", price: 1500,  inStock: true },
  { id: 3, name: "Office Chair", category: "Furniture",   price: 7000,  inStock: false },
  { id: 4, name: "Smartphone",   category: "Electronics", price: 25000, inStock: true },
  { id: 5, name: "Desk Lamp",    category: "Home Decor",  price: 900,   inStock: false },
  { id: 6, name: "Mouse Pad",    category: "Accessories", price: 300,   inStock: true }
];

// Serve static files from the 'public' folder
app.use(express.static(path.join(__dirname, 'public')));

// GET /products - return all products
app.get('/products', (req, res) => {
  res.json(products);
});

// GET /products/categories - return unique categories
app.get('/products/categories', (req, res) => {
  const categories = [...new Set(products.map(p => p.category))];
  res.json({ categories });
});

// GET /products/instock - return products where inStock is true
app.get('/products/instock', (req, res) => {
  const inStockProducts = products.filter(p => p.inStock === true);
  res.json(inStockProducts);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});
