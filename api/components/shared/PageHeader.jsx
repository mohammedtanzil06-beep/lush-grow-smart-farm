import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function PageHeader({ title, emoji, subtitle }) {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center gap-3 p-4 pb-2"
    >
      <motion.button
        whileTap={{ scale: 0.85 }}
        onClick={() => navigate('/')}
        className="w-11 h-11 rounded-full bg-card border border-border flex items-center justify-center shadow-sm"
      >
        <ArrowLeft className="w-5 h-5 text-foreground" />
      </motion.button>
      <div className="flex items-center gap-2">
        <span className="text-3xl">{emoji}</span>
        <div>
          <h1 className="text-xl font-nunito font-extrabold text-foreground">{title}</h1>
          {subtitle && <p className="text-xs font-nunito text-muted-foreground">{subtitle}</p>}
        </div>
      </div>
    </motion.div>
  );
}