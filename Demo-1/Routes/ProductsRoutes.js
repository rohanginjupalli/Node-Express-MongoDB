import express from 'express'
export const ProductApp = express.Router()


ProductApp.use(express.json());

// Sample data
let products = [
    { id: 1, name: "Laptop", price: 20000 },
    { id: 2, name: "Headphones", price: 30000 }
];

// 🔹 READ all products
ProductApp.get('/products', (req, res) => {
    res.json({ message: "All products data", payload: products });
});

// 🔹 READ a product by ID
ProductApp.get('/products/:id', (req, res) => {
    const productId = Number(req.params.id);
    const reqProduct = products.find(obj => obj.id === productId);

    if (!reqProduct) {
        return res.status(404).json({ message: "Product not found" });
    }
    res.json({ message: "Product data found", payload: reqProduct });
});

// 🔹 CREATE a new product
ProductApp.post('/products', (req, res) => {
    const newProduct = req.body;

    if (!newProduct.id || !newProduct.name || !newProduct.price) {
        return res.status(400).json({ message: "Invalid product data" });
    }

    products.push(newProduct);
    res.status(201).json({ message: "Product added successfully", payload: newProduct });
});

// 🔹 UPDATE an existing product
ProductApp.put('/products/:productid', (req, res) => {
    const modifiedProduct = req.body;
    const modifiedProductId = Number(req.params.productid);

    const productIndex = products.findIndex(obj => obj.id === modifiedProductId);

    if (productIndex === -1) {
        return res.status(404).json({ message: "Product not found" });
    }

    products.splice(productIndex, 1, modifiedProduct);
    res.json({ message: "Product has been updated", payload: modifiedProduct });
});

// 🔹 DELETE a product by ID
ProductApp.delete('/products/:productid', (req, res) => {
    const delByProductId = Number(req.params.productid);
    const productIndex = products.findIndex(obj => obj.id === delByProductId);

    if (productIndex === -1) {
        return res.status(404).json({ message: "Product not found" });
    }

    const deletedProduct = products.splice(productIndex, 1);
    res.json({ message: "Product has been deleted", payload: deletedProduct });
});