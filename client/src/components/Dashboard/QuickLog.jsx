import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addLog } from '../../store/hydrationSlice';
import { GlassWater, Beer, Coffee, Milk, Plus, Rat, Settings2 } from 'lucide-react';
import { motion } from 'framer-motion';
import CustomLogModal from './CustomLogModal';
import EditBottleModal from './EditBottleModal';

const QuickLog = () => {
    const dispatch = useDispatch();
    const { loading } = useSelector(state => state.hydration);
    const { user } = useSelector(state => state.auth);
    const [isCustomModalOpen, setIsCustomModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);

    const handleLog = (amount, type) => {
        dispatch(addLog({ amount, beverageType: type }));
    };

    const isBottle = (type) => type === 'My Bottle'; 
    const isCustom = (type) => type === 'Custom';

    const beverages = [
        { amount: 250, type: 'Water', icon: GlassWater, label: 'Cup' },
        { amount: user?.preferences?.bottleCapacity || 500, type: 'My Bottle', icon: GlassWater, label: 'My Bottle' },
        { amount: 200, type: 'Tea', icon: Coffee, label: 'Tea' },
        { amount: 0, type: 'Custom', icon: Plus, label: 'Custom' }, 
    ];

    return (
        <>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 w-full">
                {beverages.map((bev, index) => (
                    <motion.div
                        key={index}
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        className="relative group block"
                    >
                    <button
                        disabled={loading}
                        onClick={() => isCustom(bev.type) ? setIsCustomModalOpen(true) : handleLog(bev.amount, bev.type)}
                        className="w-full h-full flex flex-col items-center justify-center p-5 rounded-2xl bg-white shadow-sm border border-slate-100 hover:shadow-md hover:border-aqua-200 transition-all"
                    >
                        <div className={`p-3 rounded-full transition-colors duration-300 ${isCustom(bev.type) ? 'bg-slate-50 text-slate-500 group-hover:bg-slate-200' : 'bg-aqua-50 text-aqua-600 group-hover:bg-aqua-500 group-hover:text-white'}`}>
                             <bev.icon size={24} />
                        </div>
                        <span className="mt-3 font-bold text-slate-700 text-lg">
                            {isCustom(bev.type) ? 'Custom' : `${bev.amount}`}
                            {!isCustom(bev.type) && <span className="text-xs font-normal text-slate-400">ml</span>}
                        </span>
                        <span className="text-xs font-medium text-slate-400 uppercase tracking-wide">{bev.label}</span>
                    </button>
                    {isBottle(bev.type) && (
                        <button 
                            onClick={(e) => { e.stopPropagation(); setIsEditModalOpen(true); }}
                            className="absolute top-2 right-2 p-1.5 bg-slate-100 rounded-full text-slate-400 hover:text-aqua-600 hover:bg-aqua-50 opacity-0 group-hover:opacity-100 transition-all"
                            title="Edit Capacity"
                        >
                            <Settings2 size={14} />
                        </button>
                    )}
                    </motion.div>
                ))}
            </div>
            <CustomLogModal 
                isOpen={isCustomModalOpen} 
                onClose={() => setIsCustomModalOpen(false)} 
                onLog={(amount) => handleLog(amount, 'Water')} 
            />
            <EditBottleModal
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
                currentCapacity={user?.preferences?.bottleCapacity || 500}
            />
        </>
    );
};

export default QuickLog;
