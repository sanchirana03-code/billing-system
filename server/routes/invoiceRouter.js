const express = require('express');
const router = express.Router();
const { 
    createInvoice, 
    getInvoices,
    deleteInvoice
} = require('../controller/invoiceController');
const { protect } = require('../middleware/authMiddleware');

// Alag-alag define kiya gaya hai
router.get('/getInvoices', protect, getInvoices);
router.post('/createInvoice', protect, createInvoice);
router.delete('/deleteInvoice/:id', protect, deleteInvoice);

module.exports = router;