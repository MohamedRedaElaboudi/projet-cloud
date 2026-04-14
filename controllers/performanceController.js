const Performance = require('../models/Performance');
const Player = require('../models/Player');

// @desc    Add a performance
// @route   POST /api/performances
// @access  Private
const createPerformance = async (req, res) => {
    try {
        const { player } = req.body;
        // Verify player exists
        const playerExists = await Player.findById(player);
        if (!playerExists) {
            return res.status(404).json({ message: 'Joueur introuvable' });
        }

        const performance = await Performance.create(req.body);
        res.status(201).json(performance);
    } catch (error) {
        res.status(400).json({ message: 'Erreur', error: error.message });
    }
};

// @desc    Get all performances for a player
// @route   GET /api/performances/player/:playerId
// @access  Private
const getPlayerPerformances = async (req, res) => {
    try {
        const performances = await Performance.find({ player: req.params.playerId }).sort('-date');
        res.status(200).json(performances);
    } catch (error) {
        res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
};

// @desc    Get smart analytics for a player (Averages, Form trend)
// @route   GET /api/performances/player/:playerId/stats
// @access  Private
const getPlayerStats = async (req, res) => {
    try {
        const playerId = req.params.playerId;
        const mongoose = require('mongoose');

        // Aggregation pipeline setup
        const stats = await Performance.aggregate([
            { $match: { player: new mongoose.Types.ObjectId(playerId) } },
            {
                $group: {
                    _id: '$player',
                    totalMatches: { $sum: 1 },
                    totalGoals: { $sum: '$goals' },
                    totalAssists: { $sum: '$assists' },
                    averageRating: { $avg: '$rating' },
                    totalMinutes: { $sum: '$minutesPlayed' }
                }
            }
        ]);

        if (!stats || stats.length === 0) {
            return res.status(404).json({ message: 'Pas de stats pour ce joueur' });
        }

        // Get last 5 matches to calculate Form Trend
        const recentPerformances = await Performance.find({ player: playerId })
            .sort('-date')
            .limit(5);
        
        let formTrend = 'Stable';
        if (recentPerformances.length >= 2) {
            const latestRating = recentPerformances[0].rating;
            const previousRating = recentPerformances[recentPerformances.length - 1].rating;
            if (latestRating > previousRating + 1) formTrend = 'En progression 📈';
            else if (latestRating < previousRating - 1) formTrend = 'En baisse 📉';
        }

        res.status(200).json({
            playerId: stats[0]._id,
            statistics: {
                totalMatches: stats[0].totalMatches,
                totalGoals: stats[0].totalGoals,
                totalAssists: stats[0].totalAssists,
                averageRating: stats[0].averageRating.toFixed(2),
                totalMinutes: stats[0].totalMinutes,
                formTrend: formTrend
            }
        });

    } catch (error) {
        res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
};

// @desc    Compare two players
// @route   GET /api/performances/compare/:playerAId/:playerBId
// @access  Private
const comparePlayers = async (req, res) => {
    // Basic comparison logic for the demo
    res.status(200).json({ message: 'Fonctionnalité de comparaison en cours' });
}

module.exports = {
    createPerformance,
    getPlayerPerformances,
    getPlayerStats,
    comparePlayers
};
