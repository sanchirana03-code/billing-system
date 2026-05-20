import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, DollarSign, AlertTriangle, Clock3, 
  Package, Users, BrainCircuit, PlusCircle, 
  ArrowUpRight, TrendingUp, Users2, Zap, ArrowRight, Loader2
} from 'lucide-react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import StatsCard from '../components/StatsCard';
import API from '../api/axiosConfig'; // Backend API sync ke liye

const Dashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({ invoices: 0, customers: 0, riskAmount: 0 });
  const [loading, setLoading] = useState(true);
  
  const { profile } = useSelector((state) => state.auth);
  const userName = profile?.name || "User";

  // --- 1. Fetch Dynamic Counts from Backend ---
  useEffect(() => {
    const fetchDashboardStats = async () => {
      try {
        setLoading(true);
        // Dono APIs ko parallelly call kar rahe hain performance ke liye
        const [invRes, custRes] = await Promise.all([
          API.get('/invoice/getInvoices'), 
          API.get('/customer/getCustomers')
        ]);
        
        setStats({
          invoices: invRes.data.length,
          customers: custRes.data.length,
          riskAmount: 45000 // Dummy value jab tak analytics ready na ho
        });
      } catch (err) {
        console.error("Dashboard Sync Error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardStats();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  if (loading) return (
    <Layout>
      <div className="h-[80vh] flex flex-col items-center justify-center">
        <Loader2 className="h-10 w-10 text-sky-600 animate-spin mb-4" />
        <p className="text-slate-400 font-bold animate-pulse uppercase tracking-[0.2em]">Syncing Intelligence...</p>
      </div>
    </Layout>
  );

  return (
    <Layout>
      <div className="space-y-10 pb-20">
        
        {/* --- 1. Header with Time-based Greeting --- */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }} 
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
              Welcome back, <span className="text-sky-600">{userName}</span> 
            </h2>
            <p className="text-lg text-slate-500 font-medium mt-2 flex items-center gap-2">
              <Clock3 className="h-5 w-5 text-sky-400" /> System Status: <span className="text-emerald-500 font-bold">Operational</span>
            </p>
          </div>
          <div className="flex gap-3">
             <button onClick={() => navigate('/create-invoice')} className="bg-sky-600 text-white px-6 py-4 rounded-2xl font-black shadow-xl shadow-sky-600/20 hover:bg-sky-700 transition-all flex items-center gap-2">
                <PlusCircle className="h-5 w-5" /> New Bill
             </button>
          </div>
        </motion.div>

        {/* --- 2. Dynamic KPI Grid --- */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          <StatsCard 
            title="Invoices Issued" 
            value={stats.invoices} 
            icon={FileText} 
            color="text-slate-900" 
            change="+2.4%" 
            isTrendUp={true}
          />
          <StatsCard 
            title="Active Clients" 
            value={stats.customers} 
            icon={Users2} 
            color="text-sky-600" 
            change="+12" 
            isTrendUp={true}
          />
          <StatsCard 
            title="Recovery Risk" 
            value={`₹${stats.riskAmount.toLocaleString()}`} 
            icon={AlertTriangle} 
            color="text-rose-600" 
            change="Moderate" 
            mlScore="74" 
          />
        </motion.div>

        {/* --- 3. Action Hub & AI Predictions --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Action Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            <motion.div 
              whileHover={{ y: -8, scale: 1.02 }}
              onClick={() => navigate('/customer')}
              className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/40 cursor-pointer group relative overflow-hidden"
            >
              <div className="h-16 w-16 bg-sky-50 rounded-[1.5rem] flex items-center justify-center mb-6 group-hover:bg-sky-600 transition-all duration-500">
                <Users className="h-8 w-8 text-sky-600 group-hover:text-white" />
              </div>
              <h4 className="text-2xl font-black text-slate-900">Clients</h4>
              <p className="text-slate-500 mt-2 text-sm font-medium leading-relaxed">Manage your customer database and credit limits.</p>
              <div className="mt-8 flex items-center gap-2 text-sky-600 font-black text-xs uppercase tracking-widest group-hover:gap-4 transition-all">
                Directory <ArrowRight className="h-4 w-4" />
              </div>
            </motion.div>

            <motion.div 
              whileHover={{ y: -8, scale: 1.02 }}
              onClick={() => navigate('/create-invoice')}
              className="bg-slate-900 p-8 rounded-[2.5rem] shadow-2xl shadow-slate-900/30 cursor-pointer group relative overflow-hidden"
            >
              <div className="h-16 w-16 bg-slate-800 rounded-[1.5rem] flex items-center justify-center mb-6 group-hover:bg-sky-500 transition-all duration-500">
                <Zap className="h-8 w-8 text-sky-400 group-hover:text-white" />
              </div>
              <h4 className="text-2xl font-black text-white">Billing</h4>
              <p className="text-slate-400 mt-2 text-sm font-medium leading-relaxed">Generate instant GST-compliant invoices.</p>
              <div className="mt-8 flex items-center gap-2 text-sky-400 font-black text-xs uppercase tracking-widest group-hover:gap-4 transition-all">
                Quick Bill <ArrowRight className="h-4 w-4" />
              </div>
            </motion.div>

          </div>

          {/* AI / ML Prediction Panel */}
          
        </div>

      </div>
    </Layout>
  );
};

export default Dashboard;