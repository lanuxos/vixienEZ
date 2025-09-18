// backend/routes/userRoutes.js

const express = require('express');
const {
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
  getUserStats,
  getElectricianStats
} = require('../controllers/userController');
const { protect, admin } = require('../middleware/authMiddleware');

const router = express.Router();

// All routes are protected and admin-only
router.use(protect, admin);

router.get('/', getUsers);
router.get('/stats', getUserStats);
router.get('/electricians/stats', getElectricianStats);
router.get('/:id', getUserById);
router.put('/:id', updateUser);
router.delete('/:id', deleteUser);

module.exports = router;