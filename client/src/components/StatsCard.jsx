import React from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit } from 'lucide-react';

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};

const StatsCard = ({ title, value, icon: Icon, color, change, mlScore }) => (
  <motion.div 
    variants={itemVariants} 
    className="bg-white p-7 rounded-2xl border border-slate-100 shadow-sm flex flex-col gap-4"
  >
    <div className="flex items-start justify-between">
      <div>
        <p className="text-slate-500 font-medium">{title}</p>
        <p className={`text-4xl font-extrabold ${color}`}>{value}</p>
      </div>
      <div className={`p-4 rounded-xl ${color.replace('text', 'bg')}/10`}>
        <Icon className={`h-8 w-8 ${color}`} />
      </div>
    </div>
    <div className="flex justify-between items-center text-sm pt-2 border-t border-slate-100">
      <span className="text-slate-400">{change} this month</span>
      {mlScore && (
        <span className="flex items-center gap-1.5 text-sky-600 bg-sky-50 px-3 py-1 rounded-full font-semibold border border-sky-100 animate-pulse">
          <BrainCircuit className="h-4 w-4" />
          ML Score: {mlScore}%
        </span>
      )}
    </div>
  </motion.div>
);

// --- YEH LINE SABSE IMPORTANT HAI ---
export default StatsCard;