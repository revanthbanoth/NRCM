const mongoose = require('mongoose');

const registrationSchema = mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    name: { type: String, required: true },
    email: { type: String, required: true },
    mobile: { type: String, required: true },
    college: { type: String, required: true },
    branch: { type: String, required: true },
    year: { type: String, required: true },
    teamName: { type: String },
    teamMembers: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Registration', registrationSchema);
