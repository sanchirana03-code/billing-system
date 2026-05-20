const express = require('express');
const router = express.Router();
const { addCustomer, getCustomers, deleteCustomer } = require("../controller/customerController");
const { protect } = require('../middleware/authMiddleware');

router.post('/addCustomer', protect, addCustomer);
router.get('/getCustomers', protect, getCustomers);
router.delete('/deleteCustomer/:id', protect, deleteCustomer);

module.exports = router;