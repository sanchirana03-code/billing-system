import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, User, BrainCircuit, UserPlus, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { register, resetError } from '../store/slices/authSlice'; // Path according to your structure

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});

  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Redux store se states nikalna
  const { isLoading, error, profile } = useSelector((state) => state.auth);

  // Success hone par Dashboard par bhejna
  useEffect(() => {
    if (profile) {
      navigate('/');
    }
    // Component unmount hote waqt purane errors saaf karna
    return () => {
      dispatch(resetError());
    };
  }, [profile, navigate, dispatch]);

  const validate = () => {
    let newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.name.trim()) newErrors.name = "Full name is required";
    
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email format";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters for security";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      // Redux action dispatch karna
      dispatch(register(formData));
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="max-w-5xl w-full flex bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100">
        
        {/* Left Side: Branding/Info */}
        <div className="hidden lg:flex w-1/2 bg-slate-900 p-12 flex-col justify-between relative">
          <div className="z-10">
            <div className="flex items-center gap-3 text-white mb-10">
              <BrainCircuit className="text-sky-400 h-10 w-10" />
              <h1 className="text-3xl font-black tracking-tighter">AI BillPro</h1>
            </div>
            <h2 className="text-4xl font-bold text-white leading-tight">Start automating your billing with AI.</h2>
            <div className="mt-10 space-y-6">
              {[
                "AI-Powered Payment Predictions",
                "Automated GST/Tax Calculations",
                "Smart Inventory Management"
              ].map((text, i) => (
                <div key={i} className="flex items-center gap-3 text-slate-300 font-medium">
                  <CheckCircle2 className="text-emerald-400 h-6 w-6" /> {text}
                </div>
              ))}
            </div>
          </div>
          <p className="text-slate-500 text-sm z-10">© 2026 AI BillPro Systems Inc. All rights reserved.</p>
          <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-sky-600/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-[-5%] left-[-5%] w-48 h-48 bg-sky-400/10 rounded-full blur-3xl"></div>
        </div>

        {/* Right Side: Form */}
        <div className="w-full lg:w-1/2 p-10 md:p-16">
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Create Account</h2>
          <p className="text-slate-500 mt-2 font-medium">Join 2,000+ businesses using AI BillPro.</p>

          {/* Backend Error Alert */}
          {error && (
            <motion.div 
              initial={{ opacity: 0, x: -10 }} 
              animate={{ opacity: 1, x: 0 }}
              className="mt-6 p-4 bg-rose-50 border border-rose-100 text-rose-600 rounded-2xl flex items-center gap-3 text-sm font-bold"
            >
              <AlertCircle className="h-5 w-5" />
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            {/* Name Field */}
            <div className="space-y-1.5">
              <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
              <div className="relative">
                <User className={`absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 ${errors.name ? 'text-rose-400' : 'text-slate-400'}`} />
                <input 
                  type="text"
                  placeholder="John Doe"
                  disabled={isLoading}
                  className={`w-full pl-12 pr-4 py-3.5 bg-slate-50 border ${errors.name ? 'border-rose-300' : 'border-slate-200 focus:border-sky-400 focus:ring-4 focus:ring-sky-50'} rounded-2xl outline-none transition-all font-medium disabled:opacity-50`}
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              {errors.name && <p className="text-rose-500 text-xs font-bold ml-1 italic">{errors.name}</p>}
            </div>

            {/* Email Field */}
            <div className="space-y-1.5">
              <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
              <div className="relative">
                <Mail className={`absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 ${errors.email ? 'text-rose-400' : 'text-slate-400'}`} />
                <input 
                  type="email"
                  placeholder="john@company.com"
                  disabled={isLoading}
                  className={`w-full pl-12 pr-4 py-3.5 bg-slate-50 border ${errors.email ? 'border-rose-300' : 'border-slate-200 focus:border-sky-400 focus:ring-4 focus:ring-sky-50'} rounded-2xl outline-none transition-all font-medium disabled:opacity-50`}
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
              {errors.email && <p className="text-rose-500 text-xs font-bold ml-1 italic">{errors.email}</p>}
            </div>

            {/* Password Field */}
            <div className="space-y-1.5">
              <label className="text-sm font-bold text-slate-700 ml-1">Password</label>
              <div className="relative">
                <Lock className={`absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 ${errors.password ? 'text-rose-400' : 'text-slate-400'}`} />
                <input 
                  type="password"
                  placeholder="Create a strong password"
                  disabled={isLoading}
                  className={`w-full pl-12 pr-4 py-3.5 bg-slate-50 border ${errors.password ? 'border-rose-300' : 'border-slate-200 focus:border-sky-400 focus:ring-4 focus:ring-sky-50'} rounded-2xl outline-none transition-all font-medium disabled:opacity-50`}
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                />
              </div>
              {errors.password && <p className="text-rose-500 text-xs font-bold ml-1 italic">{errors.password}</p>}
            </div>

            <motion.button 
              whileHover={{ scale: isLoading ? 1 : 1.01 }}
              whileTap={{ scale: isLoading ? 1 : 0.99 }}
              disabled={isLoading}
              className={`w-full bg-sky-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-sky-600/30 flex items-center justify-center gap-2 mt-4 hover:bg-sky-700 transition-all disabled:opacity-70 disabled:cursor-not-allowed`}
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Creating Account...
                </>
              ) : (
                <>
                  <UserPlus className="h-5 w-5" />
                  Create Free Account
                </>
              )}
            </motion.button>
          </form>

          <p className="text-center mt-8 text-slate-500 font-medium text-sm">
            Already have an account? <Link to="/login" className="text-sky-600 font-bold hover:underline">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;