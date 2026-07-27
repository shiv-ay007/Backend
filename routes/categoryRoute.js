const express = require('express');
const categoryRouter = express.Router();

const upload = require('../middleware/upload');
const auth = require('../middleware/auth');
const { getCategories, createCategory, updateCategory, deleteCategory } = require('../controllers/categoryControler');

categoryRouter.get('/all-categories', getCategories);
categoryRouter.get('/all-category', getCategories);
categoryRouter.get('/get-all', getCategories);
categoryRouter.post('/create-category', auth, upload.single('image'), createCategory);
categoryRouter.put('/update-category/:id', auth, upload.single('image'), updateCategory);
categoryRouter.delete('/delete-category/:id', auth, deleteCategory);

module.exports = categoryRouter;