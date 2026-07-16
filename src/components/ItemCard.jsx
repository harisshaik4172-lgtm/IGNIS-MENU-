import React from 'react';
import { motion } from 'framer-motion';

// FSSAI standard symbols
const FSSAIVeg = () => (
  <svg width="13" height="13" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Vegetarian">
    <rect x="1.5" y="1.5" width="13" height="13" rx="1" stroke="#22c55e" strokeWidth="2"/>
    <circle cx="8" cy="8" r="3.5" fill="#22c55e"/>
  </svg>
);

const FSSAINonVeg = () => (
  <svg width="13" height="13" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Non-Vegetarian">
    <rect x="1.5" y="1.5" width="13" height="13" rx="1" stroke="#ef4444" strokeWidth="2"/>
    <circle cx="8" cy="8" r="3.5" fill="#ef4444"/>
  </svg>
);

// Only show the FSSAI symbol that matches the item's dietary tag
const FSSAIBadge = ({ tags }) => {
  if (!tags) return null;
  
  let tagArray = [];
  try {
    tagArray = typeof tags === 'string' ? JSON.parse(tags) : tags;
  } catch (e) {
    tagArray = [tags]; // fallback to single string
  }

  if (!Array.isArray(tagArray) || tagArray.length === 0) return null;
  
  const tagList = tagArray.map(t => String(t).toLowerCase());
  if (tagList.includes('veg')) return <FSSAIVeg />;
  if (tagList.includes('non-veg')) return <FSSAINonVeg />;
  return null;
};

const ItemCard = ({ item, onClick }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onClick(item)}
      className="group py-6 flex flex-col gap-2 cursor-pointer relative border-b border-molten-gold/15 last:border-0"
    >
      <div className="flex justify-between items-start gap-4">
        {/* Left: name + description */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-1.5">
            <FSSAIBadge tags={item.tags} />
            <h3 className="text-lg font-serif font-medium text-ivory/95 group-hover:text-molten-gold transition-colors leading-snug">
              {item.name}
            </h3>
          </div>
          <p className="text-[13px] text-champagne/40 line-clamp-2 leading-relaxed pr-6">
            {item.description}
          </p>
        </div>

        <div className="text-right flex-shrink-0 pt-1.5">
          <p
            className="text-[14px] font-bold text-molten-gold/90 tracking-tighter leading-none"
            style={{ fontFamily: "Inter, -apple-system, sans-serif" }}
          >
            {item.price > 0 ? Number(item.price).toLocaleString('en-IN') : '—'}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default ItemCard;
