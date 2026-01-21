
import React from 'react';
import { Droplets, Calendar, Activity } from 'lucide-react';
import { Plant } from '../types';
import { motion } from 'framer-motion';

const PlantCard: React.FC<{ plant: Plant }> = ({ plant }) => {
  const healthColor = {
    Excellent: 'text-green-600 bg-green-50',
    Good: 'text-emerald-600 bg-emerald-50',
    Fair: 'text-amber-600 bg-amber-50',
    Poor: 'text-red-600 bg-red-50',
  }[plant.health];

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-white rounded-3xl overflow-hidden shadow-soft border border-slate-100 group"
    >
      <div className="relative h-48 overflow-hidden">
        <img 
          src={plant.imageUrl} 
          alt={plant.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
        />
        <div className="absolute top-4 right-4">
          <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${healthColor}`}>
            {plant.health}
          </span>
        </div>
      </div>
      
      <div className="p-5">
        <h3 className="text-xl font-bold text-slate-800 mb-1">{plant.name}</h3>
        <p className="text-sm text-slate-500 mb-4">{plant.type}</p>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2 text-slate-600">
            <Droplets size={16} className="text-blue-500" />
            <div className="flex flex-col">
              <span className="text-[10px] uppercase font-bold text-slate-400">Watered</span>
              <span className="text-sm font-medium">{plant.lastWatered}</span>
            </div>
          </div>
          <div className="flex items-center gap-2 text-slate-600">
            <Calendar size={16} className="text-orange-500" />
            <div className="flex flex-col">
              <span className="text-[10px] uppercase font-bold text-slate-400">Harvest</span>
              <span className="text-sm font-medium">{plant.harvestDays === 0 ? 'Ready!' : `${plant.harvestDays} days`}</span>
            </div>
          </div>
        </div>

        <button className="w-full mt-6 py-2 bg-slate-50 text-slate-700 font-semibold rounded-xl hover:bg-green-600 hover:text-white transition-colors">
          View Logs
        </button>
      </div>
    </motion.div>
  );
};

export default PlantCard;
