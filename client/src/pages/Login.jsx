import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, BrainCircuit, ArrowRight, Loader2, AlertCircle } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { login, resetError } from '../store/slices/authSlice'; // Path check kar lein

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Redux state se data nikalna
  const { isLoading, error, profile } = useSelector((state) => state.auth);

  // Agar profile exist karti hai (Login success), toh redirect karein
  useEffect(() => {
    if (profile) {
      navigate("/");
    }
    // Clean up error when leaving page
    return () => {
      dispatch(resetError());
    };
  }, [profile, navigate, dispatch]);

  const validate = () => {
    let newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Invalid email syntax";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      // Redux login action trigger karna
      dispatch(login(formData));
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white rounded-3xl shadow-xl shadow-slate-200/60 overflow-hidden border border-slate-100"
      >
        <div className="p-10">
          <div className="flex justify-center mb-6">
            <div className="bg-sky-600 p-3 rounded-2xl shadow-lg shadow-sky-600/30">
              <BrainCircuit className="text-white h-8 w-8" />
            </div>
          </div>
          
          <h2 className="text-3xl font-black text-center text-slate-900 tracking-tight">Welcome Back</h2>
          <p className="text-slate-500 text-center mt-2 font-medium">Access your AI Billing Dashboard</p>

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
            {/* Email Field */}
            <div className="space-y-1.5">
              <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
              <div className="relative">
                <Mail className={`absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 ${errors.email ? 'text-rose-400' : 'text-slate-400'}`} />
                <input 
                  type="email"
                  disabled={isLoading}
                  placeholder="name@company.com"
                  className={`w-full pl-12 pr-4 py-3.5 bg-slate-50 border ${errors.email ? 'border-rose-300 ring-2 ring-rose-50' : 'border-slate-200 focus:border-sky-400 focus:ring-4 focus:ring-sky-50'} rounded-2xl outline-none transition-all font-medium disabled:opacity-50`}
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
              {errors.email && <p className="text-rose-500 text-xs font-bold ml-1 italic">{errors.email}</p>}
            </div>

            {/* Password Field */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center ml-1">
                <label className="text-sm font-bold text-slate-700">Password</label>
                <button type="button" className="text-xs font-bold text-sky-600 hover:text-sky-700">Forgot?</button>
              </div>
              <div className="relative">
                <Lock className={`absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 ${errors.password ? 'text-rose-400' : 'text-slate-400'}`} />
                <input 
                  type={showPassword ? "text" : "password"}
                  disabled={isLoading}
                  placeholder="••••••••"
                  className={`w-full pl-12 pr-12 py-3.5 bg-slate-50 border ${errors.password ? 'border-rose-300 ring-2 ring-rose-50' : 'border-slate-200 focus:border-sky-400 focus:ring-4 focus:ring-sky-50'} rounded-2xl outline-none transition-all font-medium disabled:opacity-50`}
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              {errors.password && <p className="text-rose-500 text-xs font-bold ml-1 italic">{errors.password}</p>}
            </div>

            <motion.button 
              whileHover={{ scale: isLoading ? 1 : 1.01 }}
              whileTap={{ scale: isLoading ? 1 : 0.99 }}
              disabled={isLoading}
              className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold shadow-lg shadow-slate-900/20 flex items-center justify-center gap-2 mt-4 hover:bg-slate-800 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Authenticating...
                </>
              ) : (
                <>
                  Sign In <ArrowRight className="h-5 w-5 text-sky-400" />
                </>
              )}
            </motion.button>
          </form>

          <p className="text-center mt-8 text-slate-500 font-medium">
            Don't have an account? <Link to="/register" className="text-sky-600 font-bold hover:underline">Register</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;