import path from 'path';
import multer from 'multer';

// const storage = multer.diskStorage({
//     destination: 'uploads/',
//     filename: (req, file, cb) => {
//         cb(null, Date.now()+path.extname(file.originalname));
        
//     }
// })

const storage = multer.memoryStorage(); // Store files in memory

const fileFilter = (req, file, cb) => {
    const allowedFileTypes = ['.jpeg', '.jpg', '.png', '.gif', '.webp'];
    const allowedMimeTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    if (
        allowedFileTypes.includes(path.extname(file.originalname).toLowerCase()) &&
        allowedMimeTypes.includes(file.mimetype)
    ) {
        cb(null, true);
    } else {
        const error = new Error('Only JPEG, PNG, GIF, and WebP images are allowed');
        error.statusCode = 400;
        cb(error, false);
    }
};

const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: 1024 * 1024 * 2 // 2MB limit
    }   
});
export default upload;