
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Microscope, ArrowRight, CheckCircle2, Circle, Trees } from 'lucide-react';
import PlantCard from '../components/PlantCard';
import { MOCK_PLANTS } from '../constants';

const Dashboard: React.FC = () => {
  const [tasks, setTasks] = React.useState([
    { id: 1, text: 'Water the Chilies', completed: false },
    { id: 2, text: 'Fertilize the Tomatoes', completed: true },
    { id: 3, text: 'Check Sweet Basil for aphids', completed: false },
    { id: 4, text: 'Add organic mulch to Brinjal pot', completed: false },
  ]);

  const toggleTask = (id: number) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  return (
    <div className="space-y-10 pb-10">
      {/* Hero Section */}
      <section className="relative h-[400px] rounded-[40px] overflow-hidden bg-emerald-900 group">
        <img 
          src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&q=80&w=1200" 
          alt="Home garden" 
          className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-overlay group-hover:scale-105 transition-transform duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent p-12 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-5xl font-black text-white mb-4 leading-tight">
              Grow your own food,<br />
              <span className="text-green-400">right at home.</span>
            </h2>
            <p className="text-xl text-slate-200 max-w-md mb-8">
              Transform your balcony or rooftop into a lush, edible oasis with the power of technology.
            </p>
            <div className="flex gap-4">
              <Link 
                to="/doctor" 
                className="flex items-center gap-3 bg-[#16a34a] text-white px-8 py-4 rounded-2xl font-bold hover:bg-green-700 transition-all shadow-xl shadow-green-900/40"
              >
                <Microscope size={24} />
                Scan My Plant
              </Link>
              <Link 
                to="/planner" 
                className="flex items-center gap-3 bg-white text-slate-900 px-8 py-4 rounded-2xl font-bold hover:bg-slate-100 transition-all shadow-xl shadow-black/10"
              >
                Plan Garden
                <ArrowRight size={20} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Plant List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-bold text-slate-800">My Living Garden</h3>
            <Link to="/garden" className="text-green-600 font-semibold flex items-center gap-2 hover:gap-3 transition-all">
              See all <ArrowRight size={18} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {MOCK_PLANTS.map((plant) => (
              <PlantCard key={plant.id} plant={plant} />
            ))}
          </div>
        </div>

        {/* Task List */}
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-slate-800">To-Do Today</h3>
          <div className="bg-white rounded-[32px] p-8 shadow-soft border border-slate-100">
            <div className="space-y-4">
              {tasks.map((task) => (
                <div 
                  key={task.id} 
                  onClick={() => toggleTask(task.id)}
                  className={`flex items-center gap-4 p-4 rounded-2xl cursor-pointer transition-all ${
                    task.completed ? 'bg-slate-50 text-slate-400' : 'bg-green-50 text-slate-800 hover:bg-green-100'
                  }`}
                >
                  {task.completed ? (
                    <CheckCircle2 className="text-green-500 shrink-0" />
                  ) : (
                    <Circle className="text-slate-300 shrink-0" />
                  )}
                  <span className={`font-medium ${task.completed ? 'line-through' : ''}`}>
                    {task.text}
                  </span>
                </div>
              ))}
            </div>
            
            <button className="w-full mt-8 py-4 border-2 border-dashed border-slate-200 rounded-2xl text-slate-500 font-bold hover:border-green-400 hover:text-green-600 transition-all">
              + Add Custom Task
            </button>
          </div>

          <div className="bg-[#8d5524] rounded-[32px] p-8 text-white relative overflow-hidden">
            <div className="relative z-10">
              <h4 className="text-xl font-bold mb-2">Gardening Tip</h4>
              <p className="text-orange-100 opacity-90 italic">
                "Banana peels are a great source of potassium for your tomato plants. Bury them shallowly near the base!"
              </p>
            </div>
            <div className="absolute -bottom-4 -right-4 opacity-10">
              <Trees size={120} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
