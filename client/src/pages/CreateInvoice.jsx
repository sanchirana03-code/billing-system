import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, Trash2, Save, FileText, User, ChevronDown,
  Calendar, PackagePlus, BrainCircuit, Loader2, ArrowLeft,
  Package
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import Layout from '../components/Layout';
import API from '../api/axiosConfig';

const CreateInvoice = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [customers, setCustomers] = useState([]);
  const [inventory, setInventory] = useState([]); // --- NAYA: Inventory state ---
  
  const [items, setItems] = useState([
    { name: '', qty: 1, price: 0, tax: 18 }
  ]);
  const [formData, setFormData] = useState({
    customerName: '',
    dueDate: '',
    status: 'Pending'
  });

  const [totals, setTotals] = useState({ subtotal: 0, tax: 0, final: 0 });

  // --- API Fetch: Customers & Inventory ---
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [custRes, invRes] = await Promise.all([
          API.get('/getCustomers'),
          API.get('/getInventory')
        ]);
        setCustomers(custRes.data);
        setInventory(invRes.data);
      } catch (err) {
        console.error("Error fetching data", err);
      }
    };
    fetchData();
  }, []);

  // Realtime Calculations
  useEffect(() => {
    let sub = 0;
    let tx = 0;
    items.forEach(item => {
      const itemTotal = item.qty * item.price;
      sub += itemTotal;
      tx += (itemTotal * item.tax) / 100;
    });
    setTotals({ subtotal: sub, tax: tx, final: sub + tx });
  }, [items]);

  // --- Handlers ---
  const addItem = () => {
    setItems([...items, { name: '', qty: 1, price: 0, tax: 18 }]);
  };

  const removeItem = (index) => {
    if (items.length > 1) {
      setItems(items.filter((_, i) => i !== index));
    }
  };

  const handleItemChange = (index, field, value) => {
    const newItems = [...items];
    newItems[index][field] = value;
    setItems(newItems);
  };

  // --- NAYA LOGIC: Product Select hone par price auto-fill ---
  const handleProductSelect = (index, productName) => {
    const selectedProduct = inventory.find(p => p.name === productName);
    const newItems = [...items];
    
    if (selectedProduct) {
      newItems[index].name = selectedProduct.name;
      newItems[index].price = selectedProduct.price; // Auto-fill price
      toast.success(`${selectedProduct.name} selected`);
    } else {
      newItems[index].name = productName; // Manual entry case
    }
    
    setItems(newItems);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.customerName) return toast.error("Please select a customer");

    setLoading(true);
    const loadingToast = toast.loading("Saving invoice & updating stock...");
    
    try {
      const payload = { ...formData, items };
      await API.post('/createInvoice', payload);
      
      toast.success("Invoice Created & Stock Updated! 🚀", { id: loadingToast });
      navigate('/invoice');
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong", { id: loadingToast });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-5xl mx-auto px-4 pb-20">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-500 font-bold hover:text-slate-900">
            <ArrowLeft className="h-5 w-5" /> Back
          </button>
          <h1 className="text-3xl font-black text-slate-900 flex items-center gap-3">
            <div className="bg-sky-600 p-2 rounded-xl shadow-lg"><FileText className="text-white h-6 w-6" /></div>
            New Digital Invoice
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Customer & Date */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 bg-white p-5 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50">
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Select Customer</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 z-10" />
                <select 
                  required
                  className="w-full pl-12 pr-10 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-sky-50 focus:border-sky-400 transition-all font-bold text-sm appearance-none cursor-pointer"
                  value={formData.customerName}
                  onChange={(e) => setFormData({...formData, customerName: e.target.value})}
                >
                  <option value="">Choose a customer...</option>
                  {customers.map((cus) => (
                    <option key={cus._id} value={cus.name}>{cus.name} ({cus.phone})</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 pointer-events-none" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Due Date</label>
              <input 
                required type="date" 
                className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-sky-50 transition-all font-bold text-sm"
                value={formData.dueDate}
                onChange={(e) => setFormData({...formData, dueDate: e.target.value})}
              />

              
            </div>
             <div className="space-y-2">
      <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Initial Status</label>
      <div className="relative">
        <div className={`absolute left-4 top-1/2 -translate-y-1/2 h-2 w-2 rounded-full z-10 ${formData.status === 'Paid' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
        <select 
          className="w-full pl-10 pr-10 py-3 md:py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-sky-50 focus:border-sky-400 transition-all font-bold text-sm appearance-none cursor-pointer"
          value={formData.status}
          onChange={(e) => setFormData({...formData, status: e.target.value})}
        >
          <option value="Pending">Pending</option>
          <option value="Paid">Paid</option>
        </select>
        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
      </div>
    </div>
          </div>
         


          {/* Items Section */}
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
                <PackagePlus className="text-sky-500 h-6 w-6" /> Invoice Items
              </h3>
              <button type="button" onClick={addItem} className="flex items-center gap-2 bg-sky-50 text-sky-600 px-5 py-2.5 rounded-xl font-bold hover:bg-sky-600 hover:text-white transition-all shadow-sm">
                <Plus className="h-4 w-4" /> Add Item
              </button>
            </div>

            <div className="space-y-4">
              <AnimatePresence>
                {items.map((item, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, x: 20 }}
                    className="grid grid-cols-12 gap-4 items-end bg-slate-50/50 p-6 rounded-[2rem] border border-slate-100 relative group"
                  >
                    {/* Item Name Dropdown (Inventory Link) */}
                   <div className="col-span-12 md:col-span-5 space-y-1.5">
  <label className="text-[10px] font-black text-slate-400 uppercase">Item Description</label>
  <div className="relative group">
    {/* Icon */}
    <Package className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-sky-500 transition-colors z-10" />
    
    {/* Input with Datalist */}
    <input
      list={`inventory-list-${index}`} // Unique list ID for each row
      type="text"
      placeholder="Select or Type Product..."
      className="w-full pl-10 pr-10 py-3 bg-white border border-slate-200 rounded-xl outline-none focus:ring-4 focus:ring-sky-50 focus:border-sky-400 transition-all text-sm font-bold shadow-sm"
      value={item.name}
      onChange={(e) => handleProductSelect(index, e.target.value)}
      required
    />

    {/* Custom Dropdown Arrow (Purely for Visual look) */}
    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />

    {/* The Datalist Logic */}
    <datalist id={`inventory-list-${index}`}>
      {inventory.map((prod) => (
        <option key={prod._id} value={prod.name}>
          ₹{prod.price.toLocaleString()} — Available: {prod.stock}
        </option>
      ))}
    </datalist>
  </div>
</div>

                    <div className="col-span-4 md:col-span-2 space-y-1.5">
                      <label className="text-[10px] font-black text-slate-400 uppercase">Qty</label>
                      <input 
                        type="number" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl outline-none text-sm font-bold"
                        value={item.qty} onChange={(e) => handleItemChange(index, 'qty', Number(e.target.value))} required
                      />
                    </div>

                    <div className="col-span-4 md:col-span-2 space-y-1.5">
                      <label className="text-[10px] font-black text-slate-400 uppercase">Price (₹)</label>
                      <input 
                        type="number" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl outline-none text-sm font-bold"
                        value={item.price} onChange={(e) => handleItemChange(index, 'price', Number(e.target.value))} required
                      />
                    </div>

                    <div className="col-span-3 md:col-span-2 space-y-1.5">
                      <label className="text-[10px] font-black text-slate-400 uppercase">Tax (%)</label>
                      <input 
                        type="number" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl outline-none text-sm font-bold"
                        value={item.tax} onChange={(e) => handleItemChange(index, 'tax', Number(e.target.value))}
                      />
                    </div>

                    <div className="col-span-1 flex justify-center">
                      <button type="button" onClick={() => removeItem(index)} className="p-3 text-rose-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all">
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Summary & Submit */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 bg-slate-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-2xl">
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                  <BrainCircuit className="text-sky-400 h-6 w-6" />
                  <span className="text-xs font-black uppercase tracking-widest">Stock Sync Active</span>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed italic">
                  "Saving this invoice will automatically deduct quantities from your warehouse inventory."
                </p>
              </div>
              <BrainCircuit className="absolute -right-10 -bottom-10 h-40 w-40 opacity-10" />
            </div>

            <div className="lg:col-span-5 bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl space-y-4">
              <div className="flex justify-between text-slate-500 font-bold text-sm">
                <span>Subtotal</span>
                <span>₹{totals.subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-500 font-bold text-sm">
                <span>Tax (GST)</span>
                <span>₹{totals.tax.toLocaleString()}</span>
              </div>
              <div className="h-px bg-slate-100 my-2" />
              <div className="flex justify-between text-2xl font-black text-slate-900">
                <span>Total</span>
                <span className="text-sky-600">₹{totals.final.toLocaleString()}</span>
              </div>

              <button 
                type="submit" disabled={loading}
                className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black shadow-xl flex items-center justify-center gap-3 mt-4 hover:bg-sky-600 transition-all active:scale-95 disabled:opacity-50"
              >
                {loading ? <Loader2 className="animate-spin" /> : <Save className="h-5 w-5 text-sky-400" />}
                {loading ? "Generating..." : "Finalize Invoice"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </Layout>
  );
};

export default CreateInvoice;