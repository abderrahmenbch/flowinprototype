
import React from 'react';
import { motion } from 'framer-motion';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  onClick?: () => void;
  delay?: number;
  noAnimation?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({ 
  children, 
  className = '', 
  hoverEffect = false,
  onClick,
  delay = 0,
  noAnimation = false
}) => {
  const baseClasses = `
    bg-slate-800/40 
    backdrop-blur-md 
    border border-slate-700/50 
    rounded-2xl 
    p-6 
    shadow-lg
    text-starlight
    ${hoverEffect ? 'cursor-pointer' : ''}
    ${className}
  `;

  if (noAnimation) {
    return (
      <div className={baseClasses} onClick={onClick}>
        {children}
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.4, 
        delay: delay,
        type: "spring",
        stiffness: 200,
        damping: 20
      }}
      whileHover={hoverEffect ? { 
        scale: 1.02, 
        y: -4,
        boxShadow: "0 10px 30px -10px rgba(16, 185, 129, 0.2)",
        borderColor: "rgba(16, 185, 129, 0.4)" 
      } : {}}
      whileTap={hoverEffect ? { scale: 0.98 } : {}}
      onClick={onClick}
      className={baseClasses}
    >
      {children}
    </motion.div>
  );
};
