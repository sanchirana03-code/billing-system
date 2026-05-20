import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, Plus, Download, CheckCircle2, Clock, 
  AlertCircle, Trash2, Loader2, FileText, FileDown 
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import API from '../api/axiosConfig';
import Layout from '../components/Layout';
import toast from 'react-hot-toast';

const Invoices = () => {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const fetchInvoices = async () => {
    try {
      setLoading(true);
      const response = await API.get('/getInvoices');
      setInvoices(response.data);
      // Optional: Agar aap chahte hain ki load hone par bhi message aaye
      // toast.success("Invoices loaded!"); 
    } catch (error) {
      console.error("Error fetching invoices:", error);
      // Toast error message
      toast.error(error.response?.data?.message || "Failed to fetch invoices");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInvoices();
  }, []);


  // --- DELETE HANDLER (FIXED URL) ---
const handleDelete = async (id) => {
  if (window.confirm("Are you sure you want to delete this invoice?")) {
    // Toast promise logic: Loading, Success aur Error teeno handle honge
    const deletePromise = API.delete(`/deleteInvoice/${id}`);

    toast.promise(deletePromise, {
      loading: 'Deleting invoice...',
      success: () => {
        setInvoices(prev => prev.filter(inv => inv._id !== id));
        return "Invoice Deleted Successfully! 🗑️";
      },
      error: (err) => err.response?.data?.message || "Failed to delete invoice",
    });
  }
};


  // --- PDF GENERATOR LOGIC ---
const downloadPDF = (inv) => {
  try {
    const doc = new jsPDF();
    
    // Header
    doc.setFontSize(20);
    doc.text("INVOICE", 105, 20, { align: 'center' });
    
    // Invoice Details
    doc.setFontSize(10);
    doc.text(`Invoice No: ${inv.invoiceNumber}`, 14, 40);
    doc.text(`Customer: ${inv.customerName}`, 14, 45);
    doc.text(`Date: ${new Date(inv.createdAt).toLocaleDateString()}`, 14, 50);

    const tableColumn = ["Item", "Quantity", "Price", "Tax", "Total"];
    const tableRows = inv.items.map(item => [
      item.name,
      item.qty,
      `INR ${item.price}`,
      `${item.tax}%`,
      `INR ${(item.qty * item.price * (1 + item.tax / 100)).toFixed(2)}`
    ]);

    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 60,
      theme: 'grid',
      headStyles: { fillColor: [14, 165, 233] },
      styles: { fontSize: 9 }
    });

    const finalY = doc.lastAutoTable.finalY + 10;
    doc.text(`Total Amount: INR ${inv.totalAmount.toLocaleString()}`, 14, finalY);

    // Save File
    doc.save(`${inv.invoiceNumber}.pdf`);
    
    // Success Toast
    toast.success("PDF Downloaded Successfully! 📄");
    
  } catch (error) {
    console.error("PDF Error:", error);
    // Error Toast
    toast.error("Failed to generate PDF");
  }
};


  const filteredInvoices = invoices.filter(inv => {
    const matchesFilter = filter === 'All' || inv.status === filter;
    const matchesSearch = inv.customerName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          inv.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Paid': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      case 'Pending': return 'bg-amber-50 text-amber-600 border-amber-100';
      case 'Overdue': return 'bg-rose-50 text-rose-600 border-rose-100';
      default: return 'bg-slate-50 text-slate-600';
    }
  };

  return (
    <Layout>
      <div className="p-4 md:p-6 lg:p-8">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div>
            <h1 className="text-2xl md:text-4xl font-black text-slate-900 tracking-tight">Invoices</h1>
            <p className="text-slate-500 text-sm md:text-base font-medium">Manage your billing and predictions.</p>
          </div>
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/create-invoice')}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-sky-600 text-white px-6 py-3 rounded-2xl font-bold shadow-lg shadow-sky-600/20"
          >
            <Plus className="h-5 w-5" /> New Invoice
          </motion.button>
        </div>

        {/* Filters & Search - Responsive Flex */}
        <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-xl mb-8 flex flex-col xl:flex-row justify-between items-center gap-4">
          <div className="flex bg-slate-50 p-1 rounded-xl w-full xl:w-auto overflow-x-auto no-scrollbar">
            {['All', 'Paid', 'Pending', 'Overdue'].map((tab) => (
              <button 
                key={tab}
                onClick={() => setFilter(tab)}
                className={`flex-1 sm:flex-none px-4 py-2 rounded-lg font-bold text-xs md:text-sm transition-all whitespace-nowrap ${filter === tab ? 'bg-white text-sky-600 shadow-sm border border-slate-100' : 'text-slate-500'}`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="relative w-full xl:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search invoices..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-sky-50 outline-none font-medium text-sm"
            />
          </div>
        </div>

        {/* Data Container - Scrollable on Mobile */}
        <div className="bg-white rounded-[2rem] border border-slate-100 shadow-2xl overflow-hidden">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 className="h-10 w-10 text-sky-500 animate-spin mb-4" />
              <p className="text-slate-400 font-bold tracking-widest text-xs uppercase">Loading Database</p>
            </div>
          ) : (
            <div className="overflow-x-auto overflow-y-hidden">
              <table className="w-full text-left min-w-[800px]">
                <thead className="bg-slate-50/50">
                  <tr className="border-b border-slate-100">
                    <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">ID</th>
                    <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Customer</th>
                    <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Amount</th>
                    <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Risk</th>
                    <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                    <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  <AnimatePresence>
                    {filteredInvoices.map((inv) => (
                      <motion.tr 
                        key={inv._id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, x: -10 }}
                        className="hover:bg-slate-50/50 transition-colors group"
                      >
                        <td className="px-6 py-5 font-bold text-slate-900 text-sm">{inv.invoiceNumber}</td>
                        <td className="px-6 py-5">
                          <div className="font-bold text-slate-700 text-sm">{inv.customerName}</div>
                          <div className="text-[10px] text-slate-400 uppercase font-black tracking-tighter">
                            {new Date(inv.createdAt).toLocaleDateString()}
                          </div>
                        </td>
                        <td className="px-6 py-5 font-black text-slate-900 text-sm">₹{inv.totalAmount.toLocaleString()}</td>
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-2">
                             <div className={`h-1.5 w-1.5 rounded-full ${inv.mlRiskScore > 70 ? 'bg-rose-500' : 'bg-emerald-500'}`} />
                             <span className="text-[10px] font-black text-slate-500">{inv.mlRiskScore}%</span>
                          </div>
                        </td>
                        <td className="px-6 py-5">
                          <span className={`px-3 py-1 rounded-lg text-[10px] font-black border ${getStatusStyle(inv.status)}`}>
                            {inv.status}
                          </span>
                        </td>
                        <td className="px-6 py-5">
                          <div className="flex justify-end gap-1">
                            <button 
                              onClick={() => downloadPDF(inv)}
                              className="p-2 text-slate-400 hover:text-sky-600 hover:bg-sky-50 rounded-lg transition-all"
                              title="Download PDF"
                            >
                              <FileDown className="h-5 w-5" />
                            </button>
                            <button 
                              onClick={() => handleDelete(inv._id)}
                              className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                              title="Delete"
                            >
                              <Trash2 className="h-5 w-5" />
                            </button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Invoices;