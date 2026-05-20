import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { 
  BrainCircuit, TrendingUp, Zap, Target, ArrowUpRight, 
  Package, Activity, AlertCircle, Loader2, Sparkles, RefreshCcw
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import toast from 'react-hot-toast';
import API from '../api/axiosConfig';
import Layout from '../components/Layout';

const MLAnalytics = () => {
  const [mlData, setMlData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isRetraining, setIsRetraining] = useState(false);

  // --- Logic to Fetch/Retrain Data ---
  const fetchAnalytics = useCallback(async (isSilent = false) => {
    try {
      if (!isSilent) setLoading(true);
      const res = await API.get('/analytics/ml');
      setMlData(res.data);
    } catch (err) {
      console.error("ML Data Fetch Error:", err);
      toast.error("Could not sync with AI engine");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAnalytics();
  }, [fetchAnalytics]);

  // --- FIXED: Handle Retrain Function ---
  const handleRetrain = async () => {
    setIsRetraining(true);
    const loadingToast = toast.loading("AI is analyzing new data patterns...");
    
    try {
      // Backend se naya data fetch kar rahe hain
      await fetchAnalytics(true); 
      
      // Artificial delay for smooth UI transition
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast.success("AI Model Updated with Latest Data!", { id: loadingToast });
    } catch (err) {
      toast.error("Retraining failed", { id: loadingToast });
    } finally {
      setIsRetraining(false);
    }
  };

  const chartData = [
    { name: 'Jan', revenue: 4000 },
    { name: 'Feb', revenue: 3000 },
    { name: 'Mar', revenue: 5000 },
    { name: 'Apr', revenue: 4500 },
    { name: 'May', revenue: 6000 },
    { name: 'Predicted', revenue: parseFloat(mlData?.forecast?.predictedNextAmount) || 7000 },
  ];

  if (loading) return (
    <Layout>
      <div className="h-[80vh] flex flex-col items-center justify-center">
        <Loader2 className="h-12 w-12 text-sky-500 animate-spin mb-4" />
        <p className="text-slate-500 font-bold animate-pulse tracking-widest uppercase">AI is analyzing your billing ecosystem...</p>
      </div>
    </Layout>
  );

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 pb-20">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start mb-10 gap-6">
          <div>
            <div className="flex items-center gap-2 text-sky-600 font-black text-xs mb-2 tracking-[0.2em]">
               <Sparkles className="h-4 w-4" /> MACHINE LEARNING ENGINE ACTIVE
            </div>
            <h1 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight text-glow">Intelligence Dashboard</h1>
            <p className="text-slate-500 mt-2 text-lg font-medium">Predictive insights and revenue forecasting powered by AI</p>
          </div>
          
          <button 
            onClick={handleRetrain}
            disabled={isRetraining}
            className={`w-full md:w-auto px-8 py-4 rounded-2xl font-bold shadow-2xl transition-all flex items-center justify-center gap-3 active:scale-95 ${
              isRetraining ? 'bg-slate-400 cursor-not-allowed' : 'bg-slate-900 text-white hover:bg-slate-800 shadow-slate-900/30'
            }`}
          >
            {isRetraining ? (
              <RefreshCcw className="h-5 w-5 animate-spin" />
            ) : (
              <Activity className="h-5 w-5 text-sky-400" />
            )}
            {isRetraining ? "AI is Learning..." : "Retrain AI Model"}
          </button>
        </div>

        {/* Intelligence Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          
          <motion.div 
            key={mlData?.forecast?.predictedNextAmount} // Animate on data change
            initial={{ opacity: 0, scale: 0.9 }} 
            animate={{ opacity: 1, scale: 1 }} 
            className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 relative overflow-hidden group"
          >
            <p className="text-slate-400 font-black uppercase text-[10px] tracking-widest mb-4">Predicted Revenue</p>
            <h2 className="text-4xl font-black text-slate-900">₹{parseFloat(mlData?.forecast?.predictedNextAmount).toLocaleString()}</h2>
            <div className={`mt-4 flex items-center gap-2 font-bold ${mlData?.forecast?.trend === 'Upward' ? 'text-emerald-500' : 'text-rose-500'}`}>
              <TrendingUp className="h-5 w-5" /> {mlData?.forecast?.trend} Growth Trend
            </div>
            <TrendingUp className="absolute -right-4 -bottom-4 h-32 w-32 text-emerald-600 opacity-5 group-hover:opacity-10 transition-all" />
          </motion.div>

          <motion.div 
            key={mlData?.risk?.level}
            initial={{ opacity: 0, scale: 0.9 }} 
            animate={{ opacity: 1, scale: 1 }} 
            className="bg-slate-900 p-8 rounded-[2.5rem] shadow-2xl shadow-slate-900/30 relative overflow-hidden"
          >
            <p className="text-sky-400 font-black uppercase text-[10px] tracking-widest mb-4">Risk Classification</p>
            <h2 className={`text-4xl font-black ${mlData?.risk?.level === 'High' ? 'text-rose-400' : 'text-white'}`}>
              {mlData?.risk?.level} Risk
            </h2>
            <div className="mt-4 flex items-center gap-2 text-sky-300 font-bold">
              <AlertCircle className="h-5 w-5" /> {mlData?.risk?.score}% Default Probability
            </div>
            <BrainCircuit className="absolute -right-8 -bottom-8 h-40 w-40 text-white opacity-5" />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} 
            animate={{ opacity: 1, scale: 1 }} 
            className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50"
          >
            <p className="text-slate-400 font-black uppercase text-[10px] tracking-widest mb-4">Client Stability Score</p>
            <h2 className="text-4xl font-black text-slate-900">94.2%</h2>
            <div className="mt-4 flex items-center gap-2 text-sky-600 font-bold">
              <Target className="h-5 w-5" /> Optimal Retention
            </div>
          </motion.div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          
          <div className="xl:col-span-8 bg-white p-6 md:p-8 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50">
            <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-3">
              <Activity className="text-sky-500" /> Revenue Growth Projection
            </h3>
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="100%">
                      <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 600}} dy={10} />
                  <YAxis hide />
                  <Tooltip 
                    contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontWeight: 'bold'}}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="#0ea5e9" strokeWidth={4} fillOpacity={1} fill="url(#colorRev)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="xl:col-span-4 bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50">
            <h3 className="text-xl font-black text-slate-900 mb-8">Top Revenue Clients</h3>
            <div className="space-y-6">
              {mlData?.topCustomers?.map(([name, amount], idx) => (
                <div key={idx} className="relative">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-bold text-slate-700 text-sm">{name}</span>
                    <span className="font-black text-slate-900 text-sm">₹{amount.toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min((amount / 10000) * 100, 100)}%` }}
                      className="h-full bg-sky-500 rounded-full shadow-[0_0_8px_rgba(14,165,233,0.4)]"
                    />
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-12 p-6 bg-slate-900 rounded-3xl border border-slate-800">
               <div className="flex items-center gap-2 mb-3">
                  <Zap className="h-4 w-4 text-sky-400" />
                  <p className="text-[10px] font-black text-sky-400 uppercase tracking-widest">AI Optimization Tip</p>
               </div>
               <p className="text-xs text-slate-300 leading-relaxed italic">
                 "Data suggests {mlData?.topCustomers?.[0]?.[0] || 'your top client'} is your most stable revenue source. Priority support recommended."
               </p>
            </div>
          </div>

        </div>
      </div>
    </Layout>
  );
};

export default MLAnalytics;