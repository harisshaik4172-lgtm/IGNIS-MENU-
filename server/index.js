const express = require('express');
const cors = require('cors');
const pool = require('./db');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Main endpoint to get the entire structured menu
app.get('/api/menu', async (req, res) => {
  try {
    // We want to reconstruct the JSON structure: categories -> subcategories -> items
    const [categories] = await pool.query("SELECT * FROM categories ORDER BY FIELD(id, 'food', 'liquor', 'beverages')");
    const [subcategories] = await pool.query('SELECT * FROM subcategories');
    const [items] = await pool.query('SELECT * FROM items');

    // Build the nested structure
    const structuredCategories = categories.map(cat => {
      const catSubcategories = subcategories
        .filter(sub => sub.category_id === cat.id)
        .map(sub => {
          const subItems = items
            .filter(item => item.subcategory_id === sub.id)
            .map(item => ({
              id: item.id,
              name: item.name,
              price: Number(item.price), // Ensure price is a number
              description: item.description,
              tags: item.tags // JSON column is auto-parsed by mysql2
            }));
          
          return {
            id: sub.id,
            name: sub.name,
            items: subItems
          };
        })
        .filter(sub => sub.items.length > 0); // Only include subcategories with items

      return {
        id: cat.id,
        name: cat.name,
        icon: cat.icon,
        subcategories: catSubcategories
      };
    }).filter(cat => cat.subcategories.length > 0);

    const responseData = {
      venue: {
        name: "IGNIS",
        tagline: "Where Fire Meets Legacy",
        location: "Hyderabad",
        sections: ["Kitchen", "Brewery", "Nightlife"]
      },
      categories: structuredCategories,
      filters: ["Veg", "Non-Veg", "Spicy", "Alcoholic", "Signature", "Chef Special"]
    };

    res.json(responseData);
  } catch (error) {
    console.error("Error fetching menu data:", error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
