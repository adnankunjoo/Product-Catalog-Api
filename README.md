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
Installation & Setup Instructions

Clone the repository

git clone https://github.com/adnankunjoo/Product-Catalog-Api.git
cd product-catalog-api


Install dependencies

npm install


Run the server

npm start


Or during development (auto-restart with nodemon):

npm run dev


Access the app

API: http://localhost:3000/products, http://localhost:3000/products/categories, http://localhost:3000/products/instock

Frontend: http://localhost:3000/

GitHub Repository Link:

https://github.com/adnankunjoo/Product-Catalog-Api.git

Author Information

Muhammed Adnan K


---

## Step 8 — Initialize Git, make commits, push to GitHub
Run these commands

```bash
git init
git add .
git commit -m "Initial project setup: server, public files, README"
# Optionally create a remote repo on GitHub and then:
git remote add origin <your-repo-url>
git branch -M main
git push -u origin main

# Make at least one more meaningful commit after any change:
# e.g., update README or add improvements
git add .
git commit -m "Add product data and API endpoints"
git push
