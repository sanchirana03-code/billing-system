const mongoose = require('mongoose');

const invoiceSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  invoiceNumber: {
    type: String,
    required: true,
    unique: true
  },
  customerName: {
    type: String,
    required: [true, 'Customer name is required']
  },
  items: [{
    name: String,
    qty: Number,
    price: Number,
    tax: Number
  }],
  subtotal: Number,
  totalTax: Number,
  totalAmount: Number,
  status: {
    type: String,
    enum: ['Paid', 'Pending', 'Overdue'],
    default: 'Pending'
  },
  dueDate: Date,
  // --- ML Specific Fields ---
  mlRiskScore: {
    type: Number,
    default: 0 // TensorFlow.js se update hoga (0-100)
  },
  predictionTag: {
    type: String,
    default: 'Stable'
  }
}, { timestamps: true });

module.exports = mongoose.model('Invoice', invoiceSchema);