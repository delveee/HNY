import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { StageProps } from '../types';

const StageCountdown: React.FC<StageProps> = ({ onNext }) => {
  const [count, setCount] = useState(3);

  useEffect(() => {
    if (count > 0) {
      const timer = setTimeout(() => setCount(count - 1), 1200); // Slightly slower than a second for drama
      return () => clearTimeout(timer);
    } else {
      onNext();
    }
  }, [count, onNext]);

  return (
    <div className="flex items-center justify-center h-full w-full">
      <AnimatePresence mode="wait">
        <motion.div
          key={count}
          initial={{ opacity: 0, scale: 0.5, filter: 'blur(10px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          exit={{ opacity: 0, scale: 1.5, filter: 'blur(10px)' }}
          transition={{ duration: 0.5, ease: "backOut" }}
          className="relative"
        >
          {count > 0 && (
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-amber-500 blur-3xl opacity-30 animate-pulse-fast"></div>
              <h1 className="text-9xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-400 drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]">
                {count}
              </h1>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default StageCountdown;