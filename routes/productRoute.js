const express = require('express');
const productRouter = express.Router();

const upload = require('../middleware/upload');
const auth = require('../middleware/auth');
const { getProducts, createProduct, updateProduct, deleteProduct } = require('../controllers/productController');

productRouter.get('/all-products', getProducts);
productRouter.get('/all-product', getProducts);
productRouter.get('/get-all', getProducts);
productRouter.post('/create-product', auth, upload.single('image'), createProduct);
productRouter.put('/update-product/:id', auth, upload.single('image'), updateProduct);
productRouter.delete('/delete-product/:id', auth, deleteProduct);

module.exports = productRouter;
