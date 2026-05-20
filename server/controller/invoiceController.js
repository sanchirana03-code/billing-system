const Invoice = require('../model/invoice');
const Customer = require('../model/Customer');
const Inventory = require("../model/Inventory")

const createInvoice = async (req, res) => {
    try {
        const { customerName, items, dueDate, status } = req.body;

        // 1. Basic Validation
        if (!customerName || !items || items.length === 0) {
            return res.status(400).json({ message: "Please provide customer name and items." });
        }

        // 2. Automated Calculations
        let subtotal = 0;
        let totalTax = 0;

        items.forEach(item => {
            const itemTotal = item.qty * item.price;
            subtotal += itemTotal;
            totalTax += (itemTotal * item.tax) / 100;
        });

        const totalAmount = subtotal + totalTax;
        const invoiceNumber = `INV-${Date.now().toString().slice(-6)}`;

        // 3. ML Placeholder Logic
        const mlRiskScore = Math.floor(Math.random() * 100); 
        const predictionTag = mlRiskScore > 70 ? 'High Risk' : mlRiskScore > 40 ? 'Medium' : 'Stable';

        // 4. Save Invoice to Database
        const invoice = new Invoice({
            user: req.user.id, 
            invoiceNumber,
            customerName,
            items,
            subtotal,
            totalTax,
            totalAmount,
            dueDate,
            mlRiskScore,
            predictionTag,
          status: status || 'Pending'
        });

        const savedInvoice = await invoice.save();

        // --- FIXED & OPTIMIZED STOCK LOGIC ---
        // 'for...of' loop use karein taaki await sahi se kaam kare
        for (const item of items) {
            await Inventory.findOneAndUpdate(
                { name: item.name, user: req.user.id },
                { 
                    $inc: { stock: -item.qty } // Stock minus ho raha hai
                },
                { new: true } // Updated data return karega
            );
        }

        // --- Update Customer Stats ---
        await Customer.findOneAndUpdate(
            { name: customerName, user: req.user.id }, 
            { 
                $inc: { 
                    totalInvoices: 1, 
                    totalAmount: totalAmount 
                } 
            }
        );

        res.status(201).json(savedInvoice);

    } catch (error) {
        console.error("Invoice Error:", error);
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all invoices for logged in user
// @route   GET /api/invoices
// @access  Private
const getInvoices = async (req, res) => {
    try {
        // Sirf wahi invoices dikhayenge jo logged-in user ki hain
        const invoices = await Invoice.find({ user: req.user.id }).sort({ createdAt: -1 });
        res.json(invoices);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete an invoice
// @route   DELETE /api/invoices/:id
// @access  Private
const deleteInvoice = async (req, res) => {
    try {
        // req.params.id check karein
        const invoice = await Invoice.findById(req.params.id);

        if (!invoice) {
            return res.status(404).json({ message: "Invoice not found in database" });
        }

        // Check karein ki user wahi hai jisne invoice banaya tha
        if (invoice.user.toString() !== req.user.id) {
            return res.status(401).json({ message: "User not authorized" });
        }

        await invoice.deleteOne();
        res.status(200).json({ message: "Invoice removed" });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

module.exports = {
    createInvoice,
    getInvoices,
    deleteInvoice
};