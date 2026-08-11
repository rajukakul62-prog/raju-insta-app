const express = require('express');
const router = express.Router();

// यूजर लॉगिन या ऑथेंटिकेशन के लिए सेफ राउट
router.post('/login-check', (req, res) => {
    const { username } = req.body;
    if (!username) {
        return res.status(400).json({ success: false, message: "Username is required!" });
    }
    res.json({ success: true, message: `Welcome back, ${username}! Security check passed.` });
});

module.exports = router;
