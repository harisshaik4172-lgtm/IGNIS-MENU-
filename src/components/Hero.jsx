import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

const Hero = ({ onExplore }) => {
  return (
    <div className="flex-1 flex flex-col justify-center items-center px-8 text-center relative min-h-screen overflow-hidden">
      
      {/* 1. Background Image - Version 2 (No People) */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url('/cave-bg-v2.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundColor: '#0a0a0a'
        }}
      />

      {/* 2. Overlays - Darker to make text POP */}
      <div className="absolute inset-0 z-[1] bg-black/40" />
      <div className="absolute inset-0 z-[2] bg-gradient-to-t from-black via-black/20 to-black/60" />

      {/* 3. Corner Ornaments */}
      <div className="absolute top-8 left-6 z-[5] opacity-60">
        <svg width="32" height="32" viewBox="0 0 40 40" fill="none" stroke="#c8930a" strokeWidth="1">
          <path d="M2,2 L2,20 M2,2 L20,2" />
          <circle cx="2" cy="2" r="1.5" fill="#c8930a" />
        </svg>
      </div>
      <div className="absolute top-8 right-6 z-[5] opacity-60 scale-x-[-1]">
        <svg width="32" height="32" viewBox="0 0 40 40" fill="none" stroke="#c8930a" strokeWidth="1">
          <path d="M2,2 L2,20 M2,2 L20,2" />
          <circle cx="2" cy="2" r="1.5" fill="#c8930a" />
        </svg>
      </div>

      {/* 4. Content Area */}
      <div className="relative z-10 flex flex-col items-center">
        
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 px-5 py-1.5 border border-molten-gold/40 rounded-full text-[10px] tracking-[0.4em] text-molten-gold font-bold uppercase bg-black/60 backdrop-blur-md"
        >
          CLUB • KITCHEN • BREWERY
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-6xl font-serif gold-text-gradient tracking-[0.25em] mb-4 select-none drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]"
        >
          IGNIS
        </motion.h1>

        {/* Decorative Divider */}
        <div className="flex items-center gap-4 mb-6 opacity-80">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-molten-gold" />
          <div className="w-1.5 h-1.5 rotate-45 border border-molten-gold bg-molten-gold/20" />
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-molten-gold" />
        </div>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-champagne tracking-[0.35em] text-[11px] font-medium uppercase mb-12 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]"
        >
          Where Fire Meets Legacy
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          onClick={onExplore}
          className="group flex items-center gap-3 bg-black/60 border border-molten-gold/40 px-10 py-4 rounded-full text-ivory tracking-[0.2em] uppercase text-xs hover:bg-molten-gold/10 hover:border-molten-gold transition-all"
        >
          Explore Menu
          <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </motion.button>
      </div>

      {/* NO gold vertical line here! */}
    </div>
  );
};

export default Hero;
