const express = require('express');
const router = express.Router();
const fabricController = require('../controllers/fabricController');
const authMiddleware = require('../middleware/authMiddleware');

// Toutes les routes sont protégées
router.use(authMiddleware);

// CRUD Routes
router.get('/', fabricController.getAll);
router.get('/:id', fabricController.getById);
router.post('/', fabricController.create);
router.put('/:id', fabricController.update);
router.delete('/:id', fabricController.remove);

module.exports = router;
