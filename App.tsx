
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import GardenPlanner from './pages/GardenPlanner';
import AIDoctor from './pages/AIDoctor';
import Community from './pages/Community';

const GardenList = () => (
  <div className="flex items-center justify-center h-[60vh] text-slate-400 font-medium">
    Detailed garden list coming soon in v1.2...
  </div>
);

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/garden" element={<GardenList />} />
          <Route path="/planner" element={<GardenPlanner />} />
          <Route path="/community" element={<Community />} />
          <Route path="/doctor" element={<AIDoctor />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
