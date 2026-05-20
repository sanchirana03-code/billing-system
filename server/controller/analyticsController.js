const Invoice = require('../model/invoice');
const ss = require('simple-statistics');

const getMLAnalytics = async (req, res) => {
    try {
        const invoices = await Invoice.find({ user: req.user.id });

        if (invoices.length < 5) {
            return res.status(200).json({ 
                insufficientData: true, 
                message: "Aapko prediction ke liye kam se kam 5 invoices chahiye." 
            });
        }

        // --- 1. Revenue Forecasting (Linear Regression) ---
        // Hum x (time) aur y (amount) ka use karke agle mahine ki prediction karenge
        const dataPoints = invoices.map((inv, index) => [index, inv.totalAmount]);
        const regressionModel = ss.linearRegression(dataPoints);
        const nextPrediction = ss.linearRegressionLine(regressionModel);
        
        // Agle invoice ka predicted amount
        const predictedRevenue = nextPrediction(invoices.length);

        // --- 2. Payment Risk Analysis ---
        const totalInvoices = invoices.length;
        const pendingInvoices = invoices.filter(inv => inv.status === 'Pending').length;
        const riskScore = (pendingInvoices / totalInvoices) * 100;

        // --- 3. Customer Loyalty Analysis ---
        const customerStats = invoices.reduce((acc, inv) => {
            acc[inv.customerName] = (acc[inv.customerName] || 0) + inv.totalAmount;
            return acc;
        }, {});

        res.status(200).json({
            forecast: {
                predictedNextAmount: predictedRevenue.toFixed(2),
                trend: regressionModel.m > 0 ? 'Upward' : 'Downward'
            },
            risk: {
                score: riskScore.toFixed(1),
                level: riskScore > 50 ? 'High' : riskScore > 20 ? 'Medium' : 'Stable'
            },
            topCustomers: Object.entries(customerStats)
                .sort((a, b) => b[1] - a[1])
                .slice(0, 5)
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getMLAnalytics };