// सिंपल रेट लिमिटर - जो ज्यादा रिक्वेस्ट भेजेगा उसे रोक देगा
const requestCounts = {};

const rateLimiter = (req, res, next) => {
    const ip = req.ip || req.connection.remoteAddress;
    const currentTime = Date.now();
    
    if (!requestCounts[ip]) {
        requestCounts[ip] = { count: 1, startTime: currentTime };
    } else {
        // अगर 1 मिनट के अंदर 50 से ज्यादा रिक्वेस्ट भेजी तो ब्लॉक कर दो
        if (currentTime - requestCounts[ip].startTime < 60000) {
            requestCounts[ip].count += 1;
            if (requestCounts[ip].count > 50) {
                return res.status(429).json({ success: false, message: "Too many requests! Slow down." });
            }
        } else {
            requestCounts[ip] = { count: 1, startTime: currentTime };
        }
    }
    next();
};

module.exports = { rateLimiter };
