const express = require('express');
const router = express.Router();
const {
    getPlayers,
    getPlayerById,
    createPlayer,
    updatePlayer,
    deletePlayer,
    syncExternalData
} = require('../controllers/playerController');

const { protect, authorize } = require('../middleware/auth');

/**
 * @swagger
 * components:
 *   schemas:
 *     Player:
 *       type: object
 *       required:
 *         - firstName
 *         - lastName
 *         - position
 *         - team
 *       properties:
 *         firstName:
 *           type: string
 *         lastName:
 *           type: string
 *         position:
 *           type: string
 *         team:
 *           type: string
 *         healthStatus:
 *           type: string
 *           enum: [Fit, Injured, Recovering]
 */

/**
 * @swagger
 * /api/players:
 *   get:
 *     summary: Récupérer la liste des joueurs
 *     tags: [Players]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: team
 *         schema:
 *           type: string
 *         description: Filtrer par équipe
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *         description: Filtrer par statut de santé
 *     responses:
 *       200:
 *         description: Liste des joueurs
 */
router.get('/', getPlayers);

/**
 * @swagger
 * /api/players/sync:
 *   post:
 *     summary: Synchroniser les joueurs depuis une API externe
 *     tags: [Players]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: false
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               teamId:
 *                 type: integer
 *                 description: ID de l'équipe (ex. 86 pour Real Madrid)
 *                 example: 86
 *     responses:
 *       200:
 *         description: Synchronisation réussie
 */
router.post('/sync', syncExternalData);

/**
 * @swagger
 * /api/players/{id}:
 *   get:
 *     summary: Obtenir un joueur par ID
 *     tags: [Players]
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
 *         description: Détails du joueur
 */
router.get('/:id', getPlayerById);

/**
 * @swagger
 * /api/players:
 *   post:
 *     summary: Ajouter un nouveau joueur (Coach/Scout)
 *     tags: [Players]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Player'
 *     responses:
 *       201:
 *         description: Joueur créé
 */
router.post('/', createPlayer);

/**
 * @swagger
 * /api/players/{id}:
 *   put:
 *     summary: Mettre à jour un joueur
 *     tags: [Players]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Player'
 *     responses:
 *       200:
 *         description: Joueur mis à jour
 */
router.put('/:id', updatePlayer);

/**
 * @swagger
 * /api/players/{id}:
 *   delete:
 *     summary: Supprimer un joueur (Coach uniquement)
 *     tags: [Players]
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
 *         description: Joueur supprimé
 */
router.delete('/:id', deletePlayer);

module.exports = router;
