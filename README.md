# Product Catalog API

## Project Description
A simple Product Display API built with Node.js and Express. The project exposes three GET endpoints to return product data, unique categories, and in-stock products. A small frontend (`public/index.html`) fetches data and displays it.

**Technologies used:** Node.js, Express, HTML, JavaScript (fetch API)

---

## Project Structure
product-catalog-api/
├─ public/
│ ├─ index.html
│ └─ script.js
├─ .gitignore
├─ package.json
├─ server.js
└─ README.md

yaml
Copy code

---

## API Documentation

### 1. GET `/products`
- **Method:** GET  
- **Description:** Returns a list of all products.  
- **Sample Response:**
```json
[
  {
    "id": 1,
    "name": "Laptop",
    "category": "Electronics",
    "price": 45000,
    "inStock": true
  },
  ...
]
2. GET /products/categories
Method: GET

Description: Returns a JSON object that contains an array of unique categories.

Sample Response:

json
Copy code
{
  "categories": ["Electronics", "Accessories", "Furniture", "Home Decor"]
}
3. GET /products/instock
Method: GET

Description: Returns only the products where inStock is true.

Sample Response:

json
Copy code
[
  {
    "id": 1,
    "name": "Laptop",
    "category": "Electronics",
    "price": 45000,
    "inStock": true
  }
]
