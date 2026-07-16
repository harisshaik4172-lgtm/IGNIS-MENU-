import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Info, Leaf, Flame, Sparkles, Beer, Wine, GlassWater } from 'lucide-react';

const TagBadge = ({ tag }) => {
  const getStyle = () => {
    switch (tag.toLowerCase()) {
      case 'veg': return 'bg-green-500/10 text-green-500 border-green-500/20';
      case 'non-veg': return 'bg-red-500/10 text-red-500 border-red-500/20';
      case 'signature': return 'bg-molten-gold/10 text-molten-gold border-molten-gold/20';
      case 'alcoholic': return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      default: return 'bg-white/5 text-champagne/60 border-white/10';
    }
  };

  return (
    <span className={`px-2 py-0.5 rounded-full text-[10px] uppercase tracking-widest border ${getStyle()}`}>
      {tag}
    </span>
  );
};

const ItemDetail = ({ item, onClose }) => {
  if (!item) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center px-4 pb-4 sm:items-center">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm"
      />
      
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="relative w-full max-w-md bg-stone-dark border border-white/10 rounded-t-[2.5rem] sm:rounded-[2.5rem] overflow-hidden shadow-2xl"
      >
        {/* Handle for mobile */}
        <div className="w-12 h-1 bg-white/10 rounded-full mx-auto mt-4 sm:hidden" />
        
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors"
        >
          <X className="w-5 h-5 text-champagne/60" />
        </button>

        <div className="p-8 pt-10 space-y-6">
          <div className="space-y-2">
            <div className="flex flex-wrap gap-2">
              {item.tags?.map((tag, idx) => (
                <TagBadge key={idx} tag={tag} />
              ))}
            </div>
            <h2 className="text-3xl font-serif gold-text-gradient">{item.name}</h2>
            <p className="text-2xl font-sans font-bold text-ivory">₹{item.price.toLocaleString()}</p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2 text-molten-gold/60">
              <Info className="w-4 h-4" />
              <span className="text-[10px] uppercase tracking-[0.2em] font-semibold">Description</span>
            </div>
            <p className="text-champagne/80 leading-relaxed text-sm italic font-serif">
              "{item.description}"
            </p>
          </div>

          {/* Decorative Divider */}
          <div className="flex items-center gap-4 py-4 opacity-20">
            <div className="h-px flex-1 bg-molten-gold" />
            <Sparkles className="w-4 h-4 text-molten-gold" />
            <div className="h-px flex-1 bg-molten-gold" />
          </div>

          <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
            <p className="text-[9px] text-champagne/40 uppercase tracking-[0.2em] text-center">
              View-only menu • Prices exclusive of taxes
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ItemDetail;
