const multer = require('multer'); // Import multer middleware for handling multipart/form-data (file uploads)
const path = require('path'); // Import Node.js path module for file extension handling

const storage = multer.diskStorage({ // Configure storage engine for uploaded files
    destination: (req, file, cb) => { // Define directory where files are stored
        cb(null, 'uploads/'); // Save files in the root 'uploads/' folder
    },
    filename: (req, file, cb) => { // Define unique naming convention for stored files
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9); // Generate unique timestamp suffix
        cb(null, uniqueSuffix + path.extname(file.originalname)); // Combine unique suffix with original file extension
    }
});

const fileFilter = (req, file, cb) => { // Define filter function to validate uploaded file types
    const allowedTypes = /jpeg|jpg|png/; // Regular expression for allowed image extensions
    const extName = allowedTypes.test(path.extname(file.originalname).toLowerCase()); // Test extension
    const mimeType = allowedTypes.test(file.mimetype); // Test MIME type
    if (extName && mimeType) { // If valid image type
        cb(null, true); // Accept file
    } else { // If invalid format
        cb(new Error('Only .png, .jpg and .jpeg image formats are allowed!'), false); // Reject file with error
    }
};

const upload = multer({ // Initialize multer upload instance with configuration options
    storage: storage, // Apply disk storage settings
    limits: { fileSize: 2 * 1024 * 1024 }, // Set maximum file size limit to 2MB
    fileFilter: fileFilter // Apply file validation filter
});

module.exports = upload; // Export configured multer middleware
