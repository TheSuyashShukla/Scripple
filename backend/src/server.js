const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected'))
    .catch(err => {
        console.error('MongoDB Connection Error:', err);
        process.exit(1);
    });

// Routes Placeholder
app.get('/', (req, res) => {
    res.send('AI Script Generator API is running');
});

// Import Routes
const authRoutes = require('./routes/auth');
const generateRoutes = require('./routes/generate');
const scriptRoutes = require('./routes/scripts');

app.use('/api/auth', authRoutes);
app.use('/api/generate', generateRoutes);
app.use('/api/scripts', scriptRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

process.on('unhandledRejection', (err) => {
    console.error('Unhandled Rejection:', err);
    // process.exit(1); // Don't crash for now
});
