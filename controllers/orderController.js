const Order = require('../models/order');

const getOrders = async (req, res) => {
    try {
        const orders = await Order.find().sort({ _id: -1 });
        res.json({ success: true, count: orders.length, orders });
    } catch (error) {
        res.status(500).json({ message: "Error fetching orders", error: error.message });
    }
};

const createOrder = async (req, res) => {
    try {
        const { userName, userEmail, items, totalAmount, shippingAddress, paymentMethod } = req.body;
        const order = await Order.create({
            userName: userName || "Customer",
            userEmail: userEmail || "customer@example.com",
            items: items || [],
            totalAmount: Number(totalAmount) || 0,
            shippingAddress: shippingAddress || {},
            paymentMethod: paymentMethod || "COD",
            status: "Pending"
        });
        res.status(201).json({ success: true, message: "Order placed successfully", order });
    } catch (error) {
        res.status(500).json({ message: "Error creating order", error: error.message });
    }
};

const updateOrderStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        const order = await Order.findByIdAndUpdate(id, { status }, { new: true });
        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }
        res.json({ success: true, message: "Order status updated", order });
    } catch (error) {
        res.status(500).json({ message: "Error updating order status", error: error.message });
    }
};

const deleteOrder = async (req, res) => {
    try {
        const { id } = req.params;
        const order = await Order.findByIdAndDelete(id);
        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }
        res.json({ success: true, message: "Order deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting order", error: error.message });
    }
};

module.exports = { getOrders, createOrder, updateOrderStatus, deleteOrder };
