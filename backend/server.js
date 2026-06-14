
const express = require('express');
const mongoose = require('mongoose');
const dotEnv = require('dotenv');
dotEnv.config();

const dns = require('dns')
dns.setServers(['1.1.1.1', '8.8.8.8'])

const authRoutes = require('./routes/authRoutes')
const productRoutes = require('./routes/productRoutes')
const cartRoutes = require('./routes/cartRoutes')
const orderRoutes = require('./routes/orderRoutes')

const app = express();

app.use(express.json());

app.use('/api/auth', authRoutes)
app.use('/api/products', productRoutes)
app.use('/api/cart', cartRoutes)
app.use('/api/orders', orderRoutes)

mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("Connected to MongoDB");

    app.listen(3000, () => {
        console.log("Server running on port 3000")
    })
})
.catch((error) => {
    console.error("Error connecting to MongoDB:", error.message);
});

