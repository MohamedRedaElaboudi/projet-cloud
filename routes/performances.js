const express = require('express');
const router = express.Router();
const {
    createPerformance,
    getPlayerPerformances,
    getPlayerStats,
    comparePlayers
} = require('../controllers/performanceController');

const { protect } = require('../middleware/auth');

/**
 * @swagger
 * /api/performances:
 *   post:
 *     summary: Ajouter une performance
 *     tags: [Performances]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               player:
 *                 type: string
 *               minutesPlayed:
 *                 type: number
 *               goals:
 *                 type: number
 *               assists:
 *                 type: number
 *               rating:
 *                 type: number
 *     responses:
 *       201:
 *         description: Succès
 */
router.post('/', protect, createPerformance);

/**
 * @swagger
 * /api/performances/player/{playerId}:
 *   get:
 *     summary: Historique du joueur
 *     tags: [Performances]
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
 *         description: Succès
 */
router.get('/player/:playerId', protect, getPlayerPerformances);

/**
 * @swagger
 * /api/performances/player/{playerId}/stats:
 *   get:
 *     summary: Obtenir les statistiques intelligentes (Moyennes, Forme)
 *     tags: [Analytics]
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
 *         description: Succès
 */
router.get('/player/:playerId/stats', protect, getPlayerStats);

router.get('/compare/:playerAId/:playerBId', protect, comparePlayers);

module.exports = router;
