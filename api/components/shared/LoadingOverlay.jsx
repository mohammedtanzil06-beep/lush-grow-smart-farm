import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const MESSAGES = [
  '🌱 Analyzing your farm...',
  '🔍 Checking soil data...',
  '🤖 AI Mitra thinking...',
  '📊 Getting best advice...',
  '🌾 Almost ready...',
];

export default function LoadingOverlay({ show, message }) {
  const displayMsg = message || MESSAGES[Math.floor(Math.random() * MESSAGES.length)];

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-foreground/40 backdrop-blur-sm z-50 flex items-center justify-center"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="bg-card rounded-2xl p-8 shadow-2xl flex flex-col items-center gap-4 mx-6"
          >
            <div className="relative">
              <motion.div
                className="w-16 h-16 rounded-full border-4 border-primary/20 border-t-primary"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
              />
 