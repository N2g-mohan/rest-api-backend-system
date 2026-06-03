import express from 'express';
import {
    addAddress,
    getAddresses,
    updateAddress,
    deleteAddress
} from '../controllers/addressController.js';

const router = express.Router();
 
router.post('/add', addAddress);
router.get('/:userId', getAddresses);
router.put('/:userId', updateAddress);
router.delete('/:userId', deleteAddress);

export default router;