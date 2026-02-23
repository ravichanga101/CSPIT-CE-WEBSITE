'use client';

import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  value: string;
  label: string;
  icon?: LucideIcon;
  description?: string;
  delay?: number;
}

const StatCard = ({ 
  value, 
  label, 
  icon: Icon, 
  description, 
  delay = 0 
}: StatCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="text-center p-6 rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 border border-gray-100"
    >
      {Icon && (
        <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl flex items-center justify-center">
          <Icon className="w-8 h-8 text-white" />
        </div>
      )}
      <div className="text-4xl font-bold gradient-text mb-2">{value}</div>
      <div className="text-lg font-semibold text-gray-700 mb-1">{label}</div>
      {description && (
        <div className="text-sm text-gray-500">{description}</div>
      )}
    </motion.div>
  );
};

export default StatCard;
