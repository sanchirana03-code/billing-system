const mongoose = require('mongoose');

const inventorySchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    name: {
        type: String,
        required: true,
        trim: true
    },
    sku: {
        type: String,
        required: true,
        unique: true, // Har product ka unique SKU hona chahiye
        trim: true
    },
    category: {
        type: String,
        default: 'General'
    },
    stock: {
        type: Number,
        required: true,
        default: 0
    },
    price: {
        type: Number,
        required: true
    },
    status: {
        type: String,
        enum: ['In Stock', 'Low Stock', 'Out of Stock'],
        default: 'In Stock'
      }
}, { timestamps: true });

// Pre-save hook: Stock ke basis par status automatically update hoga
inventorySchema.pre('save', function(next) {
    if (this.stock <= 0) {
        this.status = 'Out of Stock';
    } else if (this.stock < 10) {
        this.status = 'Low Stock';
    } else {
        this.status = 'In Stock';
    }
   if (typeof next === 'function') {
        next();
    }
});

module.exports = mongoose.model('Inventory', inventorySchema);