import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { motion } from 'framer-motion';
import { Bell, User, Droplets, ChevronRight, Save } from 'lucide-react';
import { logout } from '../../store/authSlice';
import axios from 'axios';

const SettingsItem = ({ icon: Icon, title, value, onClick, isEditing, children }) => (
    <div className="w-full p-4 bg-white hover:bg-slate-50 border-b border-slate-100 last:border-none transition-colors group">
        <div className="flex items-center justify-between cursor-pointer" onClick={onClick}>
            <div className="flex items-center gap-3">
                <div className="p-2 bg-slate-100 rounded-lg text-slate-500 group-hover:text-aqua-600 group-hover:bg-aqua-50 transition-colors">
                    <Icon size={20} />
                </div>
                <span className="font-medium text-slate-700">{title}</span>
            </div>
            <div className="flex items-center gap-2">
                {!isEditing && <span className="text-slate-400 text-sm">{value}</span>}
                <ChevronRight size={16} className={`text-slate-300 transition-transform ${isEditing ? 'rotate-90' : ''}`} />
            </div>
        </div>
        {isEditing && (
            <div className="mt-4 pl-12 pr-4 animate-fade-in">
                {children}
            </div>
        )}
    </div>
);

const Settings = () => {
  const dispatch = useDispatch();
  const { user } = useSelector(state => state.auth);
  const [editingCapacity, setEditingCapacity] = useState(false);
  const [bottleCapacity, setBottleCapacity] = useState(user?.preferences?.bottleCapacity || 500);

  const handleSaveCapacity = async () => {
    try {
        const token = localStorage.getItem('token');
        const config = { headers: { 'x-auth-token': token } };
        await axios.put('http://localhost:5000/api/user/profile', {
            preferences: { bottleCapacity: parseInt(bottleCapacity) }
        }, config);
        // Reload page or re-fetch user to update state is ideal, or just dispatch an update action.
        // For simplicity, we assume the user slice could handle this or we reload.
        window.location.reload(); 
        setEditingCapacity(false);
    } catch (err) {
        console.error("Failed to update capacity", err);
    }
  };

  return (
    <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="space-y-6"
    >
      <h2 className="text-2xl font-bold text-slate-800">Settings</h2>

      {/* Profile Section */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-100">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Profile</h3>
        </div>
        <div className="divide-y divide-slate-100">
             <SettingsItem icon={User} title="Name" value={user?.username} />
             <SettingsItem icon={Droplets} title="Daily Goal" value={`${user?.dailyGoal} ml`} />
             <SettingsItem 
                icon={Droplets} 
                title="My Bottle Capacity" 
                value={`${user?.preferences?.bottleCapacity || 500} ml`} 
                isEditing={editingCapacity}
                onClick={() => setEditingCapacity(!editingCapacity)}
             >
                <div className="flex gap-2">
                    <input 
                        type="number" 
                        value={bottleCapacity}
                        onChange={(e) => setBottleCapacity(e.target.value)}
                        className="flex-1 p-2 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-aqua-500"
                    />
                    <button 
                        onClick={handleSaveCapacity}
                        className="bg-aqua-600 text-white px-4 rounded-xl font-bold hover:bg-aqua-700"
                    >
                        Save
                    </button>
                </div>
             </SettingsItem>
             <SettingsItem icon={Bell} title="Reminders" value={user?.preferences?.notificationsEnabled ? 'On' : 'Off'} />
        </div>
      </div>

      {/* App Section */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-100">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">App</h3>
        </div>
        <div className="divide-y divide-slate-100">
             <button onClick={() => dispatch(logout())} className="w-full flex items-center justify-between p-4 text-red-500 hover:bg-red-50 transition-colors">
                <span className="font-medium">Sign Out</span>
             </button>
        </div>
      </div>
      
      <p className="text-center text-xs text-slate-300 mt-8">AquaFlow v1.2.0 • Build 2025</p>
    </motion.div>
  );
};

export default Settings;
