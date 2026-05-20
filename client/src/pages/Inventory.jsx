import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Package, Plus, Search, Filter, AlertTriangle, 
  Archive, RefreshCw, Zap, X, Trash2, Edit3, 
  Loader2, BarChart3, BrainCircuit, ChevronDown, Check 
} from 'lucide-react';
import toast from 'react-hot-toast';
import API from '../api/axiosConfig';
import Layout from '../components/Layout';

const Inventory = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);
  const [filterStatus, setFilterStatus] = useState('All'); 
  const [sortBy, setSortBy] = useState('Newest'); 
  const dropdownRef = useRef(null);
  
  const [newProduct, setNewProduct] = useState({
    name: '', sku: '', stock: '', price: '', category: 'General'
  });

  const fetchInventory = async () => {
    try {
      setLoading(true);
      const res = await API.get('/getInventory');
      setProducts(res.data);
    } catch (err) {
      toast.error("Failed to sync warehouse data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchInventory(); }, []);

  // --- LOGIC: Optimize Button (Filter only Low Stock) ---
  const handleOptimize = () => {
    if (lowStockCount > 0) {
      setFilterStatus('Low Stock');
      setSortBy('Stock: Low to High');
      toast.success("AI: Prioritizing low stock assets for reorder", {
        icon: '🤖',
        style: { borderRadius: '15px', background: '#0f172a', color: '#fff' }
      });
    } else {
      toast("All assets are at optimal levels", { icon: '✅' });
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const loadingToast = toast.loading("Registering asset...");
    try {
      const res = await API.post('/addProduct', newProduct);
      setProducts([res.data, ...products]);
      toast.success("Product Added Successfully!", { id: loadingToast });
      setShowModal(false);
      setNewProduct({ name: '', sku: '', stock: '', price: '', category: 'General' });
    } catch (err) {
      toast.error(err.response?.data?.message || "Entry failed", { id: loadingToast });
    } finally { setIsSubmitting(false); }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure?")) {
      const delToast = toast.loading("Removing item...");
      try {
        await API.delete(`/deleteProduct/${id}`);
        setProducts(products.filter(p => p._id !== id));
        toast.success("Item Purged", { id: delToast });
      } catch (err) { toast.error("Deletion failed", { id: delToast }); }
    }
  };

  const handleQuickUpdate = async (id, currentStock) => {
    const newStock = prompt("Enter new stock level:", currentStock);
    if (newStock === null || newStock === "") return;
    try {
      const res = await API.put(`/updateStock/${id}`, { stock: Number(newStock) });
      setProducts(products.map(p => p._id === id ? res.data : p));
      toast.success("Stock Synchronized");
    } catch (err) { toast.error("Update failed"); }
  };

  const totalValue = products.reduce((acc, p) => acc + (p.price * p.stock), 0);
  const lowStockCount = products.filter(p => p.stock < 10 && p.stock > 0).length;
  const outOfStockCount = products.filter(p => p.stock === 0).length;

  const filteredProducts = products
    .filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            p.sku.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = filterStatus === 'All' || p.status === filterStatus;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      if (sortBy === 'Price: High to Low') return b.price - a.price;
      if (sortBy === 'Price: Low to High') return a.price - b.price;
      if (sortBy === 'Stock: Low to High') return a.stock - b.stock;
      return new Date(b.createdAt) - new Date(a.createdAt);
    });

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setShowFilterDropdown(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <Layout>
      <div className="max-w-7xl mx-auto pb-20">
        
        {/* Responsive Header */}
        <div className="flex flex-col xl:flex-row justify-evenly items-start mb-10 ">
          <div className="w-full">
            <h4 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight flex items-center gap-4">
              <Package className="text-sky-600 h-8 w-8 md:h-12 md:w-10" /> Warehouse
            </h4>
            <p className="text-slate-500 mt-2 text-sm md:text-small font-medium tracking-tight">AI-Driven Stock Intelligence & Asset Monitoring</p>
          </div>
          <div className="flex flex-row w-full xl:w-auto gap-3">
            <button onClick={fetchInventory} className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-white border border-slate-200 px-4 md:px-6 py-3 md:py-4 rounded-2xl font-bold text-slate-600 hover:bg-slate-50 transition-all shadow-sm text-sm">
              <RefreshCw className={`h-4 w-4 md:h-5 md:w-5 ${loading ? 'animate-spin' : ''}`} /> <span className="hidden sm:inline">Sync</span>
            </button>
            <motion.button 
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              onClick={() => setShowModal(true)}
              className="flex-[2] md:flex-none flex items-center justify-center gap-1 bg-slate-900 text-white px-6 md:px-5 py-3 md:py-4 rounded-2xl font-black shadow-xl transition-all hover:bg-sky-600 text-sm"
            >
              <Plus className="h-4 w-4 md:h-5 md:w-5" /> Add Asset
            </motion.button>
          </div>
        </div>

        {/* Dynamic Stats Grid - Responsive columns */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-10">
          {[
            { label: 'Registered SKU', value: products.length, icon: Archive, color: 'text-sky-600', bg: 'bg-sky-50' },
            { label: 'Low Stock Alerts', value: lowStockCount, icon: AlertTriangle, color: 'text-amber-600', bg: 'bg-amber-50' },
            { label: 'Critical / Out', value: outOfStockCount, icon: Zap, color: 'text-rose-600', bg: 'bg-rose-50' },
            { label: 'Inventory Value', value: `₹${(totalValue / 100000).toFixed(1)}L`, icon: BarChart3, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          ].map((stat, i) => (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} key={i} className="bg-white p-5 md:p-7 rounded-[1.5rem] md:rounded-[2rem] border border-slate-100 shadow-lg group hover:border-sky-200 transition-all">
              <div className={`p-3 md:p-4 w-fit rounded-xl md:rounded-2xl ${stat.bg} ${stat.color} mb-4 group-hover:scale-110 transition-transform`}><stat.icon className="h-5 w-5 md:h-6 md:w-6" /></div>
              <p className="text-slate-400 font-black text-[9px] md:text-[10px] uppercase tracking-[0.2em]">{stat.label}</p>
              <p className="text-2xl md:text-3xl font-black text-slate-900 mt-1">{stat.value}</p>
            </motion.div>
          ))}
        </div>

        {/* AI Velocity Card - Responsive flex */}
        {lowStockCount > 0 && (
          <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="bg-slate-900 p-6 md:p-10 rounded-[2rem] md:rounded-[2.5rem] text-white mb-10 relative overflow-hidden shadow-2xl border border-slate-800">
            <div className="relative z-10 flex flex-col xl:flex-row justify-between items-center gap-8 text-center xl:text-left">
              <div className="space-y-3">
                <div className="flex items-center justify-center xl:justify-start gap-2 text-sky-400 font-black text-[10px] md:text-xs tracking-[0.3em] uppercase">
                  <BrainCircuit className="h-5 w-5 animate-pulse" /> Reorder Intelligence
                </div>
                <h2 className="text-2xl md:text-3xl font-black">Velocity Warning: Low Stock Detected</h2>
                <p className="text-slate-400 max-w-xl text-base md:text-lg font-medium leading-relaxed">
                  Top selling assets are depleting. <span className="text-sky-400 font-black underline underline-offset-4">{lowStockCount} items</span> require immediate restock.
                </p>
              </div>
              <button 
                onClick={handleOptimize}
                className="w-full xl:w-auto bg-white text-slate-900 px-8 md:px-12 py-3 md:py-4 rounded-xl md:rounded-2xl font-black hover:bg-sky-400 hover:text-white transition-all shadow-xl active:scale-95 text-sm"
              >
                Optimize Inventory
              </button>
            </div>
            <BrainCircuit className="absolute right-[-5%] top-[-20%] h-64 w-64 md:h-96 md:w-96 text-white opacity-5 pointer-events-none" />
          </motion.div>
        )}

        {/* Control Center Table */}
        <div className="bg-white rounded-[1.5rem] md:rounded-[2.5rem] border border-slate-100 shadow-2xl overflow-visible relative">
          <div className="p-4 md:p-8 border-b border-slate-50 flex flex-col lg:flex-row justify-between gap-4 bg-slate-50/30">
            <div className="relative flex-1 group">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-sky-500 transition-colors" />
              <input 
                type="text" placeholder="Filter by Name, SKU..." 
                className="w-full pl-14 pr-6 py-3 md:py-4 bg-white border border-slate-200 rounded-xl md:rounded-2xl focus:ring-4 focus:ring-sky-50 focus:border-sky-400 outline-none transition-all font-bold text-slate-700 shadow-sm text-sm"
                value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="relative" ref={dropdownRef}>
              <button 
                onClick={() => setShowFilterDropdown(!showFilterDropdown)}
                className={`w-full lg:w-auto flex items-center justify-center gap-3 px-6 md:px-8 py-3 md:py-4 border rounded-xl md:rounded-2xl font-black transition-all shadow-sm text-sm ${
                  filterStatus !== 'All' || sortBy !== 'Newest' ? 'bg-sky-600 text-white border-sky-600' : 'bg-white text-slate-600 border-slate-200'
                }`}
              >
                <Filter className="h-4 w-4 md:h-5 md:w-5" /> 
                <span className="truncate">{filterStatus === 'All' ? 'Advanced Filter' : filterStatus}</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${showFilterDropdown ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {showFilterDropdown && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 top-full mt-3 w-64 md:w-72 bg-white border border-slate-100 rounded-2xl md:rounded-3xl shadow-2xl z-[100] p-2 backdrop-blur-xl origin-top-right"
                  >
                    <div className="p-3 md:p-4 border-b border-slate-50">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Availability</p>
                      {['All', 'In Stock', 'Low Stock', 'Out of Stock'].map(s => (
                        <button key={s} onClick={() => {setFilterStatus(s); setShowFilterDropdown(false);}} className="w-full flex justify-between px-3 py-2 md:py-2.5 hover:bg-slate-50 rounded-xl text-xs md:text-sm font-bold text-slate-700">
                          {s} {filterStatus === s && <Check className="h-4 w-4 text-sky-500" />}
                        </button>
                      ))}
                    </div>
                    <div className="p-3 md:p-4">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Sorting</p>
                      {['Newest', 'Price: High to Low', 'Price: Low to High', 'Stock: Low to High'].map(s => (
                        <button key={s} onClick={() => {setSortBy(s); setShowFilterDropdown(false);}} className="w-full flex justify-between px-3 py-2 md:py-2.5 hover:bg-slate-50 rounded-xl text-xs md:text-sm font-bold text-slate-700">
                          {s} {sortBy === s && <Check className="h-4 w-4 text-sky-500" />}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[800px]">
              <thead className="bg-slate-50/80">
                <tr>
                  <th className="px-6 md:px-10 py-4 md:py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Asset Details</th>
                  <th className="px-6 md:px-10 py-4 md:py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Velocity</th>
                  <th className="px-6 md:px-10 py-4 md:py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Unit Price</th>
                  <th className="px-6 md:px-10 py-4 md:py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Market Status</th>
                  <th className="px-6 md:px-10 py-4 md:py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {loading ? (
                  <tr><td colSpan="5" className="py-20 text-center"><Loader2 className="h-10 w-10 text-sky-500 animate-spin mx-auto mb-4" /><p className="font-bold text-slate-400 uppercase">Syncing...</p></td></tr>
                ) : filteredProducts.map((p) => (
                  <motion.tr layout key={p._id} className="hover:bg-slate-50/80 transition-all group">
                    <td className="px-6 md:px-10 py-5 md:py-7">
                      <div className="flex items-center gap-4">
                        <div className="h-10 w-10 md:h-12 md:w-12 rounded-xl md:rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 font-black group-hover:bg-sky-100 group-hover:text-sky-600 transition-colors text-sm md:text-base">
                          {p.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-black text-slate-900 text-sm md:text-lg leading-none mb-1">{p.name}</p>
                          <p className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase italic">SKU: {p.sku}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 md:px-10 py-5 md:py-7 text-center">
                      <div className="flex flex-col items-center gap-2">
                        <div className="w-24 md:w-32 bg-slate-100 h-2 md:h-2.5 rounded-full overflow-hidden shadow-inner">
                          <motion.div 
                            initial={{ width: 0 }} animate={{ width: `${Math.min((p.stock / 100) * 100, 100)}%` }}
                            className={`h-full rounded-full ${p.stock < 10 ? 'bg-rose-500' : 'bg-emerald-500'}`} 
                          />
                        </div>
                        <span className="font-black text-slate-900 text-[9px] md:text-[10px] uppercase">{p.stock} Units</span>
                      </div>
                    </td>
                    <td className="px-6 md:px-10 py-5 md:py-7 text-center font-black text-slate-900 text-sm md:text-base">
                      ₹{p.price.toLocaleString()}
                    </td>
                    <td className="px-6 md:px-10 py-5 md:py-7">
                      <span className={`px-3 md:px-5 py-1.5 md:py-2 rounded-xl md:rounded-2xl text-[8px] md:text-[9px] font-black uppercase tracking-widest border-2 flex w-fit items-center gap-2 ${
                        p.status === 'In Stock' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 
                        p.status === 'Low Stock' ? 'bg-amber-50 text-amber-600 border-amber-100 animate-pulse' : 
                        'bg-rose-50 text-rose-600 border-rose-100'
                      }`}>
                        <div className={`h-1.5 w-1.5 rounded-full ${p.status === 'In Stock' ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                        {p.status}
                      </span>
                    </td>
                    <td className="px-6 md:px-10 py-5 md:py-7 text-right">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => handleQuickUpdate(p._id, p.stock)} className="p-2 md:p-3 text-slate-300 hover:text-sky-600 hover:bg-sky-50 rounded-xl transition-all shadow-sm bg-white border border-slate-100"><Edit3 className="h-4 w-4 md:h-5 md:w-5" /></button>
                        <button onClick={() => handleDelete(p._id)} className="p-2 md:p-3 text-slate-300 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all shadow-sm bg-white border border-slate-100"><Trash2 className="h-4 w-4 md:h-5 md:w-5" /></button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* --- RESPONSIVE ASSET MODAL --- */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 backdrop-blur-md">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowModal(false)} className="absolute inset-0 bg-slate-900/60" />
            <motion.div initial={{ scale: 0.9, opacity: 0, y: 30 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 30 }} className="bg-white w-full max-w-lg rounded-[2rem] md:rounded-[3rem] shadow-2xl relative z-10 overflow-hidden border border-slate-100 max-h-[95vh] overflow-y-auto">
              <div className="p-8 md:p-12">
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-2xl md:text-3xl font-black text-slate-900">Register Asset</h2>
                  <button onClick={() => setShowModal(false)} className="p-2 hover:bg-slate-100 rounded-full transition-all text-slate-400"><X /></button>
                </div>
                <form onSubmit={handleAddProduct} className="space-y-5">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Asset Nomenclature</label>
                    <input required type="text" value={newProduct.name} onChange={(e) => setNewProduct({...newProduct, name: e.target.value})} className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:border-sky-400 focus:bg-white transition-all font-bold text-slate-700 text-sm" placeholder="e.g. MacBook Pro" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">SKU</label>
                      <input required type="text" value={newProduct.sku} onChange={(e) => setNewProduct({...newProduct, sku: e.target.value})} className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:border-sky-400 focus:bg-white transition-all font-bold text-slate-700 uppercase text-sm" placeholder="DS-101" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Price (₹)</label>
                      <input required type="number" value={newProduct.price} onChange={(e) => setNewProduct({...newProduct, price: e.target.value})} className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:border-sky-400 focus:bg-white transition-all font-bold text-slate-700 text-sm" placeholder="0.00" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Quantity</label>
                    <input required type="number" value={newProduct.stock} onChange={(e) => setNewProduct({...newProduct, stock: e.target.value})} className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:border-sky-400 focus:bg-white transition-all font-bold text-slate-700 text-sm" placeholder="Total Units" />
                  </div>
                  <button type="submit" disabled={isSubmitting} className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black shadow-xl flex items-center justify-center gap-3 mt-6 hover:bg-sky-600 transition-all active:scale-95 disabled:opacity-50">
                    {isSubmitting ? <Loader2 className="animate-spin" /> : <Package className="h-5 w-5" />}
                    {isSubmitting ? "Saving..." : "Confirm Asset"}
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </Layout>
  );
};

export default Inventory;