import React from 'react';
import { motion } from 'framer-motion';

const StageFinal: React.FC = () => {
  return (
    <div className="perspective-1000 fixed inset-0 w-full h-full flex items-center justify-center overflow-hidden">
      
      {/* Background Photos Layer */}
      <motion.div 
        className="absolute inset-0 z-0 flex flex-col md:flex-row"
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
      >
        <div className="relative w-full h-1/2 md:h-full md:w-1/2">
          <img 
            src="./gem.jpg" 
            alt="Gem" 
            className="w-full h-full object-cover"
          />
          {/* Gradient Overlay for blending */}
          <div className="absolute inset-0 bg-gradient-to-b md:bg-gradient-to-r from-transparent to-black/40"></div>
        </div>
        <div className="relative w-full h-1/2 md:h-full md:w-1/2">
          <img 
            src="./jay.jpg" 
            alt="Jay" 
            className="w-full h-full object-cover"
          />
           {/* Gradient Overlay for blending */}
           <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-l from-transparent to-black/40"></div>
        </div>
        
        {/* Cinematic Foggy Glass Overlay */}
        <div className="absolute inset-0 bg-purple-950/40 backdrop-blur-[3px] z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60 z-10"></div>
      </motion.div>

      {/* Content Layer */}
      <motion.div 
        className="flex flex-col items-center justify-center text-center transform-style-3d z-20 relative p-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 0.5 }}
      >
        <div className="relative transform-style-3d">
          {/* Animated Glow Halo */}
          <motion.div 
            className="absolute inset-0 bg-pink-500 blur-[120px] opacity-30 rounded-full pointer-events-none"
            animate={{ 
              opacity: [0.3, 0.6, 0.3], 
              scale: [1, 1.2, 1] 
            }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          />
          
          <motion.h1 
            className="relative text-6xl md:text-9xl font-serif font-bold text-white tracking-tighter transform-style-3d drop-shadow-2xl"
            initial={{ scale: 0.8, opacity: 0, rotateX: 30 }}
            animate={{ scale: 1, opacity: 1, rotateX: 0 }}
            transition={{ duration: 2, ease: "easeOut" }}
          >
            <motion.span 
              className="block bg-clip-text text-transparent bg-gradient-to-b from-white via-pink-100 to-pink-300 drop-shadow-[0_4px_10px_rgba(0,0,0,0.5)]"
              animate={{ z: 30 }} 
            >
              Forever
            </motion.span>
            <motion.span 
              className="block mt-2 bg-clip-text text-transparent bg-gradient-to-b from-pink-300 via-purple-300 to-purple-600 drop-shadow-[0_4px_10px_rgba(0,0,0,0.5)]"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1, z: 60 }} 
              transition={{ delay: 0.5, duration: 1.5 }}
            >
              Yours
            </motion.span>
          </motion.h1>
        </div>

        <motion.div 
          className="mt-24 backdrop-blur-md bg-black/20 p-6 rounded-2xl border border-white/10 shadow-xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.5, duration: 1.5 }}
        >
          <div className="text-3xl md:text-4xl text-white font-serif italic mb-2 drop-shadow-lg">Gem & Jay</div>
          <div className="text-pink-200/80 font-sans text-sm tracking-[0.4em] uppercase">
            2026 & Beyond
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default StageFinal;