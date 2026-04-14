const express = require('express');
const router = express.Router();
const { createInjury, recoverInjury } = require('../controllers/injuryController');
const { protect, authorize } = require('../middleware/auth');

/**
 * @swagger
 * /api/injuries:
 *   post:
 *     summary: Déclarer une blessure
 *     tags: [Medical]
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
 *               injuryType:
 *                 type: string
 *     responses:
 *       201:
 *         description: Blessure ajoutée et statut du joueur mis à jour
 */
router.post('/', protect, authorize('coach', 'scout'), createInjury);

/**
 * @swagger
 * /api/injuries/{id}/recover:
 *   put:
 *     summary: Marquer le joueur en rééducation
 *     tags: [Medical]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Succès
 */
router.put('/:id/recover', protect, authorize('coach', 'scout'), recoverInjury);

module.exports = router;
