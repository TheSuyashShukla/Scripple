const express = require('express');
const { generateScript } = require('../utils/openai');
const jwt = require('jsonwebtoken');
const router = express.Router();

// Middleware to verify token (optional for generation? user said "User inputs description -> AI generates", "Save script to user account". Usually generation might be free or require login. The requirements say "Authentication ... Saved scripts dashboard" and "Usage tracking". I'll make generation protected to track usage effectively and because saving is a key feature, but maybe generating without saving is allowed? 
// Requirements say "Register / Login" under Authentication. 
// "User inputs a description -> AI generates script" is a core feature.
// I will make it protected to be safe and consistent with "Usage tracking".
const auth = (req, res, next) => {
    const token = req.header('x-auth-token');
    if (!token) return res.status(401).json({ message: 'Please login to generate scripts' });

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded.userId;
        next();
    } catch (err) {
        res.status(401).json({ message: 'Token is not valid' });
    }
};

router.post('/', auth, async (req, res) => {
    const { description, tone, length, language, template } = req.body;

    if (!description) {
        return res.status(400).json({ message: 'Description is required' });
    }

    try {
        const scriptContent = await generateScript({
            description,
            tone: tone || 'Professional',
            length: length || 'Medium',
            language: language || 'English',
            template: template || 'Custom'
        });

        res.json({ script: scriptContent });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error during generation');
    }
});

module.exports = router;
