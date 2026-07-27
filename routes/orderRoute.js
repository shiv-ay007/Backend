const express = require('express');
const orderRouter = express.Router();

const auth = require('../middleware/auth');
const { getOrders, createOrder, updateOrderStatus, deleteOrder } = require('../controllers/orderController');

orderRouter.get('/all-orders', getOrders);
orderRouter.post('/create-order', createOrder);
orderRouter.put('/update-status/:id', auth, updateOrderStatus);
orderRouter.delete('/delete-order/:id', auth, deleteOrder);

module.exports = orderRouter;
