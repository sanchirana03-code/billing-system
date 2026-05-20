import React from 'react';
import { motion } from 'framer-motion';
import { LayoutDashboard, FileText, Package, Users, Zap, BrainCircuit, LogOut } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { logout } from '../store/slices/authSlice';

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
    { name: 'Invoices', icon: FileText, path: '/invoice' },
    { name: 'Inventory', icon: Package, path: '/inventory' },
    { name: 'Create Invoice', icon: Zap, path: '/create-invoice' },
    { name: 'Customers', icon: Users, path: '/customer' },
    { name: 'ML Analytics', icon: BrainCircuit, path: '/ML' },
  ];

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <div className="w-64 bg-slate-900 h-screen p-6 text-slate-100 flex flex-col fixed left-0 top-0 z-20 shadow-2xl">
      <div className="flex items-center gap-3 mb-10 px-2">
        <BrainCircuit className="text-sky-400 h-9 w-9" />
        <h1 className="text-3xl font-bold text-white tracking-tighter">AI BillPro</h1>
      </div>

      <nav className="space-y-2 flex-grow">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-4 px-4 py-3 rounded-xl font-medium transition-all group ${
                isActive ? 'bg-sky-600 text-white shadow-lg' : 'text-slate-400 hover:bg-slate-800'
              }`}
            >
              <item.icon className={`h-6 w-6 ${isActive ? 'text-white' : 'group-hover:text-sky-400'}`} />
              <span>{item.name}</span>
              {isActive && <motion.div layoutId="activeTab" className="ml-auto w-1.5 h-5 bg-sky-300 rounded-full" />}
            </Link>
          );
        })}
      </nav>

      {/* Logout Button */}
      <button 
        onClick={handleLogout}
        className="mt-auto flex items-center gap-4 px-4 py-3 rounded-xl font-medium text-rose-400 hover:bg-rose-500/10 transition-all"
      >
        <LogOut className="h-6 w-6" />
        <span>Logout</span>
      </button>
    </div>
  );
};

export default Sidebar;