import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchLogs } from '../../store/hydrationSlice';
import ProgressCircle from './ProgressCircle';
import QuickLog from './QuickLog';
import { motion } from 'framer-motion';
import { Droplets, Flame, Clock } from 'lucide-react';

const Dashboard = () => {
  const dispatch = useDispatch();
  const { user } = useSelector(state => state.auth);
  const { dailyTotal } = useSelector(state => state.hydration);

  useEffect(() => {
    dispatch(fetchLogs());
  }, [dispatch]);

  const percentage = user ? Math.min(Math.round((dailyTotal / user.dailyGoal) * 100), 100) : 0;
  
  // Variants for staggered fade-in
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="space-y-8"
    >
      {/* Header Info */}
      <motion.div variants={item} className="flex flex-col items-center text-center">
        <h2 className="text-3xl font-bold text-slate-800">Today's Progress</h2>
        <p className="text-slate-500 font-medium">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
      </motion.div>

      {/* Main Graph */}
      <motion.div variants={item} className="flex justify-center py-4">
        <ProgressCircle percentage={percentage} />
      </motion.div>

      {/* Stats Row */}
      <motion.div variants={item} className="flex justify-center gap-4">
        <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-slate-100">
            <Droplets size={16} className="text-aqua-500" />
            <span className="font-bold text-slate-700">{dailyTotal} / {user?.dailyGoal} ml</span>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-slate-100">
            <Flame size={16} className="text-orange-500" />
            <span className="font-bold text-slate-700">{user?.streak?.current || 0} Days</span>
        </div>
      </motion.div>

      {/* Action Area */}
      <motion.div variants={item}>
        <QuickLog />
      </motion.div>

    </motion.div>
  );
};

export default Dashboard;
