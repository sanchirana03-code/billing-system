import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, FileText, Package, Users, BrainCircuit, 
  Search, UserPlus, Filter, Mail, Phone, 
  TrendingUp, AlertCircle, Download, Zap, Trash2, X, Loader2, ArrowUpRight
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import API from '../api/axiosConfig';
import Layout from '../components/Layout';

const CustomerPage = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  
  const [newCustomer, setNewCustomer] = useState({
    name: '', email: '', phone: '', address: ''
  });

  const fetchCustomers = async () => {
    try {
      setLoading(true);
      const res = await API.get('/getCustomers');
      setCustomers(res.data);
    } catch (err) {
      toast.error("Failed to load customers");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const handleAddCustomer = async (e) => {
    e.preventDefault();
    const loadingToast = toast.loading("Adding customer...");
    try {
      const res = await API.post('/addCustomer', newCustomer);
      setCustomers([res.data, ...customers]);
      toast.success("Customer Added! 👤", { id: loadingToast });
      setShowModal(false);
      setNewCustomer({ name: '', email: '', phone: '', address: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || "Error adding customer", { id: loadingToast });
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this customer? This will not remove their invoices.")) {
      const loadingToast = toast.loading("Deleting...");
      try {
        await API.delete(`/deleteCustomer/${id}`);
        setCustomers(customers.filter(c => c._id !== id));
        toast.success("Customer Removed", { id: loadingToast });
      } catch (err) {
        toast.error("Failed to delete", { id: loadingToast });
      }
    }
  };

  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // --- NAYA LOGIC: Full Width Attractive Graph ---
  const renderMainGraph = () => {
    if (customers.length === 0) return null;
    
    // Graph points generate karne ke liye logic (based on customer amounts)
    const points = customers.map((c, i) => {
      const x = (i / (customers.length - 1 || 1)) * 1000;
      const y = 150 - Math.min((c.totalAmount || 0) / 100, 130);
      return `${x},${y}`;
    }).join(' ');

    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/40 mb-8 relative overflow-hidden"
      >
        <div className="flex justify-between items-center mb-6 relative z-10">
          <div>
            <h3 className="text-slate-900 font-black text-xl flex items-center gap-2">
              <TrendingUp className="text-emerald-500" /> Business Growth Velocity
            </h3>
            <p className="text-slate-400 text-sm font-medium">Visualizing total revenue per client across your database</p>
          </div>
          <div className="hidden sm:block text-right">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Market Analysis</span>
            <span className="text-emerald-500 font-bold flex items-center gap-1 justify-end">
              Live Monitoring <div className="h-2 w-2 bg-emerald-500 rounded-full animate-ping" />
            </span>
          </div>
        </div>
        
        <div className="h-48 w-full relative">
          <svg className="w-full h-full" viewBox="0 0 1000 150" preserveAspectRatio="none">
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0" />
              </linearGradient>
            </defs>
            {/* Area Fill */}
            <motion.path
              initial={{ d: `M0,150 L0,150 L1000,150 L1000,150 Z` }}
              animate={{ d: `M0,150 L${points} L1000,150 Z` }}
              transition={{ duration: 2, ease: "easeInOut" }}
              fill="url(#gradient)"
            />
            {/* Main Path Line */}
            <motion.polyline
              fill="none"
              stroke="#0ea5e9"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={points}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, ease: "easeInOut" }}
            />
          </svg>
        </div>
        {/* Background Grid Lines (Decorative) */}
        <div className="absolute inset-0 flex flex-col justify-between p-6 py-12 pointer-events-none opacity-[0.03]">
          {[...Array(5)].map((_, i) => <div key={i} className="border-t border-slate-900 w-full" />)}
        </div>
      </motion.div>
    );
  };

  return (
    <Layout>
      <div className="p-4 md:p-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
              <Users className="text-sky-600 h-8 w-8" />
              Clients
            </h1>
            <p className="text-slate-500 font-medium">Manage your customer database and credit history.</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowModal(true)}
            className="w-full md:w-auto flex items-center justify-center gap-2 bg-sky-600 text-white px-6 py-3 rounded-2xl font-bold shadow-xl shadow-sky-600/20"
          >
            <UserPlus className="h-5 w-5" /> Add Customer
          </motion.button>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/40">
            <div className="p-3 bg-sky-50 w-fit rounded-2xl text-sky-600 mb-4"><Users className="h-6 w-6" /></div>
            <h3 className="text-slate-500 font-bold text-sm uppercase tracking-widest">Total Clients</h3>
            <p className="text-3xl font-black text-slate-900 mt-1">{customers.length}</p>
          </div>
          <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/40 hidden sm:block">
            <div className="p-3 bg-emerald-50 w-fit rounded-2xl text-emerald-600 mb-4"><TrendingUp className="h-6 w-6" /></div>
            <h3 className="text-slate-500 font-bold text-sm uppercase tracking-widest">Growth Velocity</h3>
            <p className="text-3xl font-black text-slate-900 mt-1">High</p>
          </div>
          <div className="bg-slate-900 p-6 rounded-[2rem] text-white relative overflow-hidden">
            <div className="relative z-10">
              <div className="p-3 bg-white/10 w-fit rounded-2xl text-sky-400 mb-4"><AlertCircle className="h-6 w-6" /></div>
              <h3 className="text-slate-400 font-bold text-sm uppercase tracking-widest">AI Credit Alert</h3>
              <p className="text-3xl font-black text-white mt-1">Stable</p>
            </div>
            <BrainCircuit className="absolute -right-10 -bottom-10 h-40 w-40 opacity-10" />
          </div>
        </div>

        {/* --- BIG GRAPH PLACEMENT --- */}
        {!loading && renderMainGraph()}

        {/* Search Bar */}
        <div className="bg-white p-4 rounded-[1.5rem] border border-slate-100 shadow-sm mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search by name or email..." 
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:ring-4 focus:ring-sky-50 transition-all font-medium"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Table Container */}
        <div className="bg-white rounded-[2rem] border border-slate-100 shadow-2xl overflow-hidden">
          {loading ? (
            <div className="py-20 flex flex-col items-center justify-center">
              <Loader2 className="h-10 w-10 text-sky-500 animate-spin mb-4" />
              <p className="text-slate-400 font-bold animate-pulse">Loading Clients...</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left min-w-[800px]">
                <thead className="bg-slate-50/50 border-b border-slate-100">
                  <tr>
                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Customer</th>
                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Contact Info</th>
                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Billing Power</th>
                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Revenue</th>
                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  <AnimatePresence>
                    {filteredCustomers.map((c) => (
                      <motion.tr 
                        key={c._id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="hover:bg-slate-50/80 transition-all group"
                      >
                        <td className="px-8 py-6">
                          <div className="flex items-center gap-4">
                            <div className="h-12 w-12 rounded-2xl bg-sky-100 text-sky-600 flex items-center justify-center font-black text-lg">
                              {c.name.charAt(0)}
                            </div>
                            <div>
                              <p className="font-black text-slate-900 text-base">{c.name}</p>
                              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Verified Client</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <div className="flex items-center gap-2 text-slate-600 font-bold text-sm"><Mail className="h-4 w-4 text-slate-300" /> {c.email}</div>
                          <div className="flex items-center gap-2 text-slate-400 font-medium text-xs mt-1"><Phone className="h-3 w-3" /> {c.phone}</div>
                        </td>
                        <td className="px-8 py-6">
                           <div className="flex items-center gap-2">
                              <div className="flex-1 bg-slate-100 h-1.5 rounded-full overflow-hidden max-w-[100px]">
                                 <motion.div 
                                    initial={{ width: 0 }}
                                    animate={{ width: `${Math.min((c.totalAmount / 10000) * 100, 100)}%` }}
                                    className="bg-sky-500 h-full"
                                 />
                              </div>
                              <span className="text-[10px] font-black text-slate-400 uppercase">
                                 {c.totalInvoices || 0} bills
                              </span>
                           </div>
                        </td>
                        <td className="px-8 py-6">
                           <p className="text-base font-black text-slate-900">₹{c.totalAmount?.toLocaleString() || 0}</p>
                           <p className="text-[10px] font-black text-emerald-500 uppercase tracking-tighter italic flex items-center gap-1">
                              <ArrowUpRight className="h-3 w-3" /> Growth Detected
                           </p>
                        </td>
                        <td className="px-8 py-6 text-right">
                          <button 
                            onClick={() => handleDelete(c._id)}
                            className="p-3 text-slate-300 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all"
                          >
                            <Trash2 className="h-5 w-5" />
                          </button>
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

      {/* --- ADD CUSTOMER MODAL (Unchanged) --- */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl relative z-10 overflow-hidden"
            >
              <div className="p-8">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-black text-slate-900 tracking-tight">New Client</h2>
                  <button onClick={() => setShowModal(false)} className="p-2 hover:bg-slate-100 rounded-full transition-all text-slate-400"><X /></button>
                </div>
                <form onSubmit={handleAddCustomer} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                    <input 
                      required type="text" placeholder="John Doe"
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:border-sky-400 transition-all font-bold"
                      value={newCustomer.name} onChange={(e) => setNewCustomer({...newCustomer, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                    <input 
                      required type="email" placeholder="john@example.com"
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:border-sky-400 transition-all font-bold"
                      value={newCustomer.email} onChange={(e) => setNewCustomer({...newCustomer, email: e.target.value})}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Phone Number</label>
                    <input 
                      required type="text" placeholder="+91 00000 00000"
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:border-sky-400 transition-all font-bold"
                      value={newCustomer.phone} onChange={(e) => setNewCustomer({...newCustomer, phone: e.target.value})}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Address</label>
                    <textarea 
                      placeholder="Street, City..."
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:border-sky-400 transition-all font-bold"
                      value={newCustomer.address} onChange={(e) => setNewCustomer({...newCustomer, address: e.target.value})}
                    />
                  </div>
                  <button 
                    type="submit"
                    className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black shadow-xl shadow-slate-900/20 flex items-center justify-center gap-3 mt-4 hover:bg-sky-600 transition-all"
                  >
                    <UserPlus className="h-5 w-5" /> Register Client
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

export default CustomerPage;