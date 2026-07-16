import React from 'react';
import { Search, X, Filter } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = ({ onBack, title, showSearch, toggleSearch, searchQuery, setSearchQuery }) => {
  return (
    <nav className="sticky top-0 z-50 glass-panel border-b border-molten-gold/10 px-6 py-4">
      <div className="flex items-center justify-between gap-4">
        {showSearch ? (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-1 flex items-center bg-black/40 rounded-full px-4 py-2 border border-molten-gold/5"
          >
            <Search className="w-4 h-4 text-champagne/40 mr-2" />
            <input 
              autoFocus
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dishes..."
              className="bg-transparent border-none outline-none text-ivory text-sm flex-1 placeholder:text-champagne/20"
            />
            <button onClick={toggleSearch}>
              <X className="w-4 h-4 text-champagne/60" />
            </button>
          </motion.div>
        ) : (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-4 cursor-pointer"
              onClick={onBack}
            >
              <h2 className="text-xl font-serif gold-text-gradient tracking-widest">{title}</h2>
            </motion.div>
            <div className="flex items-center gap-3">
              <button 
                onClick={toggleSearch}
                className="p-2 hover:bg-white/5 rounded-full transition-colors"
              >
                <Search className="w-5 h-5 text-champagne/80" />
              </button>
            </div>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
