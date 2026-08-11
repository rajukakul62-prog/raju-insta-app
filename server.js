const { initDatabase } = require('./config/database');
const authRoutes = require('./routes/auth');
const { requestLogger } = require('./utils/logger');
const { rateLimiter } = require('./utils/rateLimiter');
const { verifyApiKey } = require('./middleware/security');
const adminRoutes = require('./routes/admin');
const followRoutes = require('./routes/follow');
const uploadFixRoutes = require('./routes/uploadFix');


const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.json());
app.use(express.static(__dirname));

const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir);

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'uploads/'),
    filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage: storage });

const profileFile = './profile.json';
const noteFile = './note.json';
const dbFile = './stories.json';
const reelsFile = './reels.json';

app.get('/api/profile', (req, res) => {
    if (fs.existsSync(profileFile)) {
        res.json(JSON.parse(fs.readFileSync(profileFile)));
    } else {
        res.json({ name: "Raju Rangdar Chauhan 🔵", bio: "", ytLink: "", fbLink: "", otherLink: "" });
    }
});

app.post('/api/profile', (req, res) => {
    fs.writeFileSync(profileFile, JSON.stringify(req.body, null, 2));
    io.emit('profileUpdate');
    res.json({ success: true });
});

app.get('/api/note', (req, res) => {
    if (fs.existsSync(noteFile)) {
        res.json(JSON.parse(fs.readFileSync(noteFile)));
    } else {
        res.json({ text: "Note...", songName: "", songUrl: "" });
    }
});

app.post('/api/note', (req, res) => {
    fs.writeFileSync(noteFile, JSON.stringify(req.body, null, 2));
    io.emit('noteUpdate');
    res.json({ success: true });
});

app.get('/api/stories', (req, res) => {
    if (fs.existsSync(dbFile)) {
        res.json(JSON.parse(fs.readFileSync(dbFile)));
    } else {
        res.json([]);
    }
});

app.post('/api/story', upload.single('storyFile'), (req, res) => {
    if(!req.file) return res.status(400).send('No file.');
    let stories = fs.existsSync(dbFile) ? JSON.parse(fs.readFileSync(dbFile)) : [];
    
    const newStory = {
        id: Date.now().toString(),
        img: `/uploads/${req.file.filename}`,
        type: req.file.mimetype.startsWith('video') ? 'video' : 'image',
        songName: req.body.songName && req.body.songName !== "undefined" ? req.body.songName : 'Bhojpuri Superhit Beat',
        songUrl: req.body.songUrl && req.body.songUrl !== "undefined" ? req.body.songUrl : 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
        likes: 0,
        comments: []
    };
    stories.push(newStory);
    fs.writeFileSync(dbFile, JSON.stringify(stories, null, 2));
    io.emit('storyUpdate');
    res.json({ success: true });
});

app.post('/api/story/like/:id', (req, res) => {
    let stories = fs.existsSync(dbFile) ? JSON.parse(fs.readFileSync(dbFile)) : [];
    let story = stories.find(s => s.id === req.params.id);
    if(story) {
        story.likes = (story.likes || 0) + 1;
        fs.writeFileSync(dbFile, JSON.stringify(stories, null, 2));
        io.emit('storyUpdate');
    }
    res.json({ success: true });
});

app.post('/api/story/comment/:id', (req, res) => {
    let stories = fs.existsSync(dbFile) ? JSON.parse(fs.readFileSync(dbFile)) : [];
    let story = stories.find(s => s.id === req.params.id);
    if(story) {
        if(!story.comments) story.comments = [];
        story.comments.push(req.body.comment);
        fs.writeFileSync(dbFile, JSON.stringify(stories, null, 2));
        io.emit('storyUpdate');
        return res.json({ success: true, comments: story.comments });
    }
    res.status(404).json({ success: false });
});

app.delete('/api/story/:id', (req, res) => {
    let stories = fs.existsSync(dbFile) ? JSON.parse(fs.readFileSync(dbFile)) : [];
    let index = stories.findIndex(s => s.id === req.params.id);
    if(index !== -1) {
        let filePath = path.join(__dirname, stories[index].img);
        if(fs.existsSync(filePath)) { try { fs.unlinkSync(filePath); } catch(e) {} }
        stories.splice(index, 1);
        fs.writeFileSync(dbFile, JSON.stringify(stories, null, 2));
        io.emit('storyUpdate');
        res.json({ success: true });
    } else {
        res.status(404).send('Not found');
    }
});

app.get('/api/reels', (req, res) => {
    if (fs.existsSync(reelsFile)) {
        res.json(JSON.parse(fs.readFileSync(reelsFile)));
    } else {
        res.json([]);
    }
});

app.post('/api/reel', upload.single('reelFile'), (req, res) => {
    if(!req.file) return res.status(400).send('No file.');
    let reels = fs.existsSync(reelsFile) ? JSON.parse(fs.readFileSync(reelsFile)) : [];
    
    const newReel = {
        id: Date.now().toString(),
        videoUrl: `/uploads/${req.file.filename}`,
        caption: req.body.caption || '',
        songName: req.body.songName && req.body.songName !== "undefined" ? req.body.songName : 'Original Audio',
        songUrl: req.body.songUrl && req.body.songUrl !== "undefined" ? req.body.songUrl : '',
        likes: 0,
        comments: [],
        views: Math.floor(Math.random() * 5000) + 100
    };
    reels.unshift(newReel);
    fs.writeFileSync(reelsFile, JSON.stringify(reels, null, 2));
    io.emit('reelUpdate');
    res.json({ success: true });
});

app.post('/api/reel/like/:id', (req, res) => {
    let reels = fs.existsSync(reelsFile) ? JSON.parse(fs.readFileSync(reelsFile)) : [];
    let reel = reels.find(r => r.id === req.params.id);
    if(reel) {
        reel.likes = (reel.likes || 0) + 1;
        fs.writeFileSync(reelsFile, JSON.stringify(reels, null, 2));
        io.emit('reelUpdate');
    }
    res.json({ success: true });
});

app.post('/api/reel/comment/:id', (req, res) => {
    let reels = fs.existsSync(reelsFile) ? JSON.parse(fs.readFileSync(reelsFile)) : [];
    let reel = reels.find(r => r.id === req.params.id);
    if(reel) {
        if(!reel.comments) reel.comments = [];
        reel.comments.push(req.body.comment);
        fs.writeFileSync(reelsFile, JSON.stringify(reels, null, 2));
        io.emit('reelUpdate');
        return res.json({ success: true, comments: reel.comments });
    }
    res.status(404).json({ success: false });
});

app.delete('/api/reel/:id', (req, res) => {
    let reels = fs.existsSync(reelsFile) ? JSON.parse(fs.readFileSync(reelsFile)) : [];
    let index = reels.findIndex(r => r.id === req.params.id);
    if(index !== -1) {
        let filePath = path.join(__dirname, reels[index].videoUrl);
        if(fs.existsSync(filePath)) { try { fs.unlinkSync(filePath); } catch(e) {} }
        reels.splice(index, 1);
        fs.writeFileSync(reelsFile, JSON.stringify(reels, null, 2));
        io.emit('reelUpdate');
        res.json({ success: true });
    } else {
        res.status(404).send('Not found');
    }
}); app.use(adminRoutes);
app.use(followRoutes);
app.use(uploadFixRoutes);

 initDatabase();

app.use(requestLogger);

app.use('/api/auth', authRoutes);

server.listen(3000, '0.0.0.0', () => {
    console.log('🚀 Server running on port 3000');
});
