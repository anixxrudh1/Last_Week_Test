const express = require('express');
const app = express();
app.use(express.json());

let products = [
  { id: 1, name: "Phone", price: 15000 },
  { id: 2, name: "Tablet", price: 25000 }
];

let nextId = 3;

// Logging Middleware
app.use((req, res, next) => {
  console.log(`Middleware called\nApi Info : ${req.method} ${req.path}`);
  next();
});

// Validation Middleware for POST/PUT
const validateProduct = (req, res, next) => {
  if (req.method === 'POST' || req.method === 'PUT') {
    const { name, price } = req.body;
    if (!name || !price) {
      return res.status(400).json({ message: "Name and price are required" });
    }
  }
  next();
};

app.use(validateProduct);

app.post('/products', (req, res) => {
  const product = { id: nextId++, ...req.body };
  products.push(product);
  res.status(201).json(product);
});

app.get('/products', (req, res) => {
  res.json(products);
});

app.get('/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  res.json(product || {});
});

app.put('/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (product) Object.assign(product, req.body);
  res.json(product || {});
});

app.delete('/products/:id', (req, res) => {
  const index = products.findIndex(p => p.id === parseInt(req.params.id));
  if (index > -1) products.splice(index, 1);
  res.json({ status: "deleted" });
});

app.listen(3010, () => console.log('Server running on port 3010'));
