import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { logout } from '../../store/authSlice';
import { LayoutDashboard, History, Settings, LogOut } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Layout = ({ children }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  // Determine active tab based on path, though children usually handles routing content.
  // We will just use the navigation bar to route.
  
  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { id: 'history', label: 'History', icon: History, path: '/history' }, // To be created
    { id: 'settings', label: 'Settings', icon: Settings, path: '/settings' } // To be created
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-slate-800 flex flex-col">
      {/* Top Navbar (Mobile/Desktop) or Persistent Header */}
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-100 p-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-aqua-500 to-aqua-700 flex items-center justify-center text-white font-bold">
                A
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 hidden sm:block">Aqua<span className="text-aqua-500">Flow</span></h1>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
            {tabs.map(tab => (
                <button 
                    key={tab.id}
                    onClick={() => navigate(tab.path)}
                    className={`text-sm font-medium transition-colors ${location.pathname === tab.path ? 'text-aqua-600' : 'text-slate-500 hover:text-slate-800'}`}
                >
                    {tab.label}
                </button>
            ))}
        </nav>

        <button 
            onClick={() => dispatch(logout())}
            className="p-2 text-slate-400 hover:text-red-500 transition-colors bg-slate-50 rounded-full hover:bg-red-50"
            title="Logout"
        >
            <LogOut size={20} />
        </button>
      </header>

      {/* Main Content Area with Transitions */}
      <main className="flex-1 p-4 pb-24 md:pb-4 max-w-4xl mx-auto w-full relative">
        <AnimatePresence mode="wait">
            <motion.div
                key={location.pathname}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2 }}
                className="w-full"
            >
                {children}
            </motion.div>
        </AnimatePresence>
      </main>

      {/* Persistent Bottom Tab Navigation (Mobile Optimized) */}
      <nav className="fixed bottom-0 w-full bg-white border-t border-slate-200 p-2 md:sticky md:top-20 md:w-auto md:border-none md:bg-transparent md:hidden">
         <div className="flex justify-around items-center max-w-md mx-auto">
            {tabs.map((tab) => {
                const isActive = location.pathname === tab.path;
                return (
                    <button
                        key={tab.id}
                        onClick={() => navigate(tab.path)}
                        className={`flex flex-col items-center p-3 rounded-2xl w-full transition-all duration-300 ${isActive ? 'text-aqua-600' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                        <tab.icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                        <span className={`text-xs mt-1 font-medium ${isActive ? 'scale-100 opacity-100' : 'scale-0 opacity-0 h-0 hidden'}`}>
                            {tab.label}
                        </span>
                    </button>
                )
            })}
         </div>
      </nav>
      
      {/* Desktop Sidebar (Simple alternative logic if screen is large) */}
      {/* For now, we stuck to Mobile First bottom nav as per prompt "Persistent navigation bar". 
          We can make it a floating pill for desktop later. */}
    </div>
  );
};

export default Layout;
