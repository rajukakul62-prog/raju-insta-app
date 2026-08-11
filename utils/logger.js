// यह फाइल हर आने-जाने वाली रिक्वेस्ट को ट्रैक करेगी ताकि पता रहे सर्वर पर क्या हो रहा है
const requestLogger = (req, res, next) => {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${req.method} request to ${req.url}`);
    next();
};

module.exports = { requestLogger };
