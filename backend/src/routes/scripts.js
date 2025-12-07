const express = require('express');
const Script = require('../models/Script');
const jwt = require('jsonwebtoken');
const router = express.Router();

// Middleware to verify token
const auth = (req, res, next) => {
    const token = req.header('x-auth-token');
    if (!token) return res.status(401).json({ message: 'No token, authorization denied' });

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded.userId;
        next();
    } catch (err) {
        res.status(401).json({ message: 'Token is not valid' });
    }
};

// Save Script
router.post('/', auth, async (req, res) => {
    const { title, description, content, options } = req.body;

    try {
        const newScript = new Script({
            user: req.user,
            title,
            description,
            content,
            options
        });

        const script = await newScript.save();
        res.json(script);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// Get User's Scripts
router.get('/', auth, async (req, res) => {
    try {
        const scripts = await Script.find({ user: req.user }).sort({ createdAt: -1 });
        res.json(scripts);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// Delete Script
router.delete('/:id', auth, async (req, res) => {
    try {
        const script = await Script.findById(req.params.id);

        if (!script) return res.status(404).json({ message: 'Script not found' });

        // Make sure user owns script
        if (script.user.toString() !== req.user) {
            return res.status(401).json({ message: 'User not authorized' });
        }

        await script.deleteOne();
        res.json({ message: 'Script removed' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
