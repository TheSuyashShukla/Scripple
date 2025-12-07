const mongoose = require('mongoose');

const ScriptSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    title: {
        type: String,
        default: 'Untitled Script'
    },
    description: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true
    },
    options: {
        tone: String,
        length: String,
        language: String,
        template: String
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Script', ScriptSchema);
