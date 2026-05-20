const Inventory = require('../model/Inventory');

// 1. Add/Register New Product
const addProduct = async (req, res) => {
    try {
        const { name, sku, category, stock, price } = req.body;

      const productExists = await Inventory.findOne({ sku });
if (productExists) {
    return res.status(400).json({ message: "SKU already exists" }); // 400 bhejien, 500 nahi
}

        const product = new Inventory({
            user: req.user.id,
            name, sku, category, stock, price
        });

        const savedProduct = await product.save();
        res.status(201).json(savedProduct);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// 2. Get All Inventory Items
const getInventory = async (req, res) => {
    try {
        const items = await Inventory.find({ user: req.user.id }).sort({ createdAt: -1 });
        res.status(200).json(items);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// 3. Update Stock
const updateStock = async (req, res) => {
    try {
        const { stock } = req.body;
        const product = await Inventory.findById(req.params.id);

        if (!product) return res.status(404).json({ message: "Product not found" });

        product.stock = stock;
        await product.save(); 
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

//delete api...
// --- DELETE: Remove Product ---
const deleteProduct = async (req, res) => {
    try {
       
        const product = await Inventory.findOne({ _id: req.params.id, user: req.user.id });

        if (!product) {
            return res.status(404).json({ message: "Product not found or unauthorized" });
        }

        await Inventory.findByIdAndDelete(req.params.id);

        res.status(200).json({ message: "Product removed successfully" });
    } catch (error) {
        console.error("Delete Error:", error);
        res.status(500).json({ message: "Server error during deletion" });
    }
};



module.exports = { addProduct, getInventory, updateStock, deleteProduct };