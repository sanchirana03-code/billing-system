const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const dotenv = require('dotenv');
const authRoutes = require('./routes/authRoutes');
const invoiceRoutes = require("./routes/invoiceRouter");
const customerRoutes = require('./routes/customerRoute');
const analyticsRoutes = require('./routes/analyticsRoutes');
const inventoryRoutes = require('./routes/inventoryRoutes')

// Load environment variables
dotenv.config();

const app = express();

// --- 1. Middlewares ---
app.use(express.json()); 
app.use(cors()); 
app.use(helmet());


// --- 2. Database Connection ---
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
    });
    console.log('✅ MongoDB Connected Successfully');
  } catch (error) {
    console.error('MongoDB Connection Failed:', error.message);
    process.exit(1); // Stop server if DB fails
  }
};

connectDB();

// --- 3. Placeholder Routes ---

app.get('/', (req, res) => {
  res.send('AI BillPro Backend API is running...');
});

// Import Routes (Example placeholders)
// app.use('/api/auth', require('./routes/authRoutes'));
// app.use('/api/invoices', require('./routes/invoiceRoutes'));
// app.use('/api/customers', require('./routes/customerRoutes'));

// --- 4. Global Error Handler ---
app.use((err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode).json({
    message: err.message,
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
});

app.use('/api/auth', authRoutes);
app.use('/api', invoiceRoutes);
app.use('/api', customerRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api', inventoryRoutes)



// --- 5. Start Server ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(` Server running on port ${PORT}`);
});