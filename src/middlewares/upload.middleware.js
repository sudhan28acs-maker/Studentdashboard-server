const multer = require('multer');
const path = require('path');

const storage = multer.memoryStorage();
const allowed_extensions = ['.jpg', '.jpeg', '.png', '.gif'];

const fileFilter = (req, file, cb) => {
    const extension = path.extname(file.originalname).toLowerCase();
    const allowed_main_types = ['image/jpeg', 'image/png', 'image/gif'];
    if (allowed_extensions.includes(extension) && allowed_main_types.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error('Invalid file type. Only image files are allowed.'));
    }
};

const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: { fileSize: 2 * 1024 * 1024 },
    fileFilter: fileFilter
});
module.exports = upload;
