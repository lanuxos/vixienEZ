const express = require('express');
const {
  getElectricians,
  getElectricianById,
  updateElectrician
} = require('../controllers/electricianController');
const { protect, electrician } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', getElectricians);
router.get('/:id', getElectricianById);
router.put('/:id', protect, electrician, updateElectrician);

module.exports = router;