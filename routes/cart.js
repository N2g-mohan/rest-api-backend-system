import express from "express";
import { 
    addToCart,
    getCart,
    removeItem,
    updateQuantity 
} from "../controllers/cartController.js";

const router = express.Router();

//add item
router.post('/add',addToCart);
//get cart
router.get('/:userId',getCart);
//remove item
router.delete('/remove',removeItem);
//update quantity
router.put('/update',updateQuantity);

export default router;