const Category = require('../models/category');
const cloudinary = require('../config/cloudinary');

const getCategories = async (req, res) => {
    try {
        const categories = await Category.find().sort({ _id: -1 });
        res.json({ success: true, categories, category: categories, data: categories });
    } catch (error) {
        res.status(500).json({ message: "Error fetching categories", error: error.message });
    }
};

const createCategory = async (req, res) => {
    try {
        let imageUrl = req.body.image || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500";
        let publicId = "";

        if (req.file) {
            try {
                const result = await cloudinary.uploader.upload(req.file.path, {
                    folder: 'categories'
                });
                imageUrl = result.secure_url;
                publicId = result.public_id;
            } catch (cloudErr) {
                console.log("Cloudinary upload failed, using local/file path", cloudErr.message);
                imageUrl = req.file.path;
            }
        }

        const category = await Category.create({
            categoryName: req.body.categoryName,
            image: imageUrl,
            publicId: publicId
        });

        res.status(201).json({ message: "Category created successfully", category });
    } catch (error) {
        res.status(500).json({ message: "Error creating category", error: error.message });
    }
};

const updateCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const { categoryName, image } = req.body;
        let updateData = { categoryName };

        if (image) {
            updateData.image = image;
        }

        if (req.file) {
            try {
                const result = await cloudinary.uploader.upload(req.file.path, {
                    folder: 'categories'
                });
                updateData.image = result.secure_url;
                updateData.publicId = result.public_id;
            } catch (cloudErr) {
                console.log("Cloudinary upload failed", cloudErr.message);
            }
        }

        const category = await Category.findByIdAndUpdate(id, updateData, { new: true });
        if (!category) {
            return res.status(404).json({ message: "Category not found" });
        }
        res.json({ success: true, message: "Category updated successfully", category });
    } catch (error) {
        res.status(500).json({ message: "Error updating category", error: error.message });
    }
};

const deleteCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const category = await Category.findByIdAndDelete(id);
        if (!category) {
            return res.status(404).json({ message: "Category not found" });
        }
        res.json({ success: true, message: "Category deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting category", error: error.message });
    }
};

module.exports = { getCategories, createCategory, updateCategory, deleteCategory };