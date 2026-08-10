const express = require('express');
const router = express.Router();
const multer = require('multer');
const upload = multer({ dest: 'uploads/' });

module.exports = function(io) {
    // यहाँ बाद में रील्स अपलोड और व्यूज़ का पूरा सिस्टम आएगा
    router.post('/upload', upload.single('reelFile'), (req, res) => {
        console.log('Reel uploaded:', req.file.filename);
        res.json({ success: true, message: "Reel system ready!" });
    });
    return router;
};
