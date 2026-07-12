const express = require('express');
const { createBike, getAllBikes, updateBike, deleteBike } = require('../controller/bike.controller');
const protect = require('../middleware/auth.middleware');
const router = express.Router();

router.post('/', protect, createBike);
router.get('/', getAllBikes);
router.put('/:id', protect, updateBike);
router.delete('/:id', protect, deleteBike);

module.exports = router;