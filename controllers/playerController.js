const Player = require('../models/Player');

// @desc    Get all players with filtering and pagination
// @route   GET /api/players
// @access  Private
const getPlayers = async (req, res) => {
    try {
        const { team, status, nationality, page = 1, limit = 10, search } = req.query;
        let query = {};
        
        if (team) query.team = team;
        if (status) query.healthStatus = status;
        if (nationality) query.nationality = nationality;
        
        if (search) {
            query.$or = [
                { firstName: { $regex: search, $options: 'i' } },
                { lastName: { $regex: search, $options: 'i' } }
            ];
        }

        const limitInt = parseInt(limit);
        const skip = (parseInt(page) - 1) * limitInt;

        const total = await Player.countDocuments(query);
        const players = await Player.find(query).skip(skip).limit(limitInt);

        res.status(200).json({
            data: players,
            pagination: {
                total,
                page: parseInt(page),
                pages: Math.ceil(total / limitInt)
            }
        });
    } catch (error) {
        res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
};

// @desc    Get single player
// @route   GET /api/players/:id
// @access  Private
const getPlayerById = async (req, res) => {
    try {
        const player = await Player.findById(req.params.id);
        if (!player) {
            return res.status(404).json({ message: 'Joueur non trouvé' });
        }
        res.status(200).json(player);
    } catch (error) {
        res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
};

// @desc    Create new player
// @route   POST /api/players
// @access  Private (Coach/Admin only)
const createPlayer = async (req, res) => {
    try {
        const player = await Player.create(req.body);
        res.status(201).json(player);
    } catch (error) {
        res.status(400).json({ message: 'Erreur de validation', error: error.message });
    }
};

// @desc    Update player
// @route   PUT /api/players/:id
// @access  Private (Coach/Admin only)
const updatePlayer = async (req, res) => {
    try {
        const player = await Player.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        if (!player) {
            return res.status(404).json({ message: 'Joueur non trouvé' });
        }

        res.status(200).json(player);
    } catch (error) {
        res.status(400).json({ message: 'Erreur lors de la mise à jour', error: error.message });
    }
};

// @desc    Delete player
// @route   DELETE /api/players/:id
// @access  Private (Coach only)
const deletePlayer = async (req, res) => {
    try {
        const player = await Player.findByIdAndDelete(req.params.id);
        
        if (!player) {
            return res.status(404).json({ message: 'Joueur non trouvé' });
        }

        // Ideally, also delete Performances associated with this player
        
        res.status(200).json({ message: 'Joueur supprimé avec succès' });
    } catch (error) {
        res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
};

// @desc    Sync external data
// @route   POST /api/players/sync
// @access  Private (Coach/Admin only)
const syncExternalData = async (req, res) => {
    try {
        const { syncTeamPlayers } = require('../services/externalApiService');
        // Example: teamId 86 represents Real Madrid on football-data.org. We can take it from request body or query.
        const teamId = req.body.teamId || 86;
        const result = await syncTeamPlayers(teamId);
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ message: 'Erreur lors de la synchronisation', error: error.message });
    }
};

module.exports = {
    getPlayers,
    getPlayerById,
    createPlayer,
    updatePlayer,
    deletePlayer,
    syncExternalData
};
