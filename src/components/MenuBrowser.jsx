import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './Navbar';
import ItemCard from './ItemCard';
import ItemDetail from './ItemDetail';

const MenuBrowser = ({ onBack }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Single selection state to prevent sync lag
  const [selection, setSelection] = useState({ catId: null, subId: null });
  
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    fetch('http://localhost:3001/api/menu')
      .then(res => res.json())
      .then(json => {
        setData(json);
        if (json.categories?.length > 0) {
          // Sort categories here to be 100% sure of the order
          const order = ['food', 'liquor', 'beverages'];
          const sorted = [...json.categories].sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
          setData({ ...json, categories: sorted });

          const firstCat = sorted[0];
          setSelection({
            catId: firstCat.id,
            subId: firstCat.subcategories?.[0]?.id || null
          });
        }
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const sortedCategories = useMemo(() => data?.categories || [], [data]);
  
  const currentCategory = useMemo(() => 
    sortedCategories.find(c => c.id === selection.catId) || sortedCategories[0],
    [sortedCategories, selection.catId]
  );

  const currentSubCategory = useMemo(() => 
    currentCategory?.subcategories?.find(s => s.id === selection.subId) || currentCategory?.subcategories?.[0],
    [currentCategory, selection.subId]
  );

  const handleCategoryClick = (catId) => {
    const cat = sortedCategories.find(c => c.id === catId);
    setSelection({
      catId,
      subId: cat?.subcategories?.[0]?.id || null
    });
    setShowSearch(false);
    setSearchQuery('');
  };

  const handleSubCategoryClick = (subId) => {
    setSelection(prev => ({ ...prev, subId }));
  };

  const searchResults = useMemo(() => {
    if (!searchQuery || !data) return [];
    const q = searchQuery.toLowerCase();
    const res = [];
    data.categories.forEach(cat => {
      cat.subcategories.forEach(sub => {
        sub.items.forEach(item => {
          if (item.name.toLowerCase().includes(q) || (item.description || '').toLowerCase().includes(q)) {
            res.push({ ...item, categoryName: cat.name, subCategoryName: sub.name });
          }
        });
      });
    });
    return res;
  }, [searchQuery, data]);

  if (loading) return (
    <div className="flex-1 flex flex-col justify-center items-center min-h-screen bg-charcoal">
      <div className="w-10 h-10 border-2 border-molten-gold border-t-transparent rounded-full animate-spin" />
      <p className="mt-5 text-champagne/60 text-xs tracking-[0.25em] uppercase animate-pulse">Loading Menu...</p>
    </div>
  );

  if (error || !data) return (
    <div className="flex-1 flex flex-col justify-center items-center min-h-screen px-6 text-center bg-charcoal">
      <p className="text-red-400 text-sm mb-6">Error loading menu: {error}</p>
      <button onClick={onBack} className="text-molten-gold text-xs uppercase tracking-widest border border-molten-gold/30 px-6 py-2 rounded-full">Go Back</button>
    </div>
  );

  return (
    <div className="flex-1 flex flex-col min-h-screen bg-charcoal">
      <Navbar
        onBack={onBack}
        title={currentCategory?.name?.toUpperCase() || 'MENU'}
        showSearch={showSearch}
        toggleSearch={() => { setShowSearch(!showSearch); setSearchQuery(''); }}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {!showSearch && (
        <div className="sticky top-[73px] z-40 bg-charcoal/95 backdrop-blur-md border-b border-white/5 py-3 overflow-x-auto no-scrollbar flex px-6 gap-8">
          {sortedCategories.map(cat => (
            <button
              key={cat.id}
              onClick={() => handleCategoryClick(cat.id)}
              className={`whitespace-nowrap text-xs tracking-[0.25em] uppercase transition-all relative pb-2 font-medium ${selection.catId === cat.id ? 'text-molten-gold' : 'text-champagne/40 hover:text-champagne/70'}`}
            >
              {cat.name}
              {selection.catId === cat.id && <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-[2px] bg-molten-gold rounded-full" />}
            </button>
          ))}
        </div>
      )}

      {!showSearch && currentCategory?.subcategories?.length > 0 && (
        <div className="sticky top-[116px] z-30 bg-charcoal/90 backdrop-blur-xl border-b border-white/5 py-3 overflow-x-auto no-scrollbar flex px-5 gap-3">
          {currentCategory.subcategories.map(sub => (
            <button
              key={sub.id}
              onClick={() => handleSubCategoryClick(sub.id)}
              className={`whitespace-nowrap text-[10px] tracking-wider uppercase transition-all px-4 py-1.5 rounded-full border ${selection.subId === sub.id ? 'bg-molten-gold/15 text-molten-gold border-molten-gold/40' : 'bg-white/5 text-champagne/40 border-white/10 hover:bg-white/10 hover:text-champagne/70'}`}
            >
              {sub.name}
            </button>
          ))}
        </div>
      )}

      <div className="flex-1 px-5 pt-6 pb-28">
        <AnimatePresence mode="wait">
          {showSearch ? (
            <motion.div key="search" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col">
              <p className="text-[10px] text-champagne/40 uppercase tracking-widest mb-6 px-1">
                {searchQuery ? `${searchResults.length} result${searchResults.length !== 1 ? 's' : ''} for "${searchQuery}"` : 'Start typing to search...'}
              </p>
              {searchResults.map((item, idx) => <ItemCard key={`${item.id}-${idx}`} item={item} onClick={setSelectedItem} />)}
            </motion.div>
          ) : (
            <motion.div 
              key={`${selection.catId}-${selection.subId}`} 
              initial={{ opacity: 0, y: 8 }} 
              animate={{ opacity: 1, y: 0 }} 
              exit={{ opacity: 0 }} 
              transition={{ duration: 0.2 }}
            >
              {currentSubCategory && (
                <>
                  <div className="flex items-center gap-3 mb-5">
                    <h3 className="text-[10px] uppercase tracking-[0.3em] text-molten-gold/80 font-bold whitespace-nowrap">{currentSubCategory.name}</h3>
                    <div className="h-px flex-1 bg-molten-gold/10" />
                    <span className="text-[9px] text-champagne/30 tracking-widest">{currentSubCategory.items?.length || 0} ITEMS</span>
                  </div>
                  <div className="flex flex-col">
                    {currentSubCategory.items?.map(item => <ItemCard key={item.id} item={item} onClick={setSelectedItem} />)}
                  </div>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {selectedItem && <ItemDetail item={selectedItem} onClose={() => setSelectedItem(null)} />}
      </AnimatePresence>

      <footer className="py-6 text-center border-t border-white/5 mx-5">
        <p className="text-[9px] uppercase tracking-widest text-champagne/20">IGNIS Hyderabad • Kitchen • Brewery • Nightlife</p>
      </footer>
    </div>
  );
};

export default MenuBrowser;
