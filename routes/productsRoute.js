import express from "express";
import { createProduct, deleteProduct, getProducts, updateProduct } from "../controllers/productController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

const router = express.Router();

//create product - admin only
router.post('/add', authMiddleware, adminMiddleware, createProduct);
//get all product - public
router.get('/', getProducts);
//update product - admin only
router.put('/update/:id', authMiddleware, adminMiddleware, updateProduct);
//delete product - admin only
router.delete('/delete/:id', authMiddleware, adminMiddleware, deleteProduct);

export default router;