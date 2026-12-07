const express = require('express'); // Import express framework
const router = express.Router(); // Create router instance
const ItemModel = require('../models/itemModel'); // Import ItemModel
const verifyToken = require('../middleware/authMiddleware'); // Import JWT authentication middleware
const authorizeRoles = require('../middleware/roleMiddleware'); // Import role authorization middleware
const upload = require('../middleware/uploadMiddleware'); // Import multer upload middleware

// GET: Public search, filtering, and pagination endpoint
router.get('/', async (req, res, next) => {
    try {
        const { search, category, minPrice, maxPrice, page = 1, limit = 10 } = req.query; // Extract query parameters with default pagination values
        const offset = (Number(page) - 1) * Number(limit); // Calculate SQL offset for pagination
        const items = await ItemModel.getFilteredAndPaged(search, category, minPrice, maxPrice, limit, offset); // Fetch items from database model
        res.status(200).json({ success: true, count: items.length, data: items }); // Return success JSON response
    } catch (error) {
        next(error); // Forward error to handler
    }
});

// GET: Retrieve a single item by ID
router.get('/:id', async (req, res, next) => {
    try {
        const item = await ItemModel.getById(req.params.id);
        if (!item) {
            return res.status(404).json({ success: false, message: 'Item listing not found' });
        }
        res.status(200).json({ success: true, data: item });
    } catch (error) {
        next(error);
    }
});

// POST: Protected route for 'seller' role with image upload
router.post('/', verifyToken, authorizeRoles('seller'), upload.single('image'), async (req, res, next) => {
    try {
        const { title, price, category } = req.body; // Extract text fields from request body
        if (!title || !price || !category) { // Validate required listing fields
            return res.status(400).json({ success: false, message: 'Please provide title, price, and category.' });
        }
        const imageUrl = req.file ? `/uploads/${req.file.filename}` : null; // Generate image path URL if file was uploaded successfully
        const newItem = await ItemModel.create({ // Create item record in database
            title,
            price,
            category,
            image_url: imageUrl,
            user_id: req.user.id // Assign seller user ID from authenticated token payload
        });
        res.status(201).json({ success: true, message: 'Listing created successfully', data: newItem }); // Return 201 Created response
    } catch (error) {
        next(error);
    }
});

// PUT: Update an existing item listing (owner only)
router.put('/:id', verifyToken, authorizeRoles('seller'), async (req, res, next) => {
    try {
        const item = await ItemModel.getById(req.params.id);
        if (!item) {
            return res.status(404).json({ success: false, message: 'Item listing not found for update' });
        }
        if (item.user_id !== req.user.id) {
            return res.status(403).json({ success: false, message: 'Forbidden: You can only update your own listings.' });
        }
        const { title, price, category } = req.body;
        const updatedItem = await ItemModel.update(req.params.id, {
            title: title || item.title,
            price: price || item.price,
            category: category || item.category,
            image_url: item.image_url
        });
        res.status(200).json({ success: true, message: 'Item updated successfully', data: updatedItem });
    } catch (error) {
        next(error);
    }
});

// DELETE: Protected route (restricted to listing owner with seller role)
router.delete('/:id', verifyToken, authorizeRoles('seller'), async (req, res, next) => {
    try {
        const item = await ItemModel.getById(req.params.id); // Retrieve item by ID to verify ownership
        if (!item) {
            return res.status(404).json({ success: false, message: 'Item listing not found.' });
        }
        if (item.user_id !== req.user.id) { // Enforce ownership: verify that the logged-in seller created this listing
            return res.status(403).json({ success: false, message: 'Forbidden: You can only delete your own listings.' });
        }
        await ItemModel.delete(req.params.id); // Execute deletion
        res.status(200).json({ success: true, message: 'Listing deleted successfully.' }); // Return success response
    } catch (error) {
        next(error);
    }
});

module.exports = router; // Export item router
