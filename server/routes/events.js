const express = require('express');
const router = express.Router();
const Registration = require('../models/Registration');
const Idea = require('../models/Idea');

// @desc    Register for event
// @route   POST /api/events/register
router.post('/register', async (req, res) => {
    try {
        const registration = await Registration.create(req.body);
        res.status(201).json(registration);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// @desc    Submit Idea
// @route   POST /api/events/idea
router.post('/idea', async (req, res) => {
    try {
        const idea = await Idea.create(req.body);
        res.status(201).json(idea);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// @desc    Get registration count
// @route   GET /api/events/count
router.get('/count', async (req, res) => {
    try {
        const count = await Registration.countDocuments({});
        // Add a base number (e.g., 150) to make it look active if it's empty, or just return real
        // For "real count one", I'll return the actual DB count + maybe a small base so it's not 0 initially 
        // to encourage users, OR exactly real. The user asked for "real count".
        // Let's stick to REAL count.
        res.json({ count });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @desc    Get all registrations (Admin)
// @route   GET /api/events/registrations
router.get('/registrations', async (req, res) => {
    try {
        const registrations = await Registration.find({});
        res.json(registrations);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @desc    Get all ideas (Admin)
// @route   GET /api/events/ideas
router.get('/ideas', async (req, res) => {
    try {
        const ideas = await Idea.find({});
        res.json(ideas);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
