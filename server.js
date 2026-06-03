import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js"
import productRoutes from "./routes/productsRoute.js"
import cartRoutes from "./routes/cart.js"
import addressRoutes from "./routes/address.js"
import orderRoutes from "./routes/order.js"


dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

connectDB();

app.use(cors());
app.use(express.json());

//routes for signup
app.use('/api/auth',authRoutes);

//routes for products
app.use('/api/products',productRoutes);

// routes for cart
app.use('/api/cart',cartRoutes);

// routes for address
app.use('/api/address',addressRoutes);

//routes for order
app.use('/api/order',orderRoutes);

app.get('/',(req,res) => {
    res.send("Api is running...");
});

app.listen(PORT,(req,res)=>{
    console.log(`Server is running on port http://localhost:${PORT}`);
});
