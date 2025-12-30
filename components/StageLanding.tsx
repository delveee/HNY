import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { StageProps } from '../types';

const StageLanding: React.FC<StageProps> = ({ onNext }) => {
  return (
    <div className="perspective-1000 w-full flex justify-center">
      <motion.div 
        className="flex flex-col items-center justify-center text-center max-w-md w-full transform-style-3d"
        initial={{ opacity: 0, rotateX: 20, z: -100 }}
        animate={{ opacity: 1, rotateX: 0, z: 0 }}
        exit={{ opacity: 0, rotateX: -20, z: -100, filter: 'blur(10px)' }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20, rotateY: 180 }}
          animate={{ opacity: 1, y: 0, rotateY: 0 }}
          transition={{ delay: 0.5, duration: 1.2, type: "spring" }}
          className="mb-8 relative transform-style-3d"
        >
          <div className="absolute -inset-4 bg-pink-500/30 blur-2xl rounded-full opacity-60 animate-pulse"></div>
          <Heart className="w-20 h-20 text-pink-500 fill-pink-500 animate-bounce-slow drop-shadow-[0_0_25px_rgba(236,72,153,0.6)]" />
        </motion.div>

        <motion.h1 
          className="text-5xl md:text-7xl font-serif font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-200 via-white to-pink-200 mb-6 drop-shadow-lg"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          Hey Gem ❤️
        </motion.h1>

        <motion.p 
          className="text-xl text-gray-300 font-light tracking-wide mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          I made something special for you
        </motion.p>

        <motion.button
          onClick={onNext}
          className="px-10 py-5 bg-white/5 backdrop-blur-md border border-white/20 rounded-full text-white font-medium tracking-wider hover:bg-white/10 transition-all duration-500 shadow-[0_0_20px_rgba(255,255,255,0.05)] group relative overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.2, duration: 0.8 }}
          whileHover={{ 
            scale: 1.05, 
            boxShadow: "0 0 30px rgba(236, 72, 153, 0.5)",
            textShadow: "0 0 8px rgba(255,255,255,0.8)" 
          }}
          whileTap={{ scale: 0.95 }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out"></div>
          <span className="flex items-center gap-3 relative z-10 text-lg">
            Tap to Begin
            <Heart className="w-5 h-5 group-hover:text-pink-400 group-hover:fill-pink-400 transition-colors duration-300" />
          </span>
        </motion.button>
      </motion.div>
    </div>
  );
};

export default StageLanding;