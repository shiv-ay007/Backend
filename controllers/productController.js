const Product = require('../models/product');
const cloudinary = require('../config/cloudinary');

const getProducts = async (req, res) => {
    try {
        const products = await Product.find().sort({ _id: -1 });
        res.json({ success: true, count: products.length, products, product: products, data: products });
    } catch (error) {
        res.status(500).json({ message: "Error fetching products", error: error.message });
    }
};

const createProduct = async (req, res) => {
    try {
        const { name, description, price, category, stock, image } = req.body;
        let imageUrl = image || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500";
        let publicId = "";

        if (req.file) {
            try {
                const result = await cloudinary.uploader.upload(req.file.path, {
                    folder: 'products'
                });
                imageUrl = result.secure_url;
                publicId = result.public_id;
            } catch (cloudErr) {
                console.log("Cloudinary upload error, fallback to image URL", cloudErr.message);
                imageUrl = req.file.path;
            }
        }

        const product = await Product.create({
            name,
            description,
            price: Number(price) || 0,
            category: category || "General",
            stock: Number(stock) || 0,
            image: imageUrl,
            publicId
        });

        res.status(201).json({ success: true, message: "Product created successfully", product });
    } catch (error) {
        res.status(500).json({ message: "Error creating product", error: error.message });
    }
};

const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description, price, category, stock, image } = req.body;
        let updateData = {};

        if (name) updateData.name = name;
        if (description !== undefined) updateData.description = description;
        if (price !== undefined) updateData.price = Number(price);
        if (category) updateData.category = category;
        if (stock !== undefined) updateData.stock = Number(stock);
        if (image) updateData.image = image;

        if (req.file) {
            try {
                const result = await cloudinary.uploader.upload(req.file.path, {
                    folder: 'products'
                });
                updateData.image = result.secure_url;
                updateData.publicId = result.public_id;
            } catch (cloudErr) {
                console.log("Cloudinary upload error", cloudErr.message);
            }
        }

        const product = await Product.findByIdAndUpdate(id, updateData, { new: true });
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json({ success: true, message: "Product updated successfully", product });
    } catch (error) {
        res.status(500).json({ message: "Error updating product", error: error.message });
    }
};

const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await Product.findByIdAndDelete(id);
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.json({ success: true, message: "Product deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting product", error: error.message });
    }
};

module.exports = { getProducts, createProduct, updateProduct, deleteProduct };
