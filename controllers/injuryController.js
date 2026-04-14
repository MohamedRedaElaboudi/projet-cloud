const Injury = require('../models/Injury');
const Player = require('../models/Player');

// @desc    Add an injury record
// @route   POST /api/injuries
// @access  Private
const createInjury = async (req, res) => {
    try {
        const { player } = req.body;
        
        const playerExists = await Player.findById(player);
        if (!playerExists) {
            return res.status(404).json({ message: 'Joueur introuvable' });
        }

        const injury = await Injury.create(req.body);

        // Update player health status automatically
        playerExists.healthStatus = 'Injured';
        await playerExists.save();

        res.status(201).json(injury);
    } catch (error) {
        res.status(400).json({ message: 'Erreur', error: error.message });
    }
};

// @desc    Update injury and player status
// @route   PUT /api/injuries/:id/recover
// @access  Private
const recoverInjury = async (req, res) => {
    try {
        const injury = await Injury.findById(req.params.id);
        if (!injury) {
            return res.status(404).json({ message: 'Blessure introuvable' });
        }

        const player = await Player.findById(injury.player);
        if (player) {
            player.healthStatus = 'Recovering'; // Or 'Fit'
            await player.save();
        }

        res.status(200).json({ message: 'Statut du joueur mis à jour vers En rééducation' });
    } catch (error) {
        res.status(500).json({ message: 'Erreur', error: error.message });
    }
};

module.exports = {
    createInjury,
    recoverInjury
};
