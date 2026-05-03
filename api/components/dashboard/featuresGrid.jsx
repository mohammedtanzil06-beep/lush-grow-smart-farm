import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const FEATURES = [
  { id: 'crop', emoji: '🌾', label: 'Crop Tips', color: 'from-emerald-400 to-green-600', path: '/crop' },
  { id: 'pest', emoji: '🐛', label: 'Pest Help', color: 'from-red-400 to-rose-600', path: '/pest' },
  { id: 'business', emoji: '💰', label: 'Business', color: 'from-amber-400 to-yellow-600', path: '/business' },
  { id: 'fertilizer', emoji: '🧪', label: 'Fertilizer', color: 'from-purple-400 to-violet-600', path: '/fertilizer' },
  { id: 'camera', emoji: '📷', label: 'Scan Crop', color: 'from-blue-400 to-cyan-600', path: '/camera' },
  { id: 'voice', emoji: '🎤', label: 'Voice Help', color: 'from-pink-400 to-fuchsia-600', path: '/voice' },
  { id: 'tech', emoji: '🤖', label: 'Farm Tech', color: 'from-teal-400 to-emerald-600', path: '/tech' },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

const item = {
  hidden: { opacity: 0, y: 30, scale: 0.9 },
  show: { opacity: 1, y: 0, scale: 1 },
};

export default function FeatureGrid() {
  const navigate = useNavigate();

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-2 gap-4 px-4"
    >
      {FEATURES.map((f) => (
        <motion.button
          key={f.id}
          variants={item}
          whileTap={{ scale: 0.92 }}
          whileHover={{ scale: 1.03 }}
          onClick={() => navigate(f.path)}
          className={`bg-gradient-to-br ${f.color} rounded-2xl p-5 flex flex-col items-center justify-center gap-2 shadow-lg min-h-[130px] active:shadow-md transition-shadow`}
        >
          <span className="text-5xl drop-shadow-md">{f.emoji}</span>
          <span className="text-white font-nunito font-extrabold text-base tracking-wide">{f.label}</span>
        </motion.button>
      ))}
    </motion.div>
  );
}