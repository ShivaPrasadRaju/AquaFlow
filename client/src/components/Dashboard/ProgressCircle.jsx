import React from 'react';
import { motion } from 'framer-motion';

const ProgressCircle = ({ percentage }) => {
  const radius = 100;
  const stroke = 12;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center">
        {/* Background Circle */}
        <svg height={radius * 2} width={radius * 2} className="transform -rotate-90 drop-shadow-xl">
        <circle
          stroke="#F0F8FF" // aqua-50
          strokeWidth={stroke}
          fill="white"
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
        {/* Progress Circle with Gradient */}
        <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#22d3ee" /> {/* aqua-400 */}
                <stop offset="100%" stopColor="#007BFF" /> {/* aqua-500 */}
            </linearGradient>
        </defs>
        <motion.circle
          stroke="url(#gradient)"
          fill="transparent"
          strokeWidth={stroke}
          strokeDasharray={circumference + ' ' + circumference}
          style={{ strokeDashoffset }}
          strokeLinecap="round"
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
      </svg>
      
      {/* Center Content */}
      <div className="absolute flex flex-col items-center">
         <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
             className="text-center flex flex-col items-center"
          >
              <span className="text-4xl font-extrabold text-slate-800 tracking-tighter">{percentage}%</span>
              <span className="text-[10px] font-bold text-aqua-600 uppercase tracking-widest bg-aqua-50 px-2 py-1 rounded-full mt-1">Daily Goal</span>
          </motion.div>
      </div>
    </div>
  );
};

export default ProgressCircle;
