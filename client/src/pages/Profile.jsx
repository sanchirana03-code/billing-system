import React from 'react';
import { motion } from 'framer-motion';
import { User, Mail, LogOut, ShieldCheck, Trash2, Award, Calendar } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout } from '../store/slices/authSlice';
import Layout from '../components/Layout';

const Profile = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  // Redux state se user details nikalna
  const { profile } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login', { replace: true });
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4">
        {/* Main Profile Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-[2.5rem] border border-slate-100 shadow-2xl shadow-slate-200/50 overflow-hidden"
        >
          {/* Professional Header Banner (No Image Version) */}
          <div className="h-32 bg-slate-900 relative flex items-center px-10">
            <div className="flex items-center gap-4">
              <div className="bg-sky-500/20 p-3 rounded-2xl backdrop-blur-md border border-sky-400/30">
                <ShieldCheck className="text-sky-400 h-8 w-8" />
              </div>
              <div>
                <h2 className="text-white text-xl font-bold tracking-tight">Account Settings</h2>
                <p className="text-slate-400 text-sm font-medium">Manage your personal information and security</p>
              </div>
            </div>
          </div>

          <div className="p-8 md:p-10">
            {/* Top Section: Name & Logout */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-10 border-b border-slate-50">
              <div className="space-y-1">
                <h1 className="text-4xl font-black text-slate-900 tracking-tight">
                  {profile?.name || "Member Account"}
                </h1>
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1.5 bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border border-emerald-100">
                    <Award className="h-3.5 w-3.5" /> Verified Developer
                  </span>
                  <span className="flex items-center gap-1.5 text-slate-400 text-xs font-bold uppercase tracking-wider">
                    <Calendar className="h-3.5 w-3.5" /> Joined 2026
                  </span>
                </div>
              </div>
              
              <button 
                onClick={handleLogout}
                className="group flex items-center justify-center gap-3 bg-rose-50 text-rose-600 px-8 py-4 rounded-2xl font-bold hover:bg-rose-600 hover:text-white transition-all duration-300 shadow-sm"
              >
                <LogOut className="h-5 w-5 group-hover:translate-x-1 transition-transform" /> 
                Sign Out from Session
              </button>
            </div>

            {/* Information Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-3">
              {/* Name Card */}
              <div className="group space-y-3">
                <label className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Full Identity</label>
                <div className="flex items-center gap-5 p-6 bg-slate-50 border border-slate-100 rounded-[2rem] group-hover:bg-white group-hover:border-sky-200 group-hover:shadow-lg group-hover:shadow-sky-500/5 transition-all duration-300">
                  <div className="bg-white p-3 rounded-xl shadow-sm border border-slate-100">
                    <User className="h-6 w-6 text-sky-600" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase">Name</p>
                    <p className="text-lg font-bold text-slate-800">{profile?.name || "N/A"}</p>
                  </div>
                </div>
              </div>

              {/* Email Card */}
              <div className="group space-y-3">
                <label className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Contact Endpoint</label>
                <div className="flex items-center gap-5 p-6 bg-slate-50 border border-slate-100 rounded-[2rem] group-hover:bg-white group-hover:border-sky-200 group-hover:shadow-lg group-hover:shadow-sky-500/5 transition-all duration-300">
                  <div className="bg-white p-3 rounded-xl shadow-sm border border-slate-100">
                    <Mail className="h-6 w-6 text-sky-600" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase">Email</p>
                    <p className="text-lg font-bold text-slate-800">{profile?.email || "N/A"}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
};

export default Profile;