import React from 'react';
import { Mic, MicOff } from 'lucide-react';
import { motion } from 'framer-motion';

export default function VoiceButton({ isListening, onPress, size = 'lg' }) {
  const sizes = {
    sm: 'w-12 h-12',
    md: 'w-16 h-16',
    lg: 'w-20 h-20',
  };

  return (
    <motion.button
      whileTap={{ scale: 0.9 }}
      whileHover={{ scale: 1.05 }}
      onClick={onPress}
      className={`${sizes[size]} rounded-full flex items-center justify-center shadow-lg transition-all duration-300 ${
        isListening
          ? 'bg-destructive text-destructive-foreground'
          : 'bg-primary text-primary-foreground'
      }`}
    >
      {isListening && (
        <motion.div
          className="absolute inset-0 rounded-full bg-destructive/30"
          animate={{ scale: [1, 1.5, 1] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        />
      )}
      {isListening ? <MicOff className="w-8 h-8 relative z-10" /> : <Mic className="w-8 h-8" />}
 