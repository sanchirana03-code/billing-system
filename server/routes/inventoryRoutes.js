const express = require('express');
const router = express.Router();
const { addProduct, getInventory, updateStock, deleteProduct } = require('../controller/inventoryController');
const { protect } = require('../middleware/authMiddleware');

router.post('/addProduct', protect, addProduct);
router.get('/getInventory', protect, getInventory);
router.put('/updateStock/:id', protect, updateStock);
router.delete('/deleteProduct/:id', protect, deleteProduct);

module.exports = router;
