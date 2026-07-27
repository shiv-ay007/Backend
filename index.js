const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const dns = require('dns');

dotenv.config();

// Set public DNS fallback for MongoDB Atlas SRV record resolution
try {
  dns.setServers(['8.8.8.8', '1.1.1.1']);
} catch (err) {
  console.log("DNS setServers notice:", err.message);
}

const app = express();

app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 5000;
const mongoUri = process.env.Mongo_URI || process.env.MONGO_URI || "mongodb://localhost:27017/project-ecom";

mongoose
  .connect(mongoUri)
  .then(() => console.log("Database Connected Successfully"))
  .catch((error) => console.log("MongoDB Connection Error:", error));

app.get('/', (req, res) => {
  res.json({ message: "E-Commerce Backend API Server Running" });
});

const userRoute = require('./routes/userRoute');
app.use('/api/user', userRoute);

const categoryRoute = require('./routes/categoryRoute');
app.use('/api/category', categoryRoute);

const productRoute = require('./routes/productRoute');
app.use('/api/product', productRoute);

const orderRoute = require('./routes/orderRoute');
app.use('/api/order', orderRoute);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});