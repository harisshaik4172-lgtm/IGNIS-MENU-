const fs = require('fs');

const raw = JSON.parse(fs.readFileSync('raw_api_data.json'));
const itemsArray = raw.menu.menu_items;
const items = {};
itemsArray.forEach(item => { items[item.id] = item; });
const courses = raw.menu.courses || {};

// ─────────────────────────────────────────────────────────────────────────────
// Dish-specific description generator
// Uses the item name and the raw ingredients list (description field from API)
// to craft a professional 2-3 line description suitable for a premium menu card.
// ─────────────────────────────────────────────────────────────────────────────
function buildDescription(item, categoryName) {
  const rawDesc = (item.description || '').trim();
  const name = item.name || '';
  const n = name.toLowerCase();
  const cn = categoryName.toLowerCase();

  // If the raw description is already a full sentence (>60 chars), use it directly.
  if (rawDesc.length > 60) return rawDesc;

  // Use raw ingredients as the basis of a crafted description
  const ingredients = rawDesc ? `Prepared with ${rawDesc}.` : '';

  // Category / item-specific professional descriptions
  if (cn.includes('tandoor')) {
    if (n.includes('tikka') || n.includes('kebab') || n.includes('boti'))
      return `${ingredients ? ingredients + ' ' : ''}A slow-marinated delicacy cooked to perfection in our clay tandoor, delivering smoky, charred flavours with every bite.`;
    if (n.includes('chop') || n.includes('lamb'))
      return `${ingredients ? ingredients + ' ' : ''}Premium cuts marinated overnight in aromatic spices and slow-cooked in the tandoor, served with a house-crafted dip.`;
    if (n.includes('paneer'))
      return `${ingredients ? ingredients + ' ' : ''}Thick cottage cheese cubes marinated in a vibrant spice blend and kissed by the tandoor flame for a golden, smoky finish.`;
    return `${ingredients ? ingredients + ' ' : ''}A signature tandoor creation, marinated in house spices and roasted to a perfect char — bold flavours, timeless technique.`;
  }
  if (cn.includes('asian')) {
    if (n.includes('dim sum') || n.includes('dumpling') || n.includes('har gow') || n.includes('siu mai') || n.includes('basket'))
      return `${ingredients ? ingredients + ' ' : ''}Hand-crafted dim sum prepared by our Asian kitchen specialists — delicate parcels with richly seasoned fillings and a silky steamed texture.`;
    if (n.includes('prawn') || n.includes('shrimp'))
      return `${ingredients ? ingredients + ' ' : ''}Plump prawns prepared in the Asian tradition, balanced with aromatic aromatics and a glossy finishing glaze.`;
    if (n.includes('chicken'))
      return `${ingredients ? ingredients + ' ' : ''}A classic Asian chicken preparation bursting with umami depth, crafted with wok-fired technique and premium sauces.`;
    return `${ingredients ? ingredients + ' ' : ''}An authentic Asian delicacy crafted by our skilled kitchen, balancing bold aromatics with clean, precise flavours.`;
  }
  if (cn.includes('sushi')) {
    return `${ingredients ? ingredients + ' ' : ''}Meticulously prepared by our sushi master using premium-grade ingredients — each piece a harmony of texture and subtle flavour.`;
  }
  if (cn.includes('pizza')) {
    return `${ingredients ? ingredients + ' ' : ''}Wood-fired to a crisp, blistered perfection, topped with carefully selected premium ingredients for a refined Italian experience.`;
  }
  if (cn.includes('european') || cn.includes('continental')) {
    return `${ingredients ? ingredients + ' ' : ''}A refined European plate crafted with classical techniques, featuring premium ingredients and elegant plating.`;
  }
  if (cn.includes('indian')) {
    if (n.includes('biryani') || n.includes('rice'))
      return `${ingredients ? ingredients + ' ' : ''}Slow-cooked in the dum style, layering fragrant basmati with richly spiced premium ingredients for an indulgent, aromatic experience.`;
    if (n.includes('butter') || n.includes('makhani'))
      return `${ingredients ? ingredients + ' ' : ''}A timeless Indian classic simmered in a velvety tomato-butter sauce, infused with warming spices and finished with cream.`;
    return `${ingredients ? ingredients + ' ' : ''}An authentic Indian preparation rooted in culinary tradition — rich, aromatic, and crafted with premium, hand-selected spices.`;
  }
  if (cn.includes('turkish')) {
    return `${ingredients ? ingredients + ' ' : ''}Inspired by the vibrant flavours of Turkey, this dish brings together heritage spices, charred proteins, and bold Mediterranean notes.`;
  }
  if (cn.includes('bakery') || cn.includes('pastry') || cn.includes('dessert')) {
    return `${ingredients ? ingredients + ' ' : ''}A refined confection created by our pastry team — a delicate balance of texture and sweetness for the perfect conclusion to your experience.`;
  }

  // Liquor-related descriptions
  if (cn.includes('cocktail')) {
    if (n.toLowerCase().includes('signature') || cn.includes('signature'))
      return `${ingredients ? ingredients + ' ' : ''}An IGNIS signature creation — a carefully balanced cocktail with hand-selected spirits, fresh aromatics, and a dramatic, smoke-kissed finish.`;
    return `${ingredients ? ingredients + ' ' : ''}A masterfully crafted cocktail blending premium spirits with fresh botanicals, designed to awaken the senses and set the mood for the evening.`;
  }
  if (cn.includes('whisky') || cn.includes('malt') || cn.includes('bourbon')) {
    return `${ingredients ? ingredients + ' ' : ''}A distinguished expression of fine whisky — rich in oak, vanilla, and caramel notes, best savoured neat or on a single block of ice.`;
  }
  if (cn.includes('gin')) {
    return `${ingredients ? ingredients + ' ' : ''}A premium botanical gin served to your preference — the floral and herbal complexity makes it a refined choice for the discerning palate.`;
  }
  if (cn.includes('vodka')) {
    return `${ingredients ? ingredients + ' ' : ''}An ultra-smooth premium vodka, crystal-clear and crisp — the mark of a classic, best enjoyed ice-cold or in a signature IGNIS mix.`;
  }
  if (cn.includes('rum')) {
    return `${ingredients ? ingredients + ' ' : ''}A carefully selected rum carrying warm, molasses-rich notes with a smooth, lingering finish — a perfect companion for the IGNIS evening.`;
  }
  if (cn.includes('tequila')) {
    return `${ingredients ? ingredients + ' ' : ''}100% agave tequila, served to your preference — earthy, citrus-bright, and best experienced as part of the IGNIS drinking culture.`;
  }
  if (cn.includes('wine') || cn.includes('champagne') || cn.includes('sparkling')) {
    return `${ingredients ? ingredients + ' ' : ''}A curated selection from our wine cellar — elegant, expressive, and chosen to complement the full spectrum of the IGNIS dining experience.`;
  }
  if (cn.includes('beer')) {
    return `${ingredients ? ingredients + ' ' : ''}A premium crafted pour — golden, refreshing, and perfectly chilled to complement any occasion at IGNIS.`;
  }
  if (cn.includes('brandy') || cn.includes('cognac')) {
    return `${ingredients ? ingredients + ' ' : ''}A refined aged spirit with deep, complex notes of dried fruit and spice — the signature choice for a contemplative after-dinner moment.`;
  }

  // Beverage descriptions
  if (cn.includes('mocktail')) {
    return `${ingredients ? ingredients + ' ' : ''}A sophisticated non-alcoholic creation — vibrant, beautifully layered, and crafted with fresh fruits and artisanal syrups.`;
  }
  if (cn.includes('coffee')) {
    return `${ingredients ? ingredients + ' ' : ''}A premium coffee experience — expertly prepared from single-origin beans, delivering a rich, aromatic cup with a smooth, lingering finish.`;
  }
  if (cn.includes('tea')) {
    return `${ingredients ? ingredients + ' ' : ''}A curated tea selection, sourced from premier estates — delicately brewed to release its full bouquet of aromas and nuanced flavour.`;
  }
  if (cn.includes('beverage') || cn.includes('water') || cn.includes('soft')) {
    return `${ingredients ? ingredients + ' ' : ''}A refreshing premium beverage to complement your dining experience at IGNIS.`;
  }

  // Default fallback — always use any raw ingredients info
  if (rawDesc) {
    return `Crafted with ${rawDesc} — a premium selection presented by the IGNIS kitchen with meticulous attention to flavour and quality.`;
  }
  return 'A premium IGNIS creation — expertly prepared to deliver a memorable dining experience defined by quality, craft, and bold character.';
}

// ─────────────────────────────────────────────────────────────────────────────

let newMenu = {
  venue: {
    name: 'IGNIS',
    tagline: 'Where Fire Meets Legacy',
    location: 'Hyderabad',
    sections: ['Kitchen', 'Brewery', 'Nightlife']
  },
  categories: [],
  filters: ['Veg', 'Non-Veg', 'Spicy', 'Alcoholic', 'Signature', 'Chef Special']
};

let mainCats = {
  food:      { id: 'food',      name: 'Food',      icon: 'Utensils', subcategories: [] },
  liquor:    { id: 'liquor',    name: 'Liquor',    icon: 'Wine',     subcategories: [] },
  beverages: { id: 'beverages', name: 'Beverages', icon: 'Coffee',   subcategories: [] }
};

// Process both categories and courses
let allGroups = { ...raw.menu.categories, ...courses };

for (let key in allGroups) {
  let group = allGroups[key];
  let name  = group.name;
  let n     = name.toLowerCase();

  let itemsList = (group.menuItems || []).map(id => {
    let item = items[id];
    if (!item) return null;

    const price = (item.prices && item.prices.length > 0 && item.prices[0].price)
      ? Number(item.prices[0].price.replace(/,/g, ''))
      : 0;

    // Determine dietary tag correctly (food_type comes as a string from the API)
    // '1' = Veg, '2' = Non-Veg, '4' = Egg (treat as Non-Veg), '' = no dietary tag (spirits, water, etc.)
    let tags = [];
    if (item.food_type === '1')                            tags = ['Veg'];
    else if (item.food_type === '2' || item.food_type === '4') tags = ['Non-Veg'];
    // empty string → no dietary tag (alcoholic drinks, plain beverages)

    const description = buildDescription(item, name);

    return {
      id: item.id.toString(),
      name: item.name,
      price,
      description,
      tags
    };
  }).filter(Boolean);

  if (itemsList.length === 0) continue;

  let sub = { name, items: itemsList };

  if (
    n.includes('cocktail') || n.includes('wine') || n.includes('whisky') ||
    n.includes('vodka')    || n.includes('gin')  || n.includes('rum')    ||
    n.includes('tequila')  || n.includes('beer') || n.includes('malt')   ||
    n.includes('brandy')   || n.includes('shooter') || n.includes('cognac') ||
    n.includes('liqueur')  || n.includes('negroni') || n.includes('champagne') ||
    n.includes('sparkling') || n.includes('irish')  || n.includes('american') ||
    n.includes('japanese')
  ) {
    mainCats.liquor.subcategories.push(sub);
  } else if (
    n.includes('beverage') || n.includes('mocktail') || n.includes('coffee') ||
    n.includes('tea')      || n.includes('water')    || n.includes('soft')
  ) {
    mainCats.beverages.subcategories.push(sub);
  } else {
    mainCats.food.subcategories.push(sub);
  }
}

// Order: Food → Liquor → Beverages
newMenu.categories = [mainCats.food, mainCats.liquor, mainCats.beverages];

fs.writeFileSync('src/data/menuData.json', JSON.stringify(newMenu, null, 2));
console.log(`Menu generated: ${mainCats.food.subcategories.length} Food subcats | ${mainCats.liquor.subcategories.length} Liquor subcats | ${mainCats.beverages.subcategories.length} Beverages subcats`);
