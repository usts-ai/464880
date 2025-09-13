import React from 'react';
import { motion } from 'framer-motion';

interface StatCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  color: string;
  trend?: {
    value: string;
    isPositive: boolean;
  };
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, color, trend }) => {
  return (
    <motion.div
      className="bg-white rounded-xl shadow-lg p-6 overflow-hidden relative"
      whileHover={{ y: -5, boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <div className={`absolute top-0 right-0 w-24 h-24 -mt-8 -mr-8 rounded-full opacity-10 bg-${color}`}></div>
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-gray-500 text-sm font-medium">{title}</h3>
          <p className="text-2xl font-bold mt-1">{value}</p>
          
          {trend && (
            <div className="flex items-center mt-2">
              <span 
                className={`text-xs font-semibold ${trend.isPositive ? 'text-green-500' : 'text-red-500'}`}
              >
                {trend.isPositive ? '+' : ''}{trend.value}
              </span>
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className={`h-3 w-3 ml-1 ${trend.isPositive ? 'text-green-500' : 'text-red-500'}`}
                viewBox="0 0 20 20" 
                fill="currentColor"
                style={{ transform: trend.isPositive ? 'rotate(0deg)' : 'rotate(180deg)' }}
              >
                <path 
                  fillRule="evenodd" 
                  d="M3.293 9.707a1 1 0 010-1.414l6-6a1 1 0 011.414 0l6 6a1 1 0 01-1.414 1.414L11 5.414V17a1 1 0 11-2 0V5.414L4.707 9.707a1 1 0 01-1.414 0z" 
                  clipRule="evenodd" 
                />
              </svg>
              <span className="text-xs text-gray-500 ml-1">vs mois précédent</span>
            </div>
          )}
        </div>
        
        <motion.div 
          className={`p-3 rounded-full bg-${color}/10 text-${color}`}
          whileHover={{ rotate: 15 }}
          whileTap={{ scale: 0.9 }}
        >
          {icon}
        </motion.div>
      </div>
    </motion.div>
  );
};

export default StatCard;
