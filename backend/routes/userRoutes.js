const express = require('express');
const { getAllUsers, getUser } = require('../controllers/userController');
const { authMiddleware, adminMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/')
  .get(authMiddleware, adminMiddleware, getAllUsers);

router.route('/:id')
  .get(authMiddleware, adminMiddleware, getUser);

module.exports = router;
