const { Parser } = require('json2csv');
const Performance = require('../models/Performance');

// @desc    Export player data to CSV
// @route   GET /api/export/player/:playerId
// @access  Private
const exportPlayerCSV = async (req, res) => {
    try {
        const performances = await Performance.find({ player: req.params.playerId }).populate('player');
        
        if (!performances || performances.length === 0) {
            return res.status(404).json({ message: 'Pas de données à exporter' });
        }

        const fields = ['date', 'matchType', 'opponent', 'minutesPlayed', 'goals', 'assists', 'rating'];
        const opts = { fields };
        
        const parser = new Parser(opts);
        const csv = parser.parse(performances.map(p => ({
            date: p.date,
            matchType: p.matchType,
            opponent: p.opponent,
            minutesPlayed: p.minutesPlayed,
            goals: p.goals,
            assists: p.assists,
            rating: p.rating
        })));

        res.header('Content-Type', 'text/csv');
        res.attachment(`player_${req.params.playerId}_export.csv`);
        return res.send(csv);

    } catch (error) {
        res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
}

module.exports = { exportPlayerCSV };
