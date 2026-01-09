const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/authMiddleware');
const {
  getAllUsers,
  getUserProfile,
  updateUserProfile,
  deleteUser,
  getCurrentUser
} = require('../controllers/userController');

// All routes are protected
router.use(protect);

router.get('/', getAllUsers);
router.get('/profile/me', getCurrentUser);
router.get('/:id', getUserProfile);
router.put('/:id', updateUserProfile);
router.delete('/:id', deleteUser);

module.exports = router;