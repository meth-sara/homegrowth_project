
import React, { useState } from 'react';
import { Search, Filter, BadgeCheck, MapPin, Tag, ShoppingCart, Repeat, Heart } from 'lucide-react';
import { MOCK_MARKET } from '../constants';
import { motion } from 'framer-motion';

const Community: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'All' | 'Buy' | 'Swap' | 'Donate'>('All');

  const filteredItems = MOCK_MARKET.filter(item => 
    activeFilter === 'All' || item.type === activeFilter
  );

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black text-slate-800 mb-2">Harvest Exchange</h2>
          <p className="text-slate-500 text-lg">Trade your excess yields with local urban farmers nearby.</p>
        </div>
        <div className="relative w-full md:w-96">
          <input 
            type="text" 
            placeholder="Search produce or location..." 
            className="w-full pl-12 pr-6 py-4 rounded-2xl bg-white border border-slate-100 shadow-soft focus:ring-2 focus:ring-green-400 outline-none"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
        </div>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
        {['All', 'Buy', 'Swap', 'Donate'].map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter as any)}
            className={`px-8 py-3 rounded-full font-bold transition-all ${
              activeFilter === filter 
                ? 'bg-green-600 text-white shadow-lg shadow-green-200' 
                : 'bg-white text-slate-600 border border-slate-100 hover:bg-slate-50'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredItems.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white rounded-[40px] overflow-hidden shadow-soft border border-slate-100 group"
          >
            <div className="relative h-56 overflow-hidden">
              <img src={item.imageUrl} className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-700" alt={item.title} />
              <div className="absolute top-4 left-4">
                <span className={`px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest shadow-lg ${
                  item.type === 'Buy' ? 'bg-blue-600 text-white' :
                  item.type === 'Swap' ? 'bg-orange-500 text-white' : 'bg-red-500 text-white'
                }`}>
                  {item.type}
                </span>
              </div>
              <div className="absolute top-4 right-4">
                <button className="w-10 h-10 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center text-slate-400 hover:text-red-500 transition-colors shadow-sm">
                  <Heart size={20} />
                </button>
              </div>
            </div>

            <div className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <img 
                  src={`https://ui-avatars.com/api/?name=${encodeURIComponent(item.seller)}&background=16a34a&color=fff`} 
                  className="w-10 h-10 rounded-full border border-slate-100" 
                  alt={item.seller}
                />
                <div>
                  <div className="flex items-center gap-1">
                    <span className="text-sm font-bold text-slate-800">{item.seller}</span>
                    {item.isVerified && <BadgeCheck size={14} className="text-blue-500" />}
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                    <MapPin size={10} />
                    {item.location}
                  </div>
                </div>
              </div>

              <h3 className="text-2xl font-black text-slate-800 mb-2">{item.title}</h3>
              
              <div className="flex items-center justify-between mt-8">
                <span className="text-2xl font-black text-green-600">
                  {item.price || (item.type === 'Swap' ? 'Swap Offer' : 'Free')}
                </span>
                <button className={`p-4 rounded-2xl transition-all shadow-lg ${
                  item.type === 'Buy' ? 'bg-slate-900 text-white hover:bg-black shadow-slate-200' :
                  item.type === 'Swap' ? 'bg-orange-50 text-orange-600 hover:bg-orange-100 shadow-orange-50' :
                  'bg-red-50 text-red-600 hover:bg-red-100 shadow-red-50'
                }`}>
                  {item.type === 'Buy' ? <ShoppingCart size={22} /> : 
                   item.type === 'Swap' ? <Repeat size={22} /> : <Heart size={22} />}
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Community;
