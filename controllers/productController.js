const Product = require("../models/Product");

// Create Product
exports.createProduct = async (req, res) => {
  try {
    const { name, price, description, image } = req.body;

    //  ADITIONAL VALIDATION 
    if (!name || !price || !description) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const product = new Product({
      name,
      price,
      description,
      image
    });

    await product.save();

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All Products
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Single Product
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// update product
exports.updateProduct = async (req, res) => {
  try {
    const { name, price, description, image } = req.body;  
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { name, price, description, image },
        { new: true }  
    );
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  } 
};