const Customer = require('../model/Customer');

// 1. Create Customer
const addCustomer = async (req, res) => {
    try {
        const { name, email, phone, address } = req.body;

        if (!name || !email || !phone) {
            return res.status(400).json({ message: "Please fill all required fields" });
        }

        const customer = new Customer({
            user: req.user.id,
            name,
            email,
            phone,
            address
        });

        const savedCustomer = await customer.save();
        res.status(201).json(savedCustomer);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 2. Get All Customers (Logged in user ke liye)
const getCustomers = async (req, res) => {
    try {
        const customers = await Customer.find({ user: req.user.id }).sort({ createdAt: -1 });
        res.status(200).json(customers);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 3. Delete Customer
const deleteCustomer = async (req, res) => {
    try {
        const customer = await Customer.findById(req.params.id);

        if (!customer) {
            return res.status(404).json({ message: "Customer not found" });
        }

        // Security check
        if (customer.user.toString() !== req.user.id) {
            return res.status(401).json({ message: "Not authorized" });
        }

        await Customer.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Customer deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { addCustomer, getCustomers, deleteCustomer };