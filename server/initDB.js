const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: 'haris@25',
};

async function initDB() {
  let connection;
  try {
    // 1. Connect without database to create it if it doesn't exist
    connection = await mysql.createConnection(dbConfig);
    console.log("Connected to MySQL.");
    
    await connection.query('CREATE DATABASE IF NOT EXISTS IGNIS;');
    console.log("Database 'IGNIS' created or already exists.");
    
    // Switch to the database
    await connection.query('USE IGNIS;');

    // 2. Create tables
    await connection.query('DROP TABLE IF EXISTS items');
    await connection.query('DROP TABLE IF EXISTS subcategories');
    await connection.query('DROP TABLE IF EXISTS categories');

    await connection.query(`
      CREATE TABLE IF NOT EXISTS categories (
        id VARCHAR(50) PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        icon VARCHAR(100)
      );
    `);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS subcategories (
        id INT AUTO_INCREMENT PRIMARY KEY,
        category_id VARCHAR(50),
        name VARCHAR(255) NOT NULL,
        FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
      );
    `);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS items (
        id INT AUTO_INCREMENT PRIMARY KEY,
        original_id VARCHAR(50),
        subcategory_id INT,
        name VARCHAR(255) NOT NULL,
        price DECIMAL(10, 2) NOT NULL,
        description TEXT,
        tags JSON,
        FOREIGN KEY (subcategory_id) REFERENCES subcategories(id) ON DELETE CASCADE
      );
    `);

    console.log("Tables created successfully.");

    // 3. Clear existing data to avoid duplicates on re-run
    await connection.query('DELETE FROM items');
    await connection.query('DELETE FROM subcategories');
    await connection.query('DELETE FROM categories');

    // 4. Read menuData.json
    const dataPath = path.join(__dirname, '../src/data/menuData.json');
    const rawData = fs.readFileSync(dataPath, 'utf8');
    const menuData = JSON.parse(rawData);

    // 5. Seed Database
    for (const cat of menuData.categories) {
      await connection.query(
        'INSERT INTO categories (id, name, icon) VALUES (?, ?, ?)',
        [cat.id, cat.name, cat.icon || null]
      );

      for (const sub of cat.subcategories) {
        const [result] = await connection.query(
          'INSERT INTO subcategories (category_id, name) VALUES (?, ?)',
          [cat.id, sub.name]
        );
        const subcategoryId = result.insertId;

        for (const item of sub.items) {
          // Serialize tags array to JSON string for the JSON column
          const tagsJson = JSON.stringify(item.tags || []);
          await connection.query(
            'INSERT INTO items (original_id, subcategory_id, name, price, description, tags) VALUES (?, ?, ?, ?, ?, ?)',
            [item.id, subcategoryId, item.name, item.price, item.description, tagsJson]
          );
        }
      }
    }

    console.log("Database seeded successfully with all items!");
    
  } catch (error) {
    console.error("Error initializing database:", error);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

initDB();
