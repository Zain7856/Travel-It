const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadDir = path.join(__dirname, '../uploads');
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({
    storage: storage,
    limits: {
        fileSize: 5 * 1024 * 1024, // 5MB limit
    },
    fileFilter: (req, file, cb) => {
        const allowedTypes = /jpeg|jpg|png|gif|pdf|doc|docx/;
        const extname = path.extname(file.originalname).toLowerCase();
        const mimetype = file.mimetype;
        
        if (allowedTypes.test(extname) && allowedTypes.test(mimetype)) {
            return cb(null, true);
        } else {
            cb(new Error('Invalid file type. Only JPEG, PNG, GIF, PDF, DOC, DOCX files are allowed.'));
        }
    }
});

// Upload single file
router.post('/single', upload.single('file'), (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }

        const file = req.file;
        const fileUrl = `/uploads/${file.filename}`;
        
        res.json({
            message: 'File uploaded successfully',
            file: {
                id: file.filename,
                originalName: file.originalname,
                mimetype: file.mimetype,
                size: file.size,
                url: fileUrl
            }
        });
    } catch (error) {
        console.error('Upload error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Upload multiple files
router.post('/multiple', upload.array('files', 5), (req, res) => {
    try => {
        if (!req.files || req.files.length === 0) {
            return res.status(400).json({ error: 'No files uploaded' });
        }

        const uploadedFiles = req.files.map(file => ({
            id: file.filename,
            originalName: file.originalname,
            mimetype: file.mimetype,
            size: file.size,
            url: `/uploads/${file.filename}`
        }));
        
        res.json({
            message: `${req.files.length} files uploaded successfully`,
            files: uploadedFiles
        });
    } catch (error) {
        console.error('Multiple upload error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Upload user avatar
router.post('/avatar', upload.single('avatar'), (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }

        const file = req.file;
        const fileUrl = `/uploads/avatars/${file.filename}`;
        
        res.json({
            message: 'Avatar uploaded successfully',
            avatar: {
                id: file.filename,
                originalName: file.originalname,
                mimetype: file.mimetype,
                size: file.size,
                url: fileUrl
            }
        });
    } catch (error) {
        console.error('Avatar upload error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Upload document
router.post('/document', upload.single('document'), (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }

        const file = req.file;
        const fileUrl = `/uploads/documents/${file.filename}`;
        
        res.json({
            message: 'Document uploaded successfully',
            document: {
                id: file.filename,
                originalName: file.originalname,
                mimetype: file.mimetype,
                size: file.size,
                url: fileUrl
            }
        });
    } catch (error) {
        console.error('Document upload error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Get file info
router.get('/file/:filename', (req, res) => {
    try {
        const { filename } = req.params;
        const filePath = path.join(__dirname, '../uploads', filename);
        
        if (!fs.existsSync(filePath)) {
            return res.status(404).json({ error: 'File not found' });
        }
        
        const stats = fs.statSync(filePath);
        const fileUrl = `/uploads/${filename}`;
        
        res.json({
            filename,
            url: fileUrl,
            size: stats.size,
            createdAt: stats.birthtime,
            modifiedAt: stats.mtime,
            type: path.extname(filename)
        });
    } catch (error) {
        console.error('Get file info error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Download file
router.get('/download/:filename', (req, res) => {
    try {
        const { filename } = req.params;
        const filePath = path.join(__dirname, '../uploads', filename);
        
        if (!fs.existsSync(filePath)) {
            return res.status(404).json({ error: 'File not found' });
        }
        
        res.download(filePath, filename);
    } catch (error) {
        console.error('Download file error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Delete file
router.delete('/:filename', (req, res) => {
    try {
        const { filename } = req.params;
        const filePath = path.join(__dirname, '../uploads', filename);
        
        if (!fs.existsSync(filePath)) {
            return res.status(404).json({ error: 'File not found' });
        }
        
        fs.unlinkSync(filePath);
        
        res.json({ 
            message: 'File deleted successfully',
            filename
        });
    } catch (error) {
        console.error('Delete file error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Get upload statistics
router.get('/stats', (req, res) => {
    try {
        const uploadsDir = path.join(__dirname, '../uploads');
        
        if (!fs.existsSync(uploadsDir)) {
            return res.json({ 
                totalFiles: 0,
                totalSize: 0,
                byType: {}
            });
        }
        
        const files = fs.readdirSync(uploadsDir);
        let totalSize = 0;
        const byType = {};
        
        files.forEach(file => {
            const filePath = path.join(uploadsDir, file);
            const stats = fs.statSync(filePath);
            const ext = path.extname(file).toLowerCase();
            
            totalSize += stats.size;
            byType[ext] = (byType[ext] || 0) + 1;
        });
        
        res.json({
            totalFiles: files.length,
            totalSize,
            byType
        });
    } catch (error) {
        console.error('Upload stats error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Clean up old files
router.delete('/cleanup', (req, res) => {
    try {
        const uploadsDir = path.join(__dirname, '../uploads');
        
        if (!fs.existsSync(uploadsDir)) {
            return res.json({ 
                message: 'Uploads directory does not exist',
                deleted: 0
            });
        }
        
        const files = fs.readdirSync(uploadsDir);
        const now = Date.now();
        const oneWeekAgo = now - (7 * 24 * 60 * 60 * 1000);
        let deletedCount = 0;
        
        files.forEach(file => {
            const filePath = path.join(uploadsDir, file);
            const stats = fs.statSync(filePath);
            
            // Delete files older than 1 week
            if (stats.mtime < oneWeekAgo) {
                fs.unlinkSync(filePath);
                deletedCount++;
            }
        });
        
        res.json({ 
            message: `Cleaned up ${deletedCount} old files`,
            deleted: deletedCount
        });
    } catch (error) {
        console.error('Cleanup error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Create directories for uploads
router.post('/init', (req, res) => {
    try {
        const directories = ['uploads', 'uploads/avatars', 'uploads/documents', 'uploads/temp'];
        const created = [];
        
        directories.forEach(dir => {
            const dirPath = path.join(__dirname, '..', dir);
            if (!fs.existsSync(dirPath)) {
                fs.mkdirSync(dirPath, { recursive: true });
                created.push(dir);
            }
        });
        
        res.json({ 
            message: 'Upload directories initialized',
            created
        });
    } catch (error) {
        console.error('Init upload directories error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
