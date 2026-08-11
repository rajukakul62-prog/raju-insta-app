const express = require('express');
const router = express.Router();

// पर्सनल फॉलो करने का रूट
router.post('/api/follow', (req, res) => {
    const { followerId, targetUserId } = req.body;
    
    // यहाँ लॉजिक होगा कि सिर्फ targetUserId के फॉलोअर में followerId जुड़ेगा
    // बाकी किसी दूसरे यूजर को इससे कोई मतलब नहीं होगा
    
    res.json({ 
        success: true, 
        message: `Successfully followed user ${targetUserId}`,
        targetUser: targetUserId,
        action: "followed"
    });
});

// अनफॉलो करने का रूट
router.post('/api/unfollow', (req, res) => {
    const { followerId, targetUserId } = req.body;
    
    res.json({ 
        success: true, 
        message: `Successfully unfollowed user ${targetUserId}`,
        targetUser: targetUserId,
        action: "unfollowed"
    });
});

module.exports = router;
