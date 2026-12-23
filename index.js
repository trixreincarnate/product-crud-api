const express = require('express');
const app = express();

// Define middleware
app.use(express.json());

//Define port
const PORT = 3000;

// Define your data storage here
const products = [];
let nextId = 1;

//Create your product
app.post('/api/products', (req, res) => {
    const {name, price, description, size, color, quantity } = req.body;
    if (!name || !price) {
        return res.status(400).json({ error: "Name and price are required" });
    }
    else {
    const newProduct = { id: nextId++, name, price, description, size, color, quantity };
    products.push(newProduct);
    res.status(201).json(newProduct);
    }
});

//get all products
app.get('/api/products', (req, res) => {
  res.json(products);
});

//get a product by ID
app.get('/api/products/:id', (req, res) => {
    const product = products.find((p) => p.id === Number(req.params.id));
    if (!product) {
        return res.status(404).json({ error: "Product not found" });
    }
    res.json(product);
});

//update a product
app.put('/api/products/:id', (req, res) => {
    const product = products.find((p) => p.id === Number(req.params.id));
    if (!product) {
        return res.status(404).json({ error: "Product not found" });
    }

    // only change the fields that were sent
    const { name, price, description, size, color, quantity } = req.body;
    const updates = { name, price, description, size, color, quantity };
    for (const key in updates) {
        if (updates[key] !== undefined) {
            product[key] = updates[key];
        }
    }
    res.json(product);
});

//delete a product
app.delete('/api/products/:id', (req, res) => {
    const index = products.findIndex((p) => p.id === Number(req.params.id));
    if (index === -1) {
        return res.status(404).json({ error: "Product not found" });
    }
    products.splice(index, 1);
    res.json({ message: "Product deleted" });
});

// Define routes here
app.get('/', (req, res) => {
    res.send("Hello, World!");
});

app.listen(PORT, () =>{
    console.log(`Server is running on port ${PORT}`);
});