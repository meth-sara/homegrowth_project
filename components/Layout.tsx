
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Trees, Box, Users, Microscope, Menu, X, CloudSun } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NavLink = ({ to, icon: Icon, label, active }: { to: string, icon: any, label: string, active: boolean }) => (
  <Link 
    to={to} 
    className={`flex items-center gap-3 px-4 py-2 rounded-xl transition-all duration-300 ${
      active 
        ? 'bg-[#16a34a] text-white shadow-lg shadow-green-200' 
        : 'text-slate-600 hover:bg-green-50 hover:text-[#16a34a]'
    }`}
  >
    <Icon size={20} />
    <span className="font-medium">{label}</span>
  </Link>
);

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/garden', icon: Trees, label: 'My Garden' },
    { to: '/planner', icon: Box, label: 'AR Planner' },
    { to: '/community', icon: Users, label: 'Community' },
    { to: '/doctor', icon: Microscope, label: 'AI Doctor' },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#fbf7f4]">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-slate-100 p-6 sticky top-0 h-screen">
        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="w-10 h-10 bg-[#16a34a] rounded-xl flex items-center justify-center text-white">
            <Trees size={24} />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-800">GedaraWaga</h1>
        </div>

        <nav className="flex flex-col gap-2 flex-1">
          {navItems.map((item) => (
            <NavLink 
              key={item.to} 
              {...item} 
              active={location.pathname === item.to} 
            />
          ))}
        </nav>

        <div className="mt-auto p-4 bg-orange-50 rounded-2xl border border-orange-100">
          <div className="flex items-center gap-3 mb-2 text-orange-800">
            <CloudSun size={20} />
            <span className="text-sm font-semibold">Colombo, LK</span>
          </div>
          <p className="text-2xl font-bold text-orange-950">28°C</p>
          <p className="text-xs text-orange-700">Partly Cloudy • Humidity 74%</p>
        </div>
      </aside>

      {/* Mobile Nav */}
      <header className="md:hidden bg-white border-b border-slate-100 p-4 sticky top-0 z-50 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#16a34a] rounded-lg flex items-center justify-center text-white">
            <Trees size={18} />
          </div>
          <span className="font-bold text-lg text-slate-800">GedaraWaga</span>
        </div>
        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-slate-600">
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden fixed inset-0 z-40 bg-white pt-20 px-6"
          >
            <nav className="flex flex-col gap-4">
              {navItems.map((item) => (
                <Link 
                  key={item.to} 
                  to={item.to}
                  onClick={() => setIsMenuOpen(false)}
                  className={`flex items-center gap-4 p-4 rounded-2xl ${
                    location.pathname === item.to ? 'bg-green-600 text-white' : 'bg-slate-50 text-slate-700'
                  }`}
                >
                  <item.icon />
                  <span className="text-lg font-medium">{item.label}</span>
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1 p-4 md:p-10 overflow-auto">
        {children}
      </main>
    </div>
  );
};

export default Layout;
