const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        default: ""
    },
    price: {
        type: Number,
        required: true,
        default: 0
    },
    category: {
        type: String,
        default: "General"
    },
    stock: {
        type: Number,
        default: 10
    },
    image: {
        type: String,
        default: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    publicId: {
        type: String,
        default: ""
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Product', productSchema);
