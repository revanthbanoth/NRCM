const mongoose = require('mongoose');

const ideaSchema = mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    teamName: { type: String, required: true },
    leaderEmail: { type: String, required: true },
    projectTitle: { type: String, required: true },
    theme: { type: String, required: true },
    problemStatement: { type: String, required: true },
    solutionDescription: { type: String, required: true },
    techStack: { type: String, required: true },
    status: { type: String, default: 'Pending' },
}, { timestamps: true });

module.exports = mongoose.model('Idea', ideaSchema);
