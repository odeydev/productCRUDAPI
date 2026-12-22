const express = require("express");

const app = express();

app.use(express.json());

const PORT = 3000;

// making use of In-memory storage
let products = [];

let nextId = 1;

// Creating a product
app.post("/products", (req, res) => {
  const {
    name,
    price,
    description,
    category,
    brand,
    stock,
    sku,
    imageUrl,
    manufacturer,
    weight,
    discount,
  } = req.body;

  const newProduct = {
    id: nextId++,
    name,
    price,
    description,
    category,
    brand,
    stock,
    sku,
    imageUrl,
    manufacturer,
    weight,
    discount,
  };

  products.push(newProduct);

  res.status(201).json({
    message: "Product created successfully",
    product: newProduct,
  });
});

// Getting all products
app.get("/products", (req, res) => {
  res.status(200).json({
    message: "Products retrieved successfully",
    products: products,
  });
});

// Getting a product by ID
app.get("/products/:id", (req, res) => {
  const id = Number(req.params.id);

  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({
      message: "Product not found",
    });
  }

  res.status(200).json({
    product: product,
  });
});

// Updating a product
app.put("/products/:id", (req, res) => {
  const id = Number(req.params.id);

  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({
      message: "Product not found",
    });
  }

  const {
    name,
    price,
    description,
    category,
    brand,
    stock,
    sku,
    imageUrl,
    manufacturer,
    weight,
    discount,
  } = req.body;

  product.name = name;
  product.price = price;
  product.description = description;
  product.category = category;
  product.brand = brand;
  product.stock = stock;
  product.sku = sku;
  product.imageUrl = imageUrl;
  product.manufacturer = manufacturer;
  product.weight = weight;
  product.discount = discount;

  res.status(200).json({
    message: "Product updated successfully",
    product: product,
  });
});

// Deleting a product
app.delete("/products/:id", (req, res) => {
  const id = Number(req.params.id);

  const productIndex = products.findIndex((p) => p.id === id);

  if (productIndex === -1) {
    return res.status(404).json({
      message: "Product not found",
    });
  }

  products.splice(productIndex, 1);

  res.status(200).json({
    message: "Product deleted successfully",
  });
});

// starting the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
