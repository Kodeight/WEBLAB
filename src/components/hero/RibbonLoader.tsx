import React from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface RibbonLoaderProps {
  isLoading: boolean;
  progress: number;
}

export const RibbonLoader: React.FC<RibbonLoaderProps> = ({ isLoading, progress }) => {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 z-40 flex flex-col items-center justify-center bg-[#0D1321] pointer-events-none"
        >
          {/* Minimal 3-dash loader reference */}
          <div className="flex items-center gap-2 mb-4">
            <motion.div
              className="w-5 h-[2px] bg-white rounded-full"
              animate={{ opacity: [0.2, 1, 0.2] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut', delay: 0 }}
            />
            <motion.div
              className="w-5 h-[2px] bg-white rounded-full"
              animate={{ opacity: [0.2, 1, 0.2] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
            />
            <motion.div
              className="w-5 h-[2px] bg-white rounded-full"
              animate={{ opacity: [0.2, 1, 0.2] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
            />
          </div>

          <div className="font-mono-tech text-[11px] tracking-widest text-[#8A95A5] uppercase">
            WEBLAB // {Math.round(progress)}%
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
