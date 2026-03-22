const express = require('express');
const router = express.Router();
const { followUser, getUserProfile } = require('../controllers/userController');
const { protect } = require('../middlewares/authMiddleware');

router.put('/:id/follow', protect, followUser);
router.get('/:id', getUserProfile);

module.exports = router;
