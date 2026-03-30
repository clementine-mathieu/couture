const express = require('express');
const router = express.Router();
const patternController = require('../controllers/patternController');
const authMiddleware = require('../middleware/authMiddleware');

// Toutes les routes sont protégées
router.use(authMiddleware);

// CRUD Routes
router.get('/', patternController.getAll);
router.get('/:id', patternController.getById);
router.post('/', patternController.create);
router.put('/:id', patternController.update);
router.delete('/:id', patternController.remove);

module.exports = router;
