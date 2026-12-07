const db = require('../config/db'); // Import database connection pool

class ItemModel { // Define ItemModel class for item database queries
    static async getFilteredAndPaged(search, category, minPrice, maxPrice, limit, offset) { // Method for advanced queries with search, filters, and pagination
        let query = 'SELECT * FROM items WHERE 1=1'; // Base SQL query statement with always-true condition
        let params = []; // Initialize array for query binding parameters

        if (search) { // If search keyword is provided
            query += ' AND title LIKE ?'; // Append title filter condition
            params.push(`%${search}%`); // Push wildcard search parameter
        }

        if (category) { // If category filter is provided
            query += ' AND category = ?'; // Append category condition
            params.push(category); // Push category parameter
        }

        if (minPrice !== undefined && minPrice !== null) { // If minimum price is provided
            query += ' AND price >= ?'; // Append minimum price condition
            params.push(Number(minPrice)); // Push minPrice parameter
        }

        if (maxPrice !== undefined && maxPrice !== null) { // If maximum price is provided
            query += ' AND price <= ?'; // Append maximum price condition
            params.push(Number(maxPrice)); // Push maxPrice parameter
        }

        query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?'; // Append sorting, limit, and offset clauses for pagination
        params.push(Number(limit), Number(offset)); // Push limit and offset numeric parameters

        const [rows] = await db.query(query, params); // Execute query with parameters
        return rows; // Return filtered results array
    }

    static async getById(id) { // Method to fetch an item by unique ID
        const [rows] = await db.execute('SELECT * FROM items WHERE id = ?', [id]); // Execute parameterized query
        return rows[0]; // Return single item object
    }

    static async create(data) { // Method to insert a new item listing
        const { title, price, category, image_url, user_id } = data; // Destructure item attributes
        const [result] = await db.execute( // Execute insert query
            'INSERT INTO items (title, price, category, image_url, user_id) VALUES (?, ?, ?, ?, ?)',
            [title, price, category, image_url || null, user_id] // Insert parameters
        );
        return { id: result.insertId, ...data }; // Return created item object with generated ID
    }

    static async update(id, data) { // Method to update an item listing by ID
        const { title, price, category, image_url } = data;
        const [result] = await db.execute(
            'UPDATE items SET title = ?, price = ?, category = ?, image_url = ? WHERE id = ?',
            [title, price, category, image_url || null, id]
        );
        if (result.affectedRows === 0) return null;
        return { id, ...data };
    }

    static async delete(id) { // Method to delete an item listing by ID
        const [result] = await db.execute('DELETE FROM items WHERE id = ?', [id]); // Execute delete query
        return result.affectedRows > 0; // Return true if deletion was successful
    }
}

module.exports = ItemModel; // Export ItemModel class
