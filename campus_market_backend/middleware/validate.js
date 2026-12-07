const AppError = require('../utils/AppError');

// ----------------------------------------------------------------
// validateId
// ----------------------------------------------------------------
const validateId = (req, res, next) => {
    const id = Number(req.params.id);
    // Number.isInteger is a function reference – it must be called
    if (!Number.isInteger(id) || id < 1) {
        return next(new AppError('id must be a positive whole number', 400));
    }
    req.params.id = id;
    next();
};

// ----------------------------------------------------------------
// validateItem  (POST / PUT body)
// ----------------------------------------------------------------
const validateItem = (req, res, next) => {
    const { title, price, category, seller } = req.body || {};
    const errors = [];

    // title
    if (typeof title !== 'string' || title.trim() === '') {
        errors.push('title must be a non-empty string');
    } else if (title.trim().length > 255) {
        errors.push('title must be at most 255 characters');
    }

    // price  — typeof price should equal 'number', not Number (the constructor)
    if (typeof price !== 'number' || !Number.isFinite(price) || price < 0 || price > 99999999.99) {
        errors.push('price must be a finite number between 0 and 99 999 999.99');
    }

    // category
    if (typeof category !== 'string' || category.trim() === '') {
        errors.push('category must be a non-empty string');
    } else if (category.trim().length > 100) {
        errors.push('category must be at most 100 characters');
    }

    // seller (optional)
    if (seller !== undefined && seller !== null) {
        if (typeof seller !== 'string' || seller.length > 100) {
            errors.push('seller must be text of at most 100 characters');
        }
    }

    if (errors.length > 0) return next(new AppError('Validation failed', 400, errors));

    // Sanitise / normalise
    req.body = {
        title:    title.trim(),
        price:    Math.round(price * 100) / 100,
        category: category.trim(),
        seller:   seller && seller.trim() ? seller.trim() : 'Anonymous'
    };
    next();
};

// ----------------------------------------------------------------
// validateListQuery  (GET ?page=&limit=&search=&category=&minPrice=&maxPrice=)
// ----------------------------------------------------------------
const validateListQuery = (req, res, next) => {
    // Fix: query params live on req.query, not req.page.query
    const page  = req.query.page  === undefined ? 1  : Number(req.query.page);
    const limit = req.query.limit === undefined ? 20 : Number(req.query.limit);
    const { search, category, minPrice, maxPrice } = req.query;
    const errors = [];

    if (!Number.isInteger(page)  || page  < 1)         errors.push('page must be a whole number >= 1');
    if (!Number.isInteger(limit) || limit < 1 || limit > 100) errors.push('limit must be a whole number between 1 and 100');
    if (minPrice !== undefined && Number.isNaN(Number(minPrice))) errors.push('minPrice must be a number');
    if (maxPrice !== undefined && Number.isNaN(Number(maxPrice))) errors.push('maxPrice must be a number');

    // Fix: error.length (not error.legth)
    if (errors.length > 0) return next(new AppError('Invalid query parameters', 400, errors));

    req.listQuery = {
        page,
        limit,
        offset:   (page - 1) * limit,          // Fix: was "ofset"
        search:   typeof search   === 'string' ? search.trim()   : '',
        category: typeof category === 'string' ? category.trim() : '',
        minPrice: minPrice === undefined ? null : Number(minPrice),
        maxPrice: maxPrice === undefined ? null : Number(maxPrice)
    };

    next();
};

module.exports = { validateId, validateItem, validateListQuery };
