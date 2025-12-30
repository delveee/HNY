import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { StageProps } from '../types';

const StageMessage: React.FC<StageProps> = ({ onNext }) => {
  // Auto-advance after reading time or let user click
  // We'll let user click to keep control, but show button after text finishes
  
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 1.5, // Slow stagger for reading time
        delayChildren: 0.5
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20, filter: 'blur(4px)' },
    show: { 
      opacity: 1, 
      y: 0, 
      filter: 'blur(0px)',
      transition: { duration: 1, ease: "easeOut" } 
    }
  };

  return (
    <motion.div 
      className="max-w-xl w-full px-6 flex flex-col items-center text-center"
      initial="hidden"
      animate="show"
      exit={{ opacity: 0, y: -20, filter: 'blur(10px)', transition: { duration: 0.5 } }}
    >
      <motion.div variants={container} className="space-y-8 font-serif text-2xl md:text-3xl leading-relaxed text-pink-50">
        <motion.p variants={item}>
          As the new year begins...
        </motion.p>
        <motion.p variants={item} className="text-white/90">
          I want you to know...
        </motion.p>
        <motion.div variants={item} className="relative py-4">
          <span className="absolute -inset-1 bg-gradient-to-r from-pink-500/0 via-pink-500/20 to-pink-500/0 blur-lg"></span>
          <p className="relative font-semibold bg-clip-text text-transparent bg-gradient-to-r from-amber-200 via-white to-amber-200 drop-shadow-sm">
            You are my favorite part of every year 💫
          </p>
        </motion.div>
      </motion.div>

      <motion.div 
        className="mt-16"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 5.5, duration: 1 }}
      >
        <button 
          onClick={onNext}
          className="group flex flex-col items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors duration-300"
        >
          <span>Ready for the countdown?</span>
          <div className="p-3 rounded-full bg-white/5 border border-white/10 group-hover:bg-white/10 group-hover:scale-110 transition-all duration-300">
            <ChevronRight className="w-6 h-6" />
          </div>
        </button>
      </motion.div>
    </motion.div>
  );
};

export default StageMessage;