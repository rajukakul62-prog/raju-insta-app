const fs = require('fs');
const path = require('path');

// यह फाइल चेक करेगी कि हमारा डेटा फोल्डर और फाइल्स सही से हैं या नहीं
const initDatabase = () => {
    const uploadsDir = path.join(__dirname, '../uploads');
    if (!fs.existsSync(uploadsDir)) {
        fs.mkdirSync(uploadsDir);
        console.log("📁 Uploads folder created successfully.");
    }
    console.log("🟢 Database and storage system ready.");
};

module.exports = { initDatabase };
