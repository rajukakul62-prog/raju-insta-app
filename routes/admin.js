const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const dbFile = path.join(__dirname, '../config/database.json'); // या तेरी डेटा फाइल का नाम

// मालिक (Admin) द्वारा किसी भी यूजर या उसकी पोस्ट/आईडी को उड़ाने (Ban/Delete) का रूट
router.delete('/api/admin/delete-user/:id', (req, res) => {
    const targetUserId = req.params.id;
    
    // यहाँ तू अपनी मास्टर एडमिन की चेक लगा सकता है
    // मान ले मालिक की आईडी 'raju_admin_owner' है
    const adminKey = req.headers['x-admin-key'];
    if (adminKey !== 'raju_master_owner_2026') {
        return res.status(403).json({ success: false, message: "Unauthorized! Only the owner can delete users." });
    }

    // डेटाबेस से उस यूजर को ब्लॉक या डिलीट करने का लॉजिक
    res.json({ success: true, message: `User ${targetUserId} has been permanently deleted by the Owner!` });
});

module.exports = router;
