
/// <reference types="@react-three/fiber" />
import React, { Suspense, useState } from 'react';
import * as THREE from 'three';
import { Canvas, ThreeElements } from '@react-three/fiber';
import { OrbitControls, ContactShadows, Environment, Text, Float } from '@react-three/drei';
import { Box, Plus, Trash2, Info } from 'lucide-react';
import { GardenItem } from '../types';
import { motion } from 'framer-motion';

// Simple 3D plant representations using primitives
const PlantModel = ({ type, position, isSelected, onClick }: { type: string, position: [number, number, number], isSelected: boolean, onClick: () => void }) => {
  const color = type === 'Tomato' ? '#ef4444' : type === 'Chili' ? '#22c55e' : '#a855f7';
  
  return (
    <group position={position} onClick={(e) => { e.stopPropagation(); onClick(); }}>
      {/* Pot */}
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.3, 0.2, 0.4, 32]} />
        <meshStandardMaterial color="#8d5524" roughness={0.8} />
      </mesh>
      
      {/* Plant Base */}
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 0.4, 8]} />
        <meshStandardMaterial color="#166534" />
      </mesh>

      {/* Foliage/Fruit */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh position={[0, 0.8, 0]}>
          <sphereGeometry args={[0.25, 16, 16]} />
          <meshStandardMaterial color={color} />
        </mesh>
      </Float>

      {isSelected && (
        <mesh position={[0, 0.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.45, 0.5, 32]} />
          <meshBasicMaterial color="#16a34a" />
        </mesh>
      )}

      <Text
        position={[0, 1.2, 0]}
        fontSize={0.15}
        color="black"
        anchorX="center"
        anchorY="middle"
      >
        {type}
      </Text>
    </group>
  );
};

const GardenPlanner: React.FC = () => {
  const [items, setItems] = useState<GardenItem[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const addItem = (type: GardenItem['type']) => {
    const newItem: GardenItem = {
      id: Math.random().toString(36).substring(7),
      type,
      position: [(Math.random() - 0.5) * 4, 0, (Math.random() - 0.5) * 4],
    };
    setItems([...items, newItem]);
    setSelectedId(newItem.id);
  };

  const removeItem = (id: string) => {
    setItems(items.filter(i => i.id !== id));
    if (selectedId === id) setSelectedId(null);
  };

  return (
    <div className="h-[calc(100vh-120px)] flex flex-col md:flex-row gap-6">
      <div className="w-full md:w-80 bg-white rounded-[32px] p-6 shadow-soft flex flex-col gap-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">3D Garden Planner</h2>
          <p className="text-sm text-slate-500">Design your urban oasis in virtual space before you plant.</p>
        </div>

        <div className="space-y-4 flex-1">
          <p className="text-xs font-bold uppercase text-slate-400 tracking-wider">Available Assets</p>
          {[
            { type: 'Tomato', color: 'bg-red-500' },
            { type: 'Chili', color: 'bg-green-500' },
            { type: 'Brinjal', color: 'bg-purple-500' }
          ].map((asset) => (
            <button
              key={asset.type}
              onClick={() => addItem(asset.type as any)}
              className="w-full flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-green-400 transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full ${asset.color} shadow-sm`} />
                <span className="font-semibold text-slate-700">{asset.type}</span>
              </div>
              <Plus className="text-slate-400 group-hover:text-green-500" />
            </button>
          ))}
        </div>

        {selectedId && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 bg-red-50 rounded-2xl border border-red-100 flex items-center justify-between"
          >
            <span className="text-red-800 font-medium">Selected Item</span>
            <button 
              onClick={() => removeItem(selectedId)}
              className="p-2 bg-white text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all shadow-sm"
            >
              <Trash2 size={18} />
            </button>
          </motion.div>
        )}

        <div className="p-4 bg-green-50 rounded-2xl flex items-start gap-3">
          <Info size={18} className="text-green-600 shrink-0 mt-0.5" />
          <p className="text-xs text-green-800">
            Use your mouse to rotate and zoom. Click a plant to select or delete it.
          </p>
        </div>
      </div>

      <div className="flex-1 bg-white rounded-[40px] shadow-soft overflow-hidden relative cursor-move border border-slate-100">
        <Suspense fallback={<div className="flex items-center justify-center h-full">Loading Planner...</div>}>
          <Canvas shadows camera={{ position: [5, 5, 5], fov: 50 }}>
            <color attach="background" args={['#f8fafc']} />
            <ambientLight intensity={0.7} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} shadow-mapSize={[512, 512]} castShadow />
            <pointLight position={[-10, -10, -10]} />
            
            {/* Ground Plane */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
              <planeGeometry args={[10, 10]} />
              <meshStandardMaterial color="#e2e8f0" />
            </mesh>
            <gridHelper args={[10, 10, '#cbd5e1', '#f1f5f9']} />

            {items.map((item) => (
              <PlantModel
                key={item.id}
                type={item.type}
                position={item.position}
                isSelected={selectedId === item.id}
                onClick={() => setSelectedId(item.id)}
              />
            ))}

            <ContactShadows position={[0, 0, 0]} opacity={0.4} scale={20} blur={2.4} far={4.5} />
            <Environment preset="city" />
            <OrbitControls makeDefault />
          </Canvas>
        </Suspense>

        <div className="absolute top-6 left-6 flex items-center gap-2 bg-white/80 backdrop-blur-md px-4 py-2 rounded-full border border-slate-200 shadow-sm pointer-events-none">
          <Box size={16} className="text-slate-400" />
          <span className="text-sm font-semibold text-slate-600">3D Simulation View</span>
        </div>
      </div>
    </div>
  );
};

export default GardenPlanner;
