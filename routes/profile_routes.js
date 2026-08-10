const express = require('express');
const fs = require('fs');

module.exports = function(io) {
    const router = { profile: express.Router(), note: express.Router(), stories: express.Router() };
    const profileFile = './profile.json';
    const noteFile = './note.json';
    const dbFile = './stories.json';

    // प्रोफाइल राउट्स
    router.profile.get('/', (req, res) => res.json(fs.existsSync(profileFile) ? JSON.parse(fs.readFileSync(profileFile)) : {}));
    router.profile.post('/', (req, res) => {
        fs.writeFileSync(profileFile, JSON.stringify(req.body, null, 2));
        io.emit('profileUpdate', req.body);
        res.json({ success: true });
    });

    // नोट्स राउट्स
    router.note.get('/', (req, res) => res.json(fs.existsSync(noteFile) ? JSON.parse(fs.readFileSync(noteFile)) : {}));
    router.note.post('/', (req, res) => {
        fs.writeFileSync(noteFile, JSON.stringify(req.body, null, 2));
        io.emit('noteUpdate', req.body);
        res.json({ success: true });
    });
    router.note.post('/like', (req, res) => {
        let note = JSON.parse(fs.readFileSync(noteFile));
        note.likes = (note.likes || 0) + 1;
        fs.writeFileSync(noteFile, JSON.stringify(note, null, 2));
        io.emit('noteUpdate', note);
        res.json({ success: true });
    });
    router.note.delete('/', (req, res) => {
        const empty = { text: "", songName: "", songUrl: "", likes: 0 };
        fs.writeFileSync(noteFile, JSON.stringify(empty, null, 2));
        io.emit('noteUpdate', empty);
        res.json({ success: true });
    });

    return router;
};
