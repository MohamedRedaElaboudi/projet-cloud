const express = require('express');
const router = express.Router();
const { exportPlayerCSV } = require('../controllers/exportController');
const { protect } = require('../middleware/auth');

/**
 * @swagger
 * /api/export/player/{playerId}:
 *   get:
 *     summary: Exporter l'historique en CSV
 *     tags: [Export]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: playerId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Fichier CSV
 */
router.get('/player/:playerId', protect, exportPlayerCSV);

module.exports = router;
