import React from 'react';
import { motion } from 'framer-motion';
import { Volume2 } from 'lucide-react';
import { speakText, getLangCode } from '@/lib/useVoice';
import ReactMarkdown from 'react-markdown';

export default function AIResponseCard({ response, language = 'hindi' }) {
  if (!response) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card border border-border rounded-2xl p-5 shadow-lg mt-4"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xl">🤖</span>
            <span className="font-nunito font-bold text-primary text-sm">AI Mitra</span>
          </div>
          <div className="text-foreground font-nunito text-base leading-relaxed prose prose-sm max-w-none">
            <ReactMarkdown>{response}</ReactMarkdown>
          </div>
        </div>
        <motion.button
          whileTap={{ scale: 0.85 }}
          onClick={() => speakText(response, getLangCode(language))}
          className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0"
        >
          <Volume2 className="w-6 h-6 text-primary" />
        </motion.button>
      </div>
    </motion.div>
  );
}