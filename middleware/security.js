// API Key चेक करने वाला गार्ड
const verifyApiKey = (req, res, next) => {
    const apiKey = req.headers['x-api-key'];
    // तू अपनी मर्जी की कोई भी सीक्रेट की रख सकता है
    const mySecretKey = 'my_super_secret_instagram_key_2026';

    if (!apiKey || apiKey !== mySecretKey) {
        return res.status(403).json({ success: false, message: "Unauthorized! Invalid or missing API Key." });
    }
    next();
};

module.exports = { verifyApiKey };
