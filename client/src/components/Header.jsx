import React from 'react'
import {Search,Bell,PlusCircle  } from "lucide-react"
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';


function Header() {
    const navigate = useNavigate()
 return(
    
  <header className="fixed top-0 left-64 right-0 h-20 bg-white shadow-sm border-b border-slate-100 flex items-center justify-between px-10 z-10">
    <div className="relative w-96">
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
      <input
        type="search"
        placeholder="Search invoices, clients..."
        className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-full bg-slate-50 focus:ring-2 focus:ring-sky-200 focus:border-sky-400"
      />
    </div>
    <div className="flex items-center gap-6">
      <div className="flex items-center gap-2">
        <Bell className="h-6 w-6 text-slate-600" />
        <span className="relative flex h-3 w-3 -top-2 -left-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-sky-500"></span>
        </span>
      </div>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center gap-2.5 bg-slate-900 text-white px-6 py-3 rounded-full font-semibold text-sm shadow-lg shadow-slate-900/20 "
    onClick={()=> navigate("/create-invoice")}  >
        <PlusCircle className="h-5 w-5" />
        New Invoice
      </motion.button>
      <button onClick={()=>navigate("/profile")}>
         <img src="https://api.dicebear.com/8.x/notionists/svg?seed=Brahm" alt="User" className="h-12 w-12 rounded-full border-2 border-slate-100" />
      </button>
     
    </div>
  </header>
);
}

export default Header
