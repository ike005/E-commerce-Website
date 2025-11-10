const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 5000;
const products = require("./products.json");

app.use(cors());
app.use(express.json());

app.get("/product", (req, res) =>{
    const ListedProducts = products.map( p => ({
        id: p.id,
        name: p.name,
        shortDescription: p.shortDescription,
        price: p.price,
        image: p.image,
        category: p.category,
    }))

    res.json(ListedProducts);
});

// // Get all products
// app.get("/products", (req, res) => {
//     res.json(products);
// });
//
// // Get one product by ID
// app.get("/products/:id", (req, res) => {
//     const product = products.find(p => p.id == req.params.id);
//     product ? res.json(product) : res.status(404).json({ message: "Not found" });
// });
//
// // Add a product
// app.post("/products", (req, res) => {
//     const newProduct = req.body;
//     products.push(newProduct);
//     res.json({ message: "Product added", data: newProduct });
// });

// Run server
app.listen(PORT, () => console.log(`Server running on port http://localhost:${PORT}`));
