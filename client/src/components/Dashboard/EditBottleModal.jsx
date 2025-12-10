import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Save, Droplets } from 'lucide-react';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { loadUser } from '../../store/authSlice';

const EditBottleModal = ({ isOpen, onClose, currentCapacity }) => {
  const [capacity, setCapacity] = useState(currentCapacity);
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (capacity > 0) {
        try {
            const token = localStorage.getItem('token');
            const config = { headers: { 'x-auth-token': token } };
            await axios.put('http://localhost:5000/api/user/profile', {
                preferences: { bottleCapacity: parseInt(capacity) }
            }, config);
            dispatch(loadUser()); // Refresh user state to update UI
            onClose();
        } catch (err) {
            console.error("Failed to update capacity", err);
        }
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-[60] flex items-center justify-center p-4"
        >
            <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-3xl p-6 w-full max-w-sm shadow-2xl"
            >
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2"><Droplets size={24} className="text-aqua-500"/> Bottle Size</h3>
                    <button onClick={onClose} className="p-2 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors">
                        <X size={20} className="text-slate-500" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-500 mb-1">Capacity (ml)</label>
                        <input 
                            type="number" 
                            autoFocus
                            value={capacity}
                            onChange={(e) => setCapacity(e.target.value)}
                            className="w-full text-3xl font-bold text-center p-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-aqua-500 focus:bg-white transition-all outline-none text-slate-800"
                        />
                    </div>
                    
                    <button 
                        type="submit"
                        className="w-full py-4 bg-aqua-600 hover:bg-aqua-700 text-white font-bold rounded-2xl flex items-center justify-center gap-2 transition-transform active:scale-95"
                    >
                        <Save size={20} />
                        Update Bottle
                    </button>
                </form>
            </motion.div>
        </motion.div>
    </AnimatePresence>
  );
};

export default EditBottleModal;
