import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { StageProps } from '../types';

const StagePersonal: React.FC<StageProps> = ({ onNext }) => {
  return (
    <div className="perspective-1000 w-full flex justify-center px-4">
      <motion.div 
        className="w-full max-w-lg transform-style-3d"
        initial={{ opacity: 0, y: 100, rotateX: 10 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        exit={{ opacity: 0, y: -50, rotateX: -10 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <motion.div 
          className="relative group transform-style-3d"
          animate={{ 
            rotateY: [0, 2, 0, -2, 0], 
            rotateX: [0, -2, 0, 2, 0],
            y: [0, -10, 0]
          }}
          transition={{ 
            duration: 6, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
        >
          {/* 3D Glow effect layer behind */}
          <div className="absolute -inset-2 bg-gradient-to-r from-pink-600 via-purple-600 to-pink-600 rounded-3xl blur-xl opacity-40 group-hover:opacity-70 transition duration-1000 group-hover:duration-200 translate-z-[-20px]"></div>
          
          <div className="relative p-8 md:p-14 bg-gray-900/60 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl text-center transform-style-3d">
            
            <motion.div
              animate={{ 
                scale: [1, 1.05, 1],
                z: [0, 20, 0] // Pop out in 3D
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="inline-block mb-8 transform-style-3d relative"
            >
              {/* Replaced Heart icon with Gem's photo */}
              <div className="w-32 h-32 md:w-40 md:h-40 relative rounded-full p-1 bg-gradient-to-br from-pink-400 via-purple-400 to-pink-400 shadow-[0_0_25px_rgba(236,72,153,0.5)]">
                <img 
                  src="./gem.jpg" 
                  alt="Gem" 
                  className="w-full h-full object-cover rounded-full border-4 border-black/20"
                />
                <div className="absolute -bottom-2 -right-2 bg-white text-pink-500 p-2 rounded-full shadow-lg">
                   <Heart className="w-5 h-5 fill-current" />
                </div>
              </div>
            </motion.div>

            <h3 className="text-3xl font-serif font-bold text-white mb-6 drop-shadow-md">
              To my dearest Gem,
            </h3>

            <p className="text-xl text-gray-100 leading-relaxed font-light mb-8 opacity-90">
              Thank you for being in my life. Every moment with you is a gift I cherish. I can’t wait to make more beautiful memories with you this year.
            </p>

            <p className="text-lg text-pink-200 font-medium italic mb-10 tracking-wide">
              Love always,<br/>
              <span className="text-2xl not-italic font-serif font-bold mt-2 block text-white">Jay</span>
            </p>

            <motion.button 
              onClick={onNext}
              className="w-full py-4 bg-gradient-to-r from-pink-600 to-purple-600 rounded-xl font-bold text-white shadow-xl hover:shadow-pink-500/40 transition-all duration-300 uppercase tracking-widest text-sm"
              whileHover={{ scale: 1.02, z: 10 }}
              whileTap={{ scale: 0.98 }}
            >
              Open My Heart
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default StagePersonal;