const ItemModel = require('../models/itemModel');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
exports.listItems = asyncHandler(async (req, res) => {
    const q = req.listQuery;
    const { rows, total } = await ItemModel.getAll(q);
    res.status(200).json({
        success: true,
        count: rows.length,
        total,
        page: q.page,
        totalPages: Math.ceil(total / q.limit),
        data: rows
    });
});

exports.getItem = asyncHandler(async (req, res) => {
    const item = await ItemModel.getById(req.params.id);
    if (!item) throw new AppError('Item listing not found', 404);
    res.status(200).json({ success: true, data: item });
});

exports.createItem = asyncHandler(async (req, res) => {
    const item = await ItemModel.create(req.body);
    res.status(201).json({ success: true, message: 'Item created successfully', data: item });
});

exports.updateItem = asyncHandler(async (req, res) => {
    const item = await ItemModel.update(req.params.id, req.body);
    if (!item) throw new AppError('Item listing not found for update', 404);
    res.status(200).json({ success: true, message: 'Item updated successfully', data: item });
});

exports.deleteItem = asyncHandler(async (req, res) => {
    const deleted = await ItemModel.delete(req.params.id);
    if (!deleted) throw new AppError('Item listing not found for deletion', 404);
    res.status(200).json({ 
        success: true, message: 'Item deleted successfully'
    });
});